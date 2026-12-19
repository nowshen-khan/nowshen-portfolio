import { cacheLife } from "next/cache";

interface LeetCodeDifficultyStat {
  difficulty: string;
  count: number;
  submissions: number;
}

interface LeetCodeGraphQLResponse {
  data?: {
    matchedUser?: {
      username: string;
      profile?: { ranking?: number | null } | null;
      submitStats?: {
        acSubmissionNum: LeetCodeDifficultyStat[];
        totalSubmissionNum: LeetCodeDifficultyStat[];
      };
      userCalendar?: {
        streak: number;
        totalActiveDays: number;
        submissionCalendar: string;
      } | null;
    } | null;
    userContestRanking?: {
      rating: number;
      globalRanking: number;
      attendedContestsCount: number;
      totalParticipants: number;
      topPercentage: number;
    } | null;
    userContestRankingHistory?: Array<{
      attended: boolean;
      rating: number;
      ranking: number;
      contest: { title: string; startTime: number };
    }> | null;
  };
  errors?: Array<{ message?: string }>;
}

interface LeetCodeProfile {
  username: string;
  globalRanking: number | null;
  solved: { total: number; easy: number; medium: number; hard: number };
  acceptedSubmissions: number;
  totalSubmissions: number;
  contest: {
    rating: number | null;
    globalRanking: number | null;
    attended: number;
    topPercentage: number | null;
  };
  activity: { activeDays: number; currentStreak: number };
  contestHistory: Array<{
    title: string;
    rating: number;
    ranking: number;
    startTime: number;
  }>;
}

const LEETCODE_USERNAME = "nowshen";
const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql";

const PROFILE_QUERY = `
  query portfolioProfile($username: String!, $year: Int!) {
    matchedUser(username: $username) {
      username
      profile { ranking }
      submitStats {
        acSubmissionNum { difficulty count submissions }
        totalSubmissionNum { difficulty count submissions }
      }
      userCalendar(year: $year) {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    userContestRanking(username: $username) {
      rating
      globalRanking
      attendedContestsCount
      totalParticipants
      topPercentage
    }
    userContestRankingHistory(username: $username) {
      attended
      rating
      ranking
      contest { title startTime }
    }
  }
`;

function getCount(
  stats: LeetCodeDifficultyStat[] | undefined,
  difficulty: string,
): number {
  return stats?.find((item) => item.difficulty === difficulty)?.count ?? 0;
}

function getSubmissionCount(stats: LeetCodeDifficultyStat[] | undefined): number {
  if (!stats?.length) return 0;
  const all = stats.find((item) => item.difficulty === "All");
  return all?.submissions ?? stats
    .filter((item) => item.difficulty !== "All")
    .reduce((total, item) => total + item.submissions, 0);
}

function getSolvedCount(stats: LeetCodeDifficultyStat[] | undefined): number {
  if (!stats?.length) return 0;
  const all = stats.find((item) => item.difficulty === "All");
  return all?.count ?? stats
    .filter((item) => item.difficulty !== "All")
    .reduce((total, item) => total + item.count, 0);
}

async function getLeetCodeProfile(): Promise<LeetCodeProfile> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(LEETCODE_GRAPHQL_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Origin: "https://leetcode.com",
      Referer: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
      "User-Agent": "Mozilla/5.0 (compatible; NowshenPortfolio/1.0)",
    },
    body: JSON.stringify({
      query: PROFILE_QUERY,
      variables: {
        username: LEETCODE_USERNAME,
        year: new Date().getUTCFullYear(),
      },
    }),
    signal: AbortSignal.timeout(12_000),
  });

  if (!response.ok) {
    throw new Error(`LeetCode returned HTTP ${response.status}`);
  }

  const result = (await response.json()) as LeetCodeGraphQLResponse;
  const user = result.data?.matchedUser;

  if (result.errors?.length || !user) {
    throw new Error(result.errors?.[0]?.message || "LeetCode profile not found");
  }

  const accepted = user.submitStats?.acSubmissionNum ?? [];
  const submissions = user.submitStats?.totalSubmissionNum ?? [];
  const contestHistory = (result.data?.userContestRankingHistory ?? [])
    .filter((item) => item.attended)
    .slice(-10)
    .map((item) => ({
      title: item.contest.title,
      rating: item.rating,
      ranking: item.ranking,
      startTime: item.contest.startTime,
    }));

  return {
    username: user.username,
    globalRanking: user.profile?.ranking ?? null,
    solved: {
      easy: getCount(accepted, "Easy"),
      medium: getCount(accepted, "Medium"),
      hard: getCount(accepted, "Hard"),
      total: getSolvedCount(accepted),
    },
    acceptedSubmissions: getSubmissionCount(accepted),
    totalSubmissions: getSubmissionCount(submissions),
    contest: {
      rating: result.data?.userContestRanking?.rating ?? null,
      globalRanking: result.data?.userContestRanking?.globalRanking ?? null,
      attended: result.data?.userContestRanking?.attendedContestsCount ?? 0,
      topPercentage: result.data?.userContestRanking?.topPercentage ?? null,
    },
    activity: {
      activeDays: user.userCalendar?.totalActiveDays ?? 0,
      currentStreak: user.userCalendar?.streak ?? 0,
    },
    contestHistory,
  };
}

export async function GET() {
  try {
    const profile = await getLeetCodeProfile();
    return Response.json({ success: true, profile });
  } catch (error) {
    console.error("LeetCode profile request failed:", error);

    return Response.json(
      {
        success: false,
        message: "LeetCode statistics are temporarily unavailable.",
      },
      { status: 502 },
    );
  }
}
