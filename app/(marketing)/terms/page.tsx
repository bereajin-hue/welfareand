import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { termsOfUse } from "@/content/legal";
import { LegalDocument } from "@/components/sections/shared/legal-document";

export const metadata: Metadata = pageMetadata("terms", "/terms");

export default function TermsPage() {
  return <LegalDocument doc={termsOfUse} />;
}
