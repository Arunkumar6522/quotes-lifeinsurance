import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: "Terms of Use | Quotes Life Insurance",
  description:
    "Terms of use for the Quotes Life Insurance website operated by DCW Financial Inc.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
