"use client";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/i18n";

export default function Footer() {
  const { t, lang } = useLang();

  const navLinks = [
    { label: t.home,       href: "/" },
    { label: t.about,      href: "/about" },
    { label: t.contact,    href: "/contact" },
    { label: lang === "fr" ? "Calculez votre devis" : "Calculate Your Quote", href: "/quote-calculator" },
  ];

  const serviceLinks = [
    { label: t.termLife,       href: "/services/term-life" },
    { label: t.wholeLife,      href: "/services/whole-life" },
    { label: t.universalLife,  href: "/services/universal-life" },
    { label: t.permanentLife,  href: "/services/permanent-life" },
    { label: t.disability,     href: "/services/disability" },
  ];

  const carrierLinks = [
    { label: "Manulife",    href: "/manulife-insurance-quote" },
    { label: "Foresters",   href: "/foresters-life-insurance-quote" },
    { label: "ivari",       href: "/ivari-life-insurance-quote" },
    { label: "Canada Life", href: "/canada-life-insurance-quote" },
  ];

  return (
    <footer className="footer">
      <div className="container footer-grid">

        {/* Col 1 — Brand */}
        <div className="footer-brand">
          <Link href="/" className="footer-logo-link">
            <Image 
              src="/white.png" 
              alt="Quotes Life Insurance" 
              width={180} 
              height={50}
              style={{ objectFit: "contain", maxWidth: "160px", height: "auto" }}
            />
          </Link>

          <p className="footer-desc">
            {t.footerTagline} {t.footerFounders}
          </p>

          {/* Contact chips */}
          <div className="footer-chips">
            <a href="mailto:info@quotes-lifeinsurance.com" className="footer-chip">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              {lang === "fr" ? "Courriel" : "Email"}
            </a>
            <span className="footer-chip">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              4900 Jean-Talon Ouest, Unit 200, Montréal, QC
            </span>
          </div>

          {/* AMF line — compact */}
          <p className="footer-amf">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{display:"inline",verticalAlign:"middle",marginRight:"5px"}}>
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <polyline points="9 12 11 14 15 10"/>
            </svg>
            {t.footerAmfNumbers}
          </p>
        </div>

        {/* Col 2 — Quick Links */}
        <div className="footer-col">
          <h4 className="footer-col-h">{t.footerLinks}</h4>
          <ul className="footer-list">
            {navLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="footer-link">
                  <span className="footer-arrow">›</span>{l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 — Services */}
        <div className="footer-col">
          <h4 className="footer-col-h">{t.footerServices}</h4>
          <ul className="footer-list">
            {serviceLinks.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="footer-link">
                  <span className="footer-arrow">›</span>{s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col — Carriers (crawlable links to every carrier landing page) */}
        <div className="footer-col">
          <h4 className="footer-col-h">{lang === "fr" ? "Nos assureurs" : "Our Carriers"}</h4>
          <ul className="footer-list">
            {carrierLinks.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="footer-link">
                  <span className="footer-arrow">›</span>{c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="footer-bar">
        <div className="container footer-bar-inner">
          <p className="footer-copy">
            © {new Date().getFullYear()} {t.footerCopyright}
          </p>
          <div className="footer-bar-links">
            <Link href="/privacy-policy" className="footer-bar-link">{t.footerPrivacy}</Link>
            <span className="footer-bar-sep">·</span>
            <Link href="/terms" className="footer-bar-link">{t.footerTerms}</Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer { background: #0e1420; color: #fff; }

        /* 3-col grid — brand left, quick links center, services right */
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 48px;
          padding: 56px 0 48px;
        }
        @media (max-width: 800px) {
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; padding: 40px 0 32px; }
          .footer-brand { grid-column: 1 / -1; padding-top: 8px; }
        }
        @media (max-width: 500px) {
          .footer-grid { grid-template-columns: 1fr; }
          .footer-brand { padding-top: 8px; }
        }

        /* Brand col */
        .footer-logo-link { display: inline-block; margin-bottom: 16px; }
        .footer-desc {
          font-size: 13px; color: rgba(255,255,255,0.72);
          line-height: 1.7; margin-bottom: 18px; max-width: 280px;
        }
        .footer-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
        .footer-chip {
          display: inline-flex; align-items: center; gap: 5px;
          font-size: 12px; font-weight: 600;
          color: rgba(255,255,255,0.82);
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 50px; padding: 5px 12px;
          text-decoration: none; transition: color 0.15s, background 0.15s;
        }
        .footer-chip:hover { color: var(--green); background: rgba(0,167,89,0.12); border-color: rgba(0,167,89,0.25); }
        .footer-amf {
          font-size: 11px; color: rgba(255,255,255,0.55); line-height: 1.5;
        }
        .footer-amf svg { color: var(--green); }

        /* Link cols */
        .footer-col-h {
          font-size: 10px; font-weight: 800; letter-spacing: 2px;
          text-transform: uppercase; color: rgba(255,255,255,0.55);
          margin-bottom: 18px;
        }
        .footer-list { list-style: none; display: flex; flex-direction: column; gap: 9px; }
        .footer-link {
          display: flex; align-items: center; gap: 5px;
          font-size: 13px; color: rgba(255,255,255,0.75);
          text-decoration: none; transition: color 0.15s;
        }
        .footer-link:hover { color: var(--green); }
        .footer-arrow {
          color: var(--green); font-size: 15px; line-height: 1;
          transition: transform 0.15s;
        }
        .footer-link:hover .footer-arrow { transform: translateX(2px); }

        /* Bottom bar */
        .footer-bar { border-top: 1px solid rgba(255,255,255,0.1); }
        .footer-bar-inner {
          display: flex; align-items: center;
          justify-content: space-between; flex-wrap: wrap;
          gap: 10px; padding: 16px 0;
        }
        .footer-copy { font-size: 11.5px; color: rgba(255,255,255,0.5); }
        .footer-bar-links { display: flex; align-items: center; gap: 8px; }
        .footer-bar-link {
          font-size: 11.5px; color: rgba(255,255,255,0.5);
          text-decoration: none; transition: color 0.15s;
        }
        .footer-bar-link:hover { color: rgba(255,255,255,0.85); }
        .footer-bar-sep { color: rgba(255,255,255,0.2); font-size: 11px; }
      `}</style>
    </footer>
  );
}
