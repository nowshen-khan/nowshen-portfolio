export type Language = "en" | "bn";

export type Theme = "dark" | "light";

// Shared localized data structure
export type LocalizedData<T> = Record<Language, T[]>;

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  result?: string;
}

export interface SkillItem {
  title: string;
  items: string[];
}

export interface AchievementItem {
  value: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  name: string;
  type: string;
  description: string;
  tags: string[];
  link: string;
  linkText: string;
}

export interface PortfolioContent {
  nav: string[];
  greeting: string;
  name: string;
  role: string;
  intro: string;
  projectsButton: string;
  contactButton: string;
  location: string;

  aboutTitle: string;
  aboutText: string;

  experienceTitle: string;
  // educationTitle: string;
  skillsTitle: string;
  achievementsTitle: string;
  projectsTitle: string;

  contactTitle: string;
  contactText: string;
  email: string;
  footer: string;
}

export type PortfolioData = Record<Language, PortfolioContent>;
