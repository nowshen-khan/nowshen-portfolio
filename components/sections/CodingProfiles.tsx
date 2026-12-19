"use client";

import { codingProfiles } from "@/data/coding-profiles";
import type { ProfileSectionProps } from "./coding-profiles/types";
import { translations } from "./coding-profiles/translations";
import { useCodingProfiles } from "./coding-profiles/useCodingProfiles";

import ProfileCardHeader from "./coding-profiles/ProfileCardHeader";
import ProfileStatGrid from "./coding-profiles/ProfileStatGrid";
import BadgeList from "./coding-profiles/BadgeList";
import DifficultyBreakdown from "./coding-profiles/DifficultyBreakdown";
import RatingHistory from "./coding-profiles/RatingHistory";
import GitHubOverview from "./coding-profiles/GitHubOverview";

export default function CodingProfiles({ language }: ProfileSectionProps) {
  const {
    codeforces,
    codeforcesStatus,
    leetcode,
    leetcodeStatus,
    hackerrank,
    hackerrankStatus,
    github,
    githubStatus,
  } = useCodingProfiles();

  const t = translations[language];

  const githubStats = [
    {
      label: t.repositories,
      value: github?.repositories ?? 0,
    },
    {
      label: t.stars,
      value: github?.stars ?? 0,
    },
    {
      label: t.followers,
      value: github?.followers ?? 0,
    },
    {
      label: t.contributions,
      value: github?.contributions ?? "—",
    },
  ];

  return (
    <section
      id="profiles"
      className="mx-auto w-full max-w-6xl border-t border-[var(--border)] px-5 py-10 sm:px-6 md:py-12"
    >
      <div className="mb-6">
        <p className="mb-3 text-xs font-bold tracking-[0.16em] text-blue-500">
          {t.eyebrow}
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
          {t.title}
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-base">
          {t.description}
        </p>
      </div>

      <GitHubOverview
        profile={github}
        status={githubStatus}
        stats={githubStats}
        developerLabel={t.developer}
        loadingLabel={t.loading}
        unavailableLabel={t.unavailable}
        viewGitHubLabel={t.viewGitHub}
        languagesLabel={t.languages}
        repositoryLabel={t.repository}
        contributionSetupLabel={t.contributionSetup}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {codingProfiles
          .filter((profile) => profile.status === "active")
          .map((profile) => {
            const isCodeforces = profile.id === "codeforces";
            const isLeetCode = profile.id === "leetcode";
            const isHackerRank = profile.id === "hackerrank";

            const stats = isCodeforces
              ? [
                  {
                    label: t.currentRating,
                    value:
                      codeforcesStatus === "loading"
                        ? "..."
                        : codeforcesStatus === "error"
                          ? t.error
                          : (codeforces?.rating ?? t.unrated),
                  },
                  {
                    label: t.maxRating,
                    value:
                      codeforcesStatus === "loading"
                        ? "..."
                        : codeforcesStatus === "error"
                          ? "—"
                          : (codeforces?.maxRating ?? "—"),
                  },
                  {
                    label: t.currentRank,
                    value:
                      codeforcesStatus === "loading"
                        ? "..."
                        : codeforcesStatus === "error"
                          ? t.error
                          : (codeforces?.rank ?? t.unrated),
                  },
                  {
                    label: t.bestRank,
                    value:
                      codeforcesStatus === "loading"
                        ? "..."
                        : codeforcesStatus === "error"
                          ? "—"
                          : (codeforces?.maxRank ?? "—"),
                  },
                  {
                    label: t.solvedProblems,
                    value:
                      codeforcesStatus === "loading"
                        ? "..."
                        : codeforcesStatus === "error"
                          ? "—"
                          : (codeforces?.solvedProblems ?? "—"),
                  },
                  {
                    label: t.acceptedSubmissions,
                    value:
                      codeforcesStatus === "loading"
                        ? "..."
                        : codeforcesStatus === "error"
                          ? "—"
                          : (codeforces?.acceptedSubmissions ?? "—"),
                  },
                  {
                    label: t.submissionsChecked,
                    value:
                      codeforcesStatus === "loading"
                        ? "..."
                        : codeforcesStatus === "error"
                          ? "—"
                          : (codeforces?.submissionsChecked ?? "—"),
                  },
                  {
                    label: t.contestsParticipated,
                    value:
                      codeforcesStatus === "loading"
                        ? "..."
                        : codeforcesStatus === "error"
                          ? "—"
                          : (codeforces?.contestsParticipated ?? "—"),
                  },
                ]
              : isLeetCode
                ? [
                    {
                      label: t.solved,
                      value:
                        leetcodeStatus === "loading"
                          ? "..."
                          : leetcodeStatus === "error"
                            ? t.error
                            : (leetcode?.solved.total ?? "—"),
                    },
                    {
                      label: t.contestRating,
                      value:
                        leetcodeStatus === "loading"
                          ? "..."
                          : leetcodeStatus === "error"
                            ? "—"
                            : leetcode?.contest.rating != null
                              ? Math.round(leetcode.contest.rating)
                              : "—",
                    },
                    {
                      label: t.globalRanking,
                      value:
                        leetcodeStatus === "loading"
                          ? "..."
                          : leetcodeStatus === "error"
                            ? "—"
                            : leetcode?.globalRanking
                              ? `#${leetcode.globalRanking.toLocaleString()}`
                              : "—",
                    },
                    {
                      label: t.contests,
                      value:
                        leetcodeStatus === "loading"
                          ? "..."
                          : leetcodeStatus === "error"
                            ? "—"
                            : (leetcode?.contest.attended ?? "—"),
                    },
                    {
                      label: t.activeDays,
                      value:
                        leetcodeStatus === "loading"
                          ? "..."
                          : leetcodeStatus === "error"
                            ? "—"
                            : (leetcode?.activity.activeDays ?? "—"),
                    },
                    {
                      label: t.streak,
                      value:
                        leetcodeStatus === "loading"
                          ? "..."
                          : leetcodeStatus === "error"
                            ? "—"
                            : (leetcode?.activity.currentStreak ?? "—"),
                    },
                    {
                      label:
                        language === "bn"
                          ? "কনটেস্ট গ্লোবাল র‍্যাঙ্ক"
                          : "Contest Global Rank",
                      value:
                        leetcodeStatus === "loading"
                          ? "..."
                          : leetcodeStatus === "error"
                            ? "—"
                            : leetcode?.contest.globalRanking
                              ? `#${leetcode.contest.globalRanking.toLocaleString()}`
                              : "—",
                    },
                  ]
                : isHackerRank
                  ? [
                      {
                        label: t.solved,
                        value:
                          hackerrankStatus === "loading"
                            ? "..."
                            : hackerrankStatus === "error"
                              ? t.error
                              : (hackerrank?.totalSolved ??
                                t.solvedUnavailable),
                      },
                      {
                        label: t.practiceScore,
                        value:
                          hackerrankStatus === "loading"
                            ? "..."
                            : hackerrankStatus === "error"
                              ? "—"
                              : (hackerrank?.practiceScore ?? "—"),
                      },
                      {
                        label: t.reputation,
                        value:
                          hackerrankStatus === "loading"
                            ? "..."
                            : hackerrankStatus === "error"
                              ? "—"
                              : (hackerrank?.reputation ?? "—"),
                      },
                      {
                        label: t.bestTrackRank,
                        value:
                          hackerrankStatus === "loading"
                            ? "..."
                            : hackerrankStatus === "error"
                              ? "—"
                              : hackerrank?.bestTrackRank != null
                                ? `#${hackerrank.bestTrackRank.toLocaleString()}`
                                : "—",
                      },
                      {
                        label: t.contests,
                        value:
                          hackerrankStatus === "loading"
                            ? "..."
                            : hackerrankStatus === "error"
                              ? "—"
                              : (hackerrank?.contestParticipations ?? "—"),
                      },
                    ]
                  : [];

            return (
              <article
                key={profile.id}
                className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-blue-500/50"
              >
                <ProfileCardHeader
                  initial={profile.initial}
                  statusLabel={
                    isCodeforces
                      ? codeforcesStatus === "loading"
                        ? t.loading
                        : codeforcesStatus === "error"
                          ? t.unavailable
                          : t.live
                      : isLeetCode
                        ? leetcodeStatus === "loading"
                          ? t.loading
                          : leetcodeStatus === "error"
                            ? t.unavailable
                            : t.live
                        : isHackerRank
                          ? hackerrankStatus === "loading"
                            ? t.loading
                            : hackerrankStatus === "error"
                              ? t.unavailable
                              : t.live
                          : t.online
                  }
                />

                <h3 className="text-lg font-semibold text-[var(--text)]">
                  {profile.name}
                </h3>

                <p className="mt-1 text-xs text-[var(--muted)]">
                  {profile.category[language]}
                </p>

                <div className="mt-5 border-t border-[var(--border)] pt-4">
                  <p className="text-xs text-[var(--muted)]">{t.username}</p>

                  <p className="mt-1 break-all text-sm font-medium text-[var(--text)]">
                    {profile.username}
                  </p>
                </div>

                <ProfileStatGrid stats={stats} />

                {isLeetCode && leetcodeStatus === "success" && leetcode && (
                  <div className="mt-4 border-t border-[var(--border)] pt-4">
                    <h4 className="text-xs font-semibold text-[var(--text)]">
                      {t.solved}
                    </h4>

                    <DifficultyBreakdown
                      solved={leetcode.solved}
                      labels={{
                        easy: t.easy,
                        medium: t.medium,
                        hard: t.hard,
                      }}
                      accepted={leetcode.acceptedSubmissions}
                      totalSubmissions={leetcode.totalSubmissions}
                      acceptedLabel={t.accepted}
                      totalSubmissionsLabel={t.totalSubmissions}
                    />

                    <div className="mt-4 border-t border-[var(--border)] pt-3">
                      <h4 className="text-xs font-semibold text-[var(--text)]">
                        {t.contestHistory}
                      </h4>

                      {leetcode.contestHistory.length ? (
                        <div className="mt-2 space-y-2">
                          {leetcode.contestHistory
                            .slice(-3)
                            .reverse()
                            .map((contest) => (
                              <div
                                key={`${contest.startTime}-${contest.title}`}
                                className="flex items-center justify-between gap-3 text-xs"
                              >
                                <span className="min-w-0 truncate text-[var(--muted)]">
                                  {contest.title}
                                </span>

                                <span className="shrink-0 font-semibold tabular-nums text-[var(--text)]">
                                  {Math.round(contest.rating).toLocaleString()}
                                </span>
                              </div>
                            ))}
                        </div>
                      ) : (
                        <p className="mt-2 text-xs text-[var(--muted)]">
                          {t.noContest}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {isHackerRank &&
                  hackerrankStatus === "success" &&
                  hackerrank && (
                    <div className="mt-4 border-t border-[var(--border)] pt-4">
                      <h4 className="text-xs font-semibold text-[var(--text)]">
                        {t.badges}
                      </h4>

                      <BadgeList
                        badges={hackerrank.badges}
                        emptyLabel={t.noBadges}
                      />
                    </div>
                  )}

                {isCodeforces &&
                  codeforcesStatus === "success" &&
                  codeforces && (
                    <RatingHistory
                      history={codeforces.ratingHistory}
                      title={t.ratingHistory}
                      countLabel={
                        language === "bn"
                          ? "টি Rated Contest"
                          : "recent rated contests"
                      }
                      submissionsNote={t.submissionsNote}
                    />
                  )}

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-blue-500 transition-colors hover:text-blue-400"
                >
                  {t.viewProfile}
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            );
          })}
      </div>
    </section>
  );
}
