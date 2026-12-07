import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { navLabel } from "@/content/site";
import {
  caseDetailIntro,
  caseStudies,
  casesHero,
  clientsIntro,
  incheonStory,
} from "@/content/cases";
import { trustStats } from "@/content/stats";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { StatNumber } from "@/components/ui/stat-number";
import { CheckList } from "@/components/ui/check-list";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaBanner } from "@/components/sections/shared/cta-banner";
import { CaseCard } from "@/components/sections/home/case-card";
import { ClientGrid } from "@/components/sections/cases/client-grid";

export const metadata: Metadata = pageMetadata("cases", "/cases");

export default function CasesPage() {
  const heroStats = trustStats.slice(0, 2);
  return (
    <>
      {/* C-01 */}
      <PageHero hero={casesHero} path="/cases" crumb={navLabel("/cases")}>
        <dl className="mt-10 flex flex-wrap gap-4">
          {heroStats.map((s) => (
            <div
              key={s.id}
              className="flex min-w-40 flex-col-reverse rounded-card bg-white px-6 py-5 shadow-card"
            >
              <dt className="mt-1 font-semibold text-ink-700">{s.label}</dt>
              <dd className="text-[2.5rem] leading-none font-extrabold text-brand-600">
                <StatNumber value={s.value} unit={s.unit} />
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>
      {/* C-02 */}
      <Section labelledBy="cases-clients">
        <SectionHeader intro={clientsIntro} id="cases-clients" />
        <ClientGrid />
      </Section>
      {/* C-03 */}
      <Section tone="muted" labelledBy="cases-detail">
        <SectionHeader intro={caseDetailIntro} id="cases-detail" />
        <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {caseStudies.map((c) => (
            <li key={c.id} id={`case-${c.type}`}>
              <CaseCard item={c} detailed />
            </li>
          ))}
        </ul>
      </Section>
      {/* C-04 */}
      <Section labelledBy="cases-incheon">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader intro={incheonStory} id="cases-incheon" align="left" className="mb-8" />
            <ol className="space-y-4 border-l-2 border-brand-100 pl-6">
              {incheonStory.timeline.map((t) => (
                <li key={t.date} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[1.95rem] size-3.5 rounded-full bg-brand-500 ring-4 ring-white"
                  />
                  <span className="block font-bold text-brand-600 tabular">{t.date}</span>
                  <span className="text-ink-900">{t.text}</span>
                </li>
              ))}
            </ol>
            <CheckList items={incheonStory.points} className="mt-6" />
          </div>
          <ImagePlaceholder label={incheonStory.image} aspect="aspect-[4/3]" />
        </div>
      </Section>
      {/* C-05 */}
      <CtaBanner location="cases_final" />
    </>
  );
}
