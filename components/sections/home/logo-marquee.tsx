"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { clients, marqueeLabels } from "@/content/cases";
import { cn } from "@/lib/utils";

/**
 * 고객사 업종 마퀴 — 로고 승인 전에는 업종 텍스트만 노출.
 * 자동 이동은 일시정지 버튼 제공, reduced-motion이면 정지(전역 CSS).
 */
export function LogoMarquee({ className }: { className?: string }) {
  const [paused, setPaused] = useState(false);
  const items = clients.map((c) => (c.logoApproved ? c.name : c.industry));
  return (
    <div className={cn("relative", className)}>
      <div className="mb-4 flex items-center justify-center gap-3">
        <p className="font-semibold text-ink-700">{marqueeLabels.title}</p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? marqueeLabels.play : marqueeLabels.pause}
          aria-pressed={paused}
          className="inline-flex size-9 items-center justify-center rounded-full bg-white text-ink-700 ring-1 ring-ink-300 hover:text-brand-600"
        >
          {paused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
        </button>
      </div>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <ul
          className={cn(
            "flex w-max animate-marquee gap-3 motion-reduce:animate-none",
            paused && "[animation-play-state:paused]",
          )}
        >
          {[...items, ...items].map((label, i) => (
            <li
              key={`${label}-${i}`}
              aria-hidden={i >= items.length ? "true" : undefined}
              className="rounded-full bg-white px-5 py-2.5 font-semibold whitespace-nowrap text-ink-700 ring-1 ring-ink-200"
            >
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
