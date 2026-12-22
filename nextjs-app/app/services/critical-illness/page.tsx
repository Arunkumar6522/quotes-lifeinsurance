import ServicePageLayout from "@/components/ServicePageLayout";
import type { Metadata } from "next";
import { serviceMetadata } from "@/lib/seo";
import ServiceJsonLd from "@/components/ServiceJsonLd";

export const metadata: Metadata = serviceMetadata({
  slug: "critical-illness",
  title: "Critical Illness Insurance Canada | Quotes, Cost & Coverage",
  description:
    "Compare critical illness insurance quotes in Canada. A tax-free lump sum on diagnosis of cancer, heart attack, stroke and more. 20+ insurers. Free broker advice.",
  keywords: [
    "critical illness insurance Canada",
    "critical illness insurance quote",
    "critical illness insurance cost",
    "critical illness insurance cost per month",
    "critical illness insurance tax free",
    "is critical illness insurance taxable",
    "critical illness insurance conditions covered",
    "critical illness vs life insurance",
    "best critical illness insurance Canada",
    "critical illness insurance return of premium",
    "critical illness insurance Montreal",
    "critical illness insurance Quebec",
    "critical illness insurance broker",
    "assurance maladies graves",
    "assurance maladies graves Québec",
    "soumission assurance maladies graves",
    "assurance maladies graves coût",
    "courtier assurance maladies graves Montréal"
  ],
  ogAlt: "Critical Illness Insurance quotes in Canada — DCW Financial Inc.",
});

const data = {
  title: "Critical Illness Coverage",
  titleFr: "Couverture maladies graves",
  tagline: "A tax-free lump sum payment when you're diagnosed with a serious illness.",
  taglineFr: "Un versement forfaitaire non imposable lors du diagnostic d'une maladie grave.",
  icon: "🏥",
  color: "var(--green)",
  description: "Critical illness insurance pays you a tax-free lump sum if you're diagnosed with a covered serious illness such as cancer, heart attack, or stroke. CI gives you a single large payment to use however you need: medical costs, travel for treatment, paying off your mortgage, or maintaining your lifestyle while you recover.",
  descriptionFr: "L'assurance maladies graves vous verse un montant forfaitaire non imposable si vous êtes diagnostiqué avec une maladie grave couverte comme le cancer, une crise cardiaque ou un AVC. CI vous donne un paiement unique à utiliser comme vous le souhaitez : frais médicaux, déplacement pour traitement ou remboursement de votre hypothèque.",
  highlights: [
    { heading: "Tax-free lump-sum payment", text: "Upon diagnosis and surviving the waiting period (usually 30 days), you receive a tax-free lump sum, typically $25,000 to $2,000,000, with no restrictions on how you spend it." },
    { heading: "Covers 25+ critical conditions", text: "Standard policies cover life-threatening cancer, heart attack, stroke, and coronary artery bypass. Enhanced policies cover 25+ conditions." },
    { heading: "Return of premium option", text: "Many carriers offer a return of premium rider. If you never make a claim, you get all your premiums back at a specified age or at death." },
    { heading: "Complements your health and life insurance", text: "Provincial health insurance covers treatment, but not your mortgage, lost income, or travel costs. CI fills this critical gap." },
  ],
  highlightsFr: [
    { heading: "Paiement forfaitaire non imposable", text: "Après le diagnostic et la survie à la période d'attente (généralement 30 jours), vous recevez un forfait non imposable, généralement de 25 000 $ à 2 000 000 $." },
    { heading: "Couvre 25+ maladies graves", text: "Les polices standard couvrent le cancer, la crise cardiaque, l'AVC et le pontage coronarien. Les polices améliorées couvrent 25+ conditions." },
    { heading: "Option de remboursement de primes", text: "De nombreux assureurs offrent un avenant de remboursement de primes. Si vous ne faites jamais de réclamation, vous récupérez toutes vos primes." },
    { heading: "Complète votre assurance santé et vie", text: "L'assurance maladie provinciale couvre les traitements, mais pas votre hypothèque, votre revenu perdu ou vos frais de déplacement. CI comble cette lacune." },
  ],
  sections: [
    {
      "heading": "What does critical illness insurance cover in Canada?",
      "paragraphs": [
        "Critical illness insurance pays you a lump sum if you are diagnosed with a covered condition and meet the policy definition. Most policies cover life-threatening cancer, heart attack and stroke, and many cover 25 or more conditions such as coronary bypass surgery, kidney failure, multiple sclerosis, Parkinson's disease and major organ transplants.",
        "Each condition has its own definition, waiting periods and exclusions, and some early-stage conditions are covered only partly or not at all. Definitions differ between insurers, so we compare them for you rather than just comparing price."
      ]
    },
    {
      "heading": "Is critical illness insurance taxable in Canada?",
      "paragraphs": [
        "In Canada, the lump sum from a critical illness policy that you pay for personally is generally received tax-free. Because tax rules can differ for group and employer-paid plans, confirm your situation with a tax advisor.",
        "You can spend the money however you need: replace income, pay for treatment not covered by public health care, cover a mortgage or support your family during recovery."
      ]
    },
    {
      "heading": "How much does critical illness insurance cost per month?",
      "paragraphs": [
        "Premiums depend on your age, gender, smoking status, the number of conditions covered, the benefit amount and whether you add options such as return of premium. Buying younger and healthier locks in a lower rate.",
        "Rates vary notably between insurers, so a side-by-side comparison can save a lot over the life of the policy. We compare 20+ carriers at no cost."
      ]
    },
    {
      "heading": "Critical illness insurance vs. life insurance and disability insurance",
      "paragraphs": [
        "Life insurance pays your family when you die. Critical illness insurance pays you while you are alive after a covered diagnosis. Disability insurance replaces a portion of your income if you cannot work. They protect against different risks, and many people combine them.",
        "Some insurers let you add critical illness as a rider on a life policy, which can lower the combined cost. Ask us to quote both options."
      ]
    }
  ],
  sectionsFr: [
    {
      "heading": "Que couvre l'assurance maladies graves au Canada ?",
      "paragraphs": [
        "L'assurance maladies graves verse une somme forfaitaire si vous recevez un diagnostic d'une maladie couverte et que vous répondez à la définition de la police. La plupart des polices couvrent le cancer menaçant la vie, la crise cardiaque et l'AVC, et plusieurs couvrent 25 maladies ou plus : pontage coronarien, insuffisance rénale, sclérose en plaques, maladie de Parkinson, greffes d'organes majeures, etc.",
        "Chaque maladie a sa propre définition, ses délais de carence et ses exclusions, et certaines affections à un stade précoce sont couvertes en partie ou pas du tout. Les définitions varient selon l'assureur : nous les comparons pour vous, pas seulement le prix."
      ]
    },
    {
      "heading": "L'assurance maladies graves est-elle imposable au Canada ?",
      "paragraphs": [
        "Au Canada, la somme forfaitaire d'une police d'assurance maladies graves que vous payez personnellement est généralement reçue en franchise d'impôt. Les règles peuvent différer pour les régimes collectifs ou payés par l'employeur : confirmez votre situation avec un fiscaliste.",
        "Vous utilisez l'argent comme vous le souhaitez : remplacer votre revenu, payer des soins non couverts par le régime public, rembourser l'hypothèque ou soutenir votre famille pendant votre rétablissement."
      ]
    },
    {
      "heading": "Combien coûte l'assurance maladies graves par mois ?",
      "paragraphs": [
        "La prime dépend de votre âge, de votre sexe, de votre statut de fumeur, du nombre de maladies couvertes, du montant de la prestation et des options comme le remboursement des primes. Souscrire plus jeune et en meilleure santé permet de verrouiller un meilleur tarif.",
        "Les tarifs varient beaucoup d'un assureur à l'autre : une comparaison côte à côte peut représenter de grandes économies. Nous comparons plus de 20 assureurs sans frais."
      ]
    },
    {
      "heading": "Maladies graves, assurance vie et assurance invalidité",
      "paragraphs": [
        "L'assurance vie verse une prestation à votre famille à votre décès. L'assurance maladies graves vous verse une somme de votre vivant après un diagnostic couvert. L'assurance invalidité remplace une partie de votre revenu si vous ne pouvez pas travailler. Ces protections couvrent des risques différents et plusieurs les combinent.",
        "Certains assureurs permettent d'ajouter les maladies graves en avenant à une police vie, ce qui peut réduire le coût total. Demandez-nous de soumissionner les deux options."
      ]
    }
  ],
  related: [
    { label: "Term life insurance", labelFr: "Assurance vie temporaire", href: "/services/term-life" },
    { label: "Disability insurance", labelFr: "Assurance invalidité", href: "/services/disability" },
    { label: "Whole life insurance", labelFr: "Assurance vie entière", href: "/services/whole-life" },
  ],
  bestFor: [
    "Anyone with a family history of cancer or heart disease",
    "Self-employed individuals without group benefits",
    "Parents wanting financial protection during illness",
    "People with high financial obligations (mortgage, business)",
    "Anyone who wants peace of mind beyond basic coverage",
  ],
  bestForFr: [
    "Toute personne avec des antécédents familiaux de cancer ou de maladie cardiaque",
    "Travailleurs autonomes sans avantages collectifs",
    "Parents souhaitant une protection financière en cas de maladie",
    "Personnes avec des obligations financières élevées (hypothèque, entreprise)",
    "Toute personne souhaitant une tranquillité d'esprit au-delà de la couverture de base",
  ],
  faqs: [
    { q: "What conditions are covered?", a: "Most policies cover: life-threatening cancer, heart attack, stroke, coronary artery bypass surgery, kidney failure, major organ transplant, blindness, deafness, paralysis, and more." },
    { q: "How is critical illness different from disability insurance?", a: "Disability insurance replaces your income monthly if you can't work. Critical illness pays a one-time lump sum upon diagnosis, regardless of whether you can work." },
    { q: "Is the critical illness benefit taxable?", a: "No. The lump sum benefit paid from a personally owned critical illness policy is completely tax-free in Canada." },
    { q: "What is the waiting period?", a: "Most policies require you to survive 30 days after diagnosis before the benefit is paid." },
    { q: "Can I get CI insurance if I have pre-existing conditions?", a: "It depends on the condition and carrier. Some carriers specialize in higher-risk applicants." },
    {
      "q": "How much does critical illness insurance cost in Canada?",
      "a": "It depends on your age, smoking status, benefit amount and the conditions covered. Premiums vary between insurers, so compare quotes. We compare 20+ Canadian carriers for free."
    },
    {
      "q": "Is critical illness insurance taxable?",
      "a": "In Canada, the lump sum from a critical illness policy you pay for yourself is generally tax-free. Group and employer-paid plans can be treated differently, so confirm with a tax advisor."
    },
    {
      "q": "What is the difference between critical illness and life insurance?",
      "a": "Life insurance pays your beneficiaries when you die. Critical illness insurance pays you a lump sum while you are alive if you are diagnosed with a covered condition."
    },
    {
      "q": "Which conditions are covered by critical illness insurance?",
      "a": "Typically cancer, heart attack and stroke, plus many others depending on the policy, such as coronary bypass, kidney failure, multiple sclerosis and Parkinson's disease. Definitions and exclusions vary by insurer."
    },
    {
      "q": "Can I get critical illness insurance with a return of premium?",
      "a": "Many insurers offer a return of premium option that refunds your premiums if you do not claim, at a higher cost. We can quote policies with and without it."
    }
  ],
  faqsFr: [
    { q: "Quelles maladies sont couvertes ?", a: "La plupart des polices couvrent : le cancer, la crise cardiaque, l'AVC, le pontage coronarien, l'insuffisance rénale, la transplantation d'organe majeur, la cécité, la surdité, la paralysie et plus." },
    { q: "En quoi l'assurance maladies graves diffère-t-elle de l'assurance invalidité ?", a: "L'assurance invalidité remplace votre revenu mensuel si vous ne pouvez pas travailler. L'assurance maladies graves verse un montant forfaitaire unique lors du diagnostic." },
    { q: "La prestation maladies graves est-elle imposable ?", a: "Non. Le montant forfaitaire versé par une police personnelle est entièrement non imposable au Canada." },
    { q: "Qu'est-ce que la période d'attente ?", a: "La plupart des polices exigent que vous surviviez 30 jours après le diagnostic avant que la prestation soit versée." },
    { q: "Puis-je obtenir une assurance MI si j'ai des conditions préexistantes ?", a: "Cela dépend de la condition et de l'assureur. Certains assureurs se spécialisent dans les demandeurs à risque plus élevé." },
    {
      "q": "Combien coûte l'assurance maladies graves au Canada ?",
      "a": "Cela dépend de votre âge, de votre statut de fumeur, du montant de la prestation et des maladies couvertes. Les primes varient d'un assureur à l'autre : comparez. Nous comparons gratuitement plus de 20 assureurs canadiens."
    },
    {
      "q": "L'assurance maladies graves est-elle imposable ?",
      "a": "Au Canada, la somme forfaitaire d'une police d'assurance maladies graves que vous payez vous-même est généralement libre d'impôt. Les régimes collectifs ou payés par l'employeur peuvent être traités différemment : validez avec un fiscaliste."
    },
    {
      "q": "Quelle est la différence entre l'assurance maladies graves et l'assurance vie ?",
      "a": "L'assurance vie verse une prestation à vos bénéficiaires à votre décès. L'assurance maladies graves vous verse une somme forfaitaire de votre vivant si vous recevez un diagnostic d'une maladie couverte."
    },
    {
      "q": "Quelles maladies sont couvertes par l'assurance maladies graves ?",
      "a": "Généralement le cancer, la crise cardiaque et l'AVC, ainsi que plusieurs autres selon la police : pontage coronarien, insuffisance rénale, sclérose en plaques, maladie de Parkinson. Les définitions et exclusions varient selon l'assureur."
    },
    {
      "q": "Puis-je obtenir une assurance maladies graves avec remboursement des primes ?",
      "a": "Plusieurs assureurs offrent une option de remboursement des primes qui vous rembourse si vous ne faites pas de réclamation, moyennant un coût plus élevé. Nous pouvons soumissionner avec et sans cette option."
    }
  ],
};

export default function CriticalIllnessPage() {
  return (
    <>
      <ServiceJsonLd slug="critical-illness" name="Critical Illness Insurance" description={metadata.description as string} faqs={data.faqs} />
      <ServicePageLayout data={data} />
    </>
  );
}
