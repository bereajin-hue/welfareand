import { site } from "@/content/site";
import { breadcrumbHome } from "@/content/meta";
import type { FaqItem } from "@/content/schema";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.company,
    alternateName: [site.name, site.nameEn],
    url: site.url,
    logo: `${site.url}/icon.svg`,
    slogan: site.slogan,
    description: site.description,
    email: site.contact.build.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "인천타워대로301, 센텀하이브 B동 828호",
      addressLocality: "연수구",
      addressRegion: "인천광역시",
      addressCountry: "KR",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        name: site.contact.build.label,
        telephone: `+82-${site.contact.build.phone}`,
        email: site.contact.build.email,
        areaServed: "KR",
        availableLanguage: "Korean",
      },
      {
        "@type": "ContactPoint",
        contactType: "partnerships",
        name: site.contact.partner.label,
        telephone: `+82-${site.contact.partner.phone.replace(/^0/, "")}`,
        email: site.contact.partner.email,
        areaServed: "KR",
        availableLanguage: "Korean",
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const all = [{ name: breadcrumbHome, path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
