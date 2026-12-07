import { Quote } from "lucide-react";
import type { CaseStudy } from "@/content/schema";
import { caseLabels } from "@/content/cases";
import { Badge } from "@/components/ui/badge";

/** 사례 카드 (H-09 / C-03 공용). 인물은 이니셜 아바타 일러스트로 대체 */
export function CaseCard({ item, detailed = false }: { item: CaseStudy; detailed?: boolean }) {
  return (
    <article className="flex h-full flex-col rounded-card bg-white p-7 shadow-card ring-1 ring-ink-200 lg:p-8">
      <div className="flex items-center justify-between gap-3">
        <Badge variant="solid">{item.typeLabel}</Badge>
        <span className="text-caption text-ink-600">{item.industry}</span>
      </div>
      <Quote aria-hidden="true" className="mt-6 text-brand-500" size={28} />
      <blockquote className="mt-2 text-h3 font-bold text-ink-900">“{item.quote}”</blockquote>
      <div className="mt-6 flex items-center gap-3">
        <span
          role="img"
          aria-label={caseLabels.avatarAlt(item.person)}
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-100 text-body-lg font-bold text-brand-700"
        >
          {item.person.charAt(0)}
        </span>
        <span>
          <span className="block font-semibold text-ink-900">{item.company}</span>
          <span className="block text-[0.9375rem] text-ink-600">{item.person}</span>
        </span>
      </div>
      <dl className="mt-6 grid gap-3 border-t border-dashed border-ink-300 pt-6 text-[0.9375rem]">
        <div className="flex gap-3">
          <dt className="w-16 shrink-0 font-semibold text-ink-900">{caseLabels.size}</dt>
          <dd>{item.size}</dd>
        </div>
        {detailed && (
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-ink-900">{caseLabels.background}</dt>
            <dd>{item.background}</dd>
          </div>
        )}
        <div className="flex gap-3">
          <dt className="w-16 shrink-0 font-semibold text-ink-900">{caseLabels.effects}</dt>
          <dd>
            <ul className="space-y-1">
              {item.effects.map((e) => (
                <li key={e} className="before:mr-1.5 before:text-brand-500 before:content-['✓']">
                  {e}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </article>
  );
}
