import type { Faq } from "@/components/FaqAccordion";

/** Broker-neutral FAQs for a carrier landing page. Names are interpolated; claims stay generic and verifiable. */
export function carrierFaqs(name: string, nameFr: string = name): { en: Faq[]; fr: Faq[] } {
  return {
    en: [
      { q: `Can I buy ${name} life insurance through a broker?`, a: `Yes. Independent brokers such as DCW Financial Inc. are licensed to place policies with many insurers, including ${name}. The insurer sets the premium and pays the broker's commission, so our advice costs you nothing.` },
      { q: `Is it cheaper to buy ${name} insurance direct or through a broker?`, a: `The insurer sets the premium for a given policy, and a broker does not add fees on top of it. Going through a broker gives you the same ${name} product plus side-by-side comparisons with 20+ other Canadian carriers and help with the application.` },
      { q: `How do I get a ${name} life insurance quote?`, a: `Fill in the short form at the top of this page. A licensed advisor will compare ${name} with other insurers for your age, health and budget and send you the best options. It is free and there is no obligation.` },
      { q: `Is ${name} the right insurer for me?`, a: `It depends on your age, health, budget and goals. Insurers differ on price, underwriting, riders and conversion options, which is why we compare ${name} against other carriers instead of recommending one by default.` },
      { q: `Are you affiliated with ${name}?`, a: `No. Quotes Life Insurance is operated by DCW Financial Inc., an independent brokerage licensed with the AMF (#179631) and contracted through Experior Financial Group Inc. This page is not a ${name} website and ${name} has not endorsed it.` },
    ],
    fr: [
      { q: `Puis-je souscrire une assurance vie ${nameFr} par l'entremise d'un courtier ?`, a: `Oui. Les courtiers indépendants comme DCW Financial Inc. sont autorisés à offrir les produits de nombreux assureurs, dont ${nameFr}. L'assureur fixe la prime et rémunère le courtier : nos conseils ne vous coûtent rien.` },
      { q: `Est-ce moins cher d'acheter ${nameFr} directement ou par un courtier ?`, a: `L'assureur fixe la prime d'une police donnée et le courtier n'ajoute aucuns frais. En passant par un courtier, vous obtenez le même produit ${nameFr}, plus une comparaison avec plus de 20 autres assureurs canadiens et de l'aide pour la demande.` },
      { q: `Comment obtenir une soumission d'assurance vie ${nameFr} ?`, a: `Remplissez le court formulaire en haut de cette page. Un conseiller agréé comparera ${nameFr} avec d'autres assureurs selon votre âge, votre santé et votre budget, puis vous enverra les meilleures options. C'est gratuit et sans engagement.` },
      { q: `${nameFr} est-il le bon assureur pour moi ?`, a: `Cela dépend de votre âge, de votre santé, de votre budget et de vos objectifs. Les assureurs diffèrent par le prix, la souscription, les garanties complémentaires et les options de conversion : nous comparons donc ${nameFr} aux autres assureurs plutôt que d'en recommander un par défaut.` },
      { q: `Êtes-vous affilié à ${nameFr} ?`, a: `Non. Quotes Life Insurance est exploité par DCW Financial Inc., un courtage indépendant titulaire d'un permis de l'AMF (#179631) et contracté par l'entremise d'Experior Financial Group Inc. Cette page n'est pas un site de ${nameFr} et ${nameFr} ne l'a pas approuvée.` },
    ],
  };
}
