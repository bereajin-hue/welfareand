import type { BuildType, CaseStudy } from "@/content/schema";
import { typeFieldLabels } from "@/content/types";
import { Badge } from "@/components/ui/badge";
import { IconCircle } from "@/components/ui/icon-circle";
import { CheckList } from "@/components/ui/check-list";
import { ButtonLink } from "@/components/ui/button";
import { CaseCard } from "@/components/sections/home/case-card";

/** T-02 타입 탭 패널 */
export function TypePanel({ type, caseStudy }: { type: BuildType; caseStudy?: CaseStudy }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-8">
      <div className="rounded-card bg-brand-50 p-7 lg:p-10">
        <div className="flex items-center gap-3">
          <IconCircle name={type.icon} size="lg" />
          <div>
            <Badge variant="solid">{type.code}</Badge>
            <h3 className="mt-1 text-h2">{type.name}</h3>
          </div>
        </div>
        <p className="mt-6 text-h3 text-ink-900">“{type.headline}”</p>
        <p className="mt-3 text-body-lg">{type.description}</p>
        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          {(["industries", "audience", "form"] as const).map((k) => (
            <div key={k} className="rounded-card bg-white p-4">
              <dt className="text-caption font-bold text-brand-600">{typeFieldLabels[k]}</dt>
              <dd className="mt-1 font-semibold text-ink-900">{type[k]}</dd>
            </div>
          ))}
        </dl>
        <h4 className="mt-8 font-bold text-ink-900">{typeFieldLabels.benefits}</h4>
        <CheckList items={type.benefits} dense className="mt-2 font-semibold" />
        <ButtonLink
          href={`/contact?type=${type.id}`}
          size="lg"
          className="mt-8 w-full sm:w-auto"
          track={{ location: "types_tab", label: `${type.code} 상담` }}
        >
          {typeFieldLabels.cta}
        </ButtonLink>
      </div>
      {caseStudy && (
        <div>
          <p className="mb-3 font-bold text-ink-900">{typeFieldLabels.caseTitle}</p>
          <CaseCard item={caseStudy} detailed />
        </div>
      )}
    </div>
  );
}
