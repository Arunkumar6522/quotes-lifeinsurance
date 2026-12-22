import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Us | Free Life Insurance Quote in Montreal & Canada",
  description:
    "Contact Quotes Life Insurance by phone, email or form. Montreal office. Free advice and quotes from 20+ Canadian insurers, in English or French.",
  keywords: ["contact life insurance broker Montreal", "life insurance quote Montreal", "courtier assurance vie Montréal"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
