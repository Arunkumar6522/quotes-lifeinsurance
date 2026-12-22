import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/testimonial",
  title: "Client Reviews & Testimonials | Quotes Life Insurance",
  description:
    "Read what Canadian families say about working with Quotes Life Insurance. Independent, AMF-licensed brokers comparing 20+ insurers for free.",
  keywords: ["life insurance broker reviews Montreal", "Quotes Life Insurance reviews"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
