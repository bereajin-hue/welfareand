import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { privacyPolicy } from "@/content/legal";
import { mailHref, site } from "@/content/site";
import { LegalDocument } from "@/components/sections/shared/legal-document";

export const metadata: Metadata = pageMetadata("privacy", "/privacy");

export default function PrivacyPage() {
  return (
    <LegalDocument doc={privacyPolicy}>
      <p className="mt-10 rounded-card bg-surface-muted p-5">
        <span className="font-bold text-ink-900">{privacyPolicy.contactLabel}</span>{" "}
        <a href={mailHref(site.contact.build.email)} className="text-brand-600 underline">
          {site.contact.build.email}
        </a>
      </p>
    </LegalDocument>
  );
}
