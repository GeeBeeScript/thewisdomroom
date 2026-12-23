import { useTranslations } from "next-intl";

const AboutUsContent = () => {
  const t = useTranslations("AboutUsPage");
  return <>{t("content")}</>;
};

export default AboutUsContent;
