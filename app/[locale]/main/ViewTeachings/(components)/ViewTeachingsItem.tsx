import { paths } from "@/app/paths";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import TeachingCover from "@/components/TeachingCover";

interface ViewTeachingsItemProps {
  id: string;
  slug: string | null;
  title: string;
  description: string;
  mainContent: string;
  bannerColour: string | null;
  image: string | null;
}

function limitWords(text: string, maxWords: number) {
  // Use trim() to remove leading/trailing whitespace
  const trimmedText = text.trim();

  // Split the string into an array of words using one or more spaces as a delimiter
  const words = trimmedText.split(/\s+/);

  // Check if the number of words exceeds the limit
  if (words.length > maxWords) {
    // Slice the array to keep only the first 'maxWords' words
    const limitedWords = words.slice(0, maxWords);

    // Join the limited words back into a single string with spaces
    return limitedWords.join(' ');
  }

  // Return the original text if it's within the limit
  return text;
}

const ViewTeachingsItem = ({ id, slug, title, description, mainContent, bannerColour, image }: ViewTeachingsItemProps) => {
  const t = useTranslations("QuestionsComp")
  return (
    <Card
      className="
        relative snap-start
        max-[300px]:w-65 w-72
        shrink-0
        sm:w-full sm:shrink
        flex flex-col justify-between items-center overflow-hidden pt-0 transition-shadow hover:shadow-md
      "
    >
      <TeachingCover image={image} bannerColour={bannerColour} alt={title} sizes="(max-width: 640px) 288px, 33vw" className="w-full h-20" />

      <CardHeader className="w-full">
        <CardAction />
        <CardTitle>{limitWords(title, 20)}</CardTitle>
        <CardDescription>
          {limitWords(description, 15)}
        </CardDescription>
      </CardHeader>

      <CardFooter className="w-full">
        <Button asChild className="w-full">
          <Link href={paths.main.viewTeaching(id, slug)}>{t('openTeaching')}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ViewTeachingsItem;