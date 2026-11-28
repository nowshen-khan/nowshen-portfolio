"use client";

import { useEffect, useState } from "react";

import { content } from "@/data/content";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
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
import Education from "@/components/sections/Education";
import Achievements from "@/components/sections/Achievements";
import CompetitiveProfiles from "@/components/sections/CompetitiveProfiles";

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark";

    const savedTheme = localStorage.getItem("portfolio-theme");

    return savedTheme === " light" ? "light" : "dark";
  });

  const currentYear = 2027;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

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
        onThemeChange={() =>
          setTheme((current) => (current === "dark" ? "light" : "dark"))
        }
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

      <CompetitiveProfiles language={language} />

      <Education title={t.educationTitle} items={education[language]} />

      <Achievements
        title={t.achievementsTitle}
        items={achievements[language]}
      />

      <Contact
        title={t.contactTitle}
        description={t.contactText}
        emailLabel={t.email}
        emailAddress="contact@nowshen.com"
      />

      <Footer currentYear={currentYear} footer={t.footer} />
    </main>
  );
}
