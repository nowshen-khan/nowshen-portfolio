"use client";

import { useEffect, useState } from "react";
import type {
  ApiStatus,
  CodeforcesProfile,
  LeetCodeProfile,
  HackerRankProfile,
  GitHubProfile,
  CodeforcesApiResponse,
  LeetCodeApiResponse,
  HackerRankApiResponse,
  GitHubApiResponse,
} from "./types";

export function useCodingProfiles() {
  const [codeforces, setCodeforces] = useState<CodeforcesProfile | null>(null);
  const [codeforcesStatus, setCodeforcesStatus] =
    useState<ApiStatus>("loading");
  const [leetcode, setLeetcode] = useState<LeetCodeProfile | null>(null);
  const [hackerrank, setHackerrank] = useState<HackerRankProfile | null>(null);
  const [hackerrankStatus, setHackerrankStatus] =
    useState<ApiStatus>("loading");
  const [leetcodeStatus, setLeetcodeStatus] = useState<ApiStatus>("loading");
  const [github, setGithub] = useState<GitHubProfile | null>(null);
  const [githubStatus, setGithubStatus] = useState<ApiStatus>("loading");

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
    async function loadLeetCode() {
      try {
        const response = await fetch("/api/profiles/leetcode", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("LeetCode profile unavailable");
        const data = (await response.json()) as LeetCodeApiResponse;
        if (!data.success || !data.profile)
          throw new Error(data.message || "Invalid LeetCode response");
        setLeetcode(data.profile);
        setLeetcodeStatus("success");
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("LeetCode API:", error);
          setLeetcodeStatus("error");
        }
      }
    }
    async function loadHackerRank() {
      try {
        const response = await fetch("/api/profiles/hackerrank", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("HackerRank profile unavailable");
        const data = (await response.json()) as HackerRankApiResponse;
        if (!data.success || !data.profile)
          throw new Error(data.message || "Invalid HackerRank response");
        setHackerrank(data.profile);
        setHackerrankStatus("success");
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("HackerRank API:", error);
          setHackerrankStatus("error");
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
    void loadLeetCode();
    void loadHackerRank();
    void loadGitHub();

    return () => controller.abort();
  }, []);


  return {
    codeforces, codeforcesStatus, leetcode, leetcodeStatus,
    hackerrank, hackerrankStatus, github, githubStatus,
  };
}
