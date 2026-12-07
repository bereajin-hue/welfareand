import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import { thanksPage } from "@/content/forms";
import { site, telHref } from "@/content/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { LeadTracker } from "@/components/forms/lead-tracker";

export const metadata: Metadata = {
  title: thanksPage.metaTitle,
  robots: { index: false, follow: false },
};

/** 전환 측정 페이지 (generate_lead) */
export default function ThanksPage() {
  return (
    <section aria-labelledby="thanks-title" className="bg-brand-50 py-24 lg:py-36">
      <Container className="max-w-2xl text-center">
        <CircleCheck aria-hidden="true" size={64} className="mx-auto text-brand-500" />
        <p className="mt-6 font-semibold text-brand-600">{thanksPage.eyebrow}</p>
        <h1 id="thanks-title" className="mt-2 text-h1">
          {thanksPage.title}
        </h1>
        <p className="mt-4 text-body-lg">{thanksPage.lead}</p>
        <p className="mt-6 text-ink-700">
          {thanksPage.urgent}{" "}
          <a
            href={telHref(site.contact.build.phone)}
            data-location="thanks"
            className="font-bold text-brand-600 tabular"
          >
            {site.contact.build.phone}
          </a>
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" variant="secondary" size="lg">
            {thanksPage.home}
          </ButtonLink>
          <ButtonLink
            href="/cases"
            size="lg"
            track={{ location: "thanks", label: thanksPage.cases }}
          >
            {thanksPage.cases}
          </ButtonLink>
        </div>
      </Container>
      <LeadTracker />
    </section>
  );
}
