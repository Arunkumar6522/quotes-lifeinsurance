"use client";
import { useLang } from "@/lib/i18n";

export interface Faq { q: string; a: string }

/** Visible FAQ (native <details>, so every answer is in the static HTML for crawlers and LLMs). */
export default function FaqAccordion({
  faqs, faqsFr, heading, headingFr, eyebrow = "FAQ", eyebrowFr = "FAQ", background = "#fff",
}: {
  faqs: Faq[]; faqsFr?: Faq[]; heading: string; headingFr?: string; eyebrow?: string; eyebrowFr?: string; background?: string;
}) {
  const { lang } = useLang();
  const fr = lang === "fr";
  const list = fr && faqsFr ? faqsFr : faqs;
  return (
    <section style={{ padding: "64px 0", background }}>
      <div className="container" style={{ maxWidth: 860 }}>
        <p style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", color: "var(--green)", marginBottom: 8, textAlign: "center" }}>{fr ? eyebrowFr : eyebrow}</p>
        <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.1rem)", fontWeight: 900, color: "var(--dark)", fontFamily: "var(--font-sora), sans-serif", textAlign: "center", marginBottom: 28 }}>
          {fr && headingFr ? headingFr : heading}
        </h2>
        <div>
          {list.map((f) => (
            <details key={f.q} className="faqx-item">
              <summary className="faqx-q">{f.q}</summary>
              <p className="faqx-a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <style>{`
        .faqx-item { border: 1px solid var(--border); border-radius: 14px; background: #fff; margin-bottom: 12px; overflow: hidden; }
        .faqx-q { cursor: pointer; list-style: none; padding: 18px 22px; font-weight: 800; font-size: 15px; color: var(--dark); display: flex; justify-content: space-between; gap: 16px; align-items: center; }
        .faqx-q::-webkit-details-marker { display: none; }
        .faqx-q::after { content: "+"; color: var(--green); font-size: 22px; font-weight: 700; line-height: 1; flex-shrink: 0; }
        .faqx-item[open] .faqx-q::after { content: "–"; }
        .faqx-a { padding: 0 22px 20px; font-size: 14px; color: var(--body); line-height: 1.8; margin: 0; }
      `}</style>
    </section>
  );
}
