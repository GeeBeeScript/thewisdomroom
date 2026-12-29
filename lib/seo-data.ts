import { cache } from "react";
import db from "@/lib/db";
import { readTableFor } from "@/ai/translation-tables";
import { routing } from "@/i18n/routing";

const publishedIds = async () => {
  const rows = await db.teachings.findMany({
    where: { isTranslated: true },
    select: { transactionGroupId: true },
  });
  return rows.flatMap((row) => (row.transactionGroupId ? [row.transactionGroupId] : []));
};

export const loadTeaching = cache(async (groupId: string, locale: string) => {
  const english = await db.teachings.findUnique({
    where: { transactionGroupId: groupId },
    select: { isTranslated: true, images: true },
  });
  if (!english?.isTranslated) return null;
  const teaching = await readTableFor(locale).findUnique({
    where: { transactionGroupId: groupId },
    omit: { comment: true },
  });
  return teaching ? { ...teaching, images: english.images } : null;
});

export const loadTeachingLinks = cache(async (groupId: string, locale: string) => {
  const links = await db.teachingLink.findMany({
    where: { OR: [{ previousId: groupId }, { nextId: groupId }] },
    select: { previousId: true, nextId: true },
  });
  const otherIds = [...new Set(links.map((link) => (link.previousId === groupId ? link.nextId : link.previousId)))];
  if (!otherIds.length) return { previous: [], next: [] };
  const published = await db.teachings.findMany({
    where: { transactionGroupId: { in: otherIds }, isTranslated: true },
    select: { transactionGroupId: true, createdAt: true },
    orderBy: { createdAt: "asc" },
  });
  const order = published.flatMap((row) => (row.transactionGroupId ? [row.transactionGroupId] : []));
  const rows = await readTableFor(locale).findMany({
    where: { transactionGroupId: { in: order } },
    select: { transactionGroupId: true, slug: true, title: true, description: true, mainContent: true },
  });
  const cards = order.flatMap((id) => {
    const row = rows.find((item) => item.transactionGroupId === id);
    return row ? [{ groupId: id, slug: row.slug, title: row.title, description: row.description, excerpt: row.mainContent.slice(0, 300) }] : [];
  });
  const previousIds = new Set(links.filter((link) => link.nextId === groupId).map((link) => link.previousId));
  const nextIds = new Set(links.filter((link) => link.previousId === groupId).map((link) => link.nextId));
  return {
    previous: cards.filter((card) => previousIds.has(card.groupId)),
    next: cards.filter((card) => nextIds.has(card.groupId)),
  };
});

export const loadTeachings = cache(async (locale: string) => {
  const ids = await publishedIds();
  return readTableFor(locale).findMany({
    where: { transactionGroupId: { in: ids } },
    omit: { comment: true },
    orderBy: [{ priorityRank: { sort: "asc", nulls: "last" } }, { updatedAt: "desc" }],
  });
});

export const loadSitemapTeachings = async () => {
  const ids = await publishedIds();
  const byLocale = await Promise.all(
    routing.locales.map(async (locale) => ({
      locale,
      rows: await readTableFor(locale).findMany({
        where: { transactionGroupId: { in: ids } },
        select: { transactionGroupId: true, slug: true, image: true, updatedAt: true },
      }),
    })),
  );
  return ids.map((id) => {
    const versions = byLocale.flatMap(({ locale, rows }) => {
      const row = rows.find((item) => item.transactionGroupId === id);
      return row ? [{ locale, slug: row.slug, image: row.image, updatedAt: row.updatedAt }] : [];
    });
    return { id, versions };
  });
};
