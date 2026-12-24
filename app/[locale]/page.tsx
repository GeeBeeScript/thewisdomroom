import IndexNavigation from "@/components/IndexNavigation";
import MainFooter from "./main/[components]/MainFooter";
import MainPageContent from "./teacher/[components]/MainPageContent";
import SermonBanner from "./main/[components]/SermonBanner";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { homeMetadata } from "@/lib/seo-pages";

export const revalidate = 3600;

export const generateMetadata = homeMetadata;

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <main className="flex flex-col ">
      <IndexNavigation />
      <SermonBanner />
      <MainPageContent locale={locale} />
      <MainFooter />
    </main>
  );
}
