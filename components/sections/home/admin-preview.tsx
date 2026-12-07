import { adminCoreFeatures, adminDashboardImage, adminPreviewIntro } from "@/content/system";
import { moreLinks } from "@/content/home";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { DeviceMockup } from "@/components/ui/device-mockup";
import { IconCircle } from "@/components/ui/icon-circle";
import { ButtonLink } from "@/components/ui/button";

/** H-08 관리자 시스템 미리보기 */
export function AdminPreview() {
  return (
    <Section labelledBy="admin-preview-title">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeader
            intro={adminPreviewIntro}
            id="admin-preview-title"
            align="left"
            className="mb-8 lg:mb-10"
          />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {adminCoreFeatures.map((f) => (
              <li
                key={f.title}
                className="flex flex-col items-start gap-3 rounded-card bg-surface-muted p-4"
              >
                <IconCircle name={f.icon} size="sm" />
                <span className="font-semibold text-ink-900">{f.title}</span>
              </li>
            ))}
          </ul>
          <ButtonLink
            href="/system"
            variant="secondary"
            className="mt-8"
            track={{ location: "home_admin", label: moreLinks.system }}
          >
            {moreLinks.system}
          </ButtonLink>
        </div>
        <DeviceMockup variant="laptop" laptopLabel={adminDashboardImage} />
      </div>
    </Section>
  );
}
