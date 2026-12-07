"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * 클릭 이벤트 위임:
 * - [data-track="cta_click"] → cta_click { location, label }
 * - a[href^="tel:"]          → phone_click { location, phone }
 * - [data-kakao]             → kakao_click { location }
 * 서버 컴포넌트 CTA도 data 속성만 붙이면 GA 이벤트가 기록된다.
 */
export function AnalyticsListener() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest) return;
      const tracked = target.closest<HTMLElement>("[data-track]");
      if (tracked?.dataset.track === "cta_click") {
        trackEvent("cta_click", {
          location: tracked.dataset.location,
          label: tracked.dataset.label,
        });
      }
      const tel = target.closest<HTMLAnchorElement>('a[href^="tel:"]');
      if (tel) {
        trackEvent("phone_click", {
          location: tel.dataset.location ?? tracked?.dataset.location ?? "unknown",
          phone: tel.getAttribute("href")?.replace("tel:", ""),
        });
      }
      const kakao = target.closest<HTMLElement>("[data-kakao]");
      if (kakao) trackEvent("kakao_click", { location: kakao.dataset.location ?? "floating" });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
