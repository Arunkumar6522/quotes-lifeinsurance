// Server-rendered JSON-LD for service pages (FAQPage + Service + BreadcrumbList).
// Rendered as a plain <script> so it ships in the static HTML for crawlers.
const SITE = "https://quotes-lifeinsurance.com";

export default function ServiceJsonLd({
  slug,
  name,
  description,
  faqs,
}: {
  slug: string;
  name: string;
  description: string;
  faqs: { q: string; a: string }[];
}) {
  const url = `${SITE}/services/${slug}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType: name,
        description,
        url,
        provider: { "@type": "InsuranceAgency", "@id": `${SITE}/#organization`, name: "DCW Financial Inc." },
        areaServed: [
          { "@type": "Country", name: "Canada" },
          { "@type": "AdministrativeArea", name: "Quebec" },
          { "@type": "City", name: "Montreal" },
        ],
        availableChannel: { "@type": "ServiceChannel", serviceUrl: `${url}#quote-form` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
