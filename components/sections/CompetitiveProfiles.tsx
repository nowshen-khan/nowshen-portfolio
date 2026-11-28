"use client";

import { useEffect, useState } from "react";

import { competitiveProfiles } from "@/data/competitive-profiles";
import type { Language } from "@/types/portfolio";

interface CompetitiveProfilesProps {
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

type ApiStatus = "loading" | "success" | "error";

const translations = {
  en: {
    eyebrow: "05 / COMPETITIVE PROFILES",
    title: "Online Coding Profiles",
    description:
      "Explore my programming profiles, problem-solving activities and competitive coding journey.",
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
    eyebrow: "০৫ / প্রোগ্রামিং প্রোফাইল",
    title: "অনলাইন কোডিং প্রোফাইল",
    description:
      "আমার প্রোগ্রামিং প্রোফাইল, সমস্যা সমাধানের কার্যক্রম এবং প্রতিযোগিতামূলক কোডিংয়ের অভিজ্ঞতা দেখুন।",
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

export default function CompetitiveProfiles({
  language,
}: CompetitiveProfilesProps) {
  const [codeforces, setCodeforces] = useState<CodeforcesProfile | null>(null);

  const [apiStatus, setApiStatus] = useState<ApiStatus>("loading");

  const t = translations[language];

  useEffect(() => {
    const controller = new AbortController();

    async function loadProfile() {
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
        setApiStatus("success");
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Codeforces API:", error);
          setApiStatus("error");
        }
      }
    }

    loadProfile();

    return () => controller.abort();
  }, []);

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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {competitiveProfiles
          .filter((profile) => profile.status === "active")
          .map((profile) => {
            const isCodeforces = profile.id === "codeforces";

            const stats = isCodeforces
              ? [
                  {
                    label: t.currentRating,
                    value:
                      apiStatus === "loading"
                        ? "..."
                        : apiStatus === "error"
                          ? t.error
                          : (codeforces?.rating ?? t.unrated),
                  },
                  {
                    label: t.maxRating,
                    value:
                      apiStatus === "loading"
                        ? "..."
                        : apiStatus === "error"
                          ? "—"
                          : (codeforces?.maxRating ?? "—"),
                  },
                  {
                    label: t.currentRank,
                    value:
                      apiStatus === "loading"
                        ? "..."
                        : apiStatus === "error"
                          ? t.error
                          : (codeforces?.rank ?? t.unrated),
                  },
                  {
                    label: t.bestRank,
                    value:
                      apiStatus === "loading"
                        ? "..."
                        : apiStatus === "error"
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
                      ? apiStatus === "loading"
                        ? t.loading
                        : apiStatus === "error"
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
