import { cacheLife } from "next/cache";

interface CodeforcesUser {
  handle: string;
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
}

interface CodeforcesSubmission {
  verdict?: string;
  problem: {
    contestId?: number;
    index: string;
  };
}

interface CodeforcesRatingChange {
  contestName: string;
  oldRating: number;
  newRating: number;
  ratingUpdateTimeSeconds: number;
}

interface CodeforcesApiResponse<T> {
  status: "OK" | "FAILED";
  comment?: string;
  result?: T;
}

interface CodeforcesProfile {
  handle: string;
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
  solvedProblems: number;
  acceptedSubmissions: number;
  submissionsChecked: number;
  contestsParticipated: number;
  ratingHistory: Array<{
    contestName: string;
    oldRating: number;
    newRating: number;
    ratingUpdateTimeSeconds: number;
  }>;
}

const CODEFORCES_HANDLE = "nowshenanjum";
const SUBMISSION_LIMIT = 10_000;

async function fetchCodeforces<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(10_000),
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Codeforces API returned ${response.status}`);
  }

  const data = (await response.json()) as CodeforcesApiResponse<T>;

  if (data.status !== "OK" || data.result === undefined) {
    throw new Error(data.comment || "Codeforces API request failed");
  }

  return data.result;
}

async function getCodeforcesProfile(): Promise<CodeforcesProfile> {
  "use cache";
  cacheLife("hours");

  // Keep requests sequential to avoid hitting Codeforces API rate limits.
  const users = await fetchCodeforces<CodeforcesUser[]>(
    `https://codeforces.com/api/user.info?handles=${CODEFORCES_HANDLE}`,
  );
  await new Promise((resolve) => setTimeout(resolve, 2_000));

  const submissions = await fetchCodeforces<CodeforcesSubmission[]>(
    `https://codeforces.com/api/user.status?handle=${CODEFORCES_HANDLE}&from=1&count=${SUBMISSION_LIMIT}`,
  );
  await new Promise((resolve) => setTimeout(resolve, 2_000));

  const ratingHistory = await fetchCodeforces<CodeforcesRatingChange[]>(
    `https://codeforces.com/api/user.rating?handle=${CODEFORCES_HANDLE}`,
  );

  const user = users[0];
  if (!user) {
    throw new Error("Codeforces profile not found");
  }

  const accepted = submissions.filter(
    (submission) => submission.verdict === "OK",
  );
  const solvedProblemIds = new Set(
    accepted.map(
      ({ problem }) => `${problem.contestId ?? "gym"}:${problem.index}`,
    ),
  );

  return {
    handle: user.handle,
    rating: user.rating,
    maxRating: user.maxRating,
    rank: user.rank,
    maxRank: user.maxRank,
    solvedProblems: solvedProblemIds.size,
    acceptedSubmissions: accepted.length,
    submissionsChecked: submissions.length,
    contestsParticipated: ratingHistory.length,
    ratingHistory: ratingHistory.slice(-12),
  };
}

export async function GET() {
  try {
    const profile = await getCodeforcesProfile();

    return Response.json({ success: true, profile });
  } catch (error) {
    console.error("Codeforces profile request failed:", error);

    return Response.json(
      {
        success: false,
        message: "Codeforces statistics are temporarily unavailable.",
      },
      { status: 502 },
    );
  }
}
