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

/** Generic page metadata with a self-referencing canonical (avoids inheriting the homepage canonical). */
export function pageMetadata({
  path,
  title,
  description,
  keywords,
  ogTitle,
  ogAlt,
  noindex,
}: {
  path: string; // "/about" (no trailing slash; "" for home)
  title: string;
  description: string;
  keywords?: string[];
  ogTitle?: string;
  ogAlt?: string;
  noindex?: boolean;
}): Metadata {
  const url = `${SITE}${path}${path ? "/" : ""}`;
  return {
    title,
    description,
    ...(keywords ? { keywords: keywords.join(", ") } : {}),
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "website",
      locale: "en_CA",
      alternateLocale: "fr_CA",
      url,
      siteName: "Quotes Life Insurance",
      title: ogTitle ?? title,
      description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: ogAlt ?? title }],
    },
    twitter: { card: "summary_large_image", title: ogTitle ?? title, description, images: [`${SITE}/og-image.png`] },
  };
}
