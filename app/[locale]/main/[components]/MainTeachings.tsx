import { getLocale } from "next-intl/server";
import { loadTeachings } from "@/lib/seo-data";
import MainTeachingsList from "./MainTeachingsList";

const MainTeachings = async () => {
  const teachings = await loadTeachings(await getLocale());
  return (
    <MainTeachingsList
      teachings={teachings.map(({ id, transactionGroupId, slug, title, image, description, mainContent, bannerColour }) => ({
        id,
        transactionGroupId,
        slug,
        title,
        image,
        description,
        mainContent: mainContent.slice(0, 300),
        bannerColour,
      }))}
    />
  );
};

export default MainTeachings;
