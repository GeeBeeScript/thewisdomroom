import IndexNavigation from "@/components/IndexNavigation";
import MainFooter from "./main/[components]/MainFooter";
import MainPageContent from "./teacher/[components]/MainPageContent";
import { geminiTranslationRequest } from "@/ai/gemini";
import { groqTranslationRequest } from "@/ai/groq";
import { testAction } from "@/actions/teaching-actions";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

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
