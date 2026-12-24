import MainGreeting from "./[components]/MainGreeting";
import MainTeachings from "./[components]/MainTeachings";
import MainPopularQuestions from "./[components]/MainPopularQuestions";
import IndexNavigation from "@/components/IndexNavigation";
import SermonBanner from "./[components]/SermonBanner";
import AboutUsSection from "./[components]/AboutUsSection";
import MainTopicsSection from "./[components]/MainTopicsSection";
import YouTubeVideoSection from "./[components]/YouTubeVideoSection";
import MobileShareQuestion from "./[components]/MobileShareQuestion";
import { getFeaturedTeachings } from "@/actions/teaching-actions";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { homeMetadata } from "@/lib/seo-pages";
import { siteUrl } from "@/lib/seo";

export const revalidate = 3600;

export const generateMetadata = async (props: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
  const metadata = await homeMetadata(props);
  if (!siteUrl()) return metadata;
  return { ...metadata, alternates: { ...metadata.alternates, canonical: `/${(await props.params).locale}` } };
};

const MainPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const featured = await getFeaturedTeachings(locale);
  return (
    <>
      <IndexNavigation />
      <SermonBanner />
      <section className="max-w-290 mx-auto pb-8 w-full min-h-screen flex flex-col overflow-x-hidden">
        <MainTopicsSection featured={featured} />
        <div className="max-w-290 mx-auto w-full">
          {/* <MainGreeting /> */}
          <MainTeachings />
          <MobileShareQuestion />
          <YouTubeVideoSection />
          <MainPopularQuestions />
          <AboutUsSection />
        </div>
      </section>
    </>
  );
};

export default MainPage;
