"use client";
import { useLang } from "@/lib/i18n";

/** Independent advisors strip — shown on lead-form service pages */
export default function ServiceTrustSection() {
  const { lang } = useLang();
  const isFr = lang === "fr";

  const advisors = [
    {
      name: "Denesh Logeswaran",
      role: isFr ? "Co-fondateur & Directeur" : "Co-Founder & Director",
      bio: isFr
        ? "Mentor d'une équipe de conseillers agréés, Denesh se concentre sur des stratégies de protection pratiques et fiscalement avantageuses pour les familles et les entrepreneurs."
        : "A mentor to a growing team of licensed agents, Denesh focuses on practical, tax-aware protection strategies for families and entrepreneurs.",
      image: "/testimonials/denesh.jpg",
    },
    {
      name: "Lucia Medina",
      role: isFr ? "Co-fondatrice & Directrice" : "Co-Founder & Director",
      bio: isFr
        ? "Lucia dirige nos opérations de service pour assurer un suivi rapide et une gestion proactive de chaque police."
        : "Lucia leads our service operations to ensure prompt follow-through and proactive policy maintenance for every client.",
      image: "/testimonials/lucia.jpg",
    },
  ];

  return (
    <section style={{ padding: "56px 0", background: "var(--bg-soft)", borderBottom: "1px solid var(--border)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <p style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase", color: "var(--green)", marginBottom: "8px" }}>
            {isFr ? "VOS CONSEILLERS INDÉPENDANTS" : "YOUR INDEPENDENT ADVISORS"}
          </p>
          <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)", fontWeight: 900, color: "var(--dark)", fontFamily: "var(--font-sora), sans-serif", marginBottom: "8px" }}>
            {isFr ? "Pas des employés d'assureurs — des courtiers indépendants" : "Not insurer employees — independent brokers"}
          </h2>
          <p style={{ fontSize: "14px", color: "var(--muted)", maxWidth: "520px", margin: "0 auto" }}>
            {isFr
              ? "DCW Financial Inc. est agréé AMF #179631. Nous comparons 20+ assureurs canadiens pour vous — jamais liés à un seul."
              : "DCW Financial Inc. is AMF Licensed #179631. We compare 20+ Canadian carriers for you — never tied to a single insurer."}
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", maxWidth: "680px", margin: "0 auto" }}>
          {advisors.map((a) => (
            <div key={a.name} style={{ background: "#fff", borderRadius: "20px", padding: "28px 24px", textAlign: "center", border: "1px solid var(--border)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.image} alt={a.name} style={{ width: "88px", height: "88px", borderRadius: "50%", objectFit: "cover", margin: "0 auto 14px", display: "block", border: "3px solid var(--green)" }} />
              <h3 style={{ fontSize: "16px", fontWeight: 800, color: "var(--dark)", marginBottom: "3px" }}>{a.name}</h3>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "var(--green)", textTransform: "uppercase", letterSpacing: "1.2px", marginBottom: "10px" }}>{a.role}</p>
              <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.6 }}>{a.bio}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 600px) {
          .svc-trust-section { padding: 40px 0 !important; }
          .svc-trust-section h2 { font-size: 1.3rem !important; }
          .svc-trust-section p { font-size: 13px !important; }
        }
      `}</style>
    </section>
  );
}
