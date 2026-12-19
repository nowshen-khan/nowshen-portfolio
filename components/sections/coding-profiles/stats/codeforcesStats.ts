import type { ApiStatus, CodeforcesProfile } from "../types";
import type { translations } from "../translations";

type Labels = Pick<
  typeof translations.en,
  | "currentRating"
  | "maxRating"
  | "currentRank"
  | "bestRank"
  | "solvedProblems"
  | "acceptedSubmissions"
  | "submissionsChecked"
  | "contestsParticipated"
  | "unrated"
  | "error"
>;

export function getCodeforcesStats(
  profile: CodeforcesProfile | null,
  status: ApiStatus,
  labels: Labels,
) {
  return [
    {
      label: labels.currentRating,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? labels.error
            : (profile?.rating ?? labels.unrated),
    },
    {
      label: labels.maxRating,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.maxRating ?? "—"),
    },
    {
      label: labels.currentRank,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? labels.error
            : (profile?.rank ?? labels.unrated),
    },
    {
      label: labels.bestRank,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.maxRank ?? "—"),
    },
    {
      label: labels.solvedProblems,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.solvedProblems ?? "—"),
    },
    {
      label: labels.acceptedSubmissions,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.acceptedSubmissions ?? "—"),
    },
    {
      label: labels.submissionsChecked,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.submissionsChecked ?? "—"),
    },
    {
      label: labels.contestsParticipated,
      value:
        status === "loading"
          ? "..."
          : status === "error"
            ? "—"
            : (profile?.contestsParticipated ?? "—"),
    },
  ];
}
