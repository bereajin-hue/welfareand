import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { navLabel } from "@/content/site";
import {
  buildTypes,
  customization,
  customizationImages,
  quiz,
  typesHero,
  typeTabsIntro,
} from "@/content/types";
import { caseStudies } from "@/content/cases";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { CheckList } from "@/components/ui/check-list";
import { DeviceMockup } from "@/components/ui/device-mockup";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaBanner } from "@/components/sections/shared/cta-banner";
import { TypePanel } from "@/components/sections/types/type-panel";
import { TypeTabs } from "@/components/sections/types/type-tabs";
import { TypeQuiz } from "@/components/sections/types/type-quiz";

export const metadata: Metadata = pageMetadata("types", "/types");

export default function TypesPage() {
  return (
    <>
      {/* T-01 */}
      <PageHero hero={typesHero} path="/types" crumb={navLabel("/types")} />
      {/* T-02 */}
      <Section labelledBy="types-tabs">
        <SectionHeader intro={typeTabsIntro} id="types-tabs" />
        <TypeTabs
          items={buildTypes.map((t) => ({
            id: t.id,
            label: `${t.code} ${t.name}`,
            content: <TypePanel type={t} caseStudy={caseStudies.find((c) => c.type === t.id)} />,
          }))}
        />
      </Section>
      {/* T-03 */}
      <Section tone="tint" labelledBy="types-quiz">
        <SectionHeader intro={quiz.intro} id="types-quiz" />
        <TypeQuiz />
      </Section>
      {/* T-04 */}
      <Section labelledBy="types-custom">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader
              intro={customization}
              id="types-custom"
              align="left"
              className="mb-6 lg:mb-8"
            />
            <CheckList items={customization.points} className="font-semibold" />
          </div>
          <DeviceMockup
            laptopLabel={customizationImages.laptop}
            phoneLabel={customizationImages.phone}
          />
        </div>
      </Section>
      {/* T-05 */}
      <CtaBanner location="types_final" />
    </>
  );
}
