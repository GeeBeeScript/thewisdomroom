import { notFound, permanentRedirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { paths } from "@/app/paths";
import { loadTeaching } from "@/lib/seo-data";
import { localePath } from "@/lib/seo";

const decode = (value: string) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

export default async function TeachingRouteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; teachingId: string; slug?: string[] }>;
}) {
  const { locale, teachingId, slug } = await params;
  setRequestLocale(locale);
  const teaching = await loadTeaching(teachingId, locale);
  if (!teaching) notFound();
  if (teaching.slug && (slug?.length !== 1 || decode(slug[0]) !== teaching.slug)) {
    permanentRedirect(localePath(locale, paths.main.viewTeaching(teachingId, teaching.slug)));
  }
  return children;
}
