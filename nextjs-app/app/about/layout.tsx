import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Us | Independent Life Insurance Brokers in Montreal",
  description:
    "Meet DCW Financial Inc., the AMF-licensed independent brokers behind Quotes Life Insurance. We compare 20+ Canadian insurers and our advice is always free.",
  keywords: ["about Quotes Life Insurance", "independent life insurance broker Montreal", "AMF licensed broker Quebec", "DCW Financial Inc", "Experior Financial Group Quebec"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
