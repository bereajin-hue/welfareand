/**
 * GA4 전환 이벤트 (docs/04 4장)
 * - cta_click: 모든 CTA (location, label)
 * - generate_lead: 상담 폼 제출 성공 (build_type, headcount)
 * - brochure_request: 소개서 요청 제출
 * - phone_click: tel: 링크
 * - kakao_click: 카카오 채널 버튼
 * - type_quiz_complete: 타입 선택 도우미 결과
 */
export type AnalyticsEvent =
  | "cta_click"
  | "generate_lead"
  | "brochure_request"
  | "phone_click"
  | "kakao_click"
  | "type_quiz_complete"
  | "partner_inquiry";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export function trackEvent(event: AnalyticsEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV !== "production") {
    console.debug("[analytics]", event, params);
  }
  window.gtag?.("event", event, params);
}

/** 서버 컴포넌트에서 CTA에 부착하는 data 속성 (AnalyticsListener가 클릭을 위임 처리) */
export function ctaTrack(location: string, label: string) {
  return { "data-track": "cta_click", "data-location": location, "data-label": label } as const;
}
