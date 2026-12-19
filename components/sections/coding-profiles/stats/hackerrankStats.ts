import type { ApiStatus, HackerRankProfile } from "../types";
import type { translations } from "../translations";

type Labels = Pick<
  typeof translations.en,
  | "solved"
  | "practiceScore"
  | "reputation"
  | "bestTrackRank"
  | "contests"
  | "error"
  | "solvedUnavailable"
>;

export function getHackerRankStats(
  profile: HackerRankProfile | null,
  status: ApiStatus,
  labels: Labels,
) {
  return [
    {
      label: labels.solved,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? labels.error
            : (profile?.totalSolved ?? labels.solvedUnavailable),
    },
    {
      label: labels.practiceScore,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.practiceScore ?? "—"),
    },
    {
      label: labels.reputation,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.reputation ?? "—"),
    },
    {
      label: labels.bestTrackRank,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : profile?.bestTrackRank != null
              ? `#${profile.bestTrackRank.toLocaleString()}`
              : "—",
    },
    {
      label: labels.contests,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.contestParticipations ?? "—"),
    },
  ];
}
