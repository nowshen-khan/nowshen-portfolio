"use client";

import { codingProfiles } from "@/data/coding-profiles";
import type { ProfileSectionProps } from "./coding-profiles/types";
import { translations } from "./coding-profiles/translations";
import { useCodingProfiles } from "./coding-profiles/useCodingProfiles";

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

  const ratingHistory = codeforces?.ratingHistory ?? [];
  const ratingValues = ratingHistory.flatMap((item) => [
    item.oldRating,
    item.newRating,
  ]);
  const minRating = ratingValues.length ? Math.min(...ratingValues) : 0;
  const maxRating = ratingValues.length ? Math.max(...ratingValues) : 0;
  const ratingRange = Math.max(maxRating - minRating, 1);
  const ratingChartPoints = ratingHistory
    .map((item, index) => {
      const x =
        ratingHistory.length === 1
          ? 50
          : (index / (ratingHistory.length - 1)) * 100;
      const y = 36 - ((item.newRating - minRating) / ratingRange) * 30;
      return `${x},${y}`;
    })
    .join(" ");

  const githubStats = github
    ? [
        { label: t.repositories, value: github.repositories },
        { label: t.stars, value: github.stars },
        { label: t.followers, value: github.followers },
        { label: t.contributions, value: github.contributions ?? "—" },
      ]
    : [];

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

      <article className="mb-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-4">
          {github ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={github.avatarUrl}
              alt={`${github.username} GitHub avatar`}
              width={60}
              height={60}
              loading="lazy"
              className="h-15 w-15 rounded-full border border-[var(--border)]"
            />
          ) : (
            <div className="h-15 w-15 rounded-full border border-[var(--border)] bg-[var(--surface-hover)]" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-500">
              {t.developer}
            </p>
            <h3 className="mt-1 text-xl font-semibold text-[var(--text)]">
              {github?.username ?? "nowshen-khan"}
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {githubStatus === "loading"
                ? t.loading
                : githubStatus === "error"
                  ? t.unavailable
                  : "GitHub · Software Development"}
            </p>
          </div>
          <a
            href="https://github.com/nowshen-khan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:border-blue-500 hover:text-blue-500"
          >
            {t.viewGitHub} <span aria-hidden="true">↗</span>
          </a>
        </div>
        {githubStatus === "success" && github && (
          <>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {githubStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-hover)] p-3"
                >
                  <p className="text-xs text-[var(--muted)]">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums text-[var(--text)]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-[var(--border)] pt-4">
              <h4 className="text-sm font-semibold text-[var(--text)]">
                {t.languages}
              </h4>
              {github.languages.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {github.languages.map((item) => (
                    <span
                      key={item.name}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-hover)] px-3 py-1.5 text-xs text-[var(--text)]"
                    >
                      {item.name} · {item.repositories} {t.repository}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-[var(--muted)]">—</p>
              )}
              {github.contributions === null && (
                <p className="mt-3 text-xs text-[var(--muted)]">
                  {t.contributionSetup}
                </p>
              )}
            </div>
          </>
        )}
      </article>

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
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-hover)] text-sm font-bold text-blue-500">
                    {profile.initial}
                  </span>

                  <span className="text-xs text-[var(--muted)]">
                    {isCodeforces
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
                          : t.online}
                  </span>
                </div>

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

                {stats.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {stats.map((stat) => (
                      <div key={stat.label}>
                        <p className="text-xs text-[var(--muted)]">
                          {stat.label}
                        </p>

                        <p className="mt-1 break-words text-sm font-bold capitalize text-[var(--text)]">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {isLeetCode && leetcodeStatus === "success" && leetcode && (
                  <div className="mt-4 border-t border-[var(--border)] pt-4">
                    <h4 className="text-xs font-semibold text-[var(--text)]">
                      {t.solved}
                    </h4>
                    <div
                      className="mt-3 flex h-2 overflow-hidden rounded-full bg-[var(--surface-hover)]"
                      aria-label={`${leetcode.solved.easy} easy, ${leetcode.solved.medium} medium, ${leetcode.solved.hard} hard problems solved`}
                    >
                      {(["easy", "medium", "hard"] as const).map((level) => {
                        const count = leetcode.solved[level];
                        const width = leetcode.solved.total
                          ? (count / leetcode.solved.total) * 100
                          : 0;
                        return (
                          <span
                            key={level}
                            className={
                              level === "easy"
                                ? "bg-emerald-500"
                                : level === "medium"
                                  ? "bg-amber-500"
                                  : "bg-rose-500"
                            }
                            style={{ width: `${width}%` }}
                          />
                        );
                      })}
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {(["easy", "medium", "hard"] as const).map((level) => (
                        <div
                          key={level}
                          className="rounded-md bg-[var(--surface-hover)] p-2"
                        >
                          <p className="text-[10px] text-[var(--muted)]">
                            {t[level]}
                          </p>
                          <p className="mt-1 text-sm font-bold tabular-nums text-[var(--text)]">
                            {leetcode.solved[level]}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap justify-between gap-2 text-[10px] text-[var(--muted)]">
                      <span>
                        {t.accepted}:{" "}
                        {leetcode.acceptedSubmissions.toLocaleString()}
                      </span>
                      <span>
                        {t.totalSubmissions}:{" "}
                        {leetcode.totalSubmissions.toLocaleString()}
                      </span>
                    </div>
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
                      {hackerrank.badges.length ? (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {hackerrank.badges.slice(0, 8).map((badge) => (
                            <span
                              key={badge.name}
                              className="rounded-md border border-[var(--border)] bg-[var(--surface-hover)] px-2.5 py-2 text-xs text-[var(--text)]"
                            >
                              <span className="block font-medium">
                                {badge.name}
                              </span>
                              <span className="mt-1 block text-[10px] text-[var(--muted)]">
                                {badge.stars != null
                                  ? `${badge.stars} ★`
                                  : (badge.level ?? "Badge")}
                              </span>
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-2 text-xs text-[var(--muted)]">
                          {t.noBadges}
                        </p>
                      )}
                    </div>
                  )}

                {isCodeforces &&
                  codeforcesStatus === "success" &&
                  codeforces && (
                    <div className="mt-4 border-t border-[var(--border)] pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs font-semibold text-[var(--text)]">
                          {t.ratingHistory}
                        </h4>
                        <span className="text-[10px] text-[var(--muted)]">
                          {ratingHistory.length}{" "}
                          {language === "bn"
                            ? "টি Rated Contest"
                            : "recent rated contests"}
                        </span>
                      </div>
                      {ratingHistory.length > 0 ? (
                        <>
                          <svg
                            viewBox="0 0 100 40"
                            role="img"
                            aria-label={t.ratingHistory}
                            className="mt-3 h-16 w-full overflow-visible text-blue-500"
                          >
                            <polyline
                              points={ratingChartPoints}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <div className="mt-2 space-y-2">
                            {ratingHistory
                              .slice(-3)
                              .reverse()
                              .map((item) => (
                                <div
                                  key={`${item.ratingUpdateTimeSeconds}-${item.contestName}`}
                                  className="flex items-center justify-between gap-3 text-xs"
                                >
                                  <span className="min-w-0 truncate text-[var(--muted)]">
                                    {item.contestName}
                                  </span>
                                  <span
                                    className={`shrink-0 font-semibold tabular-nums ${
                                      item.newRating >= item.oldRating
                                        ? "text-emerald-500"
                                        : "text-rose-500"
                                    }`}
                                  >
                                    {item.newRating >= item.oldRating
                                      ? "+"
                                      : ""}
                                    {item.newRating - item.oldRating} ·{" "}
                                    {item.newRating}
                                  </span>
                                </div>
                              ))}
                          </div>
                        </>
                      ) : (
                        <p className="mt-2 text-xs text-[var(--muted)]">—</p>
                      )}
                      <p className="mt-3 text-[10px] leading-4 text-[var(--muted)]">
                        {t.submissionsNote}
                      </p>
                    </div>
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
