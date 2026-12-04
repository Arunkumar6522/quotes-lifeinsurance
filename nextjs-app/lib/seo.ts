import type { Metadata } from "next";

const SITE = "https://quotes-lifeinsurance.com";

/** Shared metadata builder for service landing pages (canonical, OG, Twitter, keywords). */
export function serviceMetadata({
  slug,
  title,
  description,
  keywords,
  ogTitle,
  ogAlt,
}: {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  ogTitle?: string;
  ogAlt: string;
}): Metadata {
  const url = `${SITE}/services/${slug}`;
  return {
    title,
    description,
    keywords: keywords.join(", "),
    alternates: { canonical: url, languages: { "en-CA": url, "fr-CA": url } },
    openGraph: {
      type: "website",
      locale: "en_CA",
      alternateLocale: "fr_CA",
      url,
      siteName: "Quotes Life Insurance",
      title: ogTitle ?? title,
      description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description,
      images: [`${SITE}/og-image.png`],
    },
  };
}
