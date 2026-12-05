import type { ProjectItem, LocalizedData } from "@/types/portfolio";

export const projects: LocalizedData<ProjectItem> = {
  en: [
    {
      name: "Elaph Enterprise – Apparel Sourcing Website",
      type: "Web Development",
      description:
        "Designed, developed, and deployed a modern, bilingual corporate website for Elaph Enterprise, an apparel sourcing and garment accessories business based in Dhaka, Bangladesh.",
      tags: ["Next.js", "TypeScript", " Tailwind CSS"],
      link: "https://elaph-enterprise.vercel.app/",
      linkText: "View website",
    },
    {
      name: "Stock Allocation",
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
      name: "Product Catalog",
      type: "Web Development",
      description:
        "Browse products and explore their details, colors, sizes, and product codes.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Mongodb", "Supabase"],
      link: "https://rcatalog.vercel.app/",
      linkText: "Visit website",
    },
    {
      name: "Matrix Calculator",
      type: "Web Development",
      description:
        "A responsive Matrix Calculator built with Next.js and Tailwind CSS, offering essential matrix operations with a clean, interactive UI for students, engineers, and math enthusiasts.",
      tags: ["Next.js", "Tailwind CSS"],
      link: "https://nowshen-khan.github.io/matrix-calculator/",
      linkText: "Visit website",
    },
    {
      name: "Blog Platform",
      type: "Web Development",
      description:
        "A personal tech blog where I share my thoughts, experiments, and learnings about web development, coding, and modern technologies. Built with Next.js and Tailwind CSS.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "BetterAuth"],
      link: "https://blog.nowshen.com/",
      linkText: "Visit website",
    },
    {
      name: "Inventory Management App",
      type: "Web Development",
      description: "Smart inventory tracking for growing businesses.",
      tags: ["React", "Tailwind CSS", "Express", "Mongoose", "MongoDB"],
      link: "https://nowshen-kanban.vercel.app/",
      linkText: "Visit website",
    },
  ],

  bn: [
    {
      name: "Elaph Enterprise – Apparel Sourcing Website",
      type: "ওয়েব ডেভেলপমেন্ট",
      description:
        "ঢাকা, বাংলাদেশ-ভিত্তিক পোশাক সোর্সিং ও গার্মেন্টস অ্যাক্সেসরিজ ব্যবসা প্রতিষ্ঠান ‘এলাফ এন্টারপ্রাইজ’ (Elaph Enterprise)-এর জন্য একটি আধুনিক, দ্বিভাষিক করপোরেট ওয়েবসাইট ডিজাইন, তৈরি ও চালু করা হয়েছে।",
      tags: ["Next.js", "TypeScript", " Tailwind CSS"],
      link: "https://elaph-enterprise.vercel.app/",
      linkText: "View website",
    },
    {
      name: "Stock Allocation",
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
      name: "Product Catalog",
      type: "ওয়েব ডেভেলপমেন্ট",
      description:
        "পণ্যগুলো ব্রাউজ করুন এবং সেগুলোর বিস্তারিত তথ্য, রঙ, আকার ও প্রোডাক্ট কোডগুলো দেখুন।",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Mongodb", "Supabase"],
      link: "https://rcatalog.vercel.app/",
      linkText: "Visit website",
    },
    {
      name: "Matrix Calculator",
      type: "ওয়েব ডেভেলপমেন্ট",
      description:
        "Next.js এবং Tailwind CSS দিয়ে তৈরি একটি রেসপন্সিভ ম্যাট্রিক্স ক্যালকুলেটর, যা শিক্ষার্থী, প্রকৌশলী এবং গণিতপ্রেমীদের জন্য একটি পরিচ্ছন্ন ও ইন্টারঅ্যাক্টিভ ইউজার ইন্টারফেসের মাধ্যমে প্রয়োজনীয় ম্যাট্রিক্স অপারেশনগুলো করার সুবিধা দেয়।",
      tags: ["Next.js", "Tailwind CSS"],
      link: "https://nowshen-khan.github.io/matrix-calculator/",
      linkText: "Visit website",
    },
    {
      name: "Blog Platform",
      type: "ওয়েব ডেভেলপমেন্ট",
      description:
        "একটি ব্যক্তিগত প্রযুক্তি ব্লগ, যেখানে আমি ওয়েব ডেভেলপমেন্ট, কোডিং এবং আধুনিক প্রযুক্তি বিষয়ক আমার চিন্তাভাবনা, পরীক্ষা-নিরীক্ষা ও শেখা বিষয়গুলো শেয়ার করি। এটি Next.js এবং Tailwind CSS ব্যবহার করে তৈরি করা হয়েছে।",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "BetterAuth"],
      link: "https://blog.nowshen.com/",
      linkText: "Visit website",
    },
    {
      name: "Inventory Management App",
      type: "ওয়েব ডেভেলপমেন্ট",
      description: "ক্রমবর্ধমান ব্যবসার জন্য স্মার্ট ইনভেন্টরি ট্র্যাকিং।",
      tags: ["React", "Tailwind CSS", "Express", "Mongoose", "MongoDB"],
      link: "https://nowshen-kanban.vercel.app/",
      linkText: "Visit website",
    },
  ],
};
