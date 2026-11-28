import type { Language } from "@/types/portfolio";

export interface CompetitiveProfile {
  id: string;
  name: string;
  username: string;
  category: Record<Language, string>;
  url: string;
  initial: string;
  status: "active" | "inactive";
}

export const competitiveProfiles: CompetitiveProfile[] = [
  {
    id: "codeforces",
    name: "Codeforces",
    username: "nowshenanjum",
    category: {
      en: "Competitive Programming",
      bn: "প্রতিযোগিতামূলক প্রোগ্রামিং",
    },
    url: "https://codeforces.com/profile/nowshenanjum",
    initial: "CF",
    status: "active",
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    username: "nowshen",
    category: {
      en: "Coding Challenges",
      bn: "কোডিং চ্যালেঞ্জ",
    },
    url: "https://www.hackerrank.com/profile/nowshen",
    initial: "HR",
    status: "active",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    username: "nowshen",
    category: {
      en: "Problem Solving",
      bn: "সমস্যা সমাধান",
    },
    url: "https://leetcode.com/u/nowshen/",
    initial: "LC",
    status: "active",
  },
  {
    id: "beecrowd",
    name: "Beecrowd",
    username: "400887",
    category: {
      en: "Programming Problems",
      bn: "প্রোগ্রামিং সমস্যা",
    },
    url: "https://judge.beecrowd.com/en/profile/400887",
    initial: "BC",
    status: "active",
  },
];
