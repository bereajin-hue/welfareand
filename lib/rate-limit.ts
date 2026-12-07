/**
 * 간단한 IP 기준 메모리 rate limit (분당 5회).
 * 서버리스 인스턴스 간 공유되지 않으므로, 트래픽이 늘면 Upstash/Vercel KV 등으로 교체한다.
 */
const WINDOW_MS = 60_000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = LIMIT, windowMs = WINDOW_MS) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return { ok: false as const, retryAfter: Math.ceil((windowMs - (now - recent[0])) / 1000) };
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return { ok: true as const };
}
