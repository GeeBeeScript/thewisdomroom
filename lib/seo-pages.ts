import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { excerpt, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ locale: string }> };

const aboutExcerpt = async (locale: string) =>
  excerpt((await getTranslations({ locale, namespace: "AboutUsPage" }))("content"));

export const homeMetadata = async ({ params }: Params): Promise<Metadata> => {
  const { locale } = await params;
  return pageMetadata({ locale, path: "", description: await aboutExcerpt(locale) });
};

export const staticPageMetadata =
  (path: string, namespace: string, key: string) =>
  async ({ params }: Params): Promise<Metadata> => {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace });
    return pageMetadata({ locale, path, title: t(key), description: await aboutExcerpt(locale) });
  };
