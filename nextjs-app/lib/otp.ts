/**
 * Phone verification (SMS one-time code) for the built-in lead form.
 *
 * Needs a server-side SMS provider (e.g. Twilio Verify behind a Cloudflare Pages Function) — the static site cannot
 * send SMS by itself. Set NEXT_PUBLIC_OTP_ENDPOINT to that service. Expected contract:
 *   POST { action: "send",   phone: "+15145550123" }              -> { success: true }
 *   POST { action: "verify", phone: "+15145550123", code: "123456" } -> { success: true }
 *
 * The endpoint defaults to our own /api/otp Pages Function; override with NEXT_PUBLIC_OTP_ENDPOINT if needed.
 */
/**
 * SMS verification is currently SWITCHED OFF: the form asks for the phone number and submits straight away.
 * To turn it back on, set NEXT_PUBLIC_OTP_ENABLED=true (build-time variable in Cloudflare Pages) and redeploy.
 * The Twilio function (/functions/api/otp.js) and its secrets stay in place.
 */
export const OTP_ENABLED = process.env.NEXT_PUBLIC_OTP_ENABLED === "true";

const ENDPOINT = process.env.NEXT_PUBLIC_OTP_ENDPOINT || "/api/otp";

/**
 * DEMO MODE is now opt-in: set NEXT_PUBLIC_OTP_DEMO=true at build time to skip SMS and accept the code 123456
 * (such leads are NOT marked phone-verified). By default the form uses the real /api/otp Twilio function.
 */
export const OTP_DEV_MOCK = process.env.NEXT_PUBLIC_OTP_DEMO === "true";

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
