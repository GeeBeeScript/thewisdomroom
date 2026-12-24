import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ViewTeachingsItem from "./(components)/ViewTeachingsItem";
import IndexNavigation from "@/components/IndexNavigation";
import { paths } from "@/app/paths";
import { loadTeachings } from "@/lib/seo-data";
import { excerpt, pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

interface ViewTeachingsProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ViewTeachingsProps): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const tList = await getTranslations("QuestionsComp");
  const teachings = await loadTeachings(locale);
  return pageMetadata({
    locale,
    path: paths.main.viewTeachings(),
    title: tList("title"),
    description: excerpt(teachings.map((item) => item.title).join(" · ")),
  });
}

const ViewTeachings = async ({ params }: ViewTeachingsProps) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const teachings = await loadTeachings(locale);

  const t = await getTranslations("ViewTeachingPage");
  const tList = await getTranslations("QuestionsComp");

  return (
    <>
      <IndexNavigation />
      <section className="w-full flex-1 px-2 py-4 max-w-290 mx-auto font-manrope">
        <div className="px-5 pt-4 pb-2 flex items-baseline gap-3">
          <h1 className="font-bold font-hanken text-2xl text-[#222]">{tList("title")}</h1>
          {teachings.length > 0 && (
            <span className="text-sm font-semibold text-[#666] bg-gray-100 border border-gray-200 rounded-full px-2.5 py-0.5">
              {teachings.length}
            </span>
          )}
        </div>
        <div className="w-full my-2">
          <div
            className="
            flex flex-col gap-4 px-5 pb-6
            max-sm:w-full max-sm:items-center
            sm:grid sm:grid-cols-3 sm:gap-6 sm:pt-4
          "
          >
            {teachings.length === 0 && (
              <div className="w-[90vw] sm:w-[40vw] h-[70vh] flex justify-center items-center">
                <p className="flex items-center gap-2 font-bold">{t("noTeachingsPresent")}</p>
              </div>
            )}
            {teachings.map((item) => (
              <ViewTeachingsItem
                key={item.id}
                id={item.transactionGroupId ?? item.id}
                slug={item.slug}
                title={item.title}
                description={item.description}
                mainContent={item.mainContent}
                bannerColour={item.bannerColour}
                image={item.image}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ViewTeachings;
