import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { paths } from "@/app/paths";
import db from "@/lib/db";
import { excerpt, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "QuestionsPage" });
  const questions = await db.questions.findMany({
    select: { title: true },
    orderBy: [{ priorityRank: "asc" }, { updatedAt: "desc" }],
    take: 10,
  });
  return pageMetadata({
    locale,
    path: paths.main.questions(),
    title: t("title"),
    description: excerpt(questions.map((item) => item.title).join(" · ")),
  });
}

export default function QuestionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
