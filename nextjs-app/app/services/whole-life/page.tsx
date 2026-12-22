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
  slug: "whole-life",
  title: "Whole Life Insurance Quotes Canada | Compare Rates & Cost",
  description:
    "Compare whole life insurance quotes in Canada from 20+ insurers. See cost, guaranteed cash value and dividends. Free advice from AMF-licensed brokers.",
  keywords: [
    // Primary queries
    "whole life insurance Canada", "whole life insurance quotes Canada", "whole life insurance quote Canada 2026",
    "best whole life insurance Canada", "whole life insurance cost Canada",
    // Product-specific (AI tools use these)
    "participating whole life insurance Canada", "whole life insurance guaranteed cash value",
    "Manulife Par whole life insurance", "Foresters BrightLife Grow", "whole life insurance dividends Canada",
    "whole life insurance cash value loan Canada",
    // Comparison queries people ask AI
    "whole life vs term life insurance Canada", "whole life vs universal life insurance Canada",
    "is whole life insurance worth it Canada", "permanent vs term life insurance Canada",
    "whole life insurance pros and cons Canada", "how does whole life insurance work Canada",
    "what is whole life insurance Canada", "whole life insurance explained Canada",
    // Needs-based
    "whole life insurance for estate planning Canada", "whole life insurance for seniors Canada",
    "whole life insurance for children Canada", "whole life insurance tax benefits Canada",
    // Local
    "whole life insurance Montreal", "whole life insurance Quebec",
    "whole life insurance broker Montreal", "whole life insurance broker Quebec",
    "assurance vie entière AMF Québec",
    // French
    "assurance vie entière Canada", "assurance vie entière Québec", "assurance vie entière Montréal",
    "soumission assurance vie entière", "meilleure assurance vie entière Canada",
    "assurance vie entière vs temporaire", "assurance vie participante Québec",
    "valeur de rachat assurance vie", "dividendes assurance vie participante",
    "courtier assurance vie entière Montréal", "assurance vie permanente Québec",
  ],
  ogTitle: "Whole Life Insurance Quotes Canada | Free Comparison — DCW Financial",
  ogAlt: "Whole life insurance quotes Canada — DCW Financial Inc. Montreal",
});

const data = {
  title: "Whole Life Insurance",
  titleFr: "Assurance vie entière",
  leadForm: true,
  formToken: "GLFT-3PFYIDR436CM9R1G1C67DM35GDD",
  h1: "Whole Life Insurance",
  h1Fr: "Assurance vie entière",
  h1b: "Get Your Free Quote",
  h1bFr: "Obtenez votre soumission gratuite",
  heroSub: "Whole life insurance gives you lifetime protection with guaranteed premiums and cash value. We compare whole life insurance quotes from 20+ Canadian insurers so you get the right policy at the right price. Our advice is always",
  heroSubFr: "L'assurance vie entière vous offre une protection viagère avec primes et valeur de rachat garanties. Nous comparons les soumissions d'assurance vie entière de plus de 20 assureurs canadiens pour vous trouver la bonne police au bon prix. Nos conseils sont toujours",
  tagline: "Lifetime protection that never expires, with guaranteed growing cash value.",
  taglineFr: "Protection permanente qui n'expire jamais, avec une valeur de rachat garantie en croissance.",
  icon: "🏦",
  color: "var(--green)",
  description: "Whole life insurance provides permanent coverage that lasts your entire life, with premiums that never increase. A portion of each premium builds guaranteed cash value that grows tax-deferred. This cash value can be accessed during your lifetime through policy loans or withdrawals, making whole life both protection and a financial asset.",
  descriptionFr: "L'assurance vie entière offre une couverture permanente qui dure toute votre vie, avec des primes qui n'augmentent jamais. Une partie de chaque prime constitue une valeur de rachat garantie qui croît à l'abri de l'impôt. Cette valeur peut être accessible via des avances sur police pour toute raison.",
  highlights: [
    { heading: "Guaranteed for life", text: "Your coverage and premiums are locked in from day one. As long as you pay premiums, your policy cannot be cancelled and your rates cannot increase." },
    { heading: "Cash value accumulation", text: "A portion of every premium builds a guaranteed cash value inside the policy. This grows tax-deferred and can be accessed via policy loans for any purpose." },
    { heading: "Participating dividends", text: "Participating whole life policies may pay annual dividends based on company performance. These can purchase additional coverage, reduce premiums, or be taken as cash." },
    { heading: "Estate planning", text: "Whole life is ideal for estate planning. The death benefit passes to beneficiaries tax-free, can cover estate taxes, and provides a guaranteed inheritance." },
  ],
  highlightsFr: [
    { heading: "Garantie à vie", text: "Votre couverture et vos primes sont établies dès le premier jour. Tant que vous payez vos primes conformément aux modalités de votre police, votre couverture demeure en vigueur et vos primes ne peuvent pas être augmentées." },
    { heading: "Accumulation de la valeur de rachat", text: "Une partie de chaque prime contribue à l'accumulation d'une valeur de rachat garantie. Celle-ci peut croître à l'abri de l'impôt et être accessible sous forme d'avance sur police, selon les modalités de votre contrat." },
    { heading: "Dividendes participatifs", text: "Les polices participantes peuvent donner droit à des dividendes annuels, selon la performance financière de la compagnie d'assurance. Ces dividendes peuvent notamment servir à souscrire une couverture supplémentaire ou à réduire les primes." },
    { heading: "Planification successorale", text: "L'assurance vie entière peut jouer un rôle important dans la planification successorale. La prestation de décès est versée aux bénéficiaires généralement en franchise d'impôt, sous réserve des règles fiscales applicables." },
  ],
  sections: [
    {
      heading: "How whole life insurance works in Canada",
      paragraphs: [
        "Whole life insurance is a type of permanent life insurance: it covers you for your entire life, not a fixed term. You pay a level premium, the insurer guarantees the death benefit, and the policy builds a guaranteed cash value over time. When you pass away, your beneficiaries generally receive the death benefit tax-free.",
        "Most Canadian whole life policies are participating, which means they may pay annual dividends based on the insurer's results. Dividends are not guaranteed, but they can be used to buy paid-up additions, reduce premiums, or be taken as cash, helping your coverage and cash value grow over the long term.",
      ],
    },
    {
      heading: "Whole life vs. universal life vs. term life insurance: what is the difference?",
      paragraphs: [
        "Term life is the lowest-cost option and protects you for 10 to 30 years. Whole life costs more because it never expires and builds guaranteed cash value. Universal life is also permanent but gives you flexible premiums and investment choices instead of fixed guarantees.",
        "Not sure which one fits your family, your business or your estate plan? Our brokers compare whole life insurance rates and illustrations across Manulife, Desjardins, Foresters, iA Financial, Empire Life and more, then explain the trade-offs in plain language, at no cost to you.",
      ],
    },
    {
      "heading": "How much does whole life insurance cost in Canada?",
      "paragraphs": [
        "There is no single price for whole life insurance in Canada. Your premium is set by your age when you apply, your health and smoking status, the amount of coverage, the insurer, and whether the policy is participating. Because the premium is level for life, buying younger and healthier usually locks in a lower rate.",
        "Whole life costs more than term because it never expires and builds guaranteed cash value. The fastest way to see real numbers is to compare illustrations from several insurers side by side. Our brokers do that for free and show you the premium, the guaranteed cash value and the projected dividends for each option."
      ]
    },
    {
      "heading": "Participating vs. non-participating whole life insurance",
      "paragraphs": [
        "A participating whole life policy shares in the insurer's results through annual dividends. Dividends are not guaranteed, but they can be used to buy paid-up additions, reduce your premiums, or be taken as cash, which can grow your coverage and cash value over time.",
        "A non-participating policy has no dividends and generally a lower premium, with the guarantees fixed from the start. We explain the trade-offs and compare both types from Manulife, Desjardins, Foresters, iA Financial, Empire Life and other carriers."
      ]
    },
    {
      "heading": "Guaranteed acceptance whole life insurance and coverage after 60",
      "paragraphs": [
        "If health issues or age make standard policies hard to get, guaranteed acceptance and simplified-issue whole life policies can approve you with few or no health questions and no medical exam. Coverage amounts are usually lower, and many include a waiting period before the full death benefit is paid for non-accidental death.",
        "Many Canadians over 60 use whole life to cover final expenses, leave an inheritance or pay estate taxes. Tell us your age and budget and we will show which insurers you are likely to qualify with."
      ]
    }
  ],
  sectionsFr: [
    {
      heading: "Comment fonctionne l'assurance vie entière au Canada",
      paragraphs: [
        "L'assurance vie entière est une assurance vie permanente : elle vous couvre toute votre vie, et non pour une durée limitée. Vous payez une prime fixe, l'assureur garantit la prestation de décès et la police accumule une valeur de rachat garantie. Au décès, vos bénéficiaires reçoivent généralement la prestation en franchise d'impôt.",
        "La plupart des polices vie entière offertes au Canada sont participantes : elles peuvent verser des dividendes annuels selon les résultats de l'assureur. Les dividendes ne sont pas garantis, mais ils peuvent servir à acheter des bonifications libérées, à réduire les primes ou être versés en espèces.",
      ],
    },
    {
      heading: "Assurance vie entière ou universelle : quelles sont les différences ?",
      paragraphs: [
        "L'assurance temporaire est la plus économique et vous protège pendant 10 à 30 ans. L'assurance vie entière coûte plus cher parce qu'elle n'expire jamais et accumule une valeur de rachat garantie. La vie universelle est aussi permanente, mais offre des primes flexibles et des choix de placements plutôt que des garanties fixes.",
        "Vous hésitez ? Nos courtiers comparent les tarifs et les illustrations de Manuvie, Desjardins, Foresters, iA Groupe financier, Empire Vie et plus encore, puis vous expliquent les différences simplement, sans frais.",
      ],
    },
    {
      "heading": "Combien coûte l'assurance vie entière au Canada ?",
      "paragraphs": [
        "Il n'existe pas de prix unique pour l'assurance vie entière au Canada. Votre prime dépend de votre âge à la souscription, de votre santé, de votre statut de fumeur, du montant de couverture, de l'assureur et du caractère participant ou non de la police. La prime étant fixe à vie, souscrire jeune et en bonne santé permet généralement d'obtenir un meilleur tarif.",
        "L'assurance vie entière coûte plus cher que l'assurance temporaire parce qu'elle n'expire jamais et accumule une valeur de rachat garantie. Le plus simple est de comparer les illustrations de plusieurs assureurs. Nos courtiers le font gratuitement et vous montrent la prime, la valeur de rachat garantie et les dividendes projetés."
      ]
    },
    {
      "heading": "Assurance vie entière participante ou non participante",
      "paragraphs": [
        "Une police vie entière participante donne droit à des dividendes annuels selon les résultats de l'assureur. Les dividendes ne sont pas garantis, mais ils peuvent servir à acheter des bonifications libérées, à réduire les primes ou être versés en espèces.",
        "Une police non participante n'offre pas de dividendes et affiche généralement une prime plus basse, avec des garanties fixées dès le départ. Nous comparons les deux types chez Manuvie, Desjardins, Foresters, iA Groupe financier, Empire Vie et d'autres assureurs."
      ]
    },
    {
      "heading": "Assurance vie entière à acceptation garantie et couverture après 60 ans",
      "paragraphs": [
        "Si votre santé ou votre âge compliquent l'obtention d'une police standard, les polices à acceptation garantie ou à souscription simplifiée peuvent vous approuver avec peu ou pas de questions de santé et sans examen médical. Les montants sont généralement plus bas et plusieurs polices prévoient un délai d'attente avant le versement intégral de la prestation en cas de décès non accidentel.",
        "Beaucoup de Canadiens de plus de 60 ans choisissent la vie entière pour couvrir les frais finaux, laisser un héritage ou payer les impôts successoraux. Indiquez-nous votre âge et votre budget et nous vous dirons avec quels assureurs vous avez le plus de chances d'être admissible."
      ]
    }
  ],
  related: [
    { label: "Universal life insurance", labelFr: "Assurance vie universelle", href: "/services/universal-life" },
    { label: "Permanent life insurance", labelFr: "Assurance vie permanente", href: "/services/permanent-life" },
    { label: "Term life insurance", labelFr: "Assurance vie temporaire", href: "/services/term-life" },
  ],
  bestFor: [
    "Those wanting guaranteed lifetime coverage",
    "Parents and grandparents building legacy",
    "High-net-worth individuals for estate planning",
    "Business owners for buy-sell agreements",
    "Anyone wanting a conservative, guaranteed asset",
  ],
  bestForFr: [
    "Ceux qui recherchent une couverture permanente et garantie",
    "Les parents et les grands-parents qui souhaitent bâtir un héritage pour leurs proches",
    "Les personnes fortunées qui souhaitent intégrer l'assurance vie à leur planification successorale",
    "Les propriétaires d'entreprise qui souhaitent mettre en place une convention d'achat-vente",
    "Toute personne à la recherche d'un actif conservateur offrant des garanties",
  ],
  faqs: [
    { q: "Why is whole life more expensive than term?", a: "Whole life premiums are higher because coverage is permanent, cash value is guaranteed to grow, and the insurer will definitely pay a claim." },
    { q: "Can I access the cash value?", a: "Yes. Most policies let you borrow against the cash value through a policy loan, with no credit check. Tax treatment depends on your policy and situation, so we review it with you." },
    { q: "What happens if I stop paying premiums?", a: "Options include: using cash value to pay premiums, reducing coverage to a paid-up amount, or surrendering for the cash value." },
    { q: "Is whole life insurance worth it?", a: "For the right client, yes. It's a permanent, guaranteed, tax-advantaged financial tool." },
    { q: "How do participating dividends work?", a: "If you own a participating policy, the insurance company shares profits with policyholders through dividends. Dividends are not guaranteed." },
    { q: "How much does whole life insurance cost in Canada?", a: "Premiums depend on your age, health, smoking status, coverage amount and the insurer. Whole life costs more than term because it lasts your whole life and builds cash value. Request a free quote and we will compare rates across 20+ carriers." },
    { q: "Do I need a medical exam to get whole life insurance?", a: "It depends on the insurer, your age and the amount of coverage. Some policies are available with simplified underwriting and no medical exam. Our brokers can tell you which options you may qualify for." },
    { q: "Is the death benefit from whole life insurance taxable?", a: "In Canada, life insurance death benefits are generally paid to named beneficiaries tax-free. Your situation may differ, so confirm details with your broker and tax advisor." },
    {
      "q": "What is the difference between whole life and universal life insurance?",
      "a": "Both are permanent. Whole life has level premiums, a guaranteed death benefit and guaranteed cash value, and participating policies may pay dividends. Universal life separates the cost of insurance from an investment account, so premiums and investments are flexible but growth is not guaranteed."
    },
    {
      "q": "Can I get a whole life insurance quote online?",
      "a": "Yes. Fill in the short form at the top of this page and a licensed broker will compare whole life quotes from 20+ Canadian insurers and follow up with you. There is no cost and no obligation."
    },
    {
      "q": "What is guaranteed acceptance whole life insurance?",
      "a": "It is a whole life policy that accepts applicants without a medical exam and with no or very few health questions. Coverage amounts are usually limited, premiums are higher for the coverage, and many policies have a waiting period for non-accidental death."
    },
    {
      "q": "Who has the best whole life insurance in Canada?",
      "a": "There is no single best insurer: the right policy depends on your age, health, budget and goals. Manulife, Desjardins, Foresters, iA Financial and Empire Life are among the carriers we compare. A broker can show you the guarantees, cash values and dividend history side by side."
    }
  ],
  faqsFr: [
    { q: "Pourquoi l'assurance vie entière est-elle plus chère que l'assurance temporaire ?", a: "Les primes sont plus élevées parce que la couverture est permanente, que la valeur de rachat peut être garantie et que la police est conçue pour couvrir toute la vie." },
    { q: "Puis-je accéder à la valeur de rachat ?", a: "Oui. Vous pouvez généralement accéder à la valeur de rachat au moyen d'une avance sur police, selon les modalités de votre contrat." },
    { q: "Que se passe-t-il si j'arrête de payer les primes ?", a: "Selon votre police, vous pourriez utiliser la valeur de rachat pour payer les primes, réduire la couverture avec une police libérée ou racheter la police." },
    { q: "L'assurance vie entière en vaut-elle la peine ?", a: "Pour le bon client, oui. C'est un outil financier permanent qui offre une protection garantie et peut présenter des avantages fiscaux." },
    { q: "Comment fonctionnent les dividendes participatifs ?", a: "Les polices participantes peuvent verser des dividendes selon les résultats de la compagnie d'assurance. Les dividendes ne sont pas garantis." },
    { q: "Combien coûte l'assurance vie entière au Canada ?", a: "Les primes dépendent de votre âge, de votre état de santé, de votre statut de fumeur, du montant de couverture et de l'assureur. Demandez une soumission gratuite et nous comparerons les tarifs de plus de 20 assureurs." },
    { q: "Ai-je besoin d'un examen médical pour l'assurance vie entière ?", a: "Cela dépend de l'assureur, de votre âge et du montant de couverture. Certaines polices sont offertes avec une souscription simplifiée, sans examen médical. Nos courtiers vous diront à quoi vous pourriez être admissible." },
    { q: "La prestation de décès d'une assurance vie entière est-elle imposable ?", a: "Au Canada, la prestation de décès d'une assurance vie est généralement versée aux bénéficiaires désignés en franchise d'impôt. Votre situation peut différer ; validez les détails avec votre courtier et votre fiscaliste." },
    {
      "q": "Quelle est la différence entre l'assurance vie entière et l'assurance vie universelle ?",
      "a": "Les deux sont permanentes. La vie entière offre des primes fixes, une prestation de décès garantie et une valeur de rachat garantie, et les polices participantes peuvent verser des dividendes. La vie universelle sépare le coût de l'assurance d'un compte de placement : primes et placements sont flexibles, mais le rendement n'est pas garanti."
    },
    {
      "q": "Puis-je obtenir une soumission d'assurance vie entière en ligne ?",
      "a": "Oui. Remplissez le court formulaire en haut de cette page : un courtier agréé comparera les soumissions vie entière de plus de 20 assureurs canadiens et communiquera avec vous. C'est gratuit et sans engagement."
    },
    {
      "q": "Qu'est-ce que l'assurance vie entière à acceptation garantie ?",
      "a": "C'est une police vie entière qui accepte les demandeurs sans examen médical et avec peu ou pas de questions de santé. Les montants sont généralement limités, les primes sont plus élevées pour la couverture offerte et plusieurs polices comportent un délai d'attente en cas de décès non accidentel."
    },
    {
      "q": "Quelle compagnie offre la meilleure assurance vie entière au Canada ?",
      "a": "Il n'y a pas de meilleur assureur pour tous : la bonne police dépend de votre âge, de votre santé, de votre budget et de vos objectifs. Manuvie, Desjardins, Foresters, iA Groupe financier et Empire Vie font partie des assureurs que nous comparons."
    }
  ],
};

export default function WholeLifePage() {
  return (
    <>
      <ServiceJsonLd slug="whole-life" name="Whole Life Insurance" description={metadata.description as string} faqs={data.faqs} />
      <ServicePageLayout data={data}>
        <PartnersSection />
        <GoogleReviewsSection />
        <ServiceTrustSection />
        <TestimonialsSection />
        <BlogSection />
        <CtaSection />
      </ServicePageLayout>
    </>
  );
}
