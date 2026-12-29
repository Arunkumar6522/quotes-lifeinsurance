/**
 * Cloudflare Pages Function — POST /api/ghl-lead
 *
 * Receives a lead from the built-in step form and creates/updates the contact in GoHighLevel (LeadConnector API v2).
 * The GoHighLevel key stays server-side — it is NEVER sent to the browser.
 *
 * Environment variables (Cloudflare Pages → Settings → Environment variables → set as *Secret*):
 *   GHL_API_KEY            Private Integration token (Bearer)                    [required]
 *   GHL_LOCATION_ID        Sub-account / location ID                              [required]
 *   GHL_PIPELINE_ID        Optional — also create an opportunity in this pipeline
 *   GHL_PIPELINE_STAGE_ID  Optional — stage for the new opportunity (needed with GHL_PIPELINE_ID)
 *
 * Contact fields used: firstName, lastName, phone, dateOfBirth, source, tags. The quiz answers are saved as tags and
 * as a Note, so no custom fields have to be set up in GoHighLevel.
 */

const GHL = "https://services.leadconnectorhq.com";
const ALLOWED_ORIGIN = /^(https:\/\/((www\.)?quotes-lifeinsurance\.com|[a-z0-9-]+\.pages\.dev)|http:\/\/localhost:\d+)$/;

const LABELS = {
  insuranceType: { term: "Term life", whole: "Whole life", universal: "Universal life", permanent: "Permanent life", "not-sure": "Not sure yet", "guaranteed-no-medical": "Guaranteed / non-medical", mortgage: "Mortgage life", senior: "Senior life" },
  coverage: { recommendation: "Wants a professional recommendation", "50-100k": "$50,000 – $100,000", "100-250k": "$100,000 – $250,000", "250-500k": "$250,000 – $500,000", "500-750k": "$500,000 – $750,000", "750k-1m": "$750,000 – $1,000,000", "over-1m": "Over $1,000,000" },
  smoker: { smoker: "Smoker", "non-smoker": "Non-smoker" },
  // Term options are plain numbers ("10".."30"); the others depend on the insurance type chosen
  term: { "10": "Up to 10 years", "15": "Up to 15 years", "20": "Up to 20 years", "25": "Up to 25 years", "30": "Up to 30 years", "pay-10": "Premiums payable for 10 years", "pay-20": "Premiums payable for 20 years", "pay-life": "Premiums payable for life", "term-10": "Term 10", "term-20": "Term 20" },
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

const PROVINCES = { ON: "Ontario", AB: "Alberta", BC: "British Columbia", QC: "Quebec", NU: "Nunavut", NT: "Northwest Territories", SK: "Saskatchewan", YT: "Yukon", PE: "Prince Edward Island", NS: "Nova Scotia", MB: "Manitoba", NL: "Newfoundland and Labrador", NB: "New Brunswick" };
const clean = (v, max = 80) => String(v ?? "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, max);

/** Backup copy of every lead into the Google Sheet (tab "leads_backup") via the Apps Script web app. Best-effort, never blocks the visitor. */
async function backupToSheet(env, row) {
  if (!env.LEAD_BACKUP_URL) return "not-configured";
  try {
    const res = await fetch(env.LEAD_BACKUP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "submitLead", secret: env.LEAD_BACKUP_SECRET || "", ...row }),
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) { console.error("[ghl-lead] sheet backup failed", res.status); return `http-${res.status}`; }
    const out = (await res.text()).slice(0, 200);
    if (!/"success"\s*:\s*true/.test(out)) { console.error("[ghl-lead] sheet backup rejected", out); return "rejected"; }
    return "ok";
  } catch (err) {
    console.error("[ghl-lead] sheet backup error", String(err));
    return "error";
  }
}

// X-Lead-Backup response header reports whether the sheet backup ran (ok / not-configured / rejected / error), for troubleshooting.
export async function onRequestPost(ctx) {
  const state = { bg: [] };
  const res = await handle(ctx, state);
  res.headers.set("X-Lead-Backup", state.backup || "n/a");
  // Reply only after the contact, note, opportunity AND sheet backup have all finished (they run in parallel).
  await Promise.allSettled(state.bg);
  return res;
}

async function handle({ request, env }, state) {
  const origin = request.headers.get("Origin");
  if (origin && !ALLOWED_ORIGIN.test(origin)) return json({ success: false, error: "Forbidden" }, 403);

  if (!env.GHL_API_KEY || !env.GHL_LOCATION_ID) {
    console.error("[ghl-lead] GHL_API_KEY / GHL_LOCATION_ID not configured");
    return json({ success: false, error: "Not configured" }, 500);
  }


  let b;
  try {
    const text = await request.text();
    if (text.length > 4000) return json({ success: false, error: "Payload too large" }, 413);
    b = JSON.parse(text);
  } catch {
    return json({ success: false, error: "Invalid JSON" }, 400);
  }

  // Bot check: a real person needs many seconds to go through the steps. If the form reports < 3s since it appeared,
  // it was filled by a script: pretend success, keep a flagged copy in the sheet only (NOT sent to GoHighLevel).
  // (No hidden "honeypot" field any more: browser autofill was filling it and blocking real leads.)
  const elapsedMs = b.elapsed === undefined || b.elapsed === "" ? NaN : Number(b.elapsed);
  if (Number.isFinite(elapsedMs) && elapsedMs >= 0 && elapsedMs < 3000) {
    state.backup = env.LEAD_BACKUP_URL ? "too-fast" : "not-configured";
    state.bg.push(backupToSheet(env, {
      firstName: clean(b.firstName, 60), lastName: clean(b.lastName, 60), email: clean(b.email, 120), phone: clean(b.phone, 16),
      dob: clean(b.dob, 10), insuranceType: clean(b.insuranceType, 30), province: clean(b.province, 3), smoker: clean(b.smoker, 12),
      term: clean(b.term, 10), coverage: clean(b.coverage, 12), carrier: clean(b.carrier, 30), language: b.language === "fr" ? "fr" : "en",
      phoneVerified: "no", page: clean(b.page, 200), ghlStatus: "BLOCKED: form filled in under 3 seconds (not sent to GHL)",
    }));
    return json({ success: true });
  }

  // Accept a single "fullName" (split into first/last for GHL); fall back to firstName/lastName if sent.
  const full = clean(b.fullName, 120).replace(/\s+/g, " ");
  let firstName = clean(b.firstName, 60);
  let lastName = clean(b.lastName, 60);
  if (full) { const i = full.indexOf(" "); firstName = (i < 0 ? full : full.slice(0, i)).slice(0, 60); lastName = i < 0 ? "" : full.slice(i + 1).slice(0, 60); }
  const email = clean(b.email, 120);
  const phone = clean(b.phone, 16);
  const dob = clean(b.dob, 10);
  if (!firstName || !lastName) return json({ success: false, error: "First and last name are required" }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ success: false, error: "A valid email is required" }, 400);
  if (!/^\+[1-9]\d{7,14}$/.test(phone)) return json({ success: false, error: "A valid phone number is required" }, 400);
  const dobOk = /^\d{4}-\d{2}-\d{2}$/.test(dob);

  const carrier = clean(b.carrier, 30) || "website";
  const lang = b.language === "fr" ? "fr" : "en";
  const answers = {
    insuranceType: clean(b.insuranceType, 30),
    province: clean(b.province, 3),
    smoker: clean(b.smoker, 12),
    term: clean(b.term, 10),
    coverage: clean(b.coverage, 12),
  };

  const tags = [
    "website-lead", `form:${carrier}`, `lang:${lang}`,
    answers.insuranceType && `type:${answers.insuranceType}`,
    answers.province && `province:${answers.province}`,
    answers.smoker && answers.smoker,
    answers.term && `duration:${answers.term}`,
    answers.coverage && `coverage:${answers.coverage}`,
    b.phoneVerified === "true" && "phone-verified",
  ].filter(Boolean);

  const headers = {
    Authorization: `Bearer ${env.GHL_API_KEY}`,
    Version: "2021-07-28",
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  const call = (path, body) => fetch(`${GHL}${path}`, { method: "POST", headers, body: JSON.stringify(body) });

  const contact = {
    locationId: env.GHL_LOCATION_ID,
    firstName, ...(lastName ? { lastName } : {}), email, phone,
    // Province goes on the contact's State field (shows as {{contact.state}} in notifications)
    ...(PROVINCES[answers.province] ? { state: PROVINCES[answers.province], country: "CA" } : {}),
    source: `quotes-lifeinsurance.com – ${carrier} form`,
    tags,
  };

  let ghlStatus = "error";
  try {
    // 1) Upsert contact (dedupes on phone). If GHL rejects the date format, retry without it — never lose the lead.
    let res = await call("/contacts/upsert", dobOk ? { ...contact, dateOfBirth: dob } : contact);
    if (!res.ok && dobOk && res.status >= 400 && res.status < 500) res = await call("/contacts/upsert", contact);
    if (!res.ok) {
      console.error("[ghl-lead] upsert failed", res.status, (await res.text()).slice(0, 300));
      ghlStatus = `failed ${res.status}`;
      return json({ success: false, error: "Could not save lead" }, 502);
    }
    ghlStatus = "saved";
    const data = await res.json();
    const contactId = data?.contact?.id;

    // 2) Note with the full quiz answers, 3) optional opportunity. Best-effort: the contact already exists, so a failure
    //    here is logged but never fails the visitor's submission. Runs in parallel with the sheet backup; the reply waits for both.
    if (contactId) {
      const lines = [
        `New ${carrier} quote request (website form, ${lang.toUpperCase()})`,
        `Insurance type: ${LABELS.insuranceType[answers.insuranceType] || answers.insuranceType || "—"}`,
        `Province: ${answers.province || "—"}`,
        `Smoker status: ${LABELS.smoker[answers.smoker] || answers.smoker || "—"}`,
        `Coverage length / premium period: ${LABELS.term[answers.term] || answers.term || "—"}`,
        `Coverage amount: ${LABELS.coverage[answers.coverage] || answers.coverage || "—"}`,
        `Date of birth: ${dobOk ? dob : "—"}`,
        `Phone verified by SMS code: ${b.phoneVerified === "true" ? "yes" : "no"}`,
        `Page: ${clean(b.page, 200) || "—"}`,
      ];
      const extras = [["note", call(`/contacts/${contactId}/notes`, { body: lines.join("\n") })]];
      if (env.GHL_PIPELINE_ID && env.GHL_PIPELINE_STAGE_ID) {
        extras.push(["opportunity", call("/opportunities/", {
          pipelineId: env.GHL_PIPELINE_ID, locationId: env.GHL_LOCATION_ID, name: `${[firstName, lastName].filter(Boolean).join(" ")} — ${carrier}`,
          pipelineStageId: env.GHL_PIPELINE_STAGE_ID, status: "open", contactId, source: contact.source,
        })]);
      }
      state.bg.push((async () => {
        const results = await Promise.allSettled(extras.map(([, p]) => p));
        for (let i = 0; i < results.length; i++) {
          const r = results[i];
          if (r.status === "rejected") console.error(`[ghl-lead] ${extras[i][0]} error`, String(r.reason));
          else if (!r.value.ok) console.error(`[ghl-lead] ${extras[i][0]} failed`, r.value.status, (await r.value.text()).slice(0, 200));
        }
      })());
    }
    return json({ success: true });
  } catch (err) {
    console.error("[ghl-lead] error", String(err));
    return json({ success: false, error: "Server error" }, 500);
  } finally {
    // Backup runs whether or not GoHighLevel accepted the lead, so no lead is ever lost.
    state.backup = env.LEAD_BACKUP_URL ? "queued" : "not-configured";
    state.bg.push(backupToSheet(env, {
      firstName, lastName, email, phone, dob: dobOk ? dob : "",
      insuranceType: LABELS.insuranceType[answers.insuranceType] || answers.insuranceType,
      province: PROVINCES[answers.province] || answers.province,
      smoker: LABELS.smoker[answers.smoker] || answers.smoker,
      term: LABELS.term[answers.term] || answers.term,
      coverage: LABELS.coverage[answers.coverage] || answers.coverage,
      carrier, language: lang, phoneVerified: b.phoneVerified === "true" ? "yes" : "no",
      page: clean(b.page, 200), ghlStatus,
    }));
  }
}

// Anything but POST
export const onRequest = () => json({ success: false, error: "Method not allowed" }, 405);
