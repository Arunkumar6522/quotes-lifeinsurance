/**
 * Cloudflare Pages Function: POST /api/otp  — SMS phone verification through Twilio Verify.
 *
 *   { action: "send",   phone: "+15145550123" }                 -> { success: true }
 *   { action: "verify", phone: "+15145550123", code: "123456" } -> { success: true }
 *
 * Secrets (Cloudflare Pages → Settings → Variables and Secrets; locally in .dev.vars):
 *   TWILIO_VERIFY_SID    Verify Service SID (VA…)                 required
 *   TWILIO_ACCOUNT_SID   Account SID (AC…)                        } Auth Token, OR
 *   TWILIO_AUTH_TOKEN    Auth Token                               }
 *   TWILIO_API_KEY_SID / TWILIO_API_KEY_SECRET   API Key (SK…) and its secret, used instead of the two above if set
 * Twilio Verify itself rate-limits repeated sends to one number; the origin allow-list stops other websites using this.
 */
import { rateLimited } from "../_lib/rateLimit.js";

const ALLOWED_ORIGIN = /^(https:\/\/((www\.)?quotes-lifeinsurance\.com|[a-z0-9-]+\.pages\.dev)|http:\/\/localhost:\d+)$/;
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  if (origin && !ALLOWED_ORIGIN.test(origin)) return json({ success: false, error: "Forbidden" }, 403);

  const user = env.TWILIO_API_KEY_SID || env.TWILIO_ACCOUNT_SID;
  const pass = env.TWILIO_API_KEY_SECRET || env.TWILIO_AUTH_TOKEN;
  if (!env.TWILIO_VERIFY_SID || !user || !pass) {
    console.error("[otp] Twilio secrets not configured");
    return json({ success: false, error: "Not configured" }, 500);
  }

  let b;
  try {
    const text = await request.text();
    if (text.length > 500) return json({ success: false, error: "Payload too large" }, 413);
    b = JSON.parse(text);
  } catch {
    return json({ success: false, error: "Invalid JSON" }, 400);
  }

  const phone = String(b.phone ?? "");
  if (!/^\+[1-9]\d{7,14}$/.test(phone)) return json({ success: false, error: "Invalid phone number" }, 400);

  const base = `https://verify.twilio.com/v2/Services/${encodeURIComponent(env.TWILIO_VERIFY_SID)}`;
  const headers = { Authorization: "Basic " + btoa(`${user}:${pass}`), "Content-Type": "application/x-www-form-urlencoded" };

  try {
    if (b.action === "send") {
      // 5 codes / 10 min per visitor IP, and 3 codes / 10 min per phone number (stops SMS-pumping and number harassment)
      if (await rateLimited(request, "otp-send-ip", { limit: 5, windowSec: 600 }) ||
          await rateLimited(request, "otp-send-phone", { limit: 3, windowSec: 600, key: phone }))
        return json({ success: false, error: "Too many attempts. Please wait a few minutes." }, 429);
      const res = await fetch(`${base}/Verifications`, { method: "POST", headers, body: new URLSearchParams({ To: phone, Channel: "sms" }) });
      if (!res.ok) {
        console.error("[otp] send failed", res.status, (await res.text()).slice(0, 300));
        return json({ success: false, error: res.status === 429 ? "Too many attempts. Please wait and try again." : "Could not send code" }, res.status === 429 ? 429 : 502);
      }
      return json({ success: true });
    }
    if (b.action === "verify") {
      if (await rateLimited(request, "otp-verify-ip", { limit: 15, windowSec: 600 }))
        return json({ success: false, error: "Too many attempts. Please wait a few minutes." }, 429);
      const code = String(b.code ?? "");
      if (!/^\d{4,8}$/.test(code)) return json({ success: false, error: "Invalid code" }, 400);
      const res = await fetch(`${base}/VerificationCheck`, { method: "POST", headers, body: new URLSearchParams({ To: phone, Code: code }) });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.status === "approved") return json({ success: true });
      if (!res.ok && res.status !== 404) console.error("[otp] verify failed", res.status, JSON.stringify(data).slice(0, 300));
      return json({ success: false, error: "Invalid code" }, 400);
    }
    return json({ success: false, error: "Unknown action" }, 400);
  } catch (err) {
    console.error("[otp] error", String(err));
    return json({ success: false, error: "Service unavailable" }, 502);
  }
}

export const onRequest = () => json({ success: false, error: "Method not allowed" }, 405);
