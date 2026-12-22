import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/thank-you",
  title: "Thank You | Quotes Life Insurance",
  description:
    "Thanks for your request. A licensed advisor will contact you shortly.",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
