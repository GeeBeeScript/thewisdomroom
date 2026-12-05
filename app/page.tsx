import { Button } from "@/components/ui/button";
import MainFooter from "./main/[components]/MainFooter";
import MainPageContent from "./teacher/[components]/MainPageContent";
import IndexNavigation from "@/components/IndexNavigation";
import SermonBanner from "./main/[components]/SermonBanner";

export default function Home() {
  return (
    <main className="flex flex-col ">
      <IndexNavigation />
      <SermonBanner />
      <MainPageContent />
      <MainFooter />
    </main>
  );
}
