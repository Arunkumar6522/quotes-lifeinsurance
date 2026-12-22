// Server-rendered JSON-LD for carrier landing pages: Service + BreadcrumbList (+ FAQPage when FAQs are shown).
const SITE = "https://quotes-lifeinsurance.com";

export default function CarrierJsonLd({
  slug, carrier, description, faqs,
}: { slug: string; carrier: string; description: string; faqs?: { q: string; a: string }[] }) {
  const url = `${SITE}/${slug}/`;
  const name = `${carrier} Life Insurance Quotes`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType: "Life insurance brokerage",
        description,
        url,
        provider: { "@type": "InsuranceAgency", "@id": `${SITE}/#organization`, name: "DCW Financial Inc." },
        areaServed: [{ "@type": "Country", name: "Canada" }, { "@type": "AdministrativeArea", name: "Quebec" }],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
      ...(faqs?.length ? [{
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }] : []),
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
