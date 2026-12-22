import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blogger";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://quotes-lifeinsurance.com";
  // Bump this date when page content changes. (A fresh `new Date()` on every build tells Google everything changed hourly.)
  const now = new Date("2026-12-22");

  // Blog articles (English + French), so every article is discoverable.
  let articles: MetadataRoute.Sitemap = [];
  try {
    const [en, fr] = await Promise.all([getAllPosts(50, false), getAllPosts(50, true)]);
    articles = [
      ...en.map((p) => ({ url: `${baseUrl}/articles/${p.slug}`, lastModified: new Date(p.rawDate || now), changeFrequency: "monthly" as const, priority: 0.6 })),
      ...fr.map((p) => ({ url: `${baseUrl}/fr/articles/${p.slug}`, lastModified: new Date(p.rawDate || now), changeFrequency: "monthly" as const, priority: 0.5 })),
    ];
  } catch {
    articles = [];
  }

  return [
    { url: baseUrl,                                    lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${baseUrl}/about`,                         lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/contact`,                       lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/careers`,                       lastModified: now, changeFrequency: "weekly",  priority: 0.7 },
    { url: `${baseUrl}/articles`,                      lastModified: now, changeFrequency: "daily",   priority: 0.8 },
    { url: `${baseUrl}/services/term-life`,            lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/whole-life`,           lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/universal-life`,       lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/permanent-life`,      lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/critical-illness`,     lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/disability`,           lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/quote-calculator`,              lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/privacy-policy`,                lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${baseUrl}/terms`,                         lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${baseUrl}/manulife-insurance-quote`,         lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/foresters-life-insurance-quote`,  lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/ivari-life-insurance-quote`,       lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/canada-life-insurance-quote`,      lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/testimonial`,                   lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ...articles,
  ];
}
