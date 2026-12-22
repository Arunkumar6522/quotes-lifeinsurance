import ServicePageLayout from "@/components/ServicePageLayout";
import type { Metadata } from "next";
import { serviceMetadata } from "@/lib/seo";
import ServiceJsonLd from "@/components/ServiceJsonLd";

export const metadata: Metadata = serviceMetadata({
  slug: "disability",
  title: "Disability Insurance Canada | Quotes & Income Protection",
  description:
    "Compare disability insurance quotes in Canada. Replace up to 60-70% of your income if illness or injury stops you from working. 20+ insurers. Free broker advice.",
  keywords: [
    "disability insurance Canada",
    "disability insurance quote",
    "disability insurance quotes Canada",
    "long term disability insurance Canada",
    "long term disability insurance quotes",
    "what is disability insurance",
    "disability insurance cost",
    "private disability insurance vs group",
    "income protection insurance Canada",
    "disability insurance for self-employed Canada",
    "disability insurance Montreal",
    "disability insurance Quebec",
    "disability insurance broker",
    "assurance invalidité",
    "assurance invalidité Québec",
    "soumission assurance invalidité",
    "assurance salaire Québec",
    "assurance invalidité travailleur autonome"
  ],
  ogAlt: "Disability Insurance quotes in Canada — DCW Financial Inc.",
});

const data = {
  title: "Disability Insurance",
  titleFr: "Assurance invalidité",
  tagline: "Your income is your most valuable asset. Protect it.",
  taglineFr: "Votre revenu est votre atout le plus précieux. Protégez-le.",
  icon: "🛡️",
  color: "var(--green)",
  description: "Disability insurance replaces a portion of your income, typically 60–70%, if illness or injury prevents you from working. Statistics show 1 in 3 Canadians will experience a disability lasting 90 days or more before age 65.",
  descriptionFr: "L'assurance invalidité peut remplacer une partie de votre revenu, généralement de 60 à 70 %, si une maladie ou une blessure vous empêche de travailler. Les statistiques montrent qu'environ 1 Canadien sur 3 connaîtra une invalidité de 90 jours ou plus avant l'âge de 65 ans.",
  highlights: [
    { heading: "Own-occupation vs any-occupation", text: "The strongest policies use an 'own-occupation' definition. You're considered disabled if you can't perform your specific job, even if you could do another." },
    { heading: "Covers illness and injury", text: "Disability insurance covers both accidents and illnesses like cancer, heart disease, mental health conditions, and musculoskeletal disorders." },
    { heading: "Essential for self-employed and professionals", text: "Employees may have group disability coverage. Self-employed professionals and independent contractors have no safety net. Private disability insurance is essential." },
    { heading: "Tax-free benefits", text: "If you pay your own premiums with after-tax dollars, your disability benefits are received completely tax-free." },
  ],
  highlightsFr: [
    { heading: "Propre profession vs toute profession", text: "Les meilleures polices peuvent offrir une définition de « propre profession ». Vous êtes considéré comme invalide si vous ne pouvez pas exercer votre profession spécifique, selon les modalités de la police." },
    { heading: "Couvre les maladies et les blessures", text: "L'assurance invalidité peut couvrir les accidents ainsi que les maladies, notamment le cancer, les maladies cardiaques, les troubles de santé mentale et musculosquelettiques." },
    { heading: "Essentielle pour les travailleurs autonomes", text: "Les travailleurs autonomes peuvent avoir moins de protections offertes par un employeur. Une assurance invalidité privée peut contribuer à protéger leur revenu." },
    { heading: "Prestations non imposables", text: "Si vous payez vos primes avec des dollars après impôt, vos prestations d'invalidité sont reçues entièrement en franchise d'impôt." },
  ],
  sections: [
    {
      "heading": "What is disability insurance?",
      "paragraphs": [
        "Disability insurance replaces a portion of your income, commonly 60 to 70 percent, if illness or injury prevents you from working. Benefits are usually paid monthly after an elimination period and continue for a set benefit period, such as two years, five years or to age 65.",
        "For most working Canadians, the ability to earn an income is their largest asset. Disability insurance protects it so you can keep paying the mortgage, bills and living costs while you recover."
      ]
    },
    {
      "heading": "Private vs. group long-term disability insurance",
      "paragraphs": [
        "Many employees have group disability coverage through work, but it may be limited, taxable if the employer pays the premiums, and it usually ends when you change jobs. A personal policy goes with you, can be tailored to your occupation and income, and benefits from a policy you pay for yourself are generally received tax-free.",
        "If you are self-employed or a business owner you often have no group coverage at all, so a personal policy is the main safety net. We can also review your group benefits to see whether there is a gap."
      ]
    },
    {
      "heading": "How much does disability insurance cost in Canada?",
      "paragraphs": [
        "Premiums depend on your age, occupation, income, the benefit amount, the elimination period and the benefit period. A longer elimination period or shorter benefit period lowers the cost, while options like cost-of-living adjustment add to it.",
        "Because definitions of disability and what is covered differ between insurers, we compare both price and policy wording across 20+ carriers."
      ]
    },
    {
      "heading": "Disability insurance for self-employed Canadians",
      "paragraphs": [
        "Self-employed professionals and business owners have no employer plan and no employment insurance sick-benefit safety net beyond limited government programs. Disability insurance can protect your personal income and, with the right design, help cover business overhead.",
        "Tell us your occupation and income and we will show the options available to you."
      ]
    }
  ],
  sectionsFr: [
    {
      "heading": "Qu'est-ce que l'assurance invalidité ?",
      "paragraphs": [
        "L'assurance invalidité remplace une partie de votre revenu, généralement de 60 à 70 %, si une maladie ou une blessure vous empêche de travailler. Les prestations sont habituellement versées mensuellement après un délai de carence et pendant une période déterminée : deux ans, cinq ans ou jusqu'à 65 ans.",
        "Pour la plupart des travailleurs canadiens, la capacité de gagner un revenu est le plus grand actif. L'assurance invalidité le protège pour que vous puissiez continuer à payer l'hypothèque et vos dépenses pendant votre rétablissement."
      ]
    },
    {
      "heading": "Assurance invalidité individuelle ou collective",
      "paragraphs": [
        "Plusieurs employés ont une assurance invalidité collective par leur travail, mais elle peut être limitée, imposable si l'employeur paie les primes, et elle prend généralement fin lorsque vous changez d'emploi. Une police individuelle vous suit, peut être adaptée à votre profession et à votre revenu, et les prestations d'une police que vous payez vous-même sont généralement libres d'impôt.",
        "Si vous êtes travailleur autonome ou propriétaire d'entreprise, vous n'avez souvent aucune couverture collective : une police individuelle est alors votre principale protection. Nous pouvons aussi examiner vos avantages collectifs pour repérer d'éventuelles lacunes."
      ]
    },
    {
      "heading": "Combien coûte l'assurance invalidité au Canada ?",
      "paragraphs": [
        "La prime dépend de votre âge, de votre profession, de votre revenu, du montant de la prestation, du délai de carence et de la période de prestations. Un délai de carence plus long ou une période de prestations plus courte réduit le coût, alors que des options comme l'indexation au coût de la vie l'augmentent.",
        "Comme les définitions d'invalidité et les protections varient selon l'assureur, nous comparons le prix et le libellé de la police chez plus de 20 assureurs."
      ]
    },
    {
      "heading": "Assurance invalidité pour les travailleurs autonomes",
      "paragraphs": [
        "Les professionnels et propriétaires d'entreprise autonomes n'ont pas de régime d'employeur et ne disposent que de programmes gouvernementaux limités. L'assurance invalidité peut protéger votre revenu personnel et, selon sa conception, aider à couvrir les frais généraux de l'entreprise.",
        "Indiquez-nous votre profession et votre revenu et nous vous présenterons les options qui s'offrent à vous."
      ]
    }
  ],
  related: [
    { label: "Critical illness insurance", labelFr: "Assurance maladies graves", href: "/services/critical-illness" },
    { label: "Term life insurance", labelFr: "Assurance vie temporaire", href: "/services/term-life" },
    { label: "Whole life insurance", labelFr: "Assurance vie entière", href: "/services/whole-life" },
  ],
  bestFor: [
    "Self-employed professionals and business owners",
    "Anyone whose family depends on their income",
    "Employees with inadequate group coverage",
    "High-income earners with significant financial obligations",
    "Anyone who can't afford to go months without income",
  ],
  bestForFr: [
    "Professionnels autonomes et propriétaires d'entreprise",
    "Toute personne dont la famille dépend de son revenu",
    "Employés ayant une couverture collective insuffisante",
    "Personnes à revenus élevés ayant des obligations financières importantes",
    "Toute personne qui ne pourrait pas se permettre de passer plusieurs mois sans revenu",
  ],
  faqs: [
    { q: "What is the elimination period?", a: "The elimination period is how long you must be disabled before benefits start, typically 30, 60, 90, or 120 days." },
    { q: "How long do benefits last?", a: "Benefit periods typically run 2 years, 5 years, or to age 65." },
    { q: "Can I get disability insurance if I have health issues?", a: "Yes, many carriers offer coverage with exclusions or rated premiums for pre-existing conditions." },
    { q: "Is my group disability coverage enough?", a: "Often no. Group plans typically cover only 60% of base salary, use restrictive definitions, and benefits may be taxable." },
    { q: "How much disability coverage can I get?", a: "Insurers typically limit coverage to 60-70% of your gross income from all sources." },
    {
      "q": "What is disability insurance?",
      "a": "Disability insurance pays you a monthly benefit, usually 60 to 70 percent of your income, if illness or injury stops you from working."
    },
    {
      "q": "How much does disability insurance cost in Canada?",
      "a": "Premiums depend on your age, occupation, income, benefit amount, elimination period and benefit period. We compare quotes from 20+ Canadian insurers for free."
    },
    {
      "q": "Is disability insurance worth it if I have group coverage at work?",
      "a": "Group coverage is a good start but may be limited, can be taxable and usually ends if you leave your job. A personal policy can fill gaps and goes with you."
    },
    {
      "q": "Are disability insurance benefits taxable?",
      "a": "Benefits from a personal policy whose premiums you pay yourself are generally received tax-free in Canada. Benefits from employer-paid group plans are generally taxable. Confirm with a tax advisor."
    }
  ],
  faqsFr: [
    { q: "Qu'est-ce que le délai de carence ?", a: "Le délai de carence est la durée pendant laquelle vous devez être invalide avant que les prestations commencent, généralement 30, 60, 90 ou 120 jours." },
    { q: "Combien de temps durent les prestations ?", a: "Les périodes de prestations durent généralement 2 ans, 5 ans, ou jusqu'à 65 ans." },
    { q: "Puis-je obtenir une assurance invalidité si j'ai des problèmes de santé ?", a: "Oui, de nombreux assureurs offrent une couverture avec des exclusions ou des primes majorées pour les conditions préexistantes." },
    { q: "Ma couverture collective est-elle suffisante ?", a: "Pas nécessairement. Les régimes collectifs peuvent généralement couvrir une partie du salaire, souvent autour de 60 %, et les prestations peuvent être imposables selon la façon dont les primes sont payées." },
    { q: "Quelle couverture invalidité puis-je obtenir ?", a: "Les assureurs limitent généralement la couverture à 60-70% de votre revenu brut de toutes sources." },
    {
      "q": "Qu'est-ce que l'assurance invalidité ?",
      "a": "L'assurance invalidité vous verse une prestation mensuelle, généralement de 60 à 70 % de votre revenu, si une maladie ou une blessure vous empêche de travailler."
    },
    {
      "q": "Combien coûte l'assurance invalidité au Canada ?",
      "a": "La prime dépend de votre âge, de votre profession, de votre revenu, du montant de la prestation, du délai de carence et de la période de prestations. Nous comparons gratuitement les soumissions de plus de 20 assureurs canadiens."
    },
    {
      "q": "L'assurance invalidité en vaut-elle la peine si j'ai une assurance collective au travail ?",
      "a": "L'assurance collective est un bon début, mais elle peut être limitée, imposable et prend généralement fin si vous quittez votre emploi. Une police individuelle comble les lacunes et vous suit."
    },
    {
      "q": "Les prestations d'assurance invalidité sont-elles imposables ?",
      "a": "Les prestations d'une police individuelle dont vous payez vous-même les primes sont généralement libres d'impôt au Canada. Celles d'un régime collectif payé par l'employeur sont généralement imposables. Validez avec un fiscaliste."
    }
  ],
};

export default function DisabilityPage() {
  return (
    <>
      <ServiceJsonLd slug="disability" name="Disability Insurance" description={metadata.description as string} faqs={data.faqs} />
      <ServicePageLayout data={data} />
    </>
  );
}
