This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Permanent life service pages (lead-form landing pages)

The whole life, universal life and permanent life pages open with the shared lead-form hero
(the same one used on the Manulife and Foresters pages): form on the right on desktop, directly
under the H1 on mobile.

| Route | File |
|---|---|
| `/services/whole-life` | `app/services/whole-life/page.tsx` |
| `/services/universal-life` | `app/services/universal-life/page.tsx` |
| `/services/permanent-life` | `app/services/permanent-life/page.tsx` |

How it fits together:

- `components/ServicePageLayout.tsx` renders `HeroSection` when `data.leadForm` is `true`
  (set `h1`, `h1b`, `heroSub` and their `...Fr` versions). Other service pages keep the cover hero.
- `components/LeadFormEmbed.tsx` is the shared Leadbot form (EN/FR tokens), used by `HeroSection`.
- `lib/seo.ts` (`serviceMetadata`) builds title, description, keywords, canonical, Open Graph and Twitter tags.
- `components/ServiceJsonLd.tsx` outputs Service, FAQPage and BreadcrumbList JSON-LD in the static HTML.
- Per page, edit `sections` and `faqs` (and the `Fr` versions) for on-page content; FAQ answers feed the FAQPage schema.
- A new service route also needs entries in `app/sitemap.ts`, `components/Header.tsx`, `components/Footer.tsx` and `public/llms.txt`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
