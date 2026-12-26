/**
 * Small per-IP / per-key rate limiter for Pages Functions (no extra Cloudflare setup needed).
 * Uses the Workers Cache API as a counter, so it is per Cloudflare data centre and approximate — enough to stop scripted
 * hammering from one source. For hard guarantees also add a Cloudflare WAF "Rate limiting rule" on /api/* (see README).
 *
 *   const limited = await rateLimited(request, "otp-send", { limit: 5, windowSec: 600 });
 *   if (limited) return json({ success: false, error: "Too many attempts. Please wait a few minutes." }, 429);
 */
export async function rateLimited(request, bucket, { limit, windowSec, key }) {
  try {
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const cache = caches.default;
    const cacheKey = new Request(`https://ratelimit.internal/${bucket}/${encodeURIComponent(key || ip)}`);
    const hit = await cache.match(cacheKey);
    const count = hit ? parseInt(await hit.text(), 10) || 0 : 0;
    if (count >= limit) return true;
    await cache.put(cacheKey, new Response(String(count + 1), { headers: { "Cache-Control": `max-age=${windowSec}` } }));
    return false;
  } catch {
    return false; // never block real visitors if the cache is unavailable
  }
}
