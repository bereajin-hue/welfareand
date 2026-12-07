import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildTypes, typeCardsIntro, typeFieldLabels } from "@/content/types";
import { moreLinks } from "@/content/home";
import { ctaTrack } from "@/lib/analytics";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { IconCircle } from "@/components/ui/icon-circle";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";

/** H-06 구축 타입 미리보기 → /types#a|b|c */
export function TypeCards() {
  return (
    <Section labelledBy="type-cards-title">
      <SectionHeader intro={typeCardsIntro} id="type-cards-title" />
      <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {buildTypes.map((t, i) => (
          <Reveal as="li" key={t.id} index={i} className="flex">
            <Link
              href={`/types#${t.id}`}
              {...ctaTrack("home_types", `${t.code} ${t.name}`)}
              className="group flex w-full flex-col rounded-card bg-white p-7 shadow-card ring-1 ring-ink-200 transition hover:-translate-y-1 hover:ring-brand-500"
            >
              <span className="flex items-center justify-between">
                <Badge variant="solid">{t.code}</Badge>
                <IconCircle name={t.icon} tone="soft" />
              </span>
              <span className="mt-5 text-h3 font-bold text-ink-900">{t.name}</span>
              <span className="mt-2 block text-ink-700">“{t.headline}”</span>
              <span className="mt-4 block text-[0.9375rem] text-ink-600">
                <span className="font-semibold text-ink-700">{typeFieldLabels.industries}</span> ·{" "}
                {t.industries}
              </span>
              <span className="mt-auto inline-flex items-center gap-1 pt-6 font-semibold text-brand-600">
                {typeFieldLabels.more}
                <ArrowRight
                  aria-hidden="true"
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <ButtonLink
          href="/types"
          variant="secondary"
          track={{ location: "home_types", label: moreLinks.types }}
        >
          {moreLinks.types}
        </ButtonLink>
      </div>
    </Section>
  );
}
