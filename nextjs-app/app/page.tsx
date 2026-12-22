import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import FaqAccordion from "@/components/FaqAccordion";
import FaqJsonLd from "@/components/FaqJsonLd";
import { HOME_FAQS } from "@/lib/homeFaq";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import PartnersSection from "@/components/home/PartnersSection";
import AboutSection from "@/components/home/AboutSection";
import GoogleReviewsSection from "@/components/home/GoogleReviewsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import BlogSection from "@/components/home/BlogSection";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = pageMetadata({
  path: "",
  title: "Life Insurance Quotes Canada | Compare 20+ Insurers — Free",
  description:
    "Compare life insurance quotes in Canada: term, whole life, universal life, critical illness and disability. AMF-licensed brokers in Montreal. Free advice.",
  keywords: [
    "life insurance Canada", "life insurance quotes Canada", "compare life insurance Canada", "term life insurance Canada",
    "whole life insurance Canada", "universal life insurance Canada", "critical illness insurance Canada", "life insurance broker Montreal",
    "assurance vie Québec", "soumission assurance vie Québec", "courtier assurance vie Montréal",
  ],
});

const HOME_FAQS_FR = [
  { q: "Combien coûte l'assurance vie au Canada ?", a: "Le coût dépend de l'âge, de la santé et du montant de couverture. Une personne de 30 ans en bonne santé peut obtenir 500 000 $ d'assurance temporaire à partir d'environ 25 à 40 $ par mois. Nous comparons plus de 20 assureurs pour trouver le meilleur tarif." },
  { q: "Quelle est la meilleure assurance vie au Canada ?", a: "Cela dépend de vos besoins et de votre budget. Manuvie, Desjardins, Foresters, iA Groupe financier, Empire Vie et Canada Protection Plan comptent parmi les assureurs que nous comparons pour vous." },
  { q: "Les conseils en assurance vie sont-ils gratuits au Canada ?", a: "Oui. Passer par un courtier indépendant comme DCW Financial Inc. est 100 % gratuit : nous sommes rémunérés par l'assureur seulement si vous souscrivez une police." },
  { q: "Ai-je besoin d'une assurance vie au Canada ?", a: "Si quelqu'un dépend de votre revenu (conjoint, enfants, associé), l'assurance vie est essentielle : elle remplace votre revenu, rembourse les dettes et couvre les frais finaux." },
  { q: "Qu'est-ce que l'assurance vie temporaire au Canada ?", a: "L'assurance temporaire couvre une période déterminée (10, 20 ou 30 ans). C'est la forme d'assurance vie la plus abordable et elle convient à la protection d'une famille ou d'une hypothèque." },
];

export default function HomePage() {
  return (
    <>
      <FaqJsonLd faqs={HOME_FAQS} />
      <Header />
      <main>
        <HeroSection />
        <PartnersSection />
        <AboutSection />
        <GoogleReviewsSection />
        <TestimonialsSection />
        <FaqAccordion faqs={HOME_FAQS} faqsFr={HOME_FAQS_FR} heading="Life insurance in Canada: your questions answered" headingFr="Assurance vie au Canada : vos questions" background="var(--bg-soft)" />
        <BlogSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
