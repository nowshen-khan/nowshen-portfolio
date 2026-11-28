import { cacheLife } from "next/cache";

interface CodeforcesUser {
  handle: string;
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
}

interface CodeforcesApiResponse {
  status: "OK" | "FAILED";
  comment?: string;
  result?: CodeforcesUser[];
}

async function getCodeforcesProfile(): Promise<CodeforcesUser> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(
    "https://codeforces.com/api/user.info?handles=nowshenanjum",
    {
      signal: AbortSignal.timeout(8000),
      headers: {
        Accept: "application/json",
      },
    },
  );

  if (!response.ok) {
    throw new Error("Codeforces API request failed");
  }

  const data = (await response.json()) as CodeforcesApiResponse;
  const user = data.result?.[0];

  if (data.status !== "OK" || !user) {
    throw new Error(data.comment || "Codeforces profile not found");
  }

  return {
    handle: user.handle,
    rating: user.rating,
    maxRating: user.maxRating,
    rank: user.rank,
    maxRank: user.maxRank,
  };
}

export async function GET() {
  try {
    const profile = await getCodeforcesProfile();

    return Response.json({
      success: true,
      profile,
    });
  } catch {
    return Response.json(
      {
        success: false,
        message: "Codeforces statistics are temporarily unavailable.",
      },
      { status: 502 },
    );
  }
}
