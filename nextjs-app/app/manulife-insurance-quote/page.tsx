import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import PartnersSection from "@/components/home/PartnersSection";
import AboutSection from "@/components/home/AboutSection";
import GoogleReviewsSection from "@/components/home/GoogleReviewsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import BlogSection from "@/components/home/BlogSection";
import CtaSection from "@/components/home/CtaSection";
import CarrierJsonLd from "@/components/CarrierJsonLd";
import { ExpertAdvisorsSection, ManulifeInfoSection } from "./ClientSections";
import ManulifeIntro from "./ManulifeIntroSection";
import ManulifeFAQ from "./ManulifeFAQ";

export const metadata: Metadata = {
  title: "Manulife Life Insurance Quotes Canada | Compare & Save",
  description:
    "Compare Manulife life insurance quotes with 20+ Canadian carriers: term, whole life and universal life. Free advice from AMF-licensed brokers.",
  keywords:
    "Manulife life insurance Canada, Manulife insurance quote, Manulife term life insurance, Manulife whole life insurance, Manulife insurance broker, Manulife insurance Montreal, Manulife insurance Quebec, compare Manulife insurance, Manulife insurance rates, Manulife insurance review, Manulife broker Canada, assurance vie Manuvie, Manuvie assurance vie Québec, courtier Manuvie Montréal",
  alternates: { canonical: "https://quotes-lifeinsurance.com/manulife-insurance-quote/" },
  openGraph: {
    type: "website", locale: "en_CA", alternateLocale: "fr_CA",
    url: "https://quotes-lifeinsurance.com/manulife-insurance-quote/",
    siteName: "Quotes Life Insurance",
    title: "Manulife Life Insurance Canada | Compare & Get a Free Quote",
    description: "DCW Financial Inc. compares Manulife with 20+ Canadian carriers to find your best rate. Free quotes, no fees. AMF Licensed.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Manulife Life Insurance — DCW Financial Inc." }],
  },
};

export default function ManulifePage() {
  return (
    <>
      <CarrierJsonLd slug="manulife-insurance-quote" carrier="Manulife" description={metadata.description as string} />
      <Header />
      <main>
        {/* 1. Hero with Manulife logo */}
        <HeroSection
          overrideH1a="Manulife Life Insurance"
          overrideH1b="Compare & Get Your Free Quote"
          overrideSub="Manulife Life Insurance is one of Canada's largest life insurance providers — offering term, whole life, universal life, and the Manulife Vitality wellness program. As independent advisors we compare Manulife with 20+ Canadian carriers to find what's genuinely right for you. Our advice is always"
          overrideH1aFr="Assurance vie Manuvie"
          overrideH1bFr="Comparez et obtenez votre soumission gratuite"
          overrideSubFr="L'assurance vie Manuvie est l'un des plus importants assureurs au Canada — offrant l'assurance temporaire, vie entière, vie universelle et le programme Vitalité Manuvie. En tant que conseillers indépendants, nous comparons Manuvie à plus de 20 assureurs canadiens. Nos conseils sont toujours"
          carrierLogo="/company/manulife.png"
          carrierName="Manulife"
          formTypes={["term", "whole", "universal", "permanent", "not-sure"]}
        />
        {/* 2. Small intro about Manulife */}
        <ManulifeIntro />
        {/* 3. Meet the expert advisors */}
        <ExpertAdvisorsSection carrier="manulife" />
        {/* 4. Full Manulife deep-dive */}
        <ManulifeInfoSection />
        <ManulifeFAQ />
        {/* 5. Rest of page */}
        <PartnersSection />
        <AboutSection />
        <GoogleReviewsSection />
        <TestimonialsSection />
        <BlogSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
