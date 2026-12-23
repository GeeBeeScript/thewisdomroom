import AboutUsSection from "../../main/[components]/AboutUsSection";
import AskAQuestionSection from "../../main/[components]/AskAQuestionSection";
import MainPopularQuestions from "../../main/[components]/MainPopularQuestions";
import MainTeachings from "../../main/[components]/MainTeachings";
import MainTopicsSection from "../../main/[components]/MainTopicsSection";
import MobileShareQuestion from "../../main/[components]/MobileShareQuestion";
import { WordSection } from "../../main/[components]/WordSection";
import YouTubeVideoSection from "../../main/[components]/YouTubeVideoSection";
import { getFeaturedTeachings } from "@/actions/teaching-actions";

const MainPageContent = async ({ locale }: { locale: string }) => {
  const featured = await getFeaturedTeachings(locale);

  return (
    <section className="max-w-290 mx-auto pb-8 w-full min-h-screen flex flex-col overflow-x-hidden">
      <MainTopicsSection featured={featured} />
      <div className="max-w-290 mx-auto w-full">
        <MainTeachings />
        <MobileShareQuestion />
        <YouTubeVideoSection />
        <MainPopularQuestions />
        <AboutUsSection />
        
      </div>
    </section>
  );
};

export default MainPageContent;
