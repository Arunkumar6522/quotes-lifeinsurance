/**
 * Phone verification (SMS one-time code) for the built-in lead form.
 *
 * Needs a server-side SMS provider (e.g. Twilio Verify behind a Cloudflare Pages Function) — the static site cannot
 * send SMS by itself. Set NEXT_PUBLIC_OTP_ENDPOINT to that service. Expected contract:
 *   POST { action: "send",   phone: "+15145550123" }              -> { success: true }
 *   POST { action: "verify", phone: "+15145550123", code: "123456" } -> { success: true }
 *
 * Without an endpoint the form runs in labelled DEMO MODE (code 123456, nothing verified).
 */
const ENDPOINT = process.env.NEXT_PUBLIC_OTP_ENDPOINT;

/**
 * DEMO MODE: true whenever no real endpoint is configured (also in production). No SMS is sent and the code 123456 is
 * accepted. Leads submitted this way are NOT marked phone-verified. Setting NEXT_PUBLIC_OTP_ENDPOINT turns this off.
 */
export const OTP_DEV_MOCK = !ENDPOINT;

async function call(body: Record<string, string>) {
  if (!ENDPOINT) throw new Error("OTP endpoint is not configured");
  const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) throw new Error(data?.error || `OTP service responded ${res.status}`);
}

export async function sendOtp(phone: string): Promise<void> {
  if (OTP_DEV_MOCK) return;
  await call({ action: "send", phone });
}

export async function verifyOtp(phone: string, code: string): Promise<void> {
  if (OTP_DEV_MOCK) {
    if (code !== "123456") throw new Error("Invalid code");
    return;
  }
  await call({ action: "verify", phone, code });
}
