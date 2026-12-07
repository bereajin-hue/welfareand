import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/section";
import { HeroSection } from "@/components/sections/home/hero-section";
import { StatsBar } from "@/components/sections/home/stats-bar";
import { ProblemStats } from "@/components/sections/home/problem-stats";
import { ProblemSolutionGrid } from "@/components/sections/home/problem-solution-grid";
import { ThreeZero } from "@/components/sections/home/three-zero";
import { TypeCards } from "@/components/sections/home/type-cards";
import { ServiceGrid } from "@/components/sections/home/service-grid";
import { AdminPreview } from "@/components/sections/home/admin-preview";
import { CaseCarousel } from "@/components/sections/home/case-carousel";
import { ProcessSteps } from "@/components/sections/home/process-steps";
import { CtaBanner } from "@/components/sections/shared/cta-banner";
import { ButtonLink } from "@/components/ui/button";
import { moreLinks } from "@/content/home";

export const metadata: Metadata = pageMetadata("home", "/");

export default function HomePage() {
  return (
    <>
      {/* H-01 */}
      <HeroSection />
      {/* H-02 */}
      <StatsBar />
      {/* H-03 */}
      <ProblemStats />
      {/* H-04 */}
      <Section labelledBy="barriers-title">
        <ProblemSolutionGrid />
      </Section>
      {/* H-05 */}
      <Section tone="tint" labelledBy="three-zero-title">
        <ThreeZero />
        <div className="mt-12 text-center">
          <ButtonLink
            href="/why"
            variant="secondary"
            track={{ location: "home_3zero", label: moreLinks.why }}
          >
            {moreLinks.why}
          </ButtonLink>
        </div>
      </Section>
      {/* H-06 */}
      <TypeCards />
      {/* H-07 */}
      <ServiceGrid />
      {/* H-08 */}
      <AdminPreview />
      {/* H-09 */}
      <CaseCarousel />
      {/* H-10 */}
      <ProcessSteps />
      {/* H-11 */}
      <CtaBanner location="home_final" />
    </>
  );
}
