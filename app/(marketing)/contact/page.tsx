import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { simpleMetadata } from "@/lib/seo";
import { contactPage } from "@/content/forms";
import { mailHref, site, telHref } from "@/content/site";
import { Container } from "@/components/ui/container";
import { CheckList } from "@/components/ui/check-list";
import { PageHero } from "@/components/sections/shared/page-hero";
import { InquiryForm } from "@/components/forms/inquiry-form";

export const metadata: Metadata = simpleMetadata(
  contactPage.metaTitle,
  contactPage.metaDescription,
  "/contact",
);

const S = contactPage.sidebar;

export default function ContactPage() {
  const { build } = site.contact;
  return (
    <>
      <PageHero hero={contactPage.hero} path="/contact" crumb={contactPage.hero.eyebrow} />
      <section aria-label={contactPage.hero.eyebrow} className="py-14 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
          <div className="rounded-block bg-white p-5 ring-1 ring-ink-200 sm:p-8 lg:p-10">
            {/* useSearchParams(?type=) 사용 → Suspense 경계 필요 */}
            <Suspense
              fallback={<div className="h-[60rem] animate-pulse rounded-card bg-surface-muted" />}
            >
              <InquiryForm />
            </Suspense>
          </div>
          <aside
            aria-labelledby="contact-side"
            className="space-y-4 lg:sticky lg:top-28 lg:self-start"
          >
            <div className="rounded-card bg-brand-600 p-6 text-white">
              <h2 id="contact-side" className="text-h3 text-white">
                {S.title}
              </h2>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="flex items-center gap-2 text-caption text-white">
                    <Phone aria-hidden="true" size={14} /> {S.phone}
                  </dt>
                  <dd>
                    <a
                      href={telHref(build.phone)}
                      data-location="contact_side"
                      className="text-[1.75rem] font-extrabold tabular"
                    >
                      {build.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-caption text-white">
                    <Mail aria-hidden="true" size={14} /> {S.email}
                  </dt>
                  <dd>
                    <a
                      href={mailHref(build.email)}
                      className="font-semibold underline-offset-2 hover:underline"
                    >
                      {build.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-caption text-white">
                    <Clock aria-hidden="true" size={14} /> {S.hours}
                  </dt>
                  <dd className="font-semibold">{site.contact.hours}</dd>
                </div>
              </dl>
              {site.kakaoChannelUrl && (
                <a
                  href={site.kakaoChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-kakao=""
                  data-location="contact_side"
                  className="mt-6 flex h-12 items-center justify-center gap-2 rounded-button bg-kakao font-bold text-kakao-ink"
                >
                  <MessageCircle aria-hidden="true" size={18} fill="currentColor" /> {S.kakao}
                </a>
              )}
            </div>
            <div className="rounded-card bg-brand-50 p-6">
              <h2 className="text-body-lg font-bold">{S.benefitsTitle}</h2>
              <CheckList items={S.benefits} dense className="mt-2 font-semibold" />
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
