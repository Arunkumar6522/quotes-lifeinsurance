"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/i18n";
import { submitLead } from "@/lib/leadSubmit";
import { OTP_DEV_MOCK, OTP_ENABLED, sendOtp, verifyOtp } from "@/lib/otp";

/**
 * Built-in multi-step lead form (replaces the LeadCapture embed on pages that opt in).
 * Flow: type → province → smoker → term → coverage → name → date of birth → phone → SMS code → submit.
 */
type Bi = [string, string]; // [en, fr]
type Opt = { value: string; label: Bi; icon?: React.ReactNode };
type Kind = "choice" | "radio" | "name" | "dob" | "phone" | "otp";
type Step = { id: string; kind: Kind; title: Bi; sub?: Bi; options?: Opt[]; grid?: boolean };

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const TypeIcons: Record<string, React.ReactNode> = {
  term: <Icon><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>,
  whole: <Icon><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" /></Icon>,
  universal: <Icon><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /><path d="M13 9l3-3 3 3" /></Icon>,
  "guaranteed-no-medical": <Icon><path d="M12 3l8 3v6c0 4.5-3.3 7.8-8 9-4.7-1.2-8-4.5-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5L15.5 10" /></Icon>,
  mortgage: <Icon><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></Icon>,
  senior: <Icon><circle cx="9" cy="5" r="2" /><path d="M9 8v6l-2 7M9 14l3 7M9 10h4l3 3v8" /></Icon>,
  permanent: <Icon><path d="M12 12c-2-3-6-3-6 0s4 3 6 0c2-3 6-3 6 0s-4 3-6 0z" /></Icon>,
  "not-sure": <Icon><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01" /></Icon>,
};
/** Every insurance-type choice the form can show. Pages pick a subset with the `types` prop. */
const TYPE_OPTS: Record<string, Opt> = {
  term: { value: "term", label: ["Term Life Insurance", "Assurance vie temporaire"], icon: TypeIcons["term"] },
  whole: { value: "whole", label: ["Whole Life Insurance", "Assurance vie entière"], icon: TypeIcons["whole"] },
  universal: { value: "universal", label: ["Universal Life Insurance", "Assurance vie universelle"], icon: TypeIcons["universal"] },
  permanent: { value: "permanent", label: ["Permanent Life Insurance", "Assurance vie permanente"], icon: TypeIcons["permanent"] },
  "guaranteed-no-medical": { value: "guaranteed-no-medical", label: ["Guaranteed / Non-Medical Life", "Assurance vie garantie / sans examen médical"], icon: TypeIcons["guaranteed-no-medical"] },
  mortgage: { value: "mortgage", label: ["Mortgage Life Insurance", "Assurance vie hypothécaire"], icon: TypeIcons["mortgage"] },
  senior: { value: "senior", label: ["Senior Life Insurance", "Assurance vie pour aînés"], icon: TypeIcons["senior"] },
  "not-sure": { value: "not-sure", label: ["Not sure yet", "Pas encore certain"], icon: TypeIcons["not-sure"] },
};
export const DEFAULT_TYPES = ["term", "whole", "universal", "guaranteed-no-medical", "mortgage", "senior"];
const NonSmokerIcon = (
  <Icon><path d="M3 15h13v3H3z" /><path d="M19 15v3M22 15v3" /><path d="M4 4l16 16" /></Icon>
);
const SmokerIcon = (
  <Icon><path d="M3 16h13v3H3z" /><path d="M19 16v3M22 16v3" /><path d="M16 4c2 1.5-1 3 1 5M20 3c2 1.5-1 3 1 5" /></Icon>
);

const STEPS: Step[] = [
  {
    id: "insuranceType", kind: "choice",
    title: ["What type of life insurance are you looking for?", "Quel type d'assurance vie recherchez-vous ?"],
    sub: ["Find the right insurance solutions that fit your needs. Get expert advice and quotes from a licensed professional", "Trouvez les solutions d'assurance qui répondent à vos besoins. Obtenez des conseils d'experts et des soumissions d'un professionnel agréé"],
    options: [
      { value: "term", label: ["Term Life Insurance", "Assurance vie temporaire"], icon: TypeIcons["term"] },
      { value: "whole", label: ["Whole Life Insurance", "Assurance vie entière"], icon: TypeIcons["whole"] },
      { value: "universal", label: ["Universal Life Insurance", "Assurance vie universelle"], icon: TypeIcons["universal"] },
      { value: "guaranteed-no-medical", label: ["Guaranteed / Non-Medical Life", "Assurance vie garantie / sans examen médical"], icon: TypeIcons["guaranteed-no-medical"] },
      { value: "mortgage", label: ["Mortgage Life Insurance", "Assurance vie hypothécaire"], icon: TypeIcons["mortgage"] },
      { value: "senior", label: ["Senior Life Insurance", "Assurance vie pour aînés"], icon: TypeIcons["senior"] },
    ],
  },
  {
    id: "province", kind: "radio",
    title: ["What province do you live in?", "Dans quelle province habitez-vous ?"],
    options: [
      ["ON", "Ontario", "Ontario"], ["AB", "Alberta", "Alberta"], ["BC", "British Columbia", "Colombie-Britannique"], ["QC", "Quebec", "Québec"],
      ["NU", "Nunavut", "Nunavut"], ["NT", "Northwest Territories", "Territoires du Nord-Ouest"], ["SK", "Saskatchewan", "Saskatchewan"], ["YT", "Yukon", "Yukon"],
      ["PE", "Prince Edward Island", "Île-du-Prince-Édouard"], ["NS", "Nova Scotia", "Nouvelle-Écosse"], ["MB", "Manitoba", "Manitoba"],
      ["NL", "Newfoundland and Labrador", "Terre-Neuve-et-Labrador"], ["NB", "New Brunswick", "Nouveau-Brunswick"],
    ].map(([value, en, fr]) => ({ value, label: [en, fr] as Bi })),
  },
  {
    id: "smoker", kind: "choice", grid: true,
    title: ["Are you a smoker or non-smoker?", "Êtes-vous fumeur ou non-fumeur ?"],
    options: [
      { value: "non-smoker", label: ["Non-smoker", "Non-fumeur"], icon: NonSmokerIcon },
      { value: "smoker", label: ["Smoker", "Fumeur"], icon: SmokerIcon },
    ],
  },
  {
    id: "term", kind: "choice",
    title: ["How long do you want the life insurance for?", "Pendant combien de temps voulez-vous l'assurance vie ?"],
    options: [
      { value: "10", label: ["Up to 10 years", "Jusqu'à 10 ans"] },
      { value: "15", label: ["Up to 15 years", "Jusqu'à 15 ans"] },
      { value: "20", label: ["Up to 20 years", "Jusqu'à 20 ans"] },
      { value: "25", label: ["Up to 25 years", "Jusqu'à 25 ans"] },
      { value: "30", label: ["Up to 30 years", "Jusqu'à 30 ans"] },
    ],
  },
  {
    id: "coverage", kind: "choice",
    title: ["How much life insurance coverage are you looking for?", "Quel montant de couverture d'assurance vie recherchez-vous ?"],
    options: [
      { value: "recommendation", label: ["I'd like a professional recommendation", "Je souhaite une recommandation professionnelle"] },
      { value: "50-100k", label: ["$50,000 – $100,000", "50 000 $ – 100 000 $"] },
      { value: "100-250k", label: ["$100,000 – $250,000", "100 000 $ – 250 000 $"] },
      { value: "250-500k", label: ["$250,000 – $500,000", "250 000 $ – 500 000 $"] },
      { value: "500-750k", label: ["$500,000 – $750,000", "500 000 $ – 750 000 $"] },
      { value: "750k-1m", label: ["$750,000 – $1,000,000", "750 000 $ – 1 000 000 $"] },
      { value: "over-1m", label: ["Over $1,000,000", "Plus de 1 000 000 $"] },
    ],
  },
  { id: "name", kind: "name", title: ["What's your name and email?", "Quel est votre nom et courriel ?"] },
  { id: "dob", kind: "dob", title: ["What's your date of birth?", "Quelle est votre date de naissance ?"], sub: ["Your age helps us find accurate rates.", "Votre âge nous aide à trouver des tarifs précis."] },
  { id: "phone", kind: "phone", title: ["What's your phone number?", "Quel est votre numéro de téléphone ?"], sub: OTP_ENABLED ? ["We'll text you a 6-digit code to verify it.", "Nous vous enverrons un code à 6 chiffres par texto pour le vérifier."] : ["A licensed advisor will use this number to contact you about your quote.", "Un conseiller agréé utilisera ce numéro pour vous contacter au sujet de votre soumission."] },
  { id: "otp", kind: "otp", title: ["Enter your verification code", "Entrez votre code de vérification"] },
];

const validDate = (v: string) => { const m = v.match(/^(\d{4})-(\d{2})-(\d{2})$/); if (!m) return false; const d = new Date(+m[1], +m[2] - 1, +m[3]); return d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3]; };
const iso = (d: Date) => d.toISOString().slice(0, 10);
const digits = (s: string) => s.replace(/\D/g, "");
// Countries for the phone step: [ISO code, name, dial code]. Canada first (default), then US, then A–Z.
const COUNTRIES: [string, string, string][] = [
  ["CA", "Canada", "1"], ["US", "United States", "1"], ["AU", "Australia", "61"], ["AT", "Austria", "43"], ["BD", "Bangladesh", "880"],
  ["BE", "Belgium", "32"], ["BR", "Brazil", "55"], ["CN", "China", "86"], ["CO", "Colombia", "57"], ["DK", "Denmark", "45"],
  ["EG", "Egypt", "20"], ["FI", "Finland", "358"], ["FR", "France", "33"], ["DE", "Germany", "49"], ["GH", "Ghana", "233"],
  ["GR", "Greece", "30"], ["HK", "Hong Kong", "852"], ["HT", "Haiti", "509"], ["IN", "India", "91"], ["ID", "Indonesia", "62"],
  ["IE", "Ireland", "353"], ["IL", "Israel", "972"], ["IT", "Italy", "39"], ["JM", "Jamaica", "1876"], ["JP", "Japan", "81"],
  ["KE", "Kenya", "254"], ["LB", "Lebanon", "961"], ["MY", "Malaysia", "60"], ["MX", "Mexico", "52"], ["MA", "Morocco", "212"],
  ["NL", "Netherlands", "31"], ["NZ", "New Zealand", "64"], ["NG", "Nigeria", "234"], ["NO", "Norway", "47"], ["PK", "Pakistan", "92"],
  ["PE", "Peru", "51"], ["PH", "Philippines", "63"], ["PL", "Poland", "48"], ["PT", "Portugal", "351"], ["QA", "Qatar", "974"],
  ["RO", "Romania", "40"], ["RU", "Russia", "7"], ["SA", "Saudi Arabia", "966"], ["SG", "Singapore", "65"], ["ZA", "South Africa", "27"],
  ["KR", "South Korea", "82"], ["ES", "Spain", "34"], ["LK", "Sri Lanka", "94"], ["SE", "Sweden", "46"], ["CH", "Switzerland", "41"],
  ["TW", "Taiwan", "886"], ["TH", "Thailand", "66"], ["TN", "Tunisia", "216"], ["TR", "Türkiye", "90"], ["UA", "Ukraine", "380"],
  ["AE", "United Arab Emirates", "971"], ["GB", "United Kingdom", "44"], ["VN", "Vietnam", "84"],
];
const flag = (c: string) => String.fromCodePoint(...[...c].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65));
const dialOf = (c: string) => COUNTRIES.find((x) => x[0] === c)?.[2] ?? "1";

/** Build an E.164 number from the chosen country + what was typed. A typed "+" number is taken as already international. Returns "" if invalid. */
const toE164 = (country: string, input: string) => {
  const raw = input.trim();
  const d = digits(raw);
  if (!d) return "";
  let e164: string;
  if (raw.startsWith("+")) e164 = `+${d}`;
  else {
    const dial = dialOf(country);
    if (dial === "1") e164 = d.length === 10 ? `+1${d}` : d.length === 11 && d[0] === "1" ? `+${d}` : "";
    else e164 = `+${dial}${d.replace(/^0+/, "")}`;
  }
  return /^\+[1-9]\d{7,14}$/.test(e164) ? e164 : "";
};
const pretty = (e: string) => {
  const m = e.match(/^\+1(\d{3})(\d{3})(\d{4})$/);
  return m ? `+1 (${m[1]}) ${m[2]}-${m[3]}` : e;
};

const PAY_OPTS: Opt[] = [
  { value: "pay-10", label: ["Payable for 10 years", "Payable pendant 10 ans"] },
  { value: "pay-20", label: ["Payable for 20 years", "Payable pendant 20 ans"] },
  { value: "pay-life", label: ["Payable for Life", "Payable à vie"] },
];
const SIMPLE_OPTS: Opt[] = [
  { value: "term-10", label: ["Term 10", "Temporaire 10 ans"] },
  { value: "term-20", label: ["Term 20", "Temporaire 20 ans"] },
  { value: "pay-life", label: ["Payable for Life", "Payable à vie"] },
];

/** The duration question and the type list depend on earlier answers / the page. */
function resolveStep(base: Step, ans: Record<string, string>, types: string[]): Step {
  if (base.id === "insuranceType") return { ...base, options: types.map((t) => TYPE_OPTS[t]).filter(Boolean) };
  if (base.id !== "term") return base;
  const t = ans.insuranceType;
  if (t === "whole" || t === "universal" || t === "permanent")
    return { ...base, title: ["How long would you like to pay premiums for?", "Pendant combien de temps souhaitez-vous payer des primes ?"], options: PAY_OPTS };
  if (t === "guaranteed-no-medical" || t === "senior")
    return { ...base, title: ["How long would you like coverage for?", "Pour quelle durée souhaitez-vous une couverture ?"], options: SIMPLE_OPTS };
  return base; // term, mortgage, not-sure
}

// SMS code step is only part of the flow when OTP is enabled
const ACTIVE_STEPS = OTP_ENABLED ? STEPS : STEPS.filter((x) => x.kind !== "otp");

export default function StepLeadForm({
  action = "submitLead", carrier, requestsThisMonth, types = DEFAULT_TYPES, presetType,
}: {
  action?: string; // label sent with the lead
  carrier: string;
  types?: string[]; // insurance types offered on the first question
  presetType?: string; // already known from the page (e.g. "whole"): skips the first question
  requestsThisMonth?: number; // only shown when a REAL number is supplied
}) {
  const { lang } = useLang();
  const router = useRouter();
  const fr = lang === "fr";
  const tx = (b: Bi) => b[fr ? 1 : 0];

  const offset = presetType ? 1 : 0; // number of leading questions skipped
  const [i, setI] = useState(offset);
  const [ans, setAns] = useState<Record<string, string>>(presetType ? { insuranceType: presetType } : {});
  const [f, setF] = useState({ firstName: "", lastName: "", email: "", dob: "", phone: "", code: "", hp: "" });
  const [country, setCountry] = useState("CA");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const head = useRef<HTMLHeadingElement>(null);
  const dobRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const [dob, setDob] = useState({ m: "", d: "", y: "" });
  const ccRef = useRef<HTMLDivElement>(null);
  const [ccOpen, setCcOpen] = useState(false);
  const [ccQ, setCcQ] = useState("");
  const q = ccQ.trim().toLowerCase().replace(/^\+/, "");
  const ccList = q ? COUNTRIES.filter(([c, n, d]) => n.toLowerCase().includes(q) || c.toLowerCase() === q || d.startsWith(q)) : COUNTRIES;
  // Names that START with the typed letters first
  if (q) ccList.sort((x, y) => Number(y[1].toLowerCase().startsWith(q)) - Number(x[1].toLowerCase().startsWith(q)));
  const pickCountry = (c: string) => { setCountry(c); setCcOpen(false); setCcQ(""); };
  useEffect(() => {
    if (!ccOpen) return;
    const close = (e: MouseEvent) => { if (ccRef.current && !ccRef.current.contains(e.target as Node)) setCcOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [ccOpen]);
  const syncDob = (n: { m: string; d: string; y: string }) => {
    setDob(n);
    const v = n.y.length === 4 && n.m && n.d ? `${n.y}-${n.m.padStart(2, "0")}-${n.d.padStart(2, "0")}` : "";
    setF((x) => ({ ...x, dob: validDate(v) ? v : "" }));
  };
  const setDobIso = (v: string) => { const [y, m, d] = v.split("-"); syncDob({ m, d, y }); };
  const setDobPart = (k: "m" | "d" | "y", raw: string) => {
    const v = digits(raw).slice(0, k === "y" ? 4 : 2);
    syncDob({ ...dob, [k]: v });
    const order = fr ? ["d", "m", "y"] : ["m", "d", "y"];
    const idx = order.indexOf(k);
    if (v.length === (k === "y" ? 4 : 2) && idx < 2) dobRefs.current[order[idx + 1]]?.focus(); // auto-advance
  };

  const step = resolveStep(ACTIVE_STEPS[i], ans, types);
  const today = new Date();
  const maxDob = iso(new Date(today.getFullYear() - 18, today.getMonth(), today.getDate()));

  useEffect(() => { if (i > offset) head.current?.focus(); }, [i, offset]);
  useEffect(() => { if (cooldown <= 0) return; const t = setTimeout(() => setCooldown((c) => c - 1), 1000); return () => clearTimeout(t); }, [cooldown]);

  const next = () => { setErr(""); setI((n) => Math.min(n + 1, ACTIVE_STEPS.length - 1)); };
  const back = () => { setErr(""); setI((n) => Math.max(n - 1, offset)); };
  const choose = (id: string, v: string) => {
    // changing the insurance type changes the duration question, so clear any earlier duration answer
    setAns((a) => { const n = { ...a, [id]: v }; if (id === "insuranceType") delete n.term; return n; });
    next();
  };

  const msg = {
    generic: fr ? "Un problème est survenu. Veuillez réessayer ou nous appeler au +1-514-662-0403." : "Something went wrong. Please try again or call us at +1-514-662-0403.",
    firstName: fr ? "Le prénom est obligatoire." : "First name is required.",
    lastName: fr ? "Le nom de famille est obligatoire." : "Last name is required.",
    email: fr ? "Entrez une adresse courriel valide." : "Enter a valid email address.",
    dob: fr ? "Entrez une date de naissance valide (18 ans ou plus)." : "Enter a valid date of birth (age 18 or older).",
    phone: fr ? "Entrez un numéro de téléphone valide pour le pays choisi." : "Enter a valid phone number for the selected country.",
    code: fr ? "Code invalide. Vérifiez le code et réessayez." : "That code isn't right. Check it and try again.",
  };

  async function sendCode() {
    const phone = toE164(country, f.phone);
    if (!phone) { setErr(msg.phone); return; }
    setBusy(true); setErr("");
    try { await sendOtp(phone); setCooldown(30); setF((x) => ({ ...x, code: "" })); next(); }
    catch { setErr(msg.generic); }
    finally { setBusy(false); }
  }

  async function sendLead(phone: string, verified: boolean) {
    try {
      await submitLead(action, { ...ans, firstName: f.firstName.trim(), lastName: f.lastName.trim(), email: f.email.trim(), dob: f.dob, phone, phoneVerified: verified ? "true" : "false", carrier, language: lang, hp: f.hp });
      router.push("/thank-you/");
    } catch { setErr(msg.generic); setBusy(false); }
  }

  /** OTP switched off: the phone number is the last step, so submit the lead right away (not marked verified). */
  async function submitWithoutOtp() {
    const phone = toE164(country, f.phone);
    if (!phone) { setErr(msg.phone); return; }
    setBusy(true); setErr("");
    await sendLead(phone, false);
  }

  async function verifyAndSubmit() {
    const phone = toE164(country, f.phone);
    setBusy(true); setErr("");
    try { await verifyOtp(phone, f.code); }
    catch { setErr(msg.code); setBusy(false); return; }
    await sendLead(phone, !OTP_DEV_MOCK);
  }

  const onForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (step.kind === "name") {
      if (!f.firstName.trim()) { setErr(msg.firstName); return; }
      if (!f.lastName.trim()) { setErr(msg.lastName); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) { setErr(msg.email); return; }
      return next();
    }
    if (step.kind === "dob") {
      if (!validDate(f.dob) || f.dob > maxDob || f.dob < "1900-01-01") { setErr(msg.dob); return; }
      return next();
    }
    if (step.kind === "phone") return void (OTP_ENABLED ? sendCode() : submitWithoutOtp());
    if (step.kind === "otp") { if (digits(f.code).length !== 6) { setErr(msg.code); return; } return void verifyAndSubmit(); }
  };

  const showOpts = step.kind === "choice" || step.kind === "radio";

  return (
    <div className="slf">
      {i > offset && (() => {
        const pct = Math.round(((i - offset + 1) / (ACTIVE_STEPS.length - offset)) * 100);
        return (
          <>
            <div className="slf-pct"><span aria-hidden="true" /><strong>{pct}%</strong></div>
            <div className="slf-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={fr ? "Progression" : "Progress"}>
              <span style={{ width: `${pct}%` }} />
            </div>
          </>
        );
      })()}

      <h2 className="slf-title" ref={head} tabIndex={-1}>{tx(step.title)}</h2>
      {step.sub && <p className={`slf-sub${step.id === "insuranceType" ? " is-promo" : ""}`}>{tx(step.sub)}</p>}

      {showOpts && (
        <div className={`slf-options${step.grid ? " is-grid" : ""}${step.kind === "radio" ? " is-radio" : ""}${(step.options?.length ?? 0) >= 7 && step.kind === "choice" ? " is-long" : ""}`} role={step.kind === "radio" ? "radiogroup" : "group"} aria-label={tx(step.title)}>
          {step.options!.map((o) => (
            <button
              key={o.value} type="button"
              className={`slf-opt${ans[step.id] === o.value ? " is-selected" : ""}${o.icon ? " has-icon" : ""}`}
              role={step.kind === "radio" ? "radio" : undefined}
              aria-checked={step.kind === "radio" ? ans[step.id] === o.value : undefined}
              onClick={() => choose(step.id, o.value)}
            >
              {step.kind === "radio" && <span className="slf-radio" aria-hidden="true" />}
              {o.icon}
              <span>{tx(o.label)}</span>
            </button>
          ))}
        </div>
      )}
      {i === 0 && typeof requestsThisMonth === "number" && (
        <p className="slf-proof">{fr ? `${requestsThisMonth.toLocaleString("fr-CA")} personnes ont demandé une soumission ce mois-ci !` : `${requestsThisMonth.toLocaleString("en-CA")} people requested a quote this month!`}</p>
      )}

      {!showOpts && (
        <form onSubmit={onForm} className="slf-form">
          {step.kind === "name" && (
            <>
              {/* Honeypot: hidden from people, bots fill it in */}
              <input className="slf-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="zx_trap_7q" value={f.hp} onChange={(e) => setF({ ...f, hp: e.target.value })} />
              <label className="slf-label">{fr ? "Prénom" : "First name"} <span className="slf-req" aria-hidden="true">*</span>
                <input required aria-required="true" autoComplete="given-name" value={f.firstName} onChange={(e) => setF({ ...f, firstName: e.target.value })} />
              </label>
              <label className="slf-label">{fr ? "Nom de famille" : "Last name"} <span className="slf-req" aria-hidden="true">*</span>
                <input required aria-required="true" autoComplete="family-name" value={f.lastName} onChange={(e) => setF({ ...f, lastName: e.target.value })} />
              </label>
              <label className="slf-label">{fr ? "Courriel" : "Email"} <span className="slf-req" aria-hidden="true">*</span>
                <input required aria-required="true" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
              </label>
            </>
          )}
          {step.kind === "dob" && (
            <fieldset className="slf-dobset">
              <legend>{fr ? "Date de naissance" : "Date of birth"}</legend>
              <div className="slf-dob">
                {(fr ? (["d", "m", "y"] as const) : (["m", "d", "y"] as const)).map((k) => (
                  <label key={k} className={`slf-dobf${k === "y" ? " is-year" : ""}`}>
                    <span>{k === "m" ? (fr ? "Mois" : "Month") : k === "d" ? (fr ? "Jour" : "Day") : (fr ? "Année" : "Year")}</span>
                    <input ref={(el) => { dobRefs.current[k] = el; }} required inputMode="numeric" pattern="[0-9]*" maxLength={k === "y" ? 4 : 2}
                      autoComplete={k === "m" ? "bday-month" : k === "d" ? "bday-day" : "bday-year"}
                      placeholder={k === "m" ? "MM" : k === "d" ? (fr ? "JJ" : "DD") : (fr ? "AAAA" : "YYYY")}
                      value={dob[k]} onChange={(e) => setDobPart(k, e.target.value)} />
                  </label>
                ))}
                {/* The native date input sits invisibly ON TOP of the icon, so a tap opens the real picker on iOS/Android. It opens on Jan 2000 when empty. */}
                <span className="slf-cal" aria-hidden="false">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
                  <input type="date" className="slf-cal-native" aria-label={fr ? "Ouvrir le calendrier" : "Open calendar"} min="1900-01-01" max={maxDob}
                    value={validDate(f.dob) ? f.dob : "2000-01-01"}
                    onClick={(e) => { try { e.currentTarget.showPicker(); } catch { /* touch browsers open it natively */ } }}
                    onChange={(e) => e.target.value && setDobIso(e.target.value)} />
                </span>
              </div>
            </fieldset>
          )}
          {step.kind === "phone" && (
            <label className="slf-label">{fr ? "Téléphone" : "Phone number"}
              <div className="slf-phone">
                <div className="slf-cc" ref={ccRef}>
                  <button type="button" className="slf-cc-btn" aria-haspopup="listbox" aria-expanded={ccOpen} aria-label={`${fr ? "Pays" : "Country"}: ${COUNTRIES.find((x) => x[0] === country)?.[1]} +${dialOf(country)}`}
                    onClick={() => { setCcOpen((o) => !o); setCcQ(""); }}>
                    <span className="slf-cc-flag">{flag(country)}</span><span className="slf-cc-dial">+{dialOf(country)}</span><span aria-hidden="true">▾</span>
                  </button>
                  {ccOpen && (
                    <div className="slf-cc-panel">
                      <input autoFocus className="slf-cc-search" placeholder={fr ? "Rechercher un pays…" : "Search country…"} value={ccQ} onChange={(e) => setCcQ(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Escape") setCcOpen(false); if (e.key === "Enter") { e.preventDefault(); if (ccList[0]) pickCountry(ccList[0][0]); } }} />
                      <ul role="listbox" aria-label={fr ? "Pays" : "Country"}>
                        {ccList.map(([c, n, d]) => (
                          <li key={c} role="option" aria-selected={c === country}>
                            <button type="button" onClick={() => pickCountry(c)}><span>{flag(c)}</span><span className="slf-cc-name">{n}</span><span className="slf-cc-code">+{d}</span></button>
                          </li>
                        ))}
                        {ccList.length === 0 && <li className="slf-cc-empty">{fr ? "Aucun résultat" : "No results"}</li>}
                      </ul>
                    </div>
                  )}
                </div>
                <input required type="tel" inputMode="tel" autoComplete="tel-national" placeholder={dialOf(country) === "1" ? "(514) 555-0123" : ""} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
              </div>
            </label>
          )}
          {step.kind === "otp" && (
            <>
              <p className="slf-sub">{fr ? `Code envoyé au ${pretty(toE164(country, f.phone))}.` : `Code sent to ${pretty(toE164(country, f.phone))}.`}</p>
              {OTP_DEV_MOCK && <p className="slf-dev">DEMO MODE: no SMS is sent. Enter 123456 to continue.</p>}
              <label className="slf-label">{fr ? "Code à 6 chiffres" : "6-digit code"}
                <input required inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" className="slf-code" value={f.code} onChange={(e) => setF({ ...f, code: digits(e.target.value) })} />
              </label>
              <button type="button" className="slf-link" disabled={cooldown > 0 || busy} onClick={() => void sendCode()}>
                {cooldown > 0 ? (fr ? `Renvoyer le code dans ${cooldown} s` : `Resend code in ${cooldown}s`) : fr ? "Renvoyer le code" : "Resend code"}
              </button>
            </>
          )}
          {err && <p className="slf-error" role="alert">{err}</p>}
          {busy && step.kind === "phone" && !OTP_ENABLED && (
            <p className="slf-saving" role="status"><span className="slf-spin" aria-hidden="true" />{fr ? "Envoi de votre demande… veuillez ne pas fermer cette page." : "Sending your request… please don't close this page."}</p>
          )}
          <button type="submit" className="slf-submit" disabled={busy}>
            {busy ? (fr ? "Veuillez patienter…" : "Please wait…")
              : step.kind === "phone" ? (OTP_ENABLED ? (fr ? "Envoyer le code" : "Send code") : (fr ? "Obtenir ma soumission gratuite" : "Get My Free Quote"))
              : step.kind === "otp" ? (fr ? "Vérifier et obtenir ma soumission" : "Verify & Get My Free Quote")
              : fr ? "Continuer" : "Continue"}
          </button>
          {step.kind === "phone" && (
            <p className="slf-legal">{OTP_ENABLED
              ? (fr ? "En continuant, vous acceptez de recevoir un texto de vérification et d'être contacté par un conseiller agréé au sujet de votre soumission. Des frais de messagerie peuvent s'appliquer." : "By continuing, you agree to receive a verification text and to be contacted by a licensed advisor about your quote. Message and data rates may apply.")
              : (fr ? "En soumettant ce formulaire, vous acceptez d'être contacté par un conseiller agréé au sujet de votre soumission." : "By submitting, you agree to be contacted by a licensed advisor about your quote.")}</p>
          )}
        </form>
      )}

      {i > offset && (
        <button type="button" className="slf-back" onClick={back} disabled={busy}>← {fr ? "Retour" : "Back"}</button>
      )}

      <style>{`
        .slf { background: #fff; border-radius: 16px; padding: 28px 22px 24px; min-height: 680px; box-shadow: 0 4px 24px rgba(0,0,0,0.07); font-family: var(--font-nunito), system-ui, sans-serif; line-height: 1.4; }
        .slf-pct { display: flex; justify-content: space-between; align-items: baseline; font-size: 13px; color: #6b7280; margin-bottom: 6px; line-height: 1.2; }
        .slf-pct strong { color: var(--green); font-size: 14px; font-weight: 800; }
        .slf-progress { height: 6px; background: #e8ecef; border-radius: 6px; margin-bottom: 26px; overflow: hidden; }
        .slf-progress span { display: block; height: 100%; background: var(--green); border-radius: 6px; transition: width 0.25s ease; }
        .slf-title { font-size: clamp(1.1rem, 2.6vw, 1.35rem) !important; font-weight: 800; color: #0f1623; text-align: center; margin: 0 0 10px; outline: none; }
        .slf-sub { font-size: 14px; color: #4b5563; text-align: center; margin: 0 auto 20px; max-width: 420px; }
        .slf-options { display: flex; flex-direction: column; gap: 12px; margin-top: 22px; }
        .slf-options.is-grid { flex-direction: row; }
        .slf-options.is-grid .slf-opt { flex: 1; flex-direction: column; min-height: 120px; gap: 8px; }
        .slf-opt { display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; min-height: 52px; padding: 12px 16px; background: #fafaf8; border: 1.5px solid var(--green); border-radius: 6px; font: inherit; font-size: 15px; font-weight: 800; color: #0f1623; cursor: pointer; box-shadow: 0 2px 4px rgba(0,0,0,0.08); transition: background 0.15s, transform 0.1s; }
        .slf-opt.has-icon svg { color: var(--green); flex-shrink: 0; }
        .slf-opt:hover { background: #eef8f2; }
        .slf-opt:active { transform: scale(0.99); }
        .slf-opt.is-selected { background: #e3f4ea; }
        .slf-opt:focus-visible, .slf-submit:focus-visible, .slf-back:focus-visible, .slf-link:focus-visible { outline: 3px solid #0f1623; outline-offset: 2px; }
        .slf-radio { width: 16px; height: 16px; border-radius: 50%; border: 1.5px solid #9aa3ad; background: #fff; flex-shrink: 0; }
        .is-selected .slf-radio { border-color: var(--green); box-shadow: inset 0 0 0 4px var(--green); }
        .slf-proof { margin: 26px 0 0; text-align: center; font-size: 15px; color: #2f7d6d; }
        .slf-form { margin-top: 18px; display: flex; flex-direction: column; gap: 14px; }
        .slf-req { color: #c0392b; }
        .slf-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
        .slf-label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 700; color: #374151; }
        .slf-label input { width: 100%; min-height: 52px; padding: 12px 14px; border: 1.5px solid #cfd6dc; border-radius: 6px; font: inherit; font-size: 16px; font-weight: 600; color: #0f1623; background: #fff; }
        .slf-dobset { border: 0; padding: 0; margin: 0; min-width: 0; }
        .slf-dobset legend { font-size: 13px; font-weight: 700; color: #374151; margin-bottom: 6px; padding: 0; }
        .slf-dob { display: flex; gap: 8px; align-items: flex-end; }
        .slf-dobf { display: flex; flex-direction: column; gap: 4px; flex: 1; min-width: 0; font-size: 12px; font-weight: 700; color: #6b7280; }
        .slf-dobf.is-year { flex: 1.5; }
        .slf-dobf input { width: 100%; min-height: 52px; padding: 12px 8px; border: 1.5px solid #cfd6dc; border-radius: 6px; font: inherit; font-size: 16px; font-weight: 600; color: #0f1623; background: #fff; text-align: center; }
        .slf-dobf input:focus { outline: none; border-color: var(--green); box-shadow: 0 0 0 3px rgba(0,167,89,0.18); }
        .slf-cal { position: relative; flex: 0 0 52px; height: 52px; border: 1.5px solid #cfd6dc; border-radius: 6px; background: #fff; color: var(--green); display: flex; align-items: center; justify-content: center; overflow: hidden; }
        .slf-cal:hover { background: #eef8f2; }
        .slf-cal-native { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; font-size: 16px; border: 0; padding: 0; margin: 0; }
        .slf-phone { display: flex; gap: 8px; align-items: stretch; }
        .slf-cc { position: relative; flex: 0 0 auto; }
        .slf-cc-btn { display: flex; align-items: center; gap: 6px; min-height: 52px; padding: 0 12px; border: 1.5px solid #cfd6dc; border-radius: 6px; background: #fff; color: #0f1623; font: inherit; font-size: 15px; font-weight: 700; cursor: pointer; }
        .slf-cc-btn:focus-visible, .slf-cc-search:focus { outline: none; border-color: var(--green); box-shadow: 0 0 0 3px rgba(0,167,89,0.18); }
        .slf-cc-flag { font-size: 20px; line-height: 1; }
        .slf-cc-panel { position: absolute; z-index: 20; top: calc(100% + 6px); left: 0; width: min(300px, 80vw); background: #fff; border: 1.5px solid #cfd6dc; border-radius: 8px; box-shadow: 0 10px 28px rgba(0,0,0,0.16); padding: 8px; }
        .slf-cc-search { width: 100%; min-height: 42px; padding: 8px 10px; border: 1.5px solid #cfd6dc; border-radius: 6px; font: inherit; font-size: 15px; margin-bottom: 6px; }
        .slf-cc-panel ul { list-style: none; margin: 0; padding: 0; max-height: 240px; overflow-y: auto; }
        .slf-cc-panel li button { display: flex; align-items: center; gap: 10px; width: 100%; padding: 9px 8px; border: 0; background: none; font: inherit; font-size: 15px; text-align: left; cursor: pointer; border-radius: 6px; color: #0f1623; }
        .slf-cc-panel li button:hover, .slf-cc-panel li[aria-selected="true"] button { background: #eef8f2; }
        .slf-cc-name { flex: 1; font-weight: 600; }
        .slf-cc-code { color: #6b7280; font-weight: 600; }
        .slf-cc-empty { padding: 10px 8px; color: #6b7280; font-size: 14px; }
        .slf-phone input { flex: 1; min-width: 0; }
        .slf-label input:focus { outline: none; border-color: var(--green); box-shadow: 0 0 0 3px rgba(0,167,89,0.18); }
        .slf-code { text-align: center; letter-spacing: 8px; font-size: 22px !important; }
        .slf-submit { width: 100%; min-height: 54px; background: var(--green); color: #fff; border: none; border-radius: 50px; font: inherit; font-size: 16px; font-weight: 800; cursor: pointer; margin-top: 4px; }
        .slf-submit:disabled { opacity: 0.7; cursor: wait; }
        .slf-link { background: none; border: none; font: inherit; font-size: 13px; font-weight: 700; color: var(--green); cursor: pointer; align-self: center; padding: 6px; }
        .slf-link:disabled { color: #9aa3ad; cursor: default; }
        .slf-saving { display: flex; align-items: center; justify-content: center; gap: 10px; margin: 0; font-size: 14px; font-weight: 600; color: #0b3b6f; }
        .slf-spin { width: 18px; height: 18px; border: 3px solid #cbd9ea; border-top-color: #0b3b6f; border-radius: 50%; animation: slfspin .8s linear infinite; }
        @keyframes slfspin { to { transform: rotate(360deg); } }
        .slf-error { color: #b42318; font-size: 14px; margin: 0; text-align: center; }
        .slf-dev { background: #fff4d6; color: #7a5a00; font-size: 12px; font-weight: 700; text-align: center; border-radius: 6px; padding: 6px 8px; margin: 0; }
        .slf-legal { font-size: 12px; color: #6b7280; text-align: center; margin: 0; }
        .slf-back { display: block; margin: 20px auto 0; background: none; border: none; font: inherit; font-size: 14px; font-weight: 700; color: #4b5563; cursor: pointer; padding: 8px 12px; }
        /* Phones: compact so the whole question + all answers fit on the first screen without scrolling */
        @media (max-width: 600px) {
          .slf { border-radius: 0; padding: 12px 14px 14px; min-height: 0; box-shadow: none; }
          .slf-pct { margin-bottom: 3px; } .slf-pct strong { font-size: 12px; }
          .slf-progress { margin-bottom: 12px; height: 5px; }
          .slf-title { font-size: 1.28rem !important; line-height: 1.25; margin-bottom: 4px; }
          .slf-sub { font-size: 12.5px; line-height: 1.35; margin-bottom: 8px; }
          .slf-options { gap: 6px; margin-top: 8px; }
          .slf-opt { min-height: 62px; padding: 10px 12px; font-size: 18px; }
          .slf-opt.has-icon svg { width: 24px; height: 24px; }
          .slf-options.is-grid .slf-opt { min-height: 96px; }
          .slf-options.is-long { gap: 5px; } .slf-options.is-long .slf-opt { min-height: 52px; padding: 6px 12px; font-size: 17px; }
          .slf-options.is-radio { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
          .slf-options.is-radio .slf-opt { min-height: 48px; padding: 6px 8px; font-size: 14.5px; line-height: 1.15; gap: 6px; }
          .slf-back { margin-top: 8px; padding: 4px 12px; }
          .slf-proof { margin-top: 10px; }
          .slf-form { margin-top: 10px; gap: 10px; }
        }
      `}</style>
    </div>
  );
}
