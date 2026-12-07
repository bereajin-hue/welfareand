import type { Metadata } from "next";
import { pageMeta } from "@/content/meta";
import { site } from "@/content/site";

type PageKey = keyof typeof pageMeta;

/** 페이지별 metadata (canonical + OG) */
export function pageMetadata(key: PageKey, path: string, extra: Partial<Metadata> = {}): Metadata {
  const { title, description } = pageMeta[key];
  return {
    title: key === "home" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: `${site.name} ${site.nameEn}`,
      url: path,
      title: key === "home" ? title : `${title} | ${site.name}`,
      description,
      images: [site.ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [site.ogImage.url] },
    ...extra,
  };
}

export function simpleMetadata(
  title: string,
  description: string,
  path: string,
  index = true,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, images: [site.ogImage] },
    ...(index ? {} : { robots: { index: false, follow: false } }),
  };
}
