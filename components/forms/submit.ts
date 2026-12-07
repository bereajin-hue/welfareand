export const LEAD_STORAGE_KEY = "welfareand:lead";

import type { Inquiry } from "@/lib/validators/inquiry";

export type SubmitResult = { ok: true } | { ok: false; error: "rate_limit" | "invalid" | "server" };

export async function submitInquiry(data: Inquiry): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.status === 429) return { ok: false, error: "rate_limit" };
    const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (res.ok && json?.ok) return { ok: true };
    return { ok: false, error: res.status === 400 ? "invalid" : "server" };
  } catch {
    return { ok: false, error: "server" };
  }
}
