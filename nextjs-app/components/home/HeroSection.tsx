"use client";
import { useEffect, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { useModal } from "@/lib/modal";
import StepLeadForm from "@/components/StepLeadForm";
import { usePathname } from "next/navigation";

const fadeUp = (delay = 0): Variants => ({
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] } },
});
const fadeLeft = (delay = 0): Variants => ({
  hidden: { opacity: 0, x: 48 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
});

export default function HeroSection({
  overrideH1a,
  overrideH1b,
  overrideSub,
  overrideH1aFr,
  overrideH1bFr,
  overrideSubFr,
  carrierLogo,
  carrierName,
  customForm,
  formCarrier,
  formTypes,
  formType,
  formLabel,
}: {
  overrideH1a?: string;
  overrideH1b?: string;
  overrideSub?: string;
  overrideH1aFr?: string;
  overrideH1bFr?: string;
  overrideSubFr?: string;
  carrierLogo?: string;
  carrierName?: string;
  /** @deprecated LeadCapture is no longer used; kept so existing pages still compile. */
  formToken?: string;
  customForm?: React.ReactNode; // replace the built-in form on a specific page
  formCarrier?: string; // tag for where the lead came from (defaults from the page)
  formTypes?: string[]; // which insurance types the first question offers
  formType?: string; // insurance type already known from the page: skips the first question
  formLabel?: string;
} = {}) {
  const { t, lang } = useLang();
  const { openModal } = useModal();
  const formCol = useRef<HTMLDivElement>(null);
  // Phones: keep the intro paragraph below the first screen, so the visitor sees only the title and the form until they scroll.
  useEffect(() => {
    const el = formCol.current;
    if (!el) return;
    const place = () => {
      if (window.innerWidth > 900) { el.style.marginBottom = ""; return; }
      el.style.marginBottom = "";
      const bottom = el.getBoundingClientRect().bottom + window.scrollY;
      const gap = window.innerHeight - bottom;
      if (gap > 0) el.style.marginBottom = `${Math.ceil(gap) + 12}px`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    window.addEventListener("resize", place);
    return () => { ro.disconnect(); window.removeEventListener("resize", place); };
  }, []);
  const pathname = usePathname() || "/";
  const carrierTag = formCarrier ?? (pathname === "/" ? "home" : pathname.replace(/\/+$/, "").split("/").pop()!.replace(/-?(life-)?insurance-quote$/, "") || "website");

  const isFr = lang === "fr";
  const h1a = (isFr && overrideH1aFr) ? overrideH1aFr : (overrideH1a ?? t.heroH1a);
  const h1b = (isFr && overrideH1bFr) ? overrideH1bFr : (overrideH1b ?? t.heroH1b);
  const sub = (isFr && overrideSubFr) ? overrideSubFr : (overrideSub ?? t.heroSub);

  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-grid">

          <motion.div initial="hidden" animate="show" className="hero-copy">
            <motion.h1 variants={fadeUp(0.08)} className="hero-h1">
              <span className="hero-h1-line">{h1a}</span>{" "}
              <span style={{ color: "var(--green)" }} className="hero-h1-line">{h1b}</span>
              {!overrideH1a && t.heroH1c && <span className="hero-h1-line hero-h1-sub">{t.heroH1c}</span>}
            </motion.h1>
            <motion.p variants={fadeUp(0.15)} className="hero-sub">
              {sub}{" "}
              <strong style={{ color: "var(--green)", fontWeight: 800 }}>{t.heroFree}</strong>.
            </motion.p>
            <motion.div variants={fadeUp(0.22)} className="hero-ctas">
              <button onClick={openModal} className="btn-primary">{t.heroCta1}</button>
              <Link href="/about" className="hero-learn-btn" aria-label="Learn more about Quotes Life Insurance and our team">
                {t.heroCta2}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </motion.div>
          </motion.div>

          {/* srcDoc embeds HTML directly — no HTTP request, no 404, no wrong page loading */}
          <motion.div initial="hidden" animate="show" variants={fadeLeft(0.18)} className="hero-form-col" ref={formCol}>
            {formLabel && (
              <div className="hero-form-label"><span>{formLabel}</span></div>
            )}
            <div style={{ overflow: "hidden", borderRadius: "16px", lineHeight: 0 }}>
              {customForm ?? <StepLeadForm carrier={carrierTag} types={formTypes} presetType={formType} />}
            </div>
          </motion.div>

        </div>
      </div>

      <style suppressHydrationWarning>{`
        .hero-section { background: #f4f6f8; position: relative; }
        .hero-container { padding-top: 60px; padding-bottom: 60px; }
        .hero-grid { display: grid; grid-template-columns: 55fr 45fr; gap: 48px; align-items: flex-start; }
        .hero-copy { display: flex; flex-direction: column; }
        .hero-h1 { font-size: clamp(2.4rem, 5.5vw, 4rem); font-weight: 900; line-height: 1.08; letter-spacing: -0.03em; color: var(--dark); margin-bottom: 20px; font-family: var(--font-sora), sans-serif; }
        .hero-h1-line { display: block; white-space: pre-line; }
        .hero-h1-sub { font-size: 0.68em; font-weight: 700; color: #6b7280; letter-spacing: -0.01em; }
        .hero-sub { font-size: 16px; color: #4b5563; line-height: 1.8; margin-bottom: 32px; max-width: 460px; }
        .hero-ctas { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 36px; }
        .hero-learn-btn { display: inline-flex; align-items: center; gap: 8px; padding: 13px 24px; border-radius: 50px; border: 2px solid var(--border); color: var(--dark); font-size: 14px; font-weight: 700; background: #fff; text-decoration: none; transition: all 0.2s ease; }
        .hero-learn-btn:hover { border-color: var(--green); color: var(--green); transform: translateY(-2px); }
        .hero-learn-btn svg { transition: transform 0.2s; }
        .hero-learn-btn:hover svg { transform: translateX(3px); }
        .hero-form-col { width: 100%; }
        .hero-form-label { display: none; }
        .qs-iframe { width: 100%; height: 720px; border: none; border-radius: 16px; display: block; background: #fff; box-shadow: 0 4px 24px rgba(0,0,0,0.07); }
        @media (max-width: 900px) { .hero-grid { grid-template-columns: 1fr !important; gap: 0 !important; display: flex !important; flex-direction: column !important; } .hero-copy { display: contents; } .hero-h1 { order: 1; margin-bottom: 16px !important; padding-top: 20px; } .hero-form-col { order: 2; margin-top: 12px; } .hero-sub { order: 3; margin-top: 20px; } .hero-ctas { order: 4; } .qs-iframe { height: 720px; } .hero-form-label { display: flex; align-items: center; justify-content: center; padding: 10px 16px; margin-bottom: 10px; background: var(--green); border-radius: 12px; } .hero-form-label span { font-size: 14px; font-weight: 800; color: #fff; letter-spacing: -0.01em; text-align: center; } }
        @media (max-width: 600px) { .hero-container { padding-top: 6px !important; padding-bottom: 32px !important; } .hero-h1 { font-size: clamp(1.7rem, 8vw, 2.1rem) !important; line-height: 1.12 !important; margin-bottom: 6px !important; padding-top: 6px !important; letter-spacing: -0.02em !important; } .hero-form-col { margin-top: 4px !important; } .hero-sub { font-size: 17.5px !important; line-height: 1.7 !important; } .hero-ctas { flex-direction: column; gap: 10px; } .hero-ctas button, .hero-ctas .hero-learn-btn { width: 100%; justify-content: center; text-align: center; } .hero-form-col { margin-left: -20px; margin-right: -20px; width: calc(100% + 40px); } .qs-iframe { height: 780px; border-radius: 0; } }
      `}</style>
    </section>
  );
}
