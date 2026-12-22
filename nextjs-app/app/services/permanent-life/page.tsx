import ServicePageLayout from "@/components/ServicePageLayout";
import ServiceJsonLd from "@/components/ServiceJsonLd";

import PartnersSection from "@/components/home/PartnersSection";
import GoogleReviewsSection from "@/components/home/GoogleReviewsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import BlogSection from "@/components/home/BlogSection";
import CtaSection from "@/components/home/CtaSection";
import ServiceTrustSection from "@/components/ServiceTrustSection";
import type { Metadata } from "next";
import { serviceMetadata } from "@/lib/seo";

export const metadata: Metadata = serviceMetadata({
  slug: "permanent-life",
  title: "Permanent Life Insurance Quotes Canada | Whole vs Universal",
  description:
    "Get permanent life insurance quotes in Canada. Compare whole life and universal life from 20+ insurers, with costs explained. Free broker advice.",
  keywords: [
    // Primary
    "permanent life insurance Canada", "permanent life insurance quotes Canada",
    "best permanent life insurance Canada", "permanent life insurance Canada 2026",
    // Comparison — this page is a guide (high AI citation potential)
    "whole life vs universal life insurance Canada", "permanent vs term life insurance Canada",
    "types of permanent life insurance Canada", "permanent life insurance explained Canada",
    "is permanent life insurance worth it Canada", "permanent life insurance pros and cons Canada",
    // AI-query style questions
    "what is permanent life insurance Canada", "how does permanent life insurance work Canada",
    "best permanent life insurance companies Canada", "permanent life insurance for estate planning Canada",
    // Features
    "lifetime life insurance coverage Canada", "life insurance that never expires Canada",
    "life insurance with cash value Canada", "guaranteed permanent life insurance Canada",
    "permanent life insurance for seniors Canada", "permanent life insurance tax benefits Canada",
    // Local
    "permanent life insurance Montreal", "permanent life insurance Quebec",
    "permanent life insurance broker Montreal", "permanent life insurance broker Quebec",
    "assurance vie permanente AMF Québec",
    // French
    "assurance vie permanente Canada", "assurance vie permanente Québec",
    "assurance vie permanente Montréal", "soumission assurance vie permanente",
    "meilleure assurance vie permanente Canada", "assurance vie permanente vs temporaire",
    "assurance vie entière vs universelle", "vie entière ou vie universelle Canada",
    "courtier assurance vie permanente Montréal", "types assurance vie permanente Canada",
  ],
  ogTitle: "Permanent Life Insurance Canada | Whole Life vs Universal Life — DCW Financial",
  ogAlt: "Permanent life insurance quotes Canada — DCW Financial Inc. Montreal",
});

const data = {
  title: "Permanent Life Insurance",
  titleFr: "Assurance vie permanente",
  leadForm: true,
  formToken: "GLFT-3PFYIDR436CM9R1G1C67DM35GDD",
  h1: "Permanent Life Insurance",
  h1Fr: "Assurance vie permanente",
  h1b: "Get Your Free Quote",
  h1bFr: "Obtenez votre soumission gratuite",
  heroSub: "Permanent life insurance gives you coverage that lasts your whole life, with cash value you can build and use. We compare permanent life insurance quotes, whole life and universal life, from 20+ Canadian insurers. Our advice is always",
  heroSubFr: "L'assurance vie permanente vous offre une couverture qui dure toute votre vie, avec une valeur de rachat à accumuler. Nous comparons les soumissions d'assurance vie permanente (vie entière et vie universelle) de plus de 20 assureurs canadiens. Nos conseils sont toujours",
  tagline: "Coverage that lasts your whole life, with cash value you can build and use.",
  taglineFr: "Une couverture qui dure toute votre vie, avec une valeur de rachat que vous pouvez accumuler et utiliser.",
  icon: "♾️",
  color: "var(--green)",
  description: "Permanent life insurance is coverage designed to last your entire life, not just a set number of years. As long as the policy stays in force, a death benefit is paid to your beneficiaries, generally tax-free, whenever you pass away. Most permanent policies also build cash value that you can borrow against or use to support your financial plan. In Canada, permanent life insurance mainly comes in two forms: whole life and universal life.",
  descriptionFr: "L'assurance vie permanente est conçue pour vous couvrir toute votre vie, et non pour un nombre d'années limité. Tant que la police demeure en vigueur, une prestation de décès est versée à vos bénéficiaires, généralement en franchise d'impôt, peu importe le moment du décès. La plupart des polices permanentes accumulent aussi une valeur de rachat. Au Canada, l'assurance vie permanente prend surtout deux formes : la vie entière et la vie universelle.",
  highlights: [
    { heading: "Coverage for life", text: "Unlike term insurance, permanent life insurance has no expiry date. As long as the policy is kept in force, a death benefit will be paid." },
    { heading: "Cash value growth", text: "Part of your premium builds cash value inside the policy. It can grow tax-deferred and may be accessed through policy loans or withdrawals, subject to policy terms." },
    { heading: "Whole life or universal life", text: "Choose guaranteed premiums and cash value with whole life, or flexible premiums and investment options with universal life. We compare both for you." },
    { heading: "Estate and legacy planning", text: "Permanent coverage helps pay final expenses and estate taxes, protect a business, or leave a guaranteed inheritance to your family." },
  ],
  highlightsFr: [
    { heading: "Une couverture à vie", text: "Contrairement à l'assurance temporaire, l'assurance vie permanente n'a pas de date d'échéance. Tant que la police est maintenue en vigueur, une prestation de décès sera versée." },
    { heading: "Croissance de la valeur de rachat", text: "Une partie de votre prime accumule une valeur de rachat dans la police. Elle peut croître à l'abri de l'impôt et être accessible par avance sur police ou retrait, selon les modalités du contrat." },
    { heading: "Vie entière ou vie universelle", text: "Choisissez les primes et la valeur de rachat garanties de la vie entière, ou les primes flexibles et les options de placement de la vie universelle. Nous comparons les deux pour vous." },
    { heading: "Planification successorale et héritage", text: "La couverture permanente aide à payer les frais finaux et les impôts successoraux, à protéger une entreprise ou à laisser un héritage garanti à votre famille." },
  ],
  sections: [
    {
      heading: "Types of permanent life insurance in Canada",
      paragraphs: [
        "Whole life insurance has fixed premiums, a guaranteed death benefit and a guaranteed cash value. Participating policies may also pay annual dividends, which are not guaranteed. It is the most predictable form of permanent coverage.",
        "Universal life insurance is also permanent, but it separates the cost of insurance from a tax-sheltered investment account. You can adjust premiums and choose guaranteed or market-linked investments, which adds flexibility and some investment risk.",
      ],
    },
    {
      heading: "Permanent vs. term life insurance",
      paragraphs: [
        "Term life insurance protects you for a set period, typically 10 to 30 years, at the lowest starting premium. Permanent life insurance costs more because it never expires and builds cash value. Many Canadians combine both: term to cover a mortgage and young children, permanent to cover estate needs and final expenses.",
        "Our brokers compare permanent life insurance rates from Manulife, Desjardins, Foresters, iA Financial, Empire Life and other carriers, and recommend the mix that fits your budget. You can also ask us about no-medical-exam options. Advice and quotes are free.",
      ],
    },
    {
      "heading": "Benefits of permanent life insurance",
      "paragraphs": [
        "The main advantage of permanent life insurance is certainty: as long as the policy stays in force, your beneficiaries receive a death benefit, whenever you pass away. Premiums on whole life stay level, and many policies build cash value you can borrow against for emergencies, retirement income or business needs.",
        "Permanent coverage can also help pay final expenses and estate taxes, fund a buy-sell agreement or leave a guaranteed inheritance. The trade-off is a higher premium than term, so the right amount of permanent coverage depends on your goals and budget."
      ]
    },
    {
      "heading": "How to buy permanent life insurance in Canada",
      "paragraphs": [
        "Start with your goal: lifetime protection and an inheritance, tax-sheltered investing, or covering final expenses. Then compare quotes and illustrations from several insurers, because premiums, guarantees and dividend histories differ. An independent broker can do this for you at no cost, since insurers pay the commission.",
        "To get a permanent life insurance quote, fill in the form at the top of this page. A licensed advisor will compare whole life and universal life options, explain the medical underwriting requirements, and help you apply online or by phone."
      ]
    },
    {
      "heading": "Permanent life insurance for seniors and people over 60",
      "paragraphs": [
        "You can still buy permanent life insurance later in life. Premiums are higher with age, but many seniors use whole life to cover final expenses, taxes at death or to leave a legacy. Simplified-issue and guaranteed-acceptance policies are available if a medical exam is a concern, usually with lower maximum coverage.",
        "Tell us your age, health and budget, and we will show the insurers and products you are most likely to qualify for."
      ]
    }
  ],
  sectionsFr: [
    {
      heading: "Les types d'assurance vie permanente au Canada",
      paragraphs: [
        "L'assurance vie entière comporte des primes fixes, une prestation de décès garantie et une valeur de rachat garantie. Les polices participantes peuvent aussi verser des dividendes annuels, qui ne sont pas garantis. C'est la forme de couverture permanente la plus prévisible.",
        "L'assurance vie universelle est aussi permanente, mais elle sépare le coût de l'assurance d'un compte de placement à l'abri de l'impôt. Vous pouvez ajuster les primes et choisir des placements garantis ou liés au marché, ce qui ajoute de la flexibilité et un certain risque de placement.",
      ],
    },
    {
      heading: "Assurance vie permanente ou temporaire ?",
      paragraphs: [
        "L'assurance temporaire vous protège pendant une période déterminée, généralement de 10 à 30 ans, avec la prime initiale la plus basse. L'assurance vie permanente coûte plus cher parce qu'elle n'expire jamais et accumule une valeur de rachat. Plusieurs Canadiens combinent les deux : temporaire pour l'hypothèque et les jeunes enfants, permanente pour la succession et les frais finaux.",
        "Nos courtiers comparent les tarifs de Manuvie, Desjardins, Foresters, iA Groupe financier, Empire Vie et d'autres assureurs, et recommandent la combinaison adaptée à votre budget. Les conseils et les soumissions sont gratuits.",
      ],
    },
    {
      "heading": "Les avantages de l'assurance vie permanente",
      "paragraphs": [
        "Le principal avantage de l'assurance vie permanente est la certitude : tant que la police demeure en vigueur, vos bénéficiaires reçoivent une prestation de décès, peu importe le moment du décès. Les primes de la vie entière restent fixes et plusieurs polices accumulent une valeur de rachat sur laquelle vous pouvez emprunter en cas d'urgence, pour un revenu de retraite ou des besoins d'entreprise.",
        "La couverture permanente peut aussi aider à payer les frais finaux et les impôts successoraux, à financer une convention d'achat-vente ou à laisser un héritage garanti. En contrepartie, la prime est plus élevée qu'en assurance temporaire : le bon montant dépend de vos objectifs et de votre budget."
      ]
    },
    {
      "heading": "Comment acheter une assurance vie permanente au Canada",
      "paragraphs": [
        "Commencez par votre objectif : protection à vie et héritage, placement à l'abri de l'impôt ou frais finaux. Comparez ensuite les soumissions et illustrations de plusieurs assureurs, car les primes, les garanties et l'historique des dividendes diffèrent. Un courtier indépendant peut le faire gratuitement, puisque ce sont les assureurs qui le rémunèrent.",
        "Pour obtenir une soumission d'assurance vie permanente, remplissez le formulaire en haut de cette page. Un conseiller agréé comparera les options vie entière et vie universelle, vous expliquera les exigences de souscription médicale et vous aidera à faire la demande en ligne ou par téléphone."
      ]
    },
    {
      "heading": "Assurance vie permanente pour les aînés et les 60 ans et plus",
      "paragraphs": [
        "Il est toujours possible d'acheter une assurance vie permanente plus tard dans la vie. Les primes augmentent avec l'âge, mais plusieurs aînés choisissent la vie entière pour couvrir les frais finaux et les impôts au décès ou pour laisser un héritage. Des polices à souscription simplifiée ou à acceptation garantie existent si l'examen médical pose problème, généralement avec une couverture maximale plus basse.",
        "Indiquez-nous votre âge, votre état de santé et votre budget, et nous vous présenterons les assureurs et produits auxquels vous êtes le plus susceptible d'être admissible."
      ]
    }
  ],
  related: [
    { label: "Whole life insurance", labelFr: "Assurance vie entière", href: "/services/whole-life" },
    { label: "Universal life insurance", labelFr: "Assurance vie universelle", href: "/services/universal-life" },
    { label: "Term life insurance", labelFr: "Assurance vie temporaire", href: "/services/term-life" },
  ],
  bestFor: [
    "Anyone who wants coverage that never expires",
    "Families planning an inheritance or legacy",
    "Business owners funding a buy-sell agreement or key-person cover",
    "Seniors covering final expenses and estate taxes",
    "Parents securing lifetime insurability for a child",
  ],
  bestForFr: [
    "Toute personne qui souhaite une couverture qui n'expire jamais",
    "Les familles qui planifient un héritage",
    "Les propriétaires d'entreprise qui financent une convention d'achat-vente ou une assurance de personne clé",
    "Les aînés qui veulent couvrir les frais finaux et les impôts successoraux",
    "Les parents qui souhaitent garantir l'assurabilité à vie de leur enfant",
  ],
  faqs: [
    { q: "What is permanent life insurance?", a: "Permanent life insurance is coverage designed to last your entire life, rather than a fixed term. It pays a death benefit whenever you pass away, as long as the policy is kept in force, and usually builds cash value." },
    { q: "What are the types of permanent life insurance?", a: "The two main types in Canada are whole life insurance (fixed premiums and guaranteed cash value) and universal life insurance (flexible premiums and investment choices)." },
    { q: "How much does permanent life insurance cost in Canada?", a: "Cost depends on your age, health, smoking status, coverage amount and the type of policy. Permanent coverage costs more than term because it does not expire and builds cash value. Request a free quote and we will compare 20+ carriers." },
    { q: "Is permanent life insurance better than term?", a: "Neither is better for everyone. Term is the most affordable for temporary needs such as a mortgage. Permanent suits lifelong needs such as estate planning, final expenses or legacy goals. Many people hold both." },
    { q: "Can I access the cash value of a permanent policy?", a: "Most policies allow you to borrow against the cash value or make withdrawals, subject to policy terms and possible tax consequences. We explain how it works for your policy before you buy." },
    { q: "Is the death benefit taxable?", a: "In Canada, life insurance death benefits are generally paid to named beneficiaries tax-free. Your situation may differ, so confirm details with your broker and tax advisor." },
    { q: "Can I get permanent life insurance without a medical exam?", a: "Some insurers offer simplified or guaranteed-acceptance permanent policies without a medical exam, usually with limits on coverage. Our brokers can tell you which options you may qualify for." },
    {
      "q": "How does permanent life insurance work?",
      "a": "You pay premiums and the insurer guarantees a death benefit for your entire life as long as the policy stays in force. Part of each premium builds cash value you can borrow against. Whole life has fixed premiums and guarantees; universal life has flexible premiums and investment options."
    },
    {
      "q": "What are the benefits of permanent life insurance?",
      "a": "Lifetime coverage that does not expire, a death benefit generally paid tax-free to beneficiaries, cash value you can borrow against, and tools for estate planning, final expenses and business succession. The trade-off is a higher premium than term."
    },
    {
      "q": "Where can I get a permanent life insurance quote?",
      "a": "Use the form at the top of this page. A licensed broker will compare permanent life insurance quotes from 20+ Canadian insurers, including whole life and universal life, at no cost and with no obligation."
    },
    {
      "q": "What is the difference between whole life and universal life insurance?",
      "a": "Whole life has fixed premiums, guaranteed cash value and optional dividends. Universal life has flexible premiums and lets you choose how the cash account is invested, with more flexibility but also more investment risk."
    }
  ],
  faqsFr: [
    { q: "Qu'est-ce que l'assurance vie permanente ?", a: "L'assurance vie permanente est conçue pour vous couvrir toute votre vie, plutôt que pour une durée déterminée. Elle verse une prestation de décès peu importe le moment du décès, tant que la police est maintenue en vigueur, et accumule généralement une valeur de rachat." },
    { q: "Quels sont les types d'assurance vie permanente ?", a: "Les deux principaux types au Canada sont l'assurance vie entière (primes fixes et valeur de rachat garantie) et l'assurance vie universelle (primes flexibles et choix de placements)." },
    { q: "Combien coûte l'assurance vie permanente au Canada ?", a: "Le coût dépend de votre âge, de votre santé, de votre statut de fumeur, du montant de couverture et du type de police. La couverture permanente coûte plus cher que l'assurance temporaire parce qu'elle n'expire pas. Demandez une soumission gratuite." },
    { q: "L'assurance vie permanente est-elle meilleure que l'assurance temporaire ?", a: "Aucune n'est meilleure pour tout le monde. La temporaire est la plus abordable pour les besoins temporaires, comme une hypothèque. La permanente convient aux besoins à vie : succession, frais finaux, héritage. Plusieurs personnes détiennent les deux." },
    { q: "Puis-je accéder à la valeur de rachat d'une police permanente ?", a: "La plupart des polices permettent d'emprunter sur la valeur de rachat ou d'effectuer des retraits, selon les modalités du contrat et d'éventuelles conséquences fiscales. Nous vous expliquons le fonctionnement avant l'achat." },
    { q: "La prestation de décès est-elle imposable ?", a: "Au Canada, la prestation de décès d'une assurance vie est généralement versée aux bénéficiaires désignés en franchise d'impôt. Votre situation peut différer ; validez les détails avec votre courtier et votre fiscaliste." },
    { q: "Puis-je obtenir une assurance vie permanente sans examen médical ?", a: "Certains assureurs offrent des polices permanentes à souscription simplifiée ou à acceptation garantie, sans examen médical, généralement avec des limites de couverture. Nos courtiers vous diront à quoi vous pourriez être admissible." },
    {
      "q": "Comment fonctionne l'assurance vie permanente ?",
      "a": "Vous payez des primes et l'assureur garantit une prestation de décès pour toute votre vie tant que la police demeure en vigueur. Une partie de chaque prime accumule une valeur de rachat sur laquelle vous pouvez emprunter. La vie entière offre des primes fixes et des garanties ; la vie universelle offre des primes flexibles et des options de placement."
    },
    {
      "q": "Quels sont les avantages de l'assurance vie permanente ?",
      "a": "Une couverture à vie qui n'expire pas, une prestation de décès généralement versée en franchise d'impôt aux bénéficiaires, une valeur de rachat sur laquelle emprunter, et des outils pour la planification successorale, les frais finaux et la relève d'entreprise. En contrepartie, la prime est plus élevée qu'en assurance temporaire."
    },
    {
      "q": "Où puis-je obtenir une soumission d'assurance vie permanente ?",
      "a": "Utilisez le formulaire en haut de cette page. Un courtier agréé comparera les soumissions d'assurance vie permanente (vie entière et vie universelle) de plus de 20 assureurs canadiens, gratuitement et sans engagement."
    },
    {
      "q": "Quelle est la différence entre la vie entière et la vie universelle ?",
      "a": "La vie entière offre des primes fixes, une valeur de rachat garantie et des dividendes en option. La vie universelle offre des primes flexibles et vous laisse choisir les placements du compte, avec plus de flexibilité, mais aussi plus de risque de placement."
    }
  ],
};

export default function PermanentLifePage() {
  return (
    <>
      <ServiceJsonLd slug="permanent-life" name="Permanent Life Insurance" description={metadata.description as string} faqs={data.faqs} />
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
