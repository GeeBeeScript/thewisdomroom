import type { MetadataRoute } from "next";
import { paths } from "@/app/paths";
import { routing } from "@/i18n/routing";
import { loadSitemapTeachings } from "@/lib/seo-data";
import { imageUrl } from "@/lib/teaching-images";
import { absoluteUrl, localePath, siteUrl } from "@/lib/seo";

export const revalidate = 3600;

const STATIC_PAGES = [
  "",
  paths.main.viewTeachings(),
  paths.main.aboutUsPage(),
  paths.main.questions(),
  paths.main.videos(),
];

const alternatesFor = (pathFor: (locale: string) => string | null) => {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    const path = pathFor(locale);
    if (path !== null) languages[locale] = absoluteUrl(localePath(locale, path)) as string;
  }
  const fallback = pathFor(routing.defaultLocale);
  if (fallback !== null) languages["x-default"] = absoluteUrl(fallback || "/") as string;
  return { languages };
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl()) return [];

  const pages: MetadataRoute.Sitemap = STATIC_PAGES.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)) as string,
      alternates: alternatesFor(() => path),
    })),
  );

  const teachings = await loadSitemapTeachings();
  const teachingPages: MetadataRoute.Sitemap = teachings.flatMap(({ id, versions }) => {
    const pathFor = (locale: string) => {
      const version = versions.find((item) => item.locale === locale);
      return version ? paths.main.viewTeaching(id, version.slug) : null;
    };
    const alternates = alternatesFor(pathFor);
    return versions.map((version) => ({
      url: absoluteUrl(localePath(version.locale, paths.main.viewTeaching(id, version.slug))) as string,
      lastModified: version.updatedAt,
      alternates,
      ...(version.image ? { images: [imageUrl(version.image)] } : {}),
    }));
  });

  return [...pages, ...teachingPages];
}
