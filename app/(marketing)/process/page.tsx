import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { faqJsonLd } from "@/lib/jsonld";
import { navLabel } from "@/content/site";
import {
  checkpoints,
  checkpointsIntro,
  costGuideIntro,
  faqIntro,
  faqs,
  processHero,
  processSteps,
  stepsIntro,
} from "@/content/process";
import { ctaBanner } from "@/content/home";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { IconCircle } from "@/components/ui/icon-circle";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/layout/json-ld";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaBanner } from "@/components/sections/shared/cta-banner";
import { CostGuide } from "@/components/sections/process/cost-guide";

export const metadata: Metadata = pageMetadata("process", "/process");

export default function ProcessPage() {
  return (
    <>
      {/* P-01 */}
      <PageHero hero={processHero} path="/process" crumb={navLabel("/process")} />
      {/* P-02 */}
      <Section labelledBy="process-check">
        <SectionHeader intro={checkpointsIntro} id="process-check" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {checkpoints.map((c, i) => (
            <Reveal as="li" key={c.q} index={i} className="rounded-card bg-surface-muted p-6">
              <div className="flex items-center justify-between">
                <span className="text-h2 font-extrabold text-brand-500">{c.q}</span>
                <IconCircle name={c.icon} size="sm" tone="soft" />
              </div>
              <h3 className="mt-4 text-h3">{c.title}</h3>
              <p className="mt-1 text-ink-600">{c.description}</p>
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <ButtonLink
            href={ctaBanner.primary.href}
            size="lg"
            track={{ location: "process_check", label: ctaBanner.primary.label }}
          >
            {ctaBanner.primary.label}
          </ButtonLink>
        </div>
      </Section>
      {/* P-03 지그재그 타임라인 */}
      <Section tone="tint" labelledBy="process-steps">
        <SectionHeader intro={stepsIntro} id="process-steps" />
        <ol className="relative mx-auto max-w-4xl">
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-6 w-0.5 bg-brand-100 md:left-1/2 md:-translate-x-1/2"
          />
          {processSteps.map((s, i) => (
            <li
              key={s.step}
              className="relative mb-8 pl-20 last:mb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
            >
              <span className="absolute top-2 left-0 md:left-1/2 md:-translate-x-1/2">
                <IconCircle name={s.icon} className="ring-8 ring-brand-50" />
              </span>
              <div
                className={cn(
                  "rounded-card bg-white p-6 shadow-card",
                  i % 2 === 0 ? "md:col-start-1 md:text-right" : "md:col-start-2",
                )}
              >
                <span className="text-caption font-bold text-brand-600">STEP {s.step}</span>
                <h3 className="mt-1 text-h3">{s.title}</h3>
                <p className="mt-1">{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      {/* P-04 */}
      <Section labelledBy="process-cost">
        <SectionHeader intro={costGuideIntro} id="process-cost" />
        <CostGuide />
      </Section>
      {/* P-05 */}
      <Section tone="muted" labelledBy="process-faq">
        <SectionHeader intro={faqIntro} id="process-faq" />
        <Accordion
          className="mx-auto max-w-3xl"
          items={faqs.map((f, i) => ({
            id: `faq-${i}`,
            title: `Q. ${f.q}`,
            content: <p>{f.a}</p>,
          }))}
        />
        <JsonLd data={faqJsonLd(faqs)} />
      </Section>
      {/* P-06 */}
      <CtaBanner location="process_final" />
    </>
  );
}
