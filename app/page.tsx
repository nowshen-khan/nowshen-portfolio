"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { content } from "@/data/content";
import { experience } from "@/data/experience";
// import { education } from "@/data/education";
import { skills } from "@/data/skills";
import { achievements } from "@/data/achievements";
import { projects } from "@/data/projects";

import type { Language, Theme } from "@/types/portfolio";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
// import Education from "@/components/sections/Education";
import Achievements from "@/components/sections/Achievements";
import CodingProfiles from "@/components/sections/CodingProfiles";

const THEME_STORAGE_KEY = "portfolio-theme";
const THEME_CHANGE_EVENT = "portfolio-theme-change";

// Theme subscription
function subscribeToTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

// Read saved theme on the client
function getThemeSnapshot(): Theme {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
  } catch {
    // Fall back to the current document theme.
  }

  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

// Keep server and initial client render identical
function getServerThemeSnapshot(): Theme {
  return "dark";
}

// Current year: client-only snapshot
function subscribeToYear() {
  return () => {};
}

function getCurrentYear(): number {
  return new Date().getFullYear();
}

function getServerYear(): number | null {
  return null;
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");

  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const currentYear = useSyncExternalStore(
    subscribeToYear,
    getCurrentYear,
    getServerYear,
  );

  // Sync theme with the document
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Sync language with the document
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Handle theme changes and persistence
  function handleThemeChange() {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Theme still applies to the current document.
    }

    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  const t = content[language];

  return (
    <main className="site-shell">
      <Header
        language={language}
        theme={theme}
        nav={t.nav}
        onLanguageChange={() =>
          setLanguage((current) => (current === "en" ? "bn" : "en"))
        }
        onThemeChange={handleThemeChange}
      />

      <Hero
        greeting={t.greeting}
        name={t.name}
        role={t.role}
        intro={t.intro}
        projectsButton={t.projectsButton}
        contactButton={t.contactButton}
        location={t.location}
      />

      <About title={t.aboutTitle} description={t.aboutText} />

      <Experience title={t.experienceTitle} items={experience[language]} />

      <Skills title={t.skillsTitle} items={skills[language]} />

      <Projects title={t.projectsTitle} items={projects[language]} />

      <CodingProfiles language={language} />

      {/* Education section intentionally hidden */}
      {/* <Education title={t.educationTitle} items={education[language]} /> */}

      <Achievements
        title={t.achievementsTitle}
        items={achievements[language]}
      />

      <Contact
        title={t.contactTitle}
        description={t.contactText}
        emailLabel={t.email}
      />

      <Footer currentYear={currentYear} footer={t.footer} />
    </main>
  );
}
