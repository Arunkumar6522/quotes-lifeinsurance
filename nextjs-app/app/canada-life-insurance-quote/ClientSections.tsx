"use client";
import { useLang } from "@/lib/i18n";

// ── Small Intro (after hero) ─────────────────────────────────────────────────
export function CanadaLifeIntroSection() {
  const { lang } = useLang();
  const isFr = lang === "fr";

  const stats = [
    { value: "1847", label: isFr ? "Année de fondation" : "Year founded" },
    { value: "20+", label: isFr ? "Assureurs que nous comparons" : "Carriers we compare for you" },
    { value: "100%", label: isFr ? "Conseils gratuits" : "Free advice" },
  ];

  return (
    <section style={{ padding: "52px 0", background: "#fff", borderBottom: "1px solid var(--border)" }}>
      <div className="container">
        <div style={{ display: "grid", gap: "48px", alignItems: "center" }} className="carrier-intro-grid">
          <div>
            <p style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase", color: "var(--green)", marginBottom: "10px" }}>
              {isFr ? "QUI EST CANADA VIE ?" : "WHO IS CANADA LIFE?"}
            </p>
            <p style={{ fontSize: "17px", color: "var(--body)", lineHeight: 1.8, maxWidth: "680px" }}>
              {isFr
                ? "Canada Vie est l'une des plus anciennes compagnies d'assurance vie du pays : fondée en 1847, elle fait partie du groupe Great-West Lifeco. Elle offre notamment l'assurance temporaire, l'assurance vie entière, l'assurance vie universelle, l'assurance maladies graves et l'assurance invalidité."
                : "Canada Life is one of the country's longest-established life insurers: founded in 1847, it is part of the Great-West Lifeco group. Its range includes term life, whole life, universal life, critical illness and disability insurance."}
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", minWidth: "160px" }}>
            {stats.map((s) => (
              <div key={s.value} style={{ background: "var(--bg-soft)", borderRadius: "12px", padding: "14px 18px", textAlign: "center", border: "1px solid var(--border)" }}>
                <p style={{ fontSize: "22px", fontWeight: 900, color: "var(--green)", fontFamily: "var(--font-sora), sans-serif", marginBottom: "2px" }}>{s.value}</p>
                <p style={{ fontSize: "11px", color: "var(--muted)", lineHeight: 1.4 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`.carrier-intro-grid { grid-template-columns: 1fr auto; } @media(max-width:700px){.carrier-intro-grid{grid-template-columns:1fr!important;} }`}</style>
      </div>
    </section>
  );
}

export function CanadaLifeAdvisorsSection() {
  const { lang } = useLang();
  const isFr = lang === "fr";

  const advisors = [
    {
      name: "Denesh Logeswaran",
      role: isFr ? "Co-fondateur & Directeur" : "Co-Founder & Director",
      bio: isFr
        ? "Mentor d'une équipe croissante de conseillers agréés au Canada, Denesh se concentre sur des stratégies de protection pratiques et fiscalement avantageuses pour les familles et les entrepreneurs."
        : "A builder and mentor to a growing team of licensed agents across Canada, Denesh focuses on practical, tax-aware protection strategies for families and entrepreneurs.",
      image: "/testimonials/denesh.jpg",
    },
    {
      name: "Lucia Medina",
      role: isFr ? "Co-fondatrice & Directrice" : "Co-Founder & Director",
      bio: isFr
        ? "Reconnue pour sa défense des clients et ses normes de service rigoureuses, Lucia dirige nos opérations pour assurer un suivi rapide et une gestion proactive des polices."
        : "Known for her client advocacy and meticulous service standards, Lucia leads our service operations to ensure prompt follow-through and proactive policy maintenance.",
      image: "/testimonials/lucia.jpg",
    },
  ];

  return (
    <section style={{ padding: "64px 0", background: "#fff" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <p style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase", color: "var(--green)", marginBottom: "8px" }}>
            {isFr ? "CONSEILLERS INDÉPENDANTS" : "INDEPENDENT ADVISORS"}
          </p>
          <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 900, color: "var(--dark)", fontFamily: "var(--font-sora), sans-serif", marginBottom: "12px" }}>
            {isFr ? "Vos conseillers experts" : "Your Expert Advisors"}
          </h2>
          <p style={{ fontSize: "15px", color: "var(--muted)", maxWidth: "560px", margin: "0 auto", lineHeight: 1.7 }}>
            {isFr
              ? "Nous sommes des conseillers indépendants — pas des employés de Canada Vie. Nous comparons Canada Vie avec plus de 20 assureurs canadiens pour trouver votre meilleure couverture."
              : "We are independent advisors — not Canada Life employees. We compare Canada Life alongside 20+ Canadian carriers to find your best coverage at the lowest rate."}
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", maxWidth: "680px", margin: "0 auto" }}>
          {advisors.map((a) => (
            <div key={a.name} style={{ background: "var(--bg-soft)", borderRadius: "20px", padding: "32px 24px", textAlign: "center", border: "1px solid var(--border)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.image} alt={a.name} style={{ width: "96px", height: "96px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 16px", display: "block", border: "3px solid var(--green)" }} />
              <h3 style={{ fontSize: "17px", fontWeight: 800, color: "var(--dark)", marginBottom: "4px" }}>{a.name}</h3>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "var(--green)", textTransform: "uppercase", letterSpacing: "1.2px", marginBottom: "12px" }}>{a.role}</p>
              <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.65 }}>{a.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CanadaLifeInfoSection() {
  const { lang } = useLang();
  const isFr = lang === "fr";

  const stats = [
    { value: "1847", label: isFr ? "Année de fondation" : "Year founded" },
    { value: "Toronto", label: isFr ? "Siège social" : "Head office" },
    { value: "20+", label: isFr ? "Assureurs que nous comparons" : "Carriers we compare for you" },
    { value: "$0", label: isFr ? "Coût de nos conseils" : "Cost of our advice" },
  ];

  const products = [
    {
      name: isFr ? "Assurance temporaire" : "Term Life Insurance",
      type: isFr ? "Temporaire" : "Term",
      desc: isFr
        ? "Une protection abordable pour une période déterminée, idéale pour couvrir une hypothèque ou protéger des enfants à charge."
        : "Affordable protection for a set period, well suited to covering a mortgage or protecting dependent children.",
    },
    {
      name: isFr ? "Assurance vie entière" : "Whole Life Insurance",
      type: isFr ? "Permanente" : "Permanent",
      desc: isFr
        ? "Une couverture permanente avec valeur de rachat. Les polices participantes peuvent donner droit à des dividendes, qui ne sont pas garantis."
        : "Permanent coverage with cash value. Participating policies may pay dividends, which are not guaranteed.",
    },
    {
      name: isFr ? "Assurance vie universelle" : "Universal Life Insurance",
      type: isFr ? "Permanente" : "Permanent",
      desc: isFr
        ? "Une couverture permanente avec primes flexibles et options de placement à l'abri de l'impôt, adaptée à la planification successorale."
        : "Permanent coverage with flexible premiums and tax-sheltered investment options, suited to estate planning.",
    },
    {
      name: isFr ? "Maladies graves et invalidité" : "Critical Illness & Disability",
      type: isFr ? "Protection du revenu" : "Living benefits",
      desc: isFr
        ? "Une somme forfaitaire en cas de maladie grave ou un revenu de remplacement si vous ne pouvez plus travailler."
        : "A lump sum if you are diagnosed with a covered illness, or replacement income if you cannot work.",
    },
  ];

  return (
    <section style={{ padding: "72px 0", background: "var(--bg-soft)", borderTop: "1px solid var(--border)" }}>
      <div className="container">

        {/* Disclaimer */}
        <div style={{ background: "#fff", border: "1.5px solid var(--green)", borderRadius: "14px", padding: "18px 20px", marginBottom: "52px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }} aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <p style={{ fontSize: "13px", color: "var(--body)", lineHeight: 1.75, margin: 0 }}>
            <strong>{isFr ? "Avis de courtier indépendant : " : "Independent broker disclosure: "}</strong>
            {isFr
              ? "Quotes Life Insurance est exploité par DCW Financial Inc. Nous sommes des conseillers indépendants agréés par Experior Financial Group Inc. Cette page n'est pas un site Web de Canada Vie. Canada Vie n'a pas approuvé cette page."
              : "Quotes Life Insurance is operated by DCW Financial Inc. We are independent advisors licensed through Experior Financial Group Inc. This page is not a Canada Life website. Canada Life has not endorsed or approved this page."}
          </p>
        </div>

        {/* About */}
        <div style={{ marginBottom: "52px" }}>
          <p style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase", color: "var(--green)", marginBottom: "8px" }}>{isFr ? "À PROPOS DE CANADA VIE" : "ABOUT CANADA LIFE"}</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 900, color: "var(--dark)", fontFamily: "var(--font-sora), sans-serif", marginBottom: "16px" }}>
            {isFr ? "Canada Vie en bref" : "Canada Life at a glance"}
          </h2>
          <p style={{ fontSize: "15px", color: "var(--body)", lineHeight: 1.8, maxWidth: "720px", marginBottom: "36px" }}>
            {isFr
              ? "Canada Vie est une compagnie d'assurance vie canadienne fondée en 1847, dont le siège est à Toronto et qui fait partie du groupe Great-West Lifeco. Elle offre de l'assurance vie, de la protection du revenu et des solutions collectives aux particuliers, aux familles et aux entreprises. Comme courtiers indépendants, nous comparons ses tarifs et ses produits à ceux de plus de 20 assureurs pour trouver la meilleure option pour vous."
              : "Canada Life is a Canadian life insurance company founded in 1847, headquartered in Toronto and part of the Great-West Lifeco group. It offers life insurance, income protection and group benefits to individuals, families and businesses. As independent brokers, we compare its rates and products against 20+ carriers to find the best option for you."}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "16px" }}>
            {stats.map((s) => (
              <div key={s.value + s.label} style={{ background: "#fff", borderRadius: "14px", padding: "20px 16px", textAlign: "center", border: "1px solid var(--border)" }}>
                <p style={{ fontSize: "28px", fontWeight: 900, color: "var(--green)", fontFamily: "var(--font-sora), sans-serif", marginBottom: "6px" }}>{s.value}</p>
                <p style={{ fontSize: "12px", color: "var(--muted)", lineHeight: 1.5 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Products */}
        <div style={{ marginBottom: "40px" }}>
          <p style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase", color: "var(--green)", marginBottom: "8px" }}>{isFr ? "PRODUITS" : "PRODUCTS"}</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 900, color: "var(--dark)", fontFamily: "var(--font-sora), sans-serif", marginBottom: "24px" }}>
            {isFr ? "Produits d'assurance Canada Vie" : "Canada Life Insurance Products"}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
            {products.map((p) => (
              <div key={p.name} style={{ background: "#fff", borderRadius: "16px", padding: "22px 20px", border: "1px solid var(--border)" }}>
                <span style={{ fontSize: "10px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--green)", background: "var(--bg-soft)", padding: "3px 10px", borderRadius: "20px", display: "inline-block", marginBottom: "10px" }}>{p.type}</span>
                <h3 style={{ fontSize: "15px", fontWeight: 800, color: "var(--dark)", marginBottom: "8px" }}>{p.name}</h3>
                <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.65, margin: 0 }}>{p.desc}</p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: "11px", color: "var(--muted)", fontStyle: "italic", marginTop: "14px", lineHeight: 1.5 }}>
            {isFr
              ? "Les produits, les conditions et l'admissibilité varient selon le profil et la province. Demandez une soumission pour connaître les options qui s'appliquent à vous."
              : "Products, terms and eligibility vary by profile and province. Request a quote to see the options that apply to you."}
          </p>
        </div>

        {/* Official link */}
        <div style={{ background: "#fff", borderRadius: "14px", padding: "20px 24px", border: "1px solid var(--border)" }}>
          <h3 style={{ fontSize: "15px", fontWeight: 800, color: "var(--dark)", marginBottom: "12px" }}>
            {isFr ? "En savoir plus sur le site officiel de Canada Vie" : "Learn more on Canada Life's official site"}
          </h3>
          <a href="https://www.canadalife.com" target="_blank" rel="noopener noreferrer"
            style={{ fontSize: "13px", color: "#4285F4", display: "inline-flex", alignItems: "center", gap: "6px", textDecoration: "none" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            canadalife.com
          </a>
        </div>

      </div>
    </section>
  );
}
