import { caseCarouselIntro, caseLabels, caseStudies } from "@/content/cases";
import { moreLinks } from "@/content/home";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { ButtonLink } from "@/components/ui/button";
import { CaseCard } from "./case-card";
import { LogoMarquee } from "./logo-marquee";

/** H-09 도입 사례 — 모바일 스와이프(scroll-snap), 데스크톱 3열. 자동 이동 없음 */
export function CaseCarousel() {
  return (
    <Section tone="muted" labelledBy="cases-title">
      <SectionHeader intro={caseCarouselIntro} id="cases-title" />
      <ul
        aria-label={caseLabels.carouselLabel}
        className="-mx-5 scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:gap-6"
      >
        {caseStudies.map((c) => (
          <li key={c.id} className="w-[85%] shrink-0 snap-center md:w-auto">
            <CaseCard item={c} />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-caption text-ink-600">* {caseLabels.sampleNote}</p>
      <LogoMarquee className="mt-12" />
      <div className="mt-10 text-center">
        <ButtonLink
          href="/cases"
          variant="secondary"
          track={{ location: "home_cases", label: moreLinks.cases }}
        >
          {moreLinks.cases}
        </ButtonLink>
      </div>
    </Section>
  );
}
