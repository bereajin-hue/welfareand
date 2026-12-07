import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { simpleMetadata } from "@/lib/seo";
import { partnerPage } from "@/content/forms";
import { mailHref, site, telHref } from "@/content/site";
import { Container } from "@/components/ui/container";
import { IconCircle } from "@/components/ui/icon-circle";
import { PageHero } from "@/components/sections/shared/page-hero";
import { PartnerForm } from "@/components/forms/partner-form";

export const metadata: Metadata = simpleMetadata(
  partnerPage.metaTitle,
  partnerPage.metaDescription,
  "/partner",
);

export default function PartnerPage() {
  const { partner } = site.contact;
  return (
    <>
      <PageHero hero={partnerPage.hero} path="/partner" crumb={partnerPage.hero.eyebrow} />
      <section aria-labelledby="partner-channels" className="py-16 lg:py-20">
        <Container>
          <h2 id="partner-channels" className="text-h2">
            {partnerPage.channels.title}
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {partnerPage.channels.items.map((c) => (
              <li key={c.title} className="rounded-card bg-surface-muted p-6">
                <IconCircle name={c.icon} />
                <h3 className="mt-4 text-h3">{c.title}</h3>
                <p className="mt-1">{c.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section aria-labelledby="partner-form" className="bg-brand-50 py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <div className="rounded-block bg-white p-5 sm:p-8 lg:p-10">
            <h2 id="partner-form" className="mb-8 text-h2">
              {partnerPage.formTitle}
            </h2>
            <PartnerForm />
          </div>
          <aside
            aria-labelledby="partner-contact"
            className="h-fit rounded-card bg-white p-6 lg:sticky lg:top-28"
          >
            <h2 id="partner-contact" className="text-h3">
              {partnerPage.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={telHref(partner.phone)}
                  data-location="partner_side"
                  className="flex items-center gap-2 text-body-lg font-bold text-ink-900 tabular"
                >
                  <Phone aria-hidden="true" size={18} className="text-brand-500" /> {partner.phone}
                </a>
              </li>
              <li>
                <a
                  href={mailHref(partner.email)}
                  className="flex items-center gap-2 font-semibold text-ink-900"
                >
                  <Mail aria-hidden="true" size={18} className="text-brand-500" /> {partner.email}
                </a>
              </li>
            </ul>
          </aside>
        </Container>
      </section>
    </>
  );
}
