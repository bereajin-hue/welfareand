import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { navLabel } from "@/content/site";
import { productCount } from "@/content/stats";
import {
  categoryIntro,
  ecosystem,
  paymentIntro,
  paymentMethods,
  serviceHero,
  shoppingIntro,
  welfareAreas,
  welfareAreasLabel,
} from "@/content/service";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { IconCircle } from "@/components/ui/icon-circle";
import { CheckList } from "@/components/ui/check-list";
import { StatNumber } from "@/components/ui/stat-number";
import { Footnote } from "@/components/ui/footnote";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaBanner } from "@/components/sections/shared/cta-banner";
import { FeatureGrid } from "@/components/sections/shared/feature-grid";
import { ShoppingAreas } from "@/components/sections/service/shopping-areas";
import { ServiceCategories } from "@/components/sections/service/service-categories";

export const metadata: Metadata = pageMetadata("service", "/service");

export default function ServicePage() {
  return (
    <>
      {/* S-01 */}
      <PageHero hero={serviceHero} path="/service" crumb={navLabel("/service")}>
        <div className="mt-10">
          <p className="mb-3 text-caption font-semibold text-ink-600">{welfareAreasLabel}</p>
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
            {welfareAreas.map((a) => (
              <li
                key={a.label}
                className="flex flex-col items-center gap-2 rounded-card bg-white px-2 py-4 text-center shadow-card"
              >
                <IconCircle name={a.icon} size="sm" tone="soft" />
                <span className="text-[0.9375rem] font-semibold text-ink-900">{a.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </PageHero>

      {/* 복지 생태계 */}
      <Section labelledBy="service-eco">
        <SectionHeader intro={ecosystem.intro} id="service-eco" />
        <ol className="grid gap-4 md:grid-cols-3">
          {ecosystem.nodes.map((n, i) => (
            <li
              key={n.title}
              className={
                i === 1
                  ? "rounded-card bg-brand-600 p-7 text-white shadow-float"
                  : "rounded-card bg-surface-muted p-7"
              }
            >
              <IconCircle name={n.icon} tone={i === 1 ? "white" : "brand"} />
              <p
                className={
                  i === 1
                    ? "mt-4 text-caption font-bold text-white"
                    : "mt-4 text-caption font-bold text-brand-600"
                }
              >
                {n.subtitle}
              </p>
              <h3 className={i === 1 ? "text-h3 text-white" : "text-h3"}>{n.title}</h3>
              <CheckList
                items={n.points}
                dense
                tone={i === 1 ? "onBrand" : "default"}
                className="mt-3"
              />
              {n.tagline && <p className="mt-4 font-semibold text-brand-700">“{n.tagline}”</p>}
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <p className="text-stat text-brand-600">
            <StatNumber value={productCount.value} unit={productCount.unit} />
          </p>
          <p className="mt-2 font-semibold text-ink-900">{productCount.label}</p>
          <Footnote ids={[productCount.source]} className="mt-2" />
        </div>
      </Section>

      {/* S-02 */}
      <Section tone="tint" labelledBy="service-shopping">
        <SectionHeader intro={shoppingIntro} id="service-shopping" />
        <ShoppingAreas />
      </Section>

      {/* S-03 */}
      <Section labelledBy="service-categories">
        <SectionHeader intro={categoryIntro} id="service-categories" />
        <ServiceCategories />
      </Section>

      {/* S-04 */}
      <Section tone="muted" labelledBy="service-payment">
        <SectionHeader intro={paymentIntro} id="service-payment" />
        <FeatureGrid items={paymentMethods} columns={4} />
      </Section>

      {/* S-05 */}
      <CtaBanner location="service_final" />
    </>
  );
}
