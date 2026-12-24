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
import FaqAccordion from "@/components/FaqAccordion";
import { carrierFaqs } from "@/lib/carrierFaqs";
import { CanadaLifeIntroSection, CanadaLifeAdvisorsSection, CanadaLifeInfoSection } from "./ClientSections";

export const metadata: Metadata = {
  title: "Canada Life Life Insurance Quotes | Compare & Save",
  description:
    "Compare Canada Life life insurance quotes with 20+ Canadian carriers: term, whole life and universal life. Free advice from AMF-licensed brokers.",
  keywords:
    "Canada Life insurance, Canada Life insurance quote, Canada Life life insurance Canada, Canada Life term life insurance, Canada Life whole life insurance, Canada Life universal life insurance, Canada Life critical illness insurance, Canada Life insurance broker, Canada Life insurance Montreal, Canada Life insurance Quebec, compare Canada Life insurance, assurance vie Canada Vie, soumission Canada Vie, courtier Canada Vie Montréal",
  alternates: { canonical: "https://quotes-lifeinsurance.com/canada-life-insurance-quote/" },
  openGraph: {
    type: "website", locale: "en_CA", alternateLocale: "fr_CA",
    url: "https://quotes-lifeinsurance.com/canada-life-insurance-quote/",
    siteName: "Quotes Life Insurance",
    title: "Canada Life Insurance Quotes | Compare & Get a Free Quote",
    description: "DCW Financial Inc. compares Canada Life with 20+ Canadian carriers to find your best rate. Free quotes, no fees. AMF Licensed.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Canada Life Insurance — DCW Financial Inc." }],
  },
};

const FAQS = carrierFaqs("Canada Life", "Canada Vie");

export default function CanadaLifePage() {
  return (
    <>
      <CarrierJsonLd slug="canada-life-insurance-quote" carrier="Canada Life" description={metadata.description as string} faqs={FAQS.en} />
      <Header />
      <main>
        {/* 1. Hero with ivari logo */}
        <HeroSection
          overrideH1a={"Canada Life\nLife Insurance"}
          overrideH1b="Get Your Free Quote"
          overrideSub="Looking for Canada Life life insurance? Canada Life has been protecting Canadian families since 1847, with term, whole life, universal life, critical illness and disability coverage. We compare Canada Life with 20+ carriers to find your best fit. Our advice is always"
          overrideH1aFr="Assurance vie Canada Vie"
          overrideH1bFr="Obtenez votre soumission gratuite"
          overrideSubFr="Canada Vie protège les familles canadiennes depuis 1847, avec l'assurance temporaire, vie entière, vie universelle, maladies graves et invalidité. Nous comparons Canada Vie à plus de 20 assureurs canadiens. Nos conseils sont toujours"
          carrierLogo="/company/canadalife.png"
          carrierName="Canada Life"
        />
        {/* 2. Small intro about Canada Life */}
        <CanadaLifeIntroSection />
        {/* 3. Meet the expert advisors */}
        <CanadaLifeAdvisorsSection />
        {/* 4. Full Canada Life deep-dive */}
        <CanadaLifeInfoSection />
        {/* 5. Rest of page */}
        <FaqAccordion faqs={FAQS.en} faqsFr={FAQS.fr} heading="Canada Life life insurance: common questions" headingFr="Assurance vie Canada Vie : questions fréquentes" background="var(--bg-soft)" />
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
