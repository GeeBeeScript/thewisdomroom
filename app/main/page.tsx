import MainGreeting from "./[components]/MainGreeting";
import MainTeachings from "./[components]/MainTeachings";
import MainPopularQuestions from "./[components]/MainPopularQuestions";
import IndexNavigation from "@/components/IndexNavigation";
import SermonBanner from "./[components]/SermonBanner";
import AboutUsSection from "./[components]/AboutUsSection";
import MainTopicsSection from "./[components]/MainTopicsSection";
import YouTubeVideoSection from "./[components]/YouTubeVideoSection";
import MobileShareQuestion from "./[components]/MobileShareQuestion";

const MainPage = () => {
  return (
    <>
    <IndexNavigation />
    <SermonBanner />
      <section className="max-w-290 mx-auto pb-8 w-full min-h-screen flex flex-col overflow-x-hidden">
      <MainTopicsSection />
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
