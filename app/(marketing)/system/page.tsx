import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { navLabel } from "@/content/site";
import {
  adminDashboardIntro,
  extraFeatures,
  extraIntro,
  pointFeatures,
  pointIntro,
  systemCta,
  systemHero,
  userSystemIntro,
} from "@/content/system";
import { SectionHeader } from "@/components/ui/section-header";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaBanner } from "@/components/sections/shared/cta-banner";
import { FeatureGrid } from "@/components/sections/shared/feature-grid";
import { SystemSwitch } from "@/components/sections/system/system-switch";
import { UserSystem } from "@/components/sections/system/user-system";
import { AdminHotspots } from "@/components/sections/system/admin-hotspots";

export const metadata: Metadata = pageMetadata("system", "/system");

export default function SystemPage() {
  return (
    <>
      {/* Y-01 */}
      <PageHero hero={systemHero} path="/system" crumb={navLabel("/system")} />
      <section aria-label={systemHero.eyebrow} className="py-16 lg:py-24">
        <Container>
          <SystemSwitch
            user={
              /* Y-02 */
              <div className="pt-6">
                <SectionHeader intro={userSystemIntro} />
                <UserSystem />
              </div>
            }
            admin={
              <div className="space-y-24 pt-6">
                {/* Y-03 */}
                <div>
                  <SectionHeader intro={adminDashboardIntro} />
                  <AdminHotspots />
                </div>
                {/* Y-04 */}
                <div>
                  <SectionHeader intro={pointIntro} />
                  <FeatureGrid items={pointFeatures} columns={4} tone="muted" />
                </div>
                {/* Y-05 */}
                <div>
                  <SectionHeader intro={extraIntro} />
                  <FeatureGrid
                    items={extraFeatures}
                    columns={2}
                    tone="outline"
                    className="mx-auto max-w-4xl"
                  />
                </div>
              </div>
            }
          />
        </Container>
      </section>
      {/* Y-06 */}
      <CtaBanner
        location="system_final"
        title={systemCta.title}
        lead={systemCta.lead}
        primary={systemCta.cta}
        showQuestions={false}
      />
    </>
  );
}
