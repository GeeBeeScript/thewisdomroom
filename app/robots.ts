import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const sitemap = absoluteUrl("/sitemap.xml");
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/api/og"],
      disallow: [
        "/api/",
        ...routing.locales.flatMap((locale) => [`/${locale}/teacher`, `/${locale}/login`, `/${locale}/signup`]),
      ],
    },
    ...(sitemap ? { sitemap } : {}),
  };
}
