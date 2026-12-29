/**
 * Lead submission for the built-in forms.
 *
 * Posts to our own Cloudflare Pages Function (`/functions/api/ghl-lead.js`), which creates the contact in GoHighLevel
 * using a server-side secret. The browser never sees the GoHighLevel key.
 * Throws on any failure so a form can never pretend a lead was sent when it was not.
 */
export type LeadPayload = Record<string, string>;

const ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || "/api/ghl-lead";

export async function submitLead(_action: string, payload: LeadPayload): Promise<void> {
  // Plain-language console messages (no personal data) so problems are easy to see in the browser console.
  console.info("[lead-form] sending your request…");
  let res: Response;
  try {
    res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, page: typeof window !== "undefined" ? window.location.href : "", submittedAt: new Date().toISOString() }),
    });
  } catch (err) {
    console.error("[lead-form] FAILED: could not reach the server (network problem, ad-blocker or offline).", err);
    throw err;
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) {
    console.error(`[lead-form] FAILED: server answered ${res.status} - ${data?.error || "no message"}`);
    throw new Error(data?.error || `Lead endpoint responded ${res.status}`);
  }
  console.info(`[lead-form] OK: lead received by the server (status ${res.status}, backup: ${res.headers.get("X-Lead-Backup") || "n/a"}).`);
}
