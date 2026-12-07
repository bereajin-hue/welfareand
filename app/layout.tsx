import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { site } from "@/content/site";
import { keywords, pageMeta, titleTemplate } from "@/content/meta";
import { organizationJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/layout/json-ld";
import { GoogleAnalytics } from "@/components/layout/google-analytics";
import { AnalyticsListener } from "@/components/layout/analytics-listener";

const verification: Metadata["verification"] = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : {}),
  ...(process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION
    ? { other: { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION } }
    : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: pageMeta.home.title,
    template: titleTemplate,
  },
  description: pageMeta.home.description,
  keywords,
  applicationName: site.name,
  authors: [{ name: site.company }],
  creator: site.company,
  publisher: site.company,
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: `${site.name} ${site.nameEn}`,
    title: pageMeta.home.title,
    description: pageMeta.home.description,
    url: "/",
    images: [site.ogImage],
  },
  twitter: { card: "summary_large_image", images: [site.ogImage.url] },
  verification,
  ...(site.noindex ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#3f6fe5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body className="flex min-h-dvh flex-col">
        {children}
        <JsonLd data={organizationJsonLd()} />
        <AnalyticsListener />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
