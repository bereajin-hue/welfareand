"use client";

import { useState } from "react";
import { adminDashboardImage, adminHotspots } from "@/content/system";
import { cn } from "@/lib/utils";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { StatusBadge } from "@/components/ui/badge";

/** Y-03 관리자 대시보드: 이미지 위 번호 버튼 + 설명 팝오버(데스크톱) / 번호 리스트(모바일) */
export function AdminHotspots() {
  const [active, setActive] = useState<string | null>(adminHotspots[0].id);
  return (
    <>
      <div className="relative hidden md:block">
        <div className="rounded-2xl bg-ink-900 p-3">
          <ImagePlaceholder
            label={adminDashboardImage}
            aspect="aspect-[16/9]"
            tone="white"
            className="rounded-lg"
          />
        </div>
        {adminHotspots.map((h, i) => {
          const isOpen = active === h.id;
          const popId = `hotspot-pop-${h.id}`;
          return (
            <div key={h.id} className="absolute" style={{ left: `${h.x}%`, top: `${h.y}%` }}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={popId}
                aria-label={`${i + 1}. ${h.title}`}
                onClick={() => setActive(isOpen ? null : h.id)}
                className={cn(
                  "relative inline-flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-bold text-white shadow-float ring-4 ring-white transition-transform hover:scale-110",
                  isOpen ? "bg-brand-700" : "bg-brand-500",
                )}
              >
                {i + 1}
                {!isOpen && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 animate-ping rounded-full bg-brand-500/40 motion-reduce:hidden"
                  />
                )}
              </button>
              <div
                id={popId}
                role="region"
                aria-label={h.title}
                hidden={!isOpen}
                className={cn(
                  "absolute top-7 z-10 w-64 rounded-card bg-white p-4 text-left shadow-float ring-1 ring-ink-200",
                  h.x > 60 ? "right-0" : "left-0",
                  h.y > 70 && "top-auto bottom-7",
                )}
              >
                <p className="flex flex-wrap items-center gap-2 font-bold text-ink-900">
                  {h.title} <StatusBadge status={h.status} />
                </p>
                <p className="mt-1 text-[0.9375rem] text-ink-700">{h.description}</p>
              </div>
            </div>
          );
        })}
      </div>
      {/* 모바일: 번호 리스트 */}
      <div className="md:hidden">
        <ImagePlaceholder label={adminDashboardImage} aspect="aspect-[4/3]" />
        <ol className="mt-6 space-y-3">
          {adminHotspots.map((h, i) => (
            <li key={h.id} className="flex gap-3 rounded-card bg-white p-4 ring-1 ring-ink-200">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-500 font-bold text-white">
                {i + 1}
              </span>
              <span>
                <span className="flex flex-wrap items-center gap-2 font-bold text-ink-900">
                  {h.title} <StatusBadge status={h.status} />
                </span>
                <span className="mt-0.5 block text-[0.9375rem]">{h.description}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
