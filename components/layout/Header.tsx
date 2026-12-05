"use client";

import { useEffect, useRef, useState } from "react";
import type { Language, Theme } from "@/types/portfolio";

// Choose: "always" or "smart"
const HEADER_BEHAVIOR: "always" | "smart" = "always";

interface HeaderProps {
  language: Language;
  theme: Theme;
  nav: string[];
  onLanguageChange: () => void;
  onThemeChange: () => void;
}

const navIds = [
  "about",
  "experience",
  "skills",
  "projects",
  "profiles",
  // "education",
  "achievements",
  "contact",
];

export default function Header({
  language,
  theme,
  nav,
  onLanguageChange,
  onThemeChange,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [activeSection, setActiveSection] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavigationRef = useRef<HTMLDivElement>(null);

  // Smart sticky behavior
  useEffect(() => {
    if (HEADER_BEHAVIOR === "always") return;

    let previousScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - previousScrollY;

      if (menuOpen || currentScrollY < 80 || difference < -6) {
        setVisible(true);
      } else if (difference > 8) {
        setVisible(false);
      }

      previousScrollY = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  // Detect active section
  useEffect(() => {
    const sections = navIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.2, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Close menu on outside click
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Move keyboard focus into the mobile menu when it opens.
  useEffect(() => {
    if (!menuOpen) return;

    const firstLink =
      mobileNavigationRef.current?.querySelector<HTMLAnchorElement>(
        "nav a[href]",
      );
    firstLink?.focus();
  }, [menuOpen]);

  // Escape closes the menu and returns focus to its trigger.
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !menuOpen) return;

      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`site-header sticky top-0 z-50 bg-[var(--bg)] transition-transform duration-300 ${
        HEADER_BEHAVIOR === "smart" && !visible
          ? "-translate-y-full"
          : "translate-y-0"
      }`}
    >
      <a className="brand" href="#home" aria-label="Home">
        NOWSHEN<span>.</span>
      </a>

      {/* Desktop Navigation */}
      <nav
        className="desktop-nav !hidden md:!flex"
        aria-label="Main navigation"
      >
        {nav.map((item, index) => (
          <a
            key={navIds[index]}
            href={`#${navIds[index]}`}
            aria-current={
              activeSection === navIds[index] ? "location" : undefined
            }
          >
            {item}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button
          className="header-control"
          onClick={onLanguageChange}
          aria-label="Change language"
        >
          {language === "en" ? "বাংলা" : "English"}
        </button>

        <button
          className="theme-toggle"
          onClick={onThemeChange}
          aria-label="Toggle color theme"
          title="Toggle theme"
        >
          {theme === "dark" ? "☀" : "☾"}
        </button>

        {/* Mobile Menu Button */}
        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-lg text-[var(--text)] transition-colors hover:border-blue-500 hover:text-blue-500 md:hidden"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Refined Mobile Dropdown */}
      <div
        ref={mobileNavigationRef}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`absolute left-0 right-0 top-full z-50 origin-top rounded-b-xl border border-t-0 border-[var(--border)] bg-[var(--surface)] p-3 shadow-xl transition-all duration-200 md:hidden ${
          menuOpen
            ? "visible translate-y-0 scale-y-100 opacity-100"
            : "invisible -translate-y-2 scale-y-95 opacity-0 pointer-events-none"
        }`}
      >
        <nav className="grid grid-cols-2 gap-1" aria-label="Mobile navigation">
          {nav.map((item, index) => {
            const isActive = activeSection === navIds[index];

            return (
              <a
                key={navIds[index]}
                href={`#${navIds[index]}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-500/10 text-blue-500"
                    : "text-[var(--text)] hover:bg-[var(--surface-hover)] hover:text-blue-500"
                }`}
              >
                {item}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
