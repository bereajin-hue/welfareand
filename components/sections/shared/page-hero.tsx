import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { PageHero as PageHeroData } from "@/content/schema";
import { breadcrumbHome } from "@/content/meta";
import { uiLabels } from "@/content/ui";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { Container } from "@/components/ui/container";
import { Rich } from "@/components/ui/rich";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/layout/json-ld";

/** 서브페이지 히어로 + 브레드크럼(JSON-LD BreadcrumbList 포함) */
export function PageHero({
  hero,
  path,
  crumb,
  children,
}: {
  hero: PageHeroData;
  path: string;
  crumb: string;
  children?: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative overflow-hidden bg-brand-50 pt-10 pb-16 lg:pt-14 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="absolute -right-24 -bottom-24 size-72 rounded-tl-signature bg-brand-100/70 lg:size-[28rem]"
      />
      <Container className="relative">
        <nav aria-label={uiLabels.breadcrumb} className="mb-8 text-caption text-ink-600">
          <ol className="flex items-center gap-1">
            <li>
              <Link href="/" className="hover:text-brand-600">
                {breadcrumbHome}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="font-semibold text-ink-900">
              {crumb}
            </li>
          </ol>
        </nav>
        <p className="mb-4 font-semibold text-brand-600">{hero.eyebrow}</p>
        <h1 id="page-title" className="max-w-4xl text-h1">
          <Rich value={hero.title} breakClassName="hidden md:block" />
        </h1>
        {hero.lead && (
          <p className="mt-5 max-w-2xl text-body-lg text-ink-700">
            <Rich value={hero.lead} />
          </p>
        )}
        {hero.ctas && (
          <div className="mt-8 flex flex-wrap gap-3">
            {hero.ctas.map((c, i) => (
              <ButtonLink
                key={c.href}
                href={c.href}
                variant={i === 0 ? "primary" : "secondary"}
                size="lg"
                track={{ location: `${crumb}_hero`, label: c.track ?? c.label }}
              >
                {c.label}
              </ButtonLink>
            ))}
          </div>
        )}
        {children}
      </Container>
      <JsonLd data={breadcrumbJsonLd([{ name: crumb, path }])} />
    </section>
  );
}
