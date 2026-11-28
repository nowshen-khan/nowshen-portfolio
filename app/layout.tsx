import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { siteName, siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Official portfolio of Nowshen Anjuman Khan, a Warehouse and Inventory Professional specializing in stock allocation, sales and inventory data analysis, operational reporting, and process improvement.";

export const metadata: Metadata = {
  metadataBase: siteUrl,

  title: {
    default: "Nowshen Anjuman Khan | Warehouse, Inventory & Technology",
    template: "%s | Nowshen Anjuman Khan",
  },

  description,

  applicationName: siteName,

  authors: [
    {
      name: siteName,
      url: siteUrl.toString(),
    },
  ],

  creator: siteName,
  publisher: siteName,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: siteUrl.toString(),
    siteName,
    title: "Nowshen Anjuman Khan | Professional Portfolio",
    description,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nowshen Anjuman Khan — Professional Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nowshen Anjuman Khan | Professional Portfolio",
    description,
    images: ["/opengraph-image"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "portfolio",

  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  url: siteUrl.toString(),
  image: new URL("/images/profile.webp", siteUrl).toString(),
  jobTitle: "Warehouse and Inventory Professional",
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gazipur",
    addressCountry: "BD",
  },
  sameAs: [
    "https://github.com/nowshen-khan",
    "https://www.linkedin.com/in/nowshen-khan/",
    "https://codeforces.com/profile/nowshenanjum",
    "https://www.hackerrank.com/profile/nowshen",
    "https://leetcode.com/u/nowshen/",
    "https://judge.beecrowd.com/en/profile/400887",
  ],
  knowsAbout: [
    "Warehouse Operations",
    "Inventory Management",
    "Stock Reconciliation",
    "Stock Allocation",
    "Microsoft Excel",
    "Google Sheets",
    "Process Improvement",
    "JavaScript",
    "TypeScript",
    "Next.js",
    "Automation",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
