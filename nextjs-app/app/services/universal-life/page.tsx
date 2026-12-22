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
  title: "Universal Life Insurance Quotes Canada | Tax-Sheltered",
  description:
    "Compare universal life insurance quotes in Canada from 20+ insurers. Flexible premiums, tax-sheltered growth, permanent coverage. Free broker advice.",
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
  heroSub: "Universal life insurance gives you permanent coverage with flexible premiums and tax-sheltered growth. We compare universal life insurance quotes from 20+ Canadian insurers to find the right fit. Our advice is always",
  heroSubFr: "L'assurance vie universelle vous offre une couverture permanente avec primes flexibles et croissance à l'abri de l'impôt. Nous comparons les soumissions d'assurance vie universelle de plus de 20 assureurs canadiens. Nos conseils sont toujours",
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
      heading: "Universal life vs. whole life insurance: which is better?",
      paragraphs: [
        "Both are permanent policies. Whole life gives you fixed premiums and a guaranteed cash value, which suits people who want certainty. Universal life gives you flexibility: adjust premiums, change the death benefit and pick your investments, in exchange for taking on more of the investment risk.",
        "Our AMF-licensed brokers compare universal life insurance quotes and illustrations from 20+ Canadian carriers, stress-test the assumptions, and show you what each option could mean for your coverage and cash value. The advice is always free.",
      ],
    },
    {
      "heading": "Is universal life insurance a tax shelter in Canada?",
      "paragraphs": [
        "Universal life insurance can act as a tax-sheltered investment. Within the limits of Canada's exempt-policy rules, the investment account in your policy grows tax-deferred, and the death benefit is generally paid to your beneficiaries tax-free. That is why it is often considered by people who have already used their RRSP and TFSA room.",
        "Tax rules are technical and depend on how the policy is designed and used, so we review the illustration with you and recommend confirming the details with your tax advisor."
      ]
    },
    {
      "heading": "Universal life vs. term life insurance",
      "paragraphs": [
        "Term life insurance covers you for a fixed period at the lowest starting cost and builds no cash value. Universal life is permanent, costs more, and adds an investment account and flexible premiums. Term suits temporary needs such as a mortgage or young children. Universal life suits lifelong needs such as estate planning, business succession and tax-sheltered growth.",
        "Many clients hold both: term for the years of greatest financial responsibility, and universal life for the long-term plan. We compare quotes for each so you can see the real cost difference."
      ]
    },
    {
      "heading": "Universal life insurance investment options",
      "paragraphs": [
        "Inside a universal life policy you typically choose how the account is invested: guaranteed interest accounts, GIC-style options, or market-linked funds and index accounts. Safer options offer stability with lower growth. Market-linked options can grow more but can also lose value.",
        "Our brokers compare the investment menus, fees and illustrated returns across insurers, and stress-test the projections so you know what happens if returns are lower than expected."
      ]
    }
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
      heading: "Assurance vie universelle ou vie entière : laquelle choisir ?",
      paragraphs: [
        "Les deux sont des polices permanentes. La vie entière offre des primes fixes et une valeur de rachat garantie, pour ceux qui recherchent la certitude. La vie universelle offre de la flexibilité : ajuster les primes, modifier la prestation de décès et choisir vos placements, en contrepartie d'un risque de placement plus élevé.",
        "Nos courtiers titulaires d'un permis de l'AMF comparent les soumissions et illustrations de plus de 20 assureurs canadiens, vérifient les hypothèses et vous montrent ce que chaque option peut représenter pour votre couverture. Nos conseils sont toujours gratuits.",
      ],
    },
    {
      "heading": "L'assurance vie universelle est-elle un abri fiscal au Canada ?",
      "paragraphs": [
        "L'assurance vie universelle peut servir de placement à l'abri de l'impôt. Dans les limites des règles canadiennes sur les polices exemptes, le compte de placement croît à l'abri de l'impôt et la prestation de décès est généralement versée aux bénéficiaires en franchise d'impôt. C'est pourquoi elle est souvent envisagée par ceux qui ont déjà utilisé leur REER et leur CELI.",
        "Les règles fiscales sont techniques et dépendent de la conception et de l'utilisation de la police. Nous examinons l'illustration avec vous et vous recommandons de valider les détails avec votre fiscaliste."
      ]
    },
    {
      "heading": "Assurance vie universelle ou assurance temporaire",
      "paragraphs": [
        "L'assurance temporaire vous couvre pour une période déterminée, au coût initial le plus bas, sans valeur de rachat. La vie universelle est permanente, coûte plus cher et ajoute un compte de placement et des primes flexibles. La temporaire convient aux besoins temporaires (hypothèque, jeunes enfants). La vie universelle convient aux besoins à long terme : succession, relève d'entreprise, croissance à l'abri de l'impôt.",
        "Plusieurs clients détiennent les deux : de la temporaire pour les années de plus grande responsabilité financière et de la vie universelle pour le plan à long terme. Nous comparons les soumissions de chacune pour vous montrer l'écart de coût réel."
      ]
    },
    {
      "heading": "Options de placement en assurance vie universelle",
      "paragraphs": [
        "Dans une police vie universelle, vous choisissez généralement comment le compte est investi : comptes à intérêt garanti, options de type CPG, fonds ou indices liés au marché. Les options prudentes offrent de la stabilité avec une croissance plus faible. Les options liées au marché peuvent croître davantage, mais aussi perdre de la valeur.",
        "Nos courtiers comparent les choix de placement, les frais et les rendements illustrés chez différents assureurs et testent les projections pour que vous sachiez ce qui arrive si les rendements sont inférieurs aux attentes."
      ]
    }
  ],
  related: [
    { label: "Whole life insurance", labelFr: "Assurance vie entière", href: "/services/whole-life" },
    { label: "Permanent life insurance", labelFr: "Assurance vie permanente", href: "/services/permanent-life" },
    { label: "Term life insurance", labelFr: "Assurance vie temporaire", href: "/services/term-life" },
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
    {
      "q": "Is universal life insurance a tax shelter in Canada?",
      "a": "It can be. Within Canada's exempt-policy limits, investment growth inside the policy is tax-deferred and the death benefit is generally paid tax-free. How much benefit you get depends on how the policy is designed, so ask your broker and tax advisor to review the illustration."
    },
    {
      "q": "Universal life vs. term life: which is better?",
      "a": "Neither is better for everyone. Term is cheaper and suits temporary needs like a mortgage. Universal life costs more but is permanent and adds tax-sheltered investing, which suits estate planning and long-term goals. Many people hold both."
    },
    {
      "q": "Can I get a universal life insurance quote online?",
      "a": "Yes. Use the form at the top of this page and a licensed broker will compare universal life quotes and illustrations from 20+ Canadian insurers, then contact you. It is free and there is no obligation."
    },
    {
      "q": "What are the investment options in a universal life policy?",
      "a": "Usually a mix of guaranteed interest options and market-linked funds or index accounts. The menu, fees and illustrated returns vary by insurer, which is why comparing carriers matters."
    }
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
    {
      "q": "L'assurance vie universelle est-elle un abri fiscal au Canada ?",
      "a": "Elle peut l'être. Dans les limites des règles canadiennes sur les polices exemptes, la croissance des placements dans la police est à l'abri de l'impôt et la prestation de décès est généralement versée en franchise d'impôt. L'avantage dépend de la conception de la police : demandez à votre courtier et à votre fiscaliste d'examiner l'illustration."
    },
    {
      "q": "Vie universelle ou assurance temporaire : laquelle est préférable ?",
      "a": "Aucune n'est meilleure pour tous. La temporaire est moins chère et convient aux besoins temporaires comme une hypothèque. La vie universelle coûte plus cher, mais elle est permanente et offre un placement à l'abri de l'impôt, ce qui convient à la planification successorale et aux objectifs à long terme. Plusieurs personnes détiennent les deux."
    },
    {
      "q": "Puis-je obtenir une soumission d'assurance vie universelle en ligne ?",
      "a": "Oui. Utilisez le formulaire en haut de cette page : un courtier agréé comparera les soumissions et illustrations vie universelle de plus de 20 assureurs canadiens, puis communiquera avec vous. C'est gratuit et sans engagement."
    },
    {
      "q": "Quelles sont les options de placement d'une police vie universelle ?",
      "a": "Généralement un mélange d'options à intérêt garanti et de fonds ou d'indices liés au marché. Le choix, les frais et les rendements illustrés varient selon l'assureur, d'où l'importance de comparer."
    }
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
