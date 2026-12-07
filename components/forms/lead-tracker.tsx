"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import { LEAD_STORAGE_KEY } from "./submit";

/** /contact/thanks 진입 시 generate_lead 1회 기록 (새로고침 중복 방지) */
export function LeadTracker() {
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(LEAD_STORAGE_KEY);
      if (!raw) return;
      sessionStorage.removeItem(LEAD_STORAGE_KEY);
      trackEvent("generate_lead", JSON.parse(raw));
    } catch {
      /* noop */
    }
  }, []);
  return null;
}
