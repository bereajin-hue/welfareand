import { NextResponse, type NextRequest } from "next/server";
import { inquirySchema, type Inquiry } from "@/lib/validators/inquiry";
import { rateLimit } from "@/lib/rate-limit";
import { formatInquiry } from "@/lib/inquiry-format";

/**
 * POST /api/inquiry
 * 검증(zod) → honeypot → IP rate limit(분당 5회) → 이메일(Resend, env 없으면 콘솔) → 선택적 웹훅
 * 응답: { ok: true } | { ok: false, error }
 */
export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "validation",
        issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
      { status: 400 },
    );
  }
  const data = parsed.data;

  // honeypot: 봇에게는 성공처럼 응답하고 아무것도 하지 않음
  if (data.website) return NextResponse.json({ ok: true });

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const limited = rateLimit(`inquiry:${ip}`);
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limited.retryAfter) } },
    );
  }

  try {
    await Promise.all([sendEmail(data), sendWebhook(data)]);
  } catch (err) {
    console.error("[inquiry] delivery failed", err);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

async function sendEmail(data: Inquiry) {
  const { subject, text } = formatInquiry(data);
  const apiKey = process.env.RESEND_API_KEY;
  const to =
    data.kind === "partner"
      ? process.env.PARTNER_INQUIRY_TO || process.env.INQUIRY_TO
      : process.env.INQUIRY_TO;
  const from = process.env.INQUIRY_FROM;

  if (!apiKey || !to || !from) {
    console.info(`[inquiry] (이메일 미설정 — 콘솔 출력)\n${subject}\n${text}`);
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      subject,
      text,
      ...("email" in data && data.email ? { reply_to: data.email } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text().catch(() => "")}`);
}

async function sendWebhook(data: Inquiry) {
  const url = process.env.INQUIRY_WEBHOOK_URL;
  if (!url) return;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { website, ...payload } = data;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, receivedAt: new Date().toISOString() }),
  });
  if (!res.ok) console.error(`[inquiry] webhook ${res.status}`);
}
