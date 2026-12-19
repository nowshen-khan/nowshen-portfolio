import { cacheLife } from "next/cache";

type JsonRecord = Record<string, unknown>;

interface HackerRankBadge {
  name: string;
  stars: number | null;
  level: string | null;
  solved: number | null;
}

interface HackerRankProfile {
  username: string;
  reputation: number | null;
  totalSolved: number | null;
  practiceScore: number | null;
  bestTrackRank: number | null;
  contestParticipations: number | null;
  badges: HackerRankBadge[];
}

const HACKERRANK_USERNAME = "nowshen";
const BASE_URL = "https://www.hackerrank.com/rest";

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

function asRecord(value: unknown): JsonRecord | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as JsonRecord)
    : null;
}

function asArray(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;

  const record = asRecord(value);
  if (!record) return [];

  for (const key of ["models", "data", "badges", "results", "items"]) {
    if (Array.isArray(record[key])) {
      return record[key] as unknown[];
    }

    const nested = asRecord(record[key]);

    if (nested) {
      for (const nestedKey of [
        "models",
        "data",
        "badges",
        "results",
        "items",
      ]) {
        if (Array.isArray(nested[nestedKey])) {
          return nested[nestedKey] as unknown[];
        }
      }
    }
  }

  return [];
}

function firstNumber(record: JsonRecord | null, keys: string[]): number | null {
  if (!record) return null;

  for (const key of keys) {
    const value = record[key];

    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }

    if (
      typeof value === "string" &&
      value.trim() &&
      Number.isFinite(Number(value))
    ) {
      return Number(value);
    }
  }

  return null;
}

function firstString(record: JsonRecord | null, keys: string[]): string | null {
  if (!record) return null;

  for (const key of keys) {
    const value = record[key];

    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return null;
}

async function fetchPublicEndpoint(path: string): Promise<unknown | null> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      Accept: "application/json, text/plain, */*",
      "User-Agent": USER_AGENT,
      Referer: `https://www.hackerrank.com/profile/${HACKERRANK_USERNAME}`,
    },
    signal: AbortSignal.timeout(12_000),
  });

  // Some optional profile sections legitimately return 404.
  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`HackerRank returned HTTP ${response.status} for ${path}`);
  }

  return response.json() as Promise<unknown>;
}

async function fetchOptionalEndpoint(path: string): Promise<unknown | null> {
  try {
    return await fetchPublicEndpoint(path);
  } catch (error) {
    console.warn(`Optional HackerRank data unavailable (${path}):`, error);

    return null;
  }
}

function getNextCursor(payload: unknown): string | null {
  const root = asRecord(payload);

  if (!root) return null;

  const direct = firstString(root, ["next_cursor", "nextCursor", "cursor"]);

  if (direct) return direct;

  const pagination = asRecord(root.pagination) ?? asRecord(root.meta);

  return firstString(pagination, ["next_cursor", "nextCursor", "cursor"]);
}

async function fetchRecentChallenges(): Promise<unknown[]> {
  const all: unknown[] = [];
  let cursor: string | null = null;

  for (let page = 0; page < 25; page += 1) {
    const query = new URLSearchParams({
      limit: "100",
      response_version: "v2",
    });

    if (cursor) {
      query.set("cursor", cursor);
    }

    const payload = await fetchOptionalEndpoint(
      `/hackers/${HACKERRANK_USERNAME}/recent_challenges?${query.toString()}`,
    );

    if (!payload) break;

    all.push(...asArray(payload));

    const nextCursor = getNextCursor(payload);

    if (!nextCursor || nextCursor === cursor) {
      break;
    }

    cursor = nextCursor;
  }

  return all;
}

function extractProfile(payload: unknown): JsonRecord | null {
  const root = asRecord(payload);

  if (!root) return null;

  if ("model" in root) {
    return asRecord(root.model);
  }

  if ("data" in root) {
    return asRecord(root.data);
  }

  return root;
}

function extractSolvedCount(
  challenges: unknown[],
  badges: HackerRankBadge[],
): number | null {
  const slugs = new Set<string>();

  for (const item of challenges) {
    const record = asRecord(item);

    const slug = firstString(record, ["ch_slug", "slug", "challenge_slug"]);

    if (slug) {
      slugs.add(slug);
    }
  }

  if (slugs.size > 0) {
    return slugs.size;
  }

  const badgeSolved = badges.reduce(
    (total, badge) => total + (badge.solved ?? 0),
    0,
  );

  return badgeSolved > 0 ? badgeSolved : null;
}

function normalizeBadges(payload: unknown): HackerRankBadge[] {
  return asArray(payload)
    .map((item) => {
      const record = asRecord(item);

      if (!record) return null;

      const name = firstString(record, [
        "badge_name",
        "name",
        "title",
        "track_name",
      ]);

      if (!name) return null;

      return {
        name,
        stars: firstNumber(record, ["stars", "star", "star_count"]),
        level: firstString(record, ["level", "badge_level", "medal"]),
        solved: firstNumber(record, [
          "solved",
          "solved_count",
          "challenges_solved",
        ]),
      };
    })
    .filter((badge): badge is HackerRankBadge => badge !== null)
    .sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0));
}

export async function getHackerRankProfile(): Promise<HackerRankProfile> {
  "use cache";
  cacheLife("hours");

  const profilePayload = await fetchPublicEndpoint(
    `/contests/master/hackers/${HACKERRANK_USERNAME}/profile`,
  );

  const [badgesPayload, challenges, scoresPayload, contestsPayload] =
    await Promise.all([
      fetchOptionalEndpoint(`/hackers/${HACKERRANK_USERNAME}/badges`),
      fetchRecentChallenges(),
      fetchOptionalEndpoint(`/hackers/${HACKERRANK_USERNAME}/scores_elo`),
      fetchOptionalEndpoint(
        `/hackers/${HACKERRANK_USERNAME}/contest_participation?offset=0&limit=50`,
      ),
    ]);

  const profile = extractProfile(profilePayload);

  if (!profile) {
    throw new Error("HackerRank profile not found or unavailable");
  }

  const badges = normalizeBadges(badgesPayload);

  const scoreRecords = asArray(scoresPayload)
    .map(asRecord)
    .filter((item): item is JsonRecord => item !== null);

  const scores = scoreRecords
    .map((item) => firstNumber(item, ["score", "practice_score", "points"]))
    .filter((value): value is number => value !== null);

  const ranks = scoreRecords
    .filter(
      (item) =>
        (firstNumber(item, ["score", "practice_score", "points"]) ?? 0) > 0,
    )
    .map((item) => firstNumber(item, ["rank", "ranking", "leaderboard_rank"]))
    .filter((value): value is number => value !== null);

  const contestRecords = asArray(contestsPayload);

  const totalSolvedFromProfile = firstNumber(profile, [
    "totalSolved",
    "total_solved",
    "solved",
  ]);

  const totalSolved =
    totalSolvedFromProfile ?? extractSolvedCount(challenges, badges);

  return {
    username: HACKERRANK_USERNAME,

    reputation: firstNumber(profile, [
      "reputation",
      "contribution_points",
      "contributionPoints",
    ]),

    totalSolved,

    practiceScore: scores.length
      ? scores.reduce((sum, value) => sum + value, 0)
      : firstNumber(profile, ["practiceScore", "practice_score"]),

    bestTrackRank: ranks.length
      ? Math.min(...ranks)
      : firstNumber(profile, ["ranking", "rank"]),

    contestParticipations: contestPayloadHasData(contestsPayload)
      ? contestRecords.length
      : null,

    badges,
  };
}

function contestPayloadHasData(payload: unknown): boolean {
  return payload !== null && payload !== undefined;
}
