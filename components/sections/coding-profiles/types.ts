import type { Language } from "@/types/portfolio";

export interface ProfileSectionProps {
  language: Language;
}

export interface CodeforcesProfile {
  handle: string;
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
  solvedProblems: number;
  acceptedSubmissions: number;
  submissionsChecked: number;
  contestsParticipated: number;
  ratingHistory: Array<{
    contestName: string;
    oldRating: number;
    newRating: number;
    ratingUpdateTimeSeconds: number;
  }>;
}

export interface CodeforcesApiResponse {
  success: boolean;
  profile?: CodeforcesProfile;
  message?: string;
}
export interface LeetCodeProfile {
  username: string;
  globalRanking: number | null;
  solved: { total: number; easy: number; medium: number; hard: number };
  acceptedSubmissions: number;
  totalSubmissions: number;
  contest: {
    rating: number | null;
    globalRanking: number | null;
    attended: number;
    topPercentage: number | null;
  };
  activity: { activeDays: number; currentStreak: number };
  contestHistory: Array<{
    title: string;
    rating: number;
    ranking: number;
    startTime: number;
  }>;
}
export interface LeetCodeApiResponse {
  success: boolean;
  profile?: LeetCodeProfile;
  message?: string;
}
export interface HackerRankProfile {
  username: string;
  reputation: number | null;
  totalSolved: number | null;
  practiceScore: number | null;
  bestTrackRank: number | null;
  contestParticipations: number | null;
  badges: Array<{
    name: string;
    stars: number | null;
    level: string | null;
    solved: number | null;
  }>;
}
export interface HackerRankApiResponse {
  success: boolean;
  profile?: HackerRankProfile;
  message?: string;
}
export interface GitHubProfile {
  username: string;
  profileUrl: string;
  avatarUrl: string;
  repositories: number;
  stars: number;
  followers: number;
  languages: Array<{ name: string; repositories: number }>;
  contributions: number | null;
}
export interface GitHubApiResponse {
  success: boolean;
  profile?: GitHubProfile;
  message?: string;
}

export type ApiStatus = "loading" | "success" | "error";

