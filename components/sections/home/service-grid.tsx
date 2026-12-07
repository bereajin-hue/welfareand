import { serviceCategories, serviceGridIntro } from "@/content/service";
import { moreLinks } from "@/content/home";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { IconCircle } from "@/components/ui/icon-circle";
import { StatusBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";

/** H-07 복지 콘텐츠 하이라이트 — 8대 카테고리 아이콘 그리드 (예정 배지) */
export function ServiceGrid() {
  return (
    <Section tone="tint" labelledBy="service-grid-title">
      <SectionHeader intro={serviceGridIntro} id="service-grid-title" />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-5">
        {serviceCategories.map((c) => (
          <li
            key={c.id}
            className="flex flex-col items-center rounded-card bg-white px-3 py-6 text-center shadow-card lg:py-8"
          >
            <IconCircle name={c.icon} size="lg" />
            <h3 className="mt-4 text-body-lg font-bold text-ink-900">{c.title}</h3>
            <div className="mt-2 min-h-6">
              <StatusBadge status={c.status} />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <ButtonLink
          href="/service"
          variant="secondary"
          track={{ location: "home_service", label: moreLinks.service }}
        >
          {moreLinks.service}
        </ButtonLink>
      </div>
    </Section>
  );
}
