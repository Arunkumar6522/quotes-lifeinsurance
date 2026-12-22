import { MetadataRoute } from "next";

export const dynamic = "force-static";

const AI_CRAWLERS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot", "cohere-ai", "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // NOTE: /_next/ must stay crawlable — it serves the CSS/JS Google needs to render pages.
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      // Explicitly welcome AI/LLM crawlers so answer engines can read and cite the site.
      { userAgent: AI_CRAWLERS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: "https://quotes-lifeinsurance.com/sitemap.xml",
    host: "https://quotes-lifeinsurance.com",
  };
}
