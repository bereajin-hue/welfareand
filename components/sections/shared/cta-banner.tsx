import { Phone } from "lucide-react";
import { ctaBanner } from "@/content/home";
import { site, telHref } from "@/content/site";
import type { Cta, RichText } from "@/content/schema";
import { Container } from "@/components/ui/container";
import { Rich } from "@/components/ui/rich";
import { ButtonLink } from "@/components/ui/button";

/** H-11 / 서브페이지 공통 최종 CTA */
export function CtaBanner({
  location,
  title = ctaBanner.title,
  lead = ctaBanner.lead,
  primary = ctaBanner.primary,
  showQuestions = true,
}: {
  location: string;
  title?: RichText;
  lead?: RichText;
  primary?: Cta;
  showQuestions?: boolean;
}) {
  const headingId = `cta-${location}`;
  return (
    <section aria-labelledby={headingId} className="py-20 lg:py-30">
      <Container>
        <div className="relative overflow-hidden rounded-block rounded-tl-signature bg-brand-600 px-6 py-14 text-center text-white sm:px-10 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 size-64 rounded-full bg-brand-500/60"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 size-56 rounded-full bg-brand-700/50"
          />
          <div className="relative">
            <p className="mb-3 font-semibold text-white/90">{ctaBanner.eyebrow}</p>
            <h2
              id={headingId}
              className="text-h2 text-white [&_mark]:bg-none [&_mark]:text-white [&_mark]:underline [&_mark]:decoration-white/60 [&_mark]:decoration-4 [&_mark]:underline-offset-8"
            >
              <Rich value={title} breakClassName="hidden sm:block" />
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-body-lg text-white/90">
              <Rich value={lead} />
            </p>
            {showQuestions && (
              <ol className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4">
                {ctaBanner.questions.map((q) => (
                  <li key={q.q} className="rounded-card bg-white/12 px-3 py-3 ring-1 ring-white/25">
                    <span className="block text-caption font-bold text-white">{q.q}</span>
                    <span className="font-semibold">{q.label}</span>
                  </li>
                ))}
              </ol>
            )}
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink
                href={primary.href}
                variant="white"
                size="lg"
                className="w-full sm:w-auto"
                track={{ location, label: primary.track ?? primary.label }}
              >
                {primary.label}
              </ButtonLink>
              <ButtonLink
                href={telHref(site.contact.build.phone)}
                variant="outlineWhite"
                size="lg"
                className="w-full tabular sm:w-auto"
                data-location={location}
              >
                <Phone aria-hidden="true" size={18} />
                {ctaBanner.phoneLabel} {site.contact.build.phone}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
