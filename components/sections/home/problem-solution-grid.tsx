"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { problemSolutionIntro, problemSolutionLabels, problemSolutions } from "@/content/why";
import type { SectionIntro } from "@/content/schema";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import { CheckList } from "@/components/ui/check-list";
import { SectionHeader } from "@/components/ui/section-header";

/** H-04 4가지 장벽 → 해결: 카드 hover(데스크톱) / 탭(모바일) 시 해결책 체크리스트로 전환 */
export function ProblemSolutionGrid({
  intro = problemSolutionIntro,
  headingId = "barriers-title",
}: {
  intro?: SectionIntro;
  headingId?: string;
}) {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div>
      <SectionHeader intro={intro} id={headingId} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {problemSolutions.map((p) => {
          const showSolution = !!flipped[p.id] || hovered === p.id;
          return (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={!!flipped[p.id]}
                onClick={() => setFlipped((f) => ({ ...f, [p.id]: !f[p.id] }))}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(p.id)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(null)}
                className={cn(
                  "flex h-full min-h-80 w-full flex-col rounded-card p-6 text-left transition-colors duration-300 lg:p-7",
                  showSolution
                    ? "bg-brand-600 text-white shadow-float"
                    : "bg-surface-muted text-ink-700",
                )}
              >
                <span className="flex items-center justify-between">
                  <span
                    className={cn(
                      "text-caption font-bold tracking-wider",
                      showSolution ? "text-white" : "text-ink-600",
                    )}
                  >
                    {showSolution
                      ? problemSolutionLabels.solution
                      : `${problemSolutionLabels.problem} ${p.number}`}
                  </span>
                  <span
                    className={cn(
                      "inline-flex size-11 items-center justify-center rounded-full",
                      showSolution ? "bg-white text-brand-600" : "bg-brand-500 text-white",
                    )}
                  >
                    <Icon name={p.icon} size={22} />
                  </span>
                </span>
                <span
                  className={cn(
                    "mt-5 block text-h3 font-bold",
                    showSolution ? "text-white" : "text-ink-900",
                  )}
                >
                  {p.problem}
                </span>
                {showSolution ? (
                  <CheckList
                    items={p.solutions}
                    tone="onBrand"
                    dense
                    className="mt-4 font-semibold"
                  />
                ) : (
                  <span className="mt-4 flex flex-wrap gap-2">
                    {p.pains.map((pain) => (
                      <span
                        key={pain}
                        className="rounded-full bg-white px-3 py-1 text-[0.9375rem] text-ink-700 ring-1 ring-ink-200"
                      >
                        {pain}
                      </span>
                    ))}
                  </span>
                )}
                <span
                  className={cn(
                    "mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.9375rem] font-semibold",
                    showSolution ? "text-white/90" : "text-brand-600",
                  )}
                >
                  {showSolution ? (
                    <>
                      <RotateCcw aria-hidden="true" size={16} /> {problemSolutionLabels.flipBack}
                    </>
                  ) : (
                    <>
                      {problemSolutionLabels.flipHint} <ArrowRight aria-hidden="true" size={16} />
                    </>
                  )}
                </span>
                {/* 스크린리더는 항상 해결책을 함께 읽음 */}
                {!showSolution && (
                  <span className="sr-only">
                    {problemSolutionLabels.solution}: {p.solutions.join(", ")}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
