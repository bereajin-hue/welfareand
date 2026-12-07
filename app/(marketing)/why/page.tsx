import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { navLabel } from "@/content/site";
import {
  channelFeatures,
  channelIntro,
  comparisonIntro,
  csFeatures,
  csIntro,
  csMockup,
  operatorIntro,
  operatorPoints,
  securityChecks,
  securityIntro,
  threeZeroIntro,
  whyHero,
  whyImages,
  whySectionNumbers,
} from "@/content/why";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { DeviceMockup } from "@/components/ui/device-mockup";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { IconCircle } from "@/components/ui/icon-circle";
import { Rich } from "@/components/ui/rich";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaBanner } from "@/components/sections/shared/cta-banner";
import { FeatureGrid } from "@/components/sections/shared/feature-grid";
import { ThreeZero } from "@/components/sections/home/three-zero";
import { ProblemSolutionGrid } from "@/components/sections/home/problem-solution-grid";
import { ComparisonTable } from "@/components/sections/why/comparison-table";
import { PerformanceStats } from "@/components/sections/why/performance-stats";

export const metadata: Metadata = pageMetadata("why", "/why");

export default function WhyPage() {
  return (
    <>
      {/* W-01 */}
      <PageHero hero={whyHero} path="/why" crumb={navLabel("/why")} />
      <Section labelledBy="why-barriers">
        <ProblemSolutionGrid headingId="why-barriers" />
      </Section>
      {/* W-02 */}
      <Section tone="tint" labelledBy="why-3zero">
        <ThreeZero
          intro={{ ...threeZeroIntro, number: whySectionNumbers.threeZero }}
          headingId="why-3zero"
          detailed
        />
      </Section>
      {/* W-03 */}
      <Section labelledBy="why-compare">
        <SectionHeader intro={comparisonIntro} id="why-compare" />
        <ComparisonTable />
      </Section>
      {/* W-04 */}
      <Section tone="muted" labelledBy="why-channel">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader intro={channelIntro} id="why-channel" align="left" />
            <FeatureGrid
              items={channelFeatures}
              columns={2}
              className="md:grid-cols-1 lg:grid-cols-1"
            />
          </div>
          <DeviceMockup laptopLabel={whyImages.channelLaptop} phoneLabel={whyImages.channelPhone} />
        </div>
      </Section>
      {/* W-05 */}
      <Section labelledBy="why-cs">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeader intro={csIntro} id="why-cs" align="left" />
            <FeatureGrid items={csFeatures} columns={2} tone="muted" />
          </div>
          <div>
            <DeviceMockup variant="phone" phoneLabel={csMockup.label} />
            <p className="mt-4 text-center text-caption text-ink-600">{csMockup.caption}</p>
          </div>
        </div>
      </Section>
      {/* W-06 */}
      <Section tone="tint" labelledBy="why-security">
        <SectionHeader intro={securityIntro} id="why-security" />
        <PerformanceStats />
        <FeatureGrid items={securityChecks} />
      </Section>
      {/* W-07 */}
      <Section labelledBy="why-operator">
        <SectionHeader intro={operatorIntro} id="why-operator" />
        <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {operatorPoints.map((p) => (
            <li key={p.title} className="rounded-card bg-surface-muted p-7">
              <IconCircle name={p.icon} />
              <h3 className="mt-5 text-h3">{p.title}</h3>
              <p className="mt-2">
                <Rich value={p.description} />
              </p>
            </li>
          ))}
        </ul>
        <ImagePlaceholder
          label={whyImages.incheon}
          className="mx-auto mt-10 max-w-3xl"
          aspect="aspect-[21/9]"
        />
      </Section>
      {/* W-08 */}
      <CtaBanner location="why_final" />
    </>
  );
}
