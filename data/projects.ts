import type { ProjectItem, LocalizedData } from "@/types/portfolio";

export const projects: LocalizedData<ProjectItem> = {
  en: [
    {
      name: "RISE Stock Allocation",
      type: "Desktop Automation",
      description:
        "A Windows desktop application for Excel-based stock allocation planning and ERP workflow automation.",
      tags: ["Electron", "JavaScript", "Playwright", "ExcelJS"],
      link: "https://github.com/nowshen-khan/stock-allocation",
      linkText: "View repository",
    },
    {
      name: "Plantasia Website",
      type: "Web Development",
      description:
        "A bilingual website project for a Bangladesh-focused nursery and natural products brand.",
      tags: ["Next.js", "Supabase", "Tailwind CSS"],
      link: "https://plantasia.nowshen.com",
      linkText: "Visit website",
    },
    {
      name: "LifeOS",
      type: "Personal Platform",
      description:
        "An ongoing personal life management platform exploring finance, organization and daily workflows.",
      tags: ["Next.js", "NestJS", "PostgreSQL"],
      link: "",
      linkText: "",
    },
  ],

  bn: [
    {
      name: "RISE Stock Allocation",
      type: "ডেস্কটপ অটোমেশন",
      description:
        "Excel-ভিত্তিক stock allocation planning ও ERP workflow automation-এর জন্য Windows desktop application।",
      tags: ["Electron", "JavaScript", "Playwright", "ExcelJS"],
      link: "https://github.com/nowshen-khan/stock-allocation",
      linkText: "Repository দেখুন",
    },
    {
      name: "Plantasia Website",
      type: "ওয়েব ডেভেলপমেন্ট",
      description:
        "বাংলাদেশের nursery ও natural products brand-এর জন্য bilingual website project।",
      tags: ["Next.js", "Supabase", "Tailwind CSS"],
      link: "https://plantasia.nowshen.com",
      linkText: "Website দেখুন",
    },
    {
      name: "LifeOS",
      type: "ব্যক্তিগত প্ল্যাটফর্ম",
      description:
        "Finance, organization ও daily workflow নিয়ে তৈরি চলমান personal life management platform।",
      tags: ["Next.js", "NestJS", "PostgreSQL"],
      link: "",
      linkText: "",
    },
  ],
};
