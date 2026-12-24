import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

export const SITE_NAME = "TheWisdomRoom";

const OG_LOCALES: Record<string, string> = {
  en: "en_US",
  fr: "fr_FR",
  es: "es_ES",
  ar: "ar_AR",
  pt: "pt_PT",
  de: "de_DE",
  ru: "ru_RU",
  ms: "ms_MY",
  sw: "sw_KE",
  it: "it_IT",
  nl: "nl_NL",
  ja: "ja_JP",
  ko: "ko_KR",
  zh: "zh_CN",
  hi: "hi_IN",
  bn: "bn_BD",
  sv: "sv_SE",
  tr: "tr_TR",
};

export const siteUrl = () => {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (!value) return undefined;
  try {
    return new URL(value).origin;
  } catch {
    return undefined;
  }
};

export const absoluteUrl = (path: string) => {
  const base = siteUrl();
  return base ? `${base}${path}` : undefined;
};

export const localePath = (locale: string, path = "") => `/${locale}${path}`;

type PathFor = string | ((locale: string) => string);

const resolvePath = (path: PathFor, locale: string) => (typeof path === "function" ? path(locale) : path);

export const languageAlternates = (path: PathFor) => {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) languages[locale] = localePath(locale, resolvePath(path, locale));
  languages["x-default"] = resolvePath(path, routing.defaultLocale) || "/";
  return languages;
};

export const excerpt = (text: string | null | undefined, max = 160) => {
  const clean = (text ?? "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.\-–—]+$/u, "")}…`;
};

export const ogImagePath = (locale: string, teachingId?: string) =>
  `/api/og?l=${encodeURIComponent(locale)}${teachingId ? `&t=${encodeURIComponent(teachingId)}` : ""}`;

interface PageMetadataOptions {
  locale: string;
  path: PathFor;
  canonicalPath?: string;
  title?: string;
  description?: string;
  image?: { url: string; alt?: string; width?: number; height?: number };
  article?: { publishedTime?: string; modifiedTime?: string; authors?: string[] };
  noindex?: boolean;
}

export const pageMetadata = ({
  locale,
  path,
  canonicalPath,
  title,
  description,
  image,
  article,
  noindex,
}: PageMetadataOptions): Metadata => {
  const base: Metadata = {
    title: title ? title : { absolute: SITE_NAME },
    description: description || undefined,
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
  if (!siteUrl()) return base;
  const url = canonicalPath ?? localePath(locale, resolvePath(path, locale));
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const images = [image ?? { url: ogImagePath(locale), width: 1200, height: 630, alt: SITE_NAME }];
  return {
    ...base,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      siteName: SITE_NAME,
      title: fullTitle,
      description: description || undefined,
      url,
      locale: OG_LOCALES[locale] ?? locale,
      alternateLocale: routing.locales.filter((code) => code !== locale).map((code) => OG_LOCALES[code] ?? code),
      images,
      ...(article ? { type: "article", ...article } : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: description || undefined,
      images: images.map((item) => item.url),
    },
  };
};

export const noindexMetadata: Metadata = { robots: { index: false, follow: false } };

export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
