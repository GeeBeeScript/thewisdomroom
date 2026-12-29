import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Separator } from "@/components/ui/separator";
import IndexNavigation from "@/components/IndexNavigation";
import CommentSection from "../../../[components]/CommentSection";
import GoHomeSection from "../../(components)/GoHomeSection";
import TeachingGallery from "@/components/TeachingGallery";
import TeachingLinks from "@/components/TeachingLinks";
import { paths } from "@/app/paths";
import { loadTeaching, loadTeachingLinks } from "@/lib/seo-data";
import { imageUrl } from "@/lib/teaching-images";
import { SITE_NAME, absoluteUrl, excerpt, jsonLd, localePath, ogImagePath, pageMetadata } from "@/lib/seo";
import { readTableFor } from "@/ai/translation-tables";
import { routing } from "@/i18n/routing";

interface viewTeachingPageProps {
  params: Promise<{
    locale: string;
    teachingId: string;
    slug?: string[];
  }>;
}

const decode = (value: string) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

const slugsFor = async (teachingId: string) => {
  const rows = await Promise.all(
    routing.locales.map(async (locale) => ({
      locale,
      row: await readTableFor(locale).findUnique({ where: { transactionGroupId: teachingId }, select: { slug: true } }),
    })),
  );
  return Object.fromEntries(rows.map(({ locale, row }) => [locale, row?.slug ?? null]));
};

export async function generateMetadata({ params }: viewTeachingPageProps): Promise<Metadata> {
  const { locale, teachingId } = await params;
  setRequestLocale(locale);
  const teaching = await loadTeaching(teachingId, locale);
  if (!teaching) return {};
  const slugs = await slugsFor(teachingId);
  const cover = teaching.image ? imageUrl(teaching.image) : null;
  return pageMetadata({
    locale,
    path: (code) => paths.main.viewTeaching(teachingId, slugs[code]),
    title: teaching.title,
    description: excerpt(teaching.description || teaching.mainContent),
    image: cover
      ? { url: cover, alt: teaching.title }
      : { url: ogImagePath(locale, teachingId), width: 1200, height: 630, alt: teaching.title },
    article: {
      publishedTime: teaching.createdAt.toISOString(),
      modifiedTime: teaching.updatedAt.toISOString(),
      authors: teaching.teacherName ? [teaching.teacherName] : undefined,
    },
  });
}

const ViewTeachingPage = async ({ params }: viewTeachingPageProps) => {
  const { locale, teachingId, slug } = await params;
  setRequestLocale(locale);

  const teaching = await loadTeaching(teachingId, locale);
  if (!teaching) notFound();

  const canonical = paths.main.viewTeaching(teachingId, teaching.slug);
  if (teaching.slug && (slug?.length !== 1 || decode(slug[0]) !== teaching.slug)) {
    permanentRedirect(localePath(locale, canonical));
  }

  const [tList, links] = await Promise.all([getTranslations("QuestionsComp"), loadTeachingLinks(teachingId, locale)]);
  const pageUrl = absoluteUrl(localePath(locale, canonical));
  const cover = teaching.image ? imageUrl(teaching.image) : null;
  const structuredData = pageUrl
    ? [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: teaching.title,
          description: excerpt(teaching.description || teaching.mainContent),
          ...(cover ? { image: [cover, ...teaching.images.filter((key) => key !== teaching.image).map(imageUrl)] } : {}),
          datePublished: teaching.createdAt.toISOString(),
          dateModified: teaching.updatedAt.toISOString(),
          inLanguage: locale,
          mainEntityOfPage: pageUrl,
          url: pageUrl,
          ...(teaching.teacherName ? { author: { "@type": "Person", name: teaching.teacherName } } : {}),
          publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            logo: { "@type": "ImageObject", url: absoluteUrl("/icon.png") },
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: SITE_NAME, item: absoluteUrl(localePath(locale)) },
            {
              "@type": "ListItem",
              position: 2,
              name: tList("title"),
              item: absoluteUrl(localePath(locale, paths.main.viewTeachings())),
            },
            { "@type": "ListItem", position: 3, name: teaching.title, item: pageUrl },
          ],
        },
      ]
    : [];

  return (
    <>
      {structuredData.map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      ))}
      <IndexNavigation />
      <main className="min-h-screen flex flex-col items-center gap-6 sm:gap-8 font-chivo">
        <GoHomeSection />
        <article className="relative flex-1 w-full max-w-3xl mx-auto flex flex-col items-center px-5 sm:px-6 pb-4 sm:my-2">
          <div className="w-full flex flex-col items-start">
            <h1 className="scroll-m-20 text-3xl sm:text-4xl font-extrabold tracking-tight text-balance text-[#222]">
              {teaching.title}
            </h1>
            <div className="mt-3 mb-6">
              <h2>
                <blockquote className="mt-4 border-l-2 border-gray-400 pl-5 italic text-[#555]">
                  {teaching.description}
                </blockquote>
              </h2>
            </div>
            <Separator className="bg-[#999]" />
          </div>

          {teaching.images.length ? (
            <div className="mt-8 w-full">
              <TeachingGallery images={teaching.images} cover={teaching.image} title={teaching.title} />
            </div>
          ) : null}

          {links.previous.length ? (
            <div className="mt-8 w-full">
              <TeachingLinks kind="previous" items={links.previous} />
            </div>
          ) : null}

          <div className="mt-8 w-full flex flex-col items-start mb-5">
            <p className="leading-8 not-first:mt-6 text-[#222] whitespace-pre-wrap">{teaching.mainContent}</p>
          </div>

          {links.next.length ? (
            <div className="mb-8 w-full">
              <TeachingLinks kind="next" items={links.next} />
            </div>
          ) : null}

          <Separator className="bg-[#bebebe]" />

          <div className="w-full mt-10 mb-5 flex flex-col justify-start items-start gap-5">
            <div className="w-full">
              <CommentSection teachingId={teachingId} />
            </div>
          </div>
        </article>
      </main>
    </>
  );
};

export default ViewTeachingPage;
