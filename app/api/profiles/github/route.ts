import { cacheLife } from "next/cache";

const GITHUB_USERNAME = "nowshen-khan";
const GITHUB_API = "https://api.github.com";

interface GitHubUserResponse {
  login: string;
  html_url: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
}

interface GitHubRepository {
  stargazers_count: number;
  fork: boolean;
  language: string | null;
}

interface GitHubGraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
        };
      };
    } | null;
  };
  errors?: Array<{ message: string }>;
}

interface GitHubProfileStats {
  username: string;
  profileUrl: string;
  avatarUrl: string;
  repositories: number;
  stars: number;
  followers: number;
  languages: Array<{ name: string; repositories: number }>;
  contributions: number | null;
}

async function getGitHubProfile(
  username: string,
  token: string,
): Promise<GitHubProfileStats> {
  "use cache";
  cacheLife("hours");

  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "Nowshen-Portfolio",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const [userResponse, repositoriesResponse] = await Promise.all([
    fetch(`${GITHUB_API}/users/${username}`, {
      headers,
      signal: AbortSignal.timeout(8000),
    }),
    fetch(
      `${GITHUB_API}/users/${username}/repos?type=owner&per_page=100&sort=updated`,
      {
        headers,
        signal: AbortSignal.timeout(8000),
      },
    ),
  ]);

  if (!userResponse.ok || !repositoriesResponse.ok) {
    console.error("GitHub REST API failed:", {
      userStatus: userResponse.status,
      repositoriesStatus: repositoriesResponse.status,
      rateLimitRemaining: userResponse.headers.get("x-ratelimit-remaining"),
      rateLimitReset: userResponse.headers.get("x-ratelimit-reset"),
    });

    throw new Error("GitHub profile request failed");
  }

  const [user, repositories] = (await Promise.all([
    userResponse.json(),
    repositoriesResponse.json(),
  ])) as [GitHubUserResponse, GitHubRepository[]];

  const ownedRepositories = repositories.filter(
    (repository) => !repository.fork,
  );
  const stars = ownedRepositories.reduce(
    (total, repository) => total + repository.stargazers_count,
    0,
  );

  const languageCounts = new Map<string, number>();

  for (const repository of ownedRepositories) {
    if (repository.language) {
      languageCounts.set(
        repository.language,
        (languageCounts.get(repository.language) ?? 0) + 1,
      );
    }
  }

  const languages = [...languageCounts.entries()]
    .map(([name, count]) => ({ name, repositories: count }))
    .sort((a, b) => b.repositories - a.repositories)
    .slice(0, 5);

  let contributions: number | null = null;

  if (token) {
    const graphQLResponse = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        ...headers,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `query UserContributions($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
              }
            }
          }
        }`,
        variables: { login: username },
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (graphQLResponse.ok) {
      const result = (await graphQLResponse.json()) as GitHubGraphQLResponse;
      contributions =
        result.data?.user?.contributionsCollection?.contributionCalendar
          ?.totalContributions ?? null;
    }
  }

  return {
    username: user.login,
    profileUrl: user.html_url,
    avatarUrl: user.avatar_url,
    repositories: user.public_repos,
    stars,
    followers: user.followers,
    languages,
    contributions,
  };
}

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN ?? "";
    const profile = await getGitHubProfile(GITHUB_USERNAME, token);

    return Response.json({ success: true, profile });
  } catch (error) {
    console.error("GitHub profile API:", error);

    return Response.json(
      {
        success: false,
        message: "GitHub statistics are temporarily unavailable.",
      },
      { status: 502 },
    );
  }
}
