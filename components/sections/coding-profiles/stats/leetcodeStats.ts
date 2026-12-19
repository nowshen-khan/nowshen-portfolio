import type { ApiStatus, LeetCodeProfile } from "../types";
import type { translations } from "../translations";

type Labels = Pick<
  typeof translations.en,
  | "solved"
  | "contestRating"
  | "globalRanking"
  | "contests"
  | "activeDays"
  | "streak"
  | "error"
>;

export function getLeetCodeStats(
  profile: LeetCodeProfile | null,
  status: ApiStatus,
  labels: Labels,
  contestGlobalRankingLabel: string,
) {
  return [
    {
      label: labels.solved,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? labels.error
            : (profile?.solved.total ?? "—"),
    },
    {
      label: labels.contestRating,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : profile?.contest.rating != null
              ? Math.round(profile.contest.rating)
              : "—",
    },
    {
      label: labels.globalRanking,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : profile?.globalRanking
              ? `#${profile.globalRanking.toLocaleString()}`
              : "—",
    },
    {
      label: labels.contests,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.contest.attended ?? "—"),
    },
    {
      label: labels.activeDays,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.activity.activeDays ?? "—"),
    },
    {
      label: labels.streak,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.activity.currentStreak ?? "—"),
    },
    {
      label: contestGlobalRankingLabel,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : profile?.contest.globalRanking
              ? `#${profile.contest.globalRanking.toLocaleString()}`
              : "—",
    },
  ];
}
