import AboutUsSection from "../../main/[components]/AboutUsSection";
import AskAQuestionSection from "../../main/[components]/AskAQuestionSection";
import MainPopularQuestions from "../../main/[components]/MainPopularQuestions";
import MainTeachings from "../../main/[components]/MainTeachings";
import MainTopicsSection from "../../main/[components]/MainTopicsSection";
import MobileShareQuestion from "../../main/[components]/MobileShareQuestion";
import { WordSection } from "../../main/[components]/WordSection";
import YouTubeVideoSection from "../../main/[components]/YouTubeVideoSection";
import { getTeachingBySlug } from "@/actions/teaching-actions";

const MainPageContent = async ({ locale }: { locale: string }) => {
  const word = await getTeachingBySlug("what-is-the-word", locale);

  return (
    <section className="max-w-290 mx-auto pb-8 w-full min-h-screen flex flex-col overflow-x-hidden">
      <MainTopicsSection word={word} />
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
