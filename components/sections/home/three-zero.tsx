import { threeZero, threeZeroIntro, threeZeroLabels } from "@/content/why";
import type { SectionIntro } from "@/content/schema";
import { Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";

/** H-05 / W-02 3 ZERO — 3개 원형: 정가 취소선 → 무료 */
export function ThreeZero({
  intro = threeZeroIntro,
  headingId = "three-zero-title",
  detailed = false,
}: {
  intro?: SectionIntro;
  headingId?: string;
  detailed?: boolean;
}) {
  return (
    <div>
      <p
        aria-hidden="true"
        className="mb-2 text-center text-[clamp(3.5rem,2rem+7vw,7.5rem)] leading-none font-extrabold tracking-tight text-brand-500"
      >
        3 {threeZeroLabels.zero}
      </p>
      <SectionHeader intro={intro} id={headingId} />
      <ul className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3 lg:gap-10">
        {threeZero.map((z, i) => (
          <Reveal as="li" key={z.id} index={i} className="flex justify-center">
            <div className="flex aspect-square w-full max-w-72 flex-col items-center justify-center rounded-full bg-white p-6 text-center shadow-card ring-8 ring-brand-50">
              <p className="text-body-lg font-bold text-ink-900">{z.label}</p>
              {z.before ? (
                <p className="mt-2 text-ink-600">
                  <span className="sr-only">{threeZeroLabels.beforeSr} </span>
                  <del className="tabular decoration-accent-red decoration-2">
                    {z.before}/{z.beforeUnit}
                  </del>
                </p>
              ) : (
                <p className="mt-2 text-ink-600" aria-hidden="true">
                  &nbsp;
                </p>
              )}
              <p className="mt-1 text-[clamp(2.5rem,1.8rem+2.5vw,3.75rem)] leading-tight font-extrabold text-brand-600">
                <span className="sr-only">{threeZeroLabels.afterSr} </span>
                {z.after}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
      {detailed && (
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {threeZeroLabels.extra.map((e) => (
            <li
              key={e}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-ink-900 ring-1 ring-brand-100"
            >
              <Check aria-hidden="true" size={16} strokeWidth={3} className="text-brand-500" />
              {e}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
