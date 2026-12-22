import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/quote-calculator",
  title: "Life Insurance Quote Calculator Canada | Free Estimate",
  description:
    "Estimate your life insurance cost in Canada in minutes. Compare term, whole life and universal life, then get exact quotes from 20+ insurers. Free and no obligation.",
  keywords: ["life insurance calculator Canada", "term life insurance calculator", "how much life insurance do I need Canada", "life insurance cost estimate"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
