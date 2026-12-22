import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy | Quotes Life Insurance",
  description:
    "How DCW Financial Inc. collects, uses and protects your personal information when you request a life insurance quote.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
