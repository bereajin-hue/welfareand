import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";

/** 카카오톡 채널 플로팅 버튼 — URL 미확정 시 숨김 */
export function KakaoFloatingButton() {
  if (!site.kakaoChannelUrl) return null;
  return (
    <a
      href={site.kakaoChannelUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={site.kakao.ariaLabel}
      data-kakao=""
      data-location="floating"
      className="fixed right-4 bottom-24 z-30 inline-flex size-14 items-center justify-center rounded-full bg-kakao text-kakao-ink shadow-float transition-transform hover:scale-105 lg:right-8 lg:bottom-8"
    >
      <MessageCircle aria-hidden="true" size={26} fill="currentColor" />
    </a>
  );
}
