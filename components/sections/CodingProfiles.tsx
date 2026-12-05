"use client";

import { useEffect, useState } from "react";

import { codingProfiles } from "@/data/coding-profiles";
import type { Language } from "@/types/portfolio";

interface ProfileSectionProps {
  language: Language;
}

interface CodeforcesProfile {
  handle: string;
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
}

interface CodeforcesApiResponse {
  success: boolean;
  profile?: CodeforcesProfile;
  message?: string;
}
interface GitHubProfile {
  username: string;
  profileUrl: string;
  avatarUrl: string;
  repositories: number;
  stars: number;
  followers: number;
  languages: Array<{ name: string; repositories: number }>;
  contributions: number | null;
}
interface GitHubApiResponse {
  success: boolean;
  profile?: GitHubProfile;
  message?: string;
}

type ApiStatus = "loading" | "success" | "error";

const translations = {
  en: {
    eyebrow: "05 / CODING PROFILES",
    title: "Coding Profiles",
    description:
      "Explore my software development work, programming profiles and problem-solving activities.",
    developer: "Developer Profile",
    repositories: "Repositories",
    stars: "Stars",
    followers: "Followers",
    contributions: "Contributions (last year)",
    languages: "Top languages",
    repository: "repositories",
    contributionSetup: "Add GITHUB_TOKEN to enable contribution statistics.",
    viewGitHub: "View GitHub profile",
    loading: "Loading stats...",
    unavailable: "Stats unavailable",
    live: "Live profile",
    online: "Online profile",
    username: "Username / ID",
    currentRating: "Current Rating",
    maxRating: "Max Rating",
    currentRank: "Current Rank",
    bestRank: "Best Rank",
    viewProfile: "View Profile",
    unrated: "Unrated",
    error: "Unavailable",
  },
  bn: {
    eyebrow: "০৫ / কোডিং প্রোফাইল",
    title: "কোডিং প্রোফাইল",
    description:
      "আমার সফটওয়্যার ডেভেলপমেন্টের কাজ, প্রোগ্রামিং প্রোফাইল এবং সমস্যা সমাধানের কার্যক্রম দেখুন।",
    developer: "ডেভেলপার প্রোফাইল",
    repositories: "রিপোজিটরি",
    stars: "স্টার",
    followers: "ফলোয়ার",
    contributions: "গত বছরের কন্ট্রিবিউশন",
    languages: "প্রধান প্রোগ্রামিং ভাষা",
    repository: "টি রিপোজিটরি",
    contributionSetup: "কন্ট্রিবিউশন দেখাতে GITHUB_TOKEN যোগ করুন।",
    viewGitHub: "GitHub প্রোফাইল দেখুন",
    loading: "তথ্য লোড হচ্ছে...",
    unavailable: "তথ্য পাওয়া যাচ্ছে না",
    live: "লাইভ প্রোফাইল",
    online: "অনলাইন প্রোফাইল",
    username: "ইউজারনেম / আইডি",
    currentRating: "বর্তমান রেটিং",
    maxRating: "সর্বোচ্চ রেটিং",
    currentRank: "বর্তমান র‍্যাঙ্ক",
    bestRank: "সেরা র‍্যাঙ্ক",
    viewProfile: "প্রোফাইল দেখুন",
    unrated: "রেটিং নেই",
    error: "তথ্য পাওয়া যায়নি",
  },
};

export default function CodingProfiles({ language }: ProfileSectionProps) {
  const [codeforces, setCodeforces] = useState<CodeforcesProfile | null>(null);
  const [codeforcesStatus, setCodeforcesStatus] =
    useState<ApiStatus>("loading");
  const [github, setGithub] = useState<GitHubProfile | null>(null);
  const [githubStatus, setGithubStatus] = useState<ApiStatus>("loading");

  const t = translations[language];

  useEffect(() => {
    const controller = new AbortController();

    async function loadCodeforces() {
      try {
        const response = await fetch("/api/profiles/codeforces", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Codeforces profile unavailable");
        }

        const data = (await response.json()) as CodeforcesApiResponse;

        if (!data.success || !data.profile) {
          throw new Error(data.message || "Invalid profile response");
        }

        setCodeforces(data.profile);
        setCodeforcesStatus("success");
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Codeforces API:", error);
          setCodeforcesStatus("error");
        }
      }
    }
    async function loadGitHub() {
      try {
        const response = await fetch("/api/profiles/github", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("GitHub profile unavailable");
        const data = (await response.json()) as GitHubApiResponse;
        if (!data.success || !data.profile)
          throw new Error(data.message || "Invalid GitHub response");
        setGithub(data.profile);
        setGithubStatus("success");
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("GitHub profile:", error);
          setGithubStatus("error");
        }
      }
    }
    void loadCodeforces();
    void loadGitHub();

    return () => controller.abort();
  }, []);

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
