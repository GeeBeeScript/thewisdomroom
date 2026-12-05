import { Button } from "@/components/ui/button";
import MainPageContent from "./[locale]/teacher/[components]/MainPageContent";
import IndexNavigation from "@/components/IndexNavigation";
import MainFooter from "./[locale]/main/[components]/MainFooter";

export default function Home() {
  return (
    <main className="flex flex-col ">
      <IndexNavigation />
      <MainPageContent />
      <MainFooter />
    </main>
  );
}
