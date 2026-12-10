import ServicePageLayout from "@/components/ServicePageLayout";
import type { Metadata } from "next";
import { serviceMetadata } from "@/lib/seo";
import ServiceJsonLd from "@/components/ServiceJsonLd";

import PartnersSection from "@/components/home/PartnersSection";
import GoogleReviewsSection from "@/components/home/GoogleReviewsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import BlogSection from "@/components/home/BlogSection";
import CtaSection from "@/components/home/CtaSection";
import ServiceTrustSection from "@/components/ServiceTrustSection";

export const metadata: Metadata = serviceMetadata({
  slug: "universal-life",
  title: "Universal Life Insurance Canada | Tax-Sheltered Investment — Free Quotes",
  description:
    "Compare universal life insurance quotes in Canada. Permanent coverage with tax-sheltered investments, flexible premiums and investment account options. Manulife UL, iA Financial and 20+ carriers compared by independent AMF-licensed brokers in Montreal. Free, no obligation.",
  keywords: [
    // Primary
    "universal life insurance Canada", "universal life insurance quotes Canada",
    "universal life insurance quote Canada 2026", "best universal life insurance Canada",
    // Product features (AI tools parse these)
    "tax-sheltered life insurance Canada", "universal life insurance investment Canada",
    "flexible premium life insurance Canada", "universal life insurance cash value Canada",
    "Manulife universal life insurance", "Manulife UL Canada", "universal life insurance investment options Canada",
    // Comparison queries people ask AI
    "universal life vs whole life insurance Canada", "universal life vs term life Canada",
    "is universal life insurance worth it Canada", "universal life insurance pros and cons Canada",
    "how does universal life insurance work Canada", "what is universal life insurance Canada",
    "universal life insurance explained Canada",
    // Business/wealth planning
    "corporate-owned life insurance Canada", "COLI universal life insurance Canada",
    "universal life insurance for business owners Canada", "universal life insurance estate planning Canada",
    "universal life insurance tax benefits Canada", "universal life insurance for high income earners Canada",
    // Local
    "universal life insurance Montreal", "universal life insurance Quebec",
    "universal life insurance broker Montreal", "universal life insurance broker Quebec",
    // French
    "assurance vie universelle Canada", "assurance vie universelle Québec",
    "assurance vie universelle Montréal", "soumission assurance vie universelle",
    "meilleure assurance vie universelle Canada", "assurance vie universelle vs entière",
    "assurance vie universelle investissement", "assurance vie universelle avantages fiscaux",
    "courtier assurance vie universelle Montréal", "assurance vie universelle Manuvie",
  ],
  ogTitle: "Universal Life Insurance Quotes Canada | Free Comparison — DCW Financial",
  ogAlt: "Universal life insurance quotes Canada — DCW Financial Inc. Montreal",
});

const data = {
  title: "Universal Life Insurance",
  titleFr: "Assurance vie universelle",
  leadForm: true,
  formToken: "GLFT-3PFYIDR436CM9R1G1C67DM35GDD",
  h1: "Universal Life Insurance",
  h1Fr: "Assurance vie universelle",
  h1b: "Get Your Free Quote",
  h1bFr: "Obtenez votre soumission gratuite",
  heroSub: "Permanent coverage with flexible premiums and tax-sheltered growth. We compare universal life quotes from 20+ Canadian insurers to find the right fit. Our advice is always",
  heroSubFr: "Une couverture permanente avec primes flexibles et croissance à l'abri de l'impôt. Nous comparons les soumissions vie universelle de plus de 20 assureurs canadiens. Nos conseils sont toujours",
  tagline: "Permanent protection with flexible premiums and tax-sheltered growth.",
  taglineFr: "Protection permanente avec primes flexibles et croissance à l'abri de l'impôt.",
  icon: "📈",
  color: "var(--green)",
  description: "Universal life insurance combines permanent death benefit protection with a tax-advantaged investment account. It offers more flexibility than whole life: you can adjust your premiums and death benefit as your circumstances change.",
  descriptionFr: "L'assurance vie universelle combine une protection permanente avec un compte d'investissement avantageux sur le plan fiscal. Elle offre plus de flexibilité que la vie entière : vous pouvez ajuster vos primes et votre prestation de décès selon vos besoins.",
  highlights: [
    { heading: "Flexible premiums", text: "Unlike whole life, universal life lets you adjust how much you pay and the level of coverage you hold as your financial situation evolves." },
    { heading: "Tax-advantaged investing", text: "The investment account inside your policy grows completely tax-deferred. Choose from guaranteed GICs to equity index funds." },
    { heading: "Permanent coverage", text: "Coverage lasts your entire life as long as sufficient premium is paid. Your beneficiaries generally receive the death benefit tax-free." },
    { heading: "Estate planning tool", text: "Universal life is commonly used to create a tax-free legacy, cover estate taxes, or fund charitable giving." },
  ],
  highlightsFr: [
    { heading: "Primes flexibles", text: "Contrairement à la vie entière, la vie universelle vous permet d'ajuster vos paiements et votre niveau de couverture selon l'évolution de votre situation financière." },
    { heading: "Investissement avantageux sur le plan fiscal", text: "Le compte d'investissement dans votre police croît entièrement à l'abri de l'impôt. Choisissez parmi des CPG garantis ou des fonds indiciels." },
    { heading: "Couverture permanente", text: "La couverture dure toute votre vie tant que la prime suffisante est payée. Vos bénéficiaires reçoivent la prestation en franchise d'impôt." },
    { heading: "Outil de planification successorale", text: "La vie universelle est couramment utilisée pour créer un héritage non imposable ou couvrir les impôts successoraux." },
  ],
  sections: [
    {
      heading: "How universal life insurance works in Canada",
      paragraphs: [
        "Universal life insurance is a type of permanent life insurance that pairs lifetime death benefit protection with a tax-sheltered investment account. Part of each premium pays for the cost of insurance, and the rest is deposited in the account, where you choose how it is invested: guaranteed interest options, or market-linked funds and indexes.",
        "Because you control the premium schedule and the investment mix, universal life insurance is popular with business owners, high-income earners and families planning an estate. Investment growth is not guaranteed on market-linked options, so the right design depends on your goals and risk tolerance.",
      ],
    },
    {
      heading: "Universal life vs. whole life insurance",
      paragraphs: [
        "Both are permanent policies. Whole life gives you fixed premiums and a guaranteed cash value, which suits people who want certainty. Universal life gives you flexibility: adjust premiums, change the death benefit and pick your investments, in exchange for taking on more of the investment risk.",
        "Our AMF-licensed brokers compare universal life insurance quotes and illustrations from 20+ Canadian carriers, stress-test the assumptions, and show you what each option could mean for your coverage and cash value. The advice is always free.",
      ],
    },
  ],
  sectionsFr: [
    {
      heading: "Comment fonctionne l'assurance vie universelle au Canada",
      paragraphs: [
        "L'assurance vie universelle est une assurance vie permanente qui combine une protection viagère à un compte de placement à l'abri de l'impôt. Une partie de chaque prime sert à payer le coût de l'assurance et le reste est déposé dans le compte, où vous choisissez les placements : options à intérêt garanti, fonds ou indices liés au marché.",
        "Comme vous contrôlez le calendrier des primes et la répartition des placements, la vie universelle est populaire auprès des propriétaires d'entreprise, des personnes à revenus élevés et des familles qui planifient leur succession. Le rendement des options liées au marché n'est pas garanti ; la bonne stratégie dépend de vos objectifs et de votre tolérance au risque.",
      ],
    },
    {
      heading: "Assurance vie universelle ou vie entière ?",
      paragraphs: [
        "Les deux sont des polices permanentes. La vie entière offre des primes fixes et une valeur de rachat garantie, pour ceux qui recherchent la certitude. La vie universelle offre de la flexibilité : ajuster les primes, modifier la prestation de décès et choisir vos placements, en contrepartie d'un risque de placement plus élevé.",
        "Nos courtiers titulaires d'un permis de l'AMF comparent les soumissions et illustrations de plus de 20 assureurs canadiens, vérifient les hypothèses et vous montrent ce que chaque option peut représenter pour votre couverture. Nos conseils sont toujours gratuits.",
      ],
    },
  ],
  bestFor: [
    "High-income earners seeking tax-advantaged investing",
    "Business owners for corporate-owned insurance strategies",
    "Those who have maxed out RRSP and TFSA room",
    "People wanting permanent coverage with investment flexibility",
    "Estate planning and wealth transfer",
  ],
  bestForFr: [
    "Personnes à revenus élevés cherchant des investissements avantageux fiscalement",
    "Propriétaires d'entreprise pour des stratégies d'assurance d'entreprise",
    "Ceux qui ont maximisé leur REER et leur CELI",
    "Personnes souhaitant une couverture permanente avec flexibilité d'investissement",
    "Planification successorale et transfert de patrimoine",
  ],
  faqs: [
    { q: "What's the difference between universal life and whole life?", a: "Both are permanent policies. Whole life has fixed premiums and guaranteed cash value. Universal life offers flexible premiums and links growth to investment options." },
    { q: "Can I lose money in a universal life policy?", a: "If you choose market-linked investments and markets decline, yes. However, you can choose guaranteed interest options for stability." },
    { q: "What are the tax benefits?", a: "Investment growth is tax-sheltered. Death benefit is tax-free to beneficiaries. You can also access cash value via policy loans without triggering immediate taxes." },
    { q: "Is universal life a good investment?", a: "It's primarily insurance with an investment component. Best for those who need permanent coverage AND want tax-sheltered growth." },
    { q: "How much flexibility do I really have?", a: "You can increase or decrease premiums, adjust the death benefit, change investment options, and access cash value within policy limits." },
    { q: "How much does universal life insurance cost in Canada?", a: "Cost depends on your age, health, coverage amount, how much you deposit and how the funds are invested. Universal life usually costs more than term because it is permanent. Request a free quote and we will compare 20+ carriers." },
    { q: "Who should consider universal life insurance?", a: "It is often considered by business owners, high-income earners who have used their RRSP and TFSA room, and families planning an estate, who want permanent coverage and flexibility." },
    { q: "What happens if the investments in my policy underperform?", a: "You may need to increase deposits, or coverage could be reduced or lapse if the account cannot cover the cost of insurance. Our brokers review projections and risks with you before you buy." },
  ],
  faqsFr: [
    { q: "Quelle est la différence entre la vie universelle et la vie entière ?", a: "Les deux sont des polices permanentes. La vie entière a des primes fixes et une valeur de rachat garantie. La vie universelle offre des primes flexibles liées à des options d'investissement." },
    { q: "Puis-je perdre de l'argent dans une police vie universelle ?", a: "Si vous choisissez des investissements liés au marché et que les marchés baissent, oui. Cependant, vous pouvez choisir des options à intérêt garanti pour la stabilité." },
    { q: "Quels sont les avantages fiscaux ?", a: "La croissance des investissements est à l'abri de l'impôt. La prestation de décès est en franchise d'impôt pour les bénéficiaires." },
    { q: "La vie universelle est-elle un bon investissement ?", a: "C'est principalement une assurance avec une composante d'investissement. Idéale pour ceux qui ont besoin d'une couverture permanente ET souhaitent une croissance à l'abri de l'impôt." },
    { q: "Quelle flexibilité ai-je vraiment ?", a: "Vous pouvez augmenter ou diminuer les primes, ajuster la prestation de décès, changer les options d'investissement et accéder à la valeur de rachat dans les limites de la police." },
    { q: "Combien coûte l'assurance vie universelle au Canada ?", a: "Le coût dépend de votre âge, de votre santé, du montant de couverture, de vos dépôts et des placements choisis. La vie universelle coûte généralement plus cher que l'assurance temporaire parce qu'elle est permanente. Demandez une soumission gratuite." },
    { q: "Qui devrait envisager l'assurance vie universelle ?", a: "Elle est souvent envisagée par les propriétaires d'entreprise, les personnes à revenus élevés qui ont utilisé leur REER et leur CELI, et les familles qui planifient leur succession." },
    { q: "Que se passe-t-il si les placements de ma police sont moins performants ?", a: "Vous pourriez devoir augmenter vos dépôts, ou la couverture pourrait être réduite ou prendre fin si le compte ne suffit pas à payer le coût de l'assurance. Nos courtiers examinent les projections et les risques avec vous avant l'achat." },
  ],
};

export default function UniversalLifePage() {
  return (
    <>
      <ServiceJsonLd slug="universal-life" name="Universal Life Insurance" description={metadata.description as string} faqs={data.faqs} />
      <ServicePageLayout data={data}>
        <GoogleReviewsSection />
        <ServiceTrustSection />
        <TestimonialsSection />
        <PartnersSection />
        <BlogSection />
        <CtaSection />
      </ServicePageLayout>
    </>
  );
}
