import { processPreviewIntro, processSteps } from "@/content/process";
import { moreLinks } from "@/content/home";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { IconCircle } from "@/components/ui/icon-circle";
import { ButtonLink } from "@/components/ui/button";

/** H-10 도입 프로세스 (간략 6단계 타임라인) */
export function ProcessSteps() {
  return (
    <Section labelledBy="process-preview-title">
      <SectionHeader intro={processPreviewIntro} id="process-preview-title" />
      <ol className="relative grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
        <span
          aria-hidden="true"
          className="absolute top-8 right-[8%] left-[8%] hidden h-0.5 bg-brand-100 lg:block"
        />
        {processSteps.map((s) => (
          <li key={s.step} className="relative flex flex-col items-center text-center">
            <IconCircle name={s.icon} size="lg" className="ring-8 ring-white" />
            <span className="mt-4 text-caption font-bold text-brand-600">STEP {s.step}</span>
            <span className="mt-1 text-body-lg font-bold text-ink-900">{s.title}</span>
            <span className="mt-1 text-[0.9375rem] text-ink-600">{s.description}</span>
          </li>
        ))}
      </ol>
      <div className="mt-12 text-center">
        <ButtonLink
          href="/process"
          variant="secondary"
          track={{ location: "home_process", label: moreLinks.process }}
        >
          {moreLinks.process}
        </ButtonLink>
      </div>
    </Section>
  );
}
