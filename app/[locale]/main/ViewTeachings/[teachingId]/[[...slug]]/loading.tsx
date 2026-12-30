import IndexNavigation from "@/components/IndexNavigation";
import GoHomeSection from "../../(components)/GoHomeSection";
import { TeachingItemPageLoader } from "../../../[components]/LoadingComp";

export default function TeachingLoading() {
  return (
    <>
      <IndexNavigation />
      <main className="min-h-screen flex flex-col items-center gap-6 sm:gap-8 font-chivo" aria-busy="true">
        <GoHomeSection />
        <div className="flex-1 w-full max-w-3xl mx-auto flex">
          <TeachingItemPageLoader />
        </div>
      </main>
    </>
  );
}
