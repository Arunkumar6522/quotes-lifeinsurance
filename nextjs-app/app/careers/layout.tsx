import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/careers",
  title: "Insurance Careers in Montreal | Join Our Team",
  description:
    "Build a career in life insurance with Quotes Life Insurance. We are hiring licensed and aspiring advisors in Montreal and across Canada.",
  keywords: ["insurance careers Montreal", "life insurance agent jobs Canada", "become a life insurance advisor Quebec"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
