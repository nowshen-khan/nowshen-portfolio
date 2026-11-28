# Nowshen Anjuman Khan — Portfolio

A bilingual personal portfolio built with Next.js App Router, TypeScript and Tailwind CSS.

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- pnpm

## Requirements

- Node.js 24 or later
- pnpm 11.9.0

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

```bash
pnpm dev       # Start the development server
pnpm lint      # Run ESLint
pnpm build     # Create a production build
pnpm start     # Start the production server
```

## Environment variables

Set the canonical production URL before deploying:

```env
NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
GOOGLE_SITE_VERIFICATION=your-google-search-console-verification-token
```

`GOOGLE_SITE_VERIFICATION` is optional. Add it only after verifying the site in Google Search Console.

`NEXT_PUBLIC_SITE_URL` must be the exact public origin, including `https://`, without a trailing path. The same value is used for canonical metadata, Open Graph URLs, `robots.txt` and `sitemap.xml`.

## Project structure

```text
app/
  api/
  globals.css
  layout.tsx
  opengraph-image.tsx
  robots.ts
  sitemap.ts
  page.tsx
components/
  layout/
  sections/
data/
i18n/
lib/
  site.ts
public/
  images/
types/
```

## SEO

The project includes:

- Page title and meta description
- Canonical URL
- Open Graph and Twitter card metadata
- Generated Open Graph image
- Person JSON-LD structured data
- `robots.txt`
- XML sitemap

After deployment:

1. Open `/robots.txt` and `/sitemap.xml` on the production domain.
2. Add the production property to Google Search Console.
3. Verify domain ownership.
4. Submit the sitemap URL.
5. Use URL Inspection to request indexing of the homepage.
6. Check the page with Google's Rich Results Test and social sharing preview tools.

Search indexing and ranking are controlled by search engines; metadata and sitemap submission do not guarantee rankings or indexing.

## Deployment

Deploy the repository to Vercel and configure `NEXT_PUBLIC_SITE_URL` in the project's Production environment variables. Add `GOOGLE_SITE_VERIFICATION` after Search Console verification. Redeploy after changing environment variables.
