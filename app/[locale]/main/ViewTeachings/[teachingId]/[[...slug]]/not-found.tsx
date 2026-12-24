import { getTranslations } from "next-intl/server";
import IndexNavigation from "@/components/IndexNavigation";
import GoHomeSection from "../../(components)/GoHomeSection";

const TeachingNotFound = async () => {
  const t = await getTranslations("ViewTeachingPage");
  return (
    <>
      <IndexNavigation />
      <main className="min-h-screen flex flex-col items-center gap-6 sm:gap-8 font-chivo">
        <GoHomeSection />
        <div className="flex-1 w-full h-full flex justify-center items-center">
          <p className="flex items-center gap-2 font-bold">{t("itemDoesNotExist")}</p>
        </div>
      </main>
    </>
  );
};

export default TeachingNotFound;
