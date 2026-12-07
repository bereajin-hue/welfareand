import Link from "next/link";
import { MessageSquareText, Phone } from "lucide-react";
import { site, telHref } from "@/content/site";
import { ctaTrack } from "@/lib/analytics";

/** 모바일 하단 고정 CTA 바 (전화 / 상담 신청) */
export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <div className="grid grid-cols-[1fr_1.4fr] gap-2 p-2.5">
        <a
          href={telHref(site.contact.build.phone)}
          data-location="mobile_bar"
          className="flex h-12 items-center justify-center gap-2 rounded-button font-bold text-ink-900 ring-1 ring-ink-300"
        >
          <Phone aria-hidden="true" size={18} className="text-brand-500" />
          {site.mobileCtaBar.phone}
        </a>
        <Link
          href={site.primaryCta.href}
          {...ctaTrack("mobile_bar", site.primaryCta.track)}
          className="flex h-12 items-center justify-center gap-2 rounded-button bg-brand-500 font-bold text-white"
        >
          <MessageSquareText aria-hidden="true" size={18} />
          {site.mobileCtaBar.contact}
        </Link>
      </div>
    </div>
  );
}
