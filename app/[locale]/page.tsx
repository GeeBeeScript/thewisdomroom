import IndexNavigation from "@/components/IndexNavigation";
import MainFooter from "./main/[components]/MainFooter";
import MainPageContent from "./teacher/[components]/MainPageContent";
import { geminiTranslationRequest } from "@/ai/gemini";
import { groqTranslationRequest } from "@/ai/groq";
import { testAction } from "@/actions/teaching-actions";

export default async function LocalePage() {

  return (
    <main className="flex flex-col ">
      <form action={testAction}>
        <button className="px-3 py-2 font-bold border-2">Submit</button>
      </form>
      <IndexNavigation />
      <MainPageContent />
      <MainFooter />
    </main>
  );
}
