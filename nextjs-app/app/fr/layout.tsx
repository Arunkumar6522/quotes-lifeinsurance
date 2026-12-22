import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// /fr only redirects to the homepage with French selected — point search engines at the real page.
export const metadata: Metadata = pageMetadata({
  path: "",
  title: "Assurance vie au Canada | Soumission gratuite — Quotes Life Insurance",
  description: "Comparez les soumissions d'assurance vie de plus de 20 assureurs canadiens. Courtiers indépendants agréés par l'AMF à Montréal. Conseils gratuits.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
