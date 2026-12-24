"use server";

import { paths } from "@/app/paths";
import db from "@/lib/db";
import { getLocale } from "next-intl/server";
import { revalidatePath } from "next/cache";
import type { Teachings } from "@/lib/generated/prisma/client";
import crypto from 'node:crypto'
import { createSlug, languages } from "./action-helpers";
import { GoogleGenAI } from "@google/genai";
import { geminiTranslationRequest } from "@/ai/gemini";
import { groqTranslationRequest } from "@/ai/groq";
import { requireTeacher } from "@/lib/teacher-session";
import { readTableFor, tableFor } from "@/ai/translation-tables";
import { deleteObjects, objectsAreImages } from "@/lib/r2";
import { MAX_IMAGES, isImageKey } from "@/lib/teaching-images";

interface createTeachingParams {
  title: string;
  images?: string[];
  coverImage?: string | null;
  imageColor: string;
  description: string;
  featuredRank: number | null;
  priority: string;
  priorityRank: number;
  content: string;
  comment: string;
}

interface updateTeachingParams {
  id?: string;
  title?: string;
  images?: string[];
  coverImage?: string | null;
  description?: string;
  mainContent?: string;
  priority?: string;
  priorityRank: number;
  comment?: string;
  featuredRank?: number | null;
}

interface addQuestionParams {
  title: string;
  content: string;
  linkId?: string;
  priority?: string;
  priorityRank?: number;
}

const featuredSlot = (rank: number | null | undefined) => {
  if (rank === undefined || rank === null) return rank;
  if (![1, 2, 3].includes(rank)) throw new Error("Invalid featured slot");
  return rank;
};

const keysUsedElsewhere = async (keys: string[], exceptId?: string) => {
  if (!keys.length) return new Set<string>();
  const rows = await db.teachings.findMany({
    where: { images: { hasSome: keys }, ...(exceptId ? { NOT: { id: exceptId } } : {}) },
    select: { images: true },
  });
  return new Set(rows.flatMap((row) => row.images));
};

const deleteUnusedImages = async (keys: string[], exceptId?: string) => {
  const used = await keysUsedElsewhere(keys, exceptId);
  await deleteObjects(keys.filter((key) => !used.has(key)));
};

const checkImages = async (
  images: string[] | undefined,
  coverImage: string | null | undefined,
  existing: string[] = [],
  exceptId?: string,
) => {
  const list = images ?? [];
  if (!Array.isArray(list) || list.length > MAX_IMAGES) throw new Error(`A teaching can have at most ${MAX_IMAGES} images`);
  if (!list.every(isImageKey) || new Set(list).size !== list.length) throw new Error("Invalid images");
  const added = list.filter((key) => !existing.includes(key));
  if ((await keysUsedElsewhere(added, exceptId)).size) throw new Error("Invalid images");
  if (added.length && !(await objectsAreImages(added))) throw new Error("An image did not finish uploading");
  const cover = coverImage && list.includes(coverImage) ? coverImage : list[0] ?? null;
  return { images: list, cover };
};

const publishedTeachings = async () => {
  const locale = await getLocale();
  const published = await db.teachings.findMany({
    where: { isTranslated: true },
    select: { transactionGroupId: true },
  });
  const ids = published.flatMap((t) => (t.transactionGroupId ? [t.transactionGroupId] : []));
  return { table: readTableFor(locale), where: { transactionGroupId: { in: ids } } };
};

export const getTeachingsWithoutValues = async () => {
  await requireTeacher();
  const teachingsWithoutValues = await db.teachings.findMany({
    where: {
      slug: null,
      transactionGroupId: null,
    },
    orderBy: {
      updatedAt: 'asc'
    }
  })
  return teachingsWithoutValues
}

export const testAction = async () => {
  await requireTeacher();
  const first = await geminiTranslationRequest(languages.slice(0, 4))
  const second = await geminiTranslationRequest(languages.slice(4, 8))
  const third = await geminiTranslationRequest(languages.slice(8, 12))
  const fourth = await geminiTranslationRequest(languages.slice(12, 16))

  // const first = await groqTranslationRequest(languages.slice(0, 2))
  // const second = await groqTranslationRequest(languages.slice(2, 4))
  // const third = await groqTranslationRequest(languages.slice(4, 6))
  // const fourth = await groqTranslationRequest(languages.slice(6, 8))

  // return [first, second, third, fourth]
  console.log(first, second, third, fourth)
}

export const makeTeachingMods = async (teaching: Teachings) => {
  await requireTeacher();
  const englishSlug = createSlug(teaching.title)
  const transactionId = crypto.randomBytes(4).toString('hex')
  const bannerColor = teaching.bannerColour
  console.log(transactionId)

  const translationProperties = Object.fromEntries(
  languages.map(({ name }) => [
    name,
    {
      type: "object",
      properties: {
        title: { type: "string" },
        description: { type: "string" },
        content: { type: "string" }
      },
      required: ["title", "description"],
    },
  ])
);

const responseSchema = {
  type: "object",
  properties: translationProperties,
  required: languages.map(({ name }) => name),
};


  try {
    const updateTeaching = await db.teachings.update({
    where: {
      id: teaching.id,
    },
    data: {
      slug: englishSlug,
      transactionGroupId: transactionId
    }
  })
  


  } catch (err: any) {
    console.log(err.message)
  }
}

export const addQuestion = async (questionValues: addQuestionParams) => {
  await requireTeacher();
  const { title, content, linkId, priority, priorityRank } = questionValues;
  await db.questions.create({
    data: {
      title: title,
      content: content,
      linkId: linkId,
      priority: priority,
      priorityRank: priorityRank,
    },
  });
};

export const getQuestions = async (amount?: number) => {
  const allQuestions = await db.questions.findMany({
    orderBy: [
      {
        priorityRank: "asc",
      },
      {
        updatedAt: "desc",
      },
    ],
    take: amount ? amount : undefined,
  });
  return allQuestions;
};

export const createTeaching = async ({
  title,
  images,
  coverImage,
  imageColor,
  description,
  priority,
  priorityRank,
  content,
  comment,
  featuredRank,
}: createTeachingParams) => {
  await requireTeacher();
  const slot = featuredSlot(featuredRank);
  const pictures = await checkImages(images, coverImage);
  const [, created] = await db.$transaction([
    db.teachings.updateMany({ where: { featuredRank: slot ?? -1 }, data: { featuredRank: null } }),
    db.teachings.create({
      data: {
        title,
        slug: createSlug(title),
        transactionGroupId: crypto.randomUUID(),
        bannerColour: imageColor,
        images: pictures.images,
        image: pictures.cover,
        description,
        priority,
        priorityRank,
        mainContent: content,
        comment,
        featuredRank: slot,
      },
      select: { id: true },
    }),
  ]);
  return created.id;
};

export const getMissingLanguages = async (id: string) => {
  await requireTeacher();
  const teaching = await db.teachings.findUnique({ where: { id }, select: { transactionGroupId: true } });
  const groupId = teaching?.transactionGroupId;
  if (!groupId) throw new Error("Teaching not found");
  const found = await Promise.all(
    languages.map(async ({ code }) => ((await tableFor(code)?.count({ where: { transactionGroupId: groupId } })) ?? 0) > 0),
  );
  return languages.filter((_, i) => !found[i]).map(({ code }) => code);
};

export const publishTeaching = async (id: string) => {
  const missing = await getMissingLanguages(id);
  if (missing.length) throw new Error(`Missing translations: ${missing.join(", ")}`);
  await db.teachings.update({ where: { id }, data: { isTranslated: true } });
  revalidatePath(paths.teacher.teacherPage());
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
};

export const getFeaturedTeachings = async (locale: string) => {
  try {
    const featured = await db.teachings.findMany({
      where: { featuredRank: { not: null }, isTranslated: true },
      select: { featuredRank: true, transactionGroupId: true, slug: true, title: true, description: true, mainContent: true },
      orderBy: { featuredRank: "asc" },
    });
    const ids = featured.flatMap((t) => (t.transactionGroupId ? [t.transactionGroupId] : []));
    const translated =
      locale === "en"
        ? []
        : await readTableFor(locale).findMany({
            where: { transactionGroupId: { in: ids } },
            select: { transactionGroupId: true, slug: true, title: true, description: true, mainContent: true },
          });
    return featured.map((english) => {
      const local = translated.find((t) => t.transactionGroupId === english.transactionGroupId) ?? english;
      return {
        rank: english.featuredRank as number,
        groupId: english.transactionGroupId as string,
        slug: local.slug,
        title: local.title,
        description: local.description,
        mainContent: local.mainContent,
      };
    });
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const getAllTeachings = async () => {
  const { table, where } = await publishedTeachings();
  return table.findMany({
    where,
    omit: { comment: true },
    orderBy: [{ priorityRank: { sort: "asc", nulls: "last" } }, { updatedAt: "desc" }],
  });
};

export const getTeacherTeachings = async () => {
  await requireTeacher();
  const allTeachings = await db.teachings.findMany({
    orderBy: [
      {
        priorityRank: {
          sort: "asc",
          nulls: "last",
        },
      },
      {
        updatedAt: "desc",
      },
    ],
  });
  return allTeachings;
};

export const getTeachingsTitleandDesc = async () => {
  const { table, where } = await publishedTeachings();
  return table.findMany({
    where,
    select: { id: true, transactionGroupId: true, slug: true, title: true, description: true, bannerColour: true, image: true },
    orderBy: { updatedAt: "desc" },
  });
};

export const getTeaching = async (groupId: string, locale?: string) => {
  try {
    const english = await db.teachings.findUnique({
      where: { transactionGroupId: groupId },
      select: { isTranslated: true, images: true },
    });
    if (!english?.isTranslated) return null;
    const table = readTableFor(locale ?? (await getLocale()));
    const teaching = await table.findUnique({ where: { transactionGroupId: groupId }, omit: { comment: true } });
    return teaching ? { ...teaching, images: english.images } : null;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const getTeacherTeaching = async (id: string) => {
  await requireTeacher();
  return db.teachings.findUnique({
    where: {
      id: id,
    },
  });
};

export const updateTeaching = async ({
  id,
  title,
  images,
  coverImage,
  description,
  mainContent,
  priority,
  priorityRank,
  comment,
  featuredRank,
}: updateTeachingParams) => {
  await requireTeacher();
  const slot = featuredSlot(featuredRank);
  const current = await db.teachings.findUnique({
    where: { id },
    select: { title: true, description: true, mainContent: true, transactionGroupId: true, images: true, image: true },
  });
  if (!current) throw new Error("Teaching not found");
  const pictures =
    images === undefined ? { images: current.images, cover: current.image } : await checkImages(images, coverImage, current.images, id);
  const groupId = current.transactionGroupId;
  const textChanged =
    (title !== undefined && title !== current.title) ||
    (description !== undefined && description !== current.description) ||
    (mainContent !== undefined && mainContent !== current.mainContent);

  await db.$transaction([
    ...(slot ? [db.teachings.updateMany({ where: { featuredRank: slot, NOT: { id } }, data: { featuredRank: null } })] : []),
    db.teachings.update({
      where: {
        id: id,
      },
      data: {
        id: id,
        title: title,
        description: description,
        mainContent: mainContent,
        priority: priority,
        priorityRank: priorityRank,
        comment: comment,
        featuredRank: slot,
        images: pictures.images,
        image: pictures.cover,
      },
    }),
    ...(groupId
      ? languages.flatMap(({ code }) => {
          const table = tableFor(code);
          return table
            ? [table.updateMany({ where: { transactionGroupId: groupId }, data: { priority, priorityRank, image: pictures.cover } })]
            : [];
        })
      : []),
  ]);
  await deleteUnusedImages(current.images.filter((key) => !pictures.images.includes(key)), id);
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  return { retranslate: textChanged && !!groupId };
};

export const getTeachingQty = async (quantity: number) => {
  try {
    const { table, where } = await publishedTeachings();
    return await table.findMany({
      where,
      take: quantity,
      omit: { comment: true },
      orderBy: { updatedAt: "desc" },
    });
  } catch (error) {
    console.log(error);
  }
};

export const deleteTeaching = async (id: string) => {
  await requireTeacher();
  const teaching = await db.teachings.findUnique({ where: { id }, select: { transactionGroupId: true, images: true } });
  if (!teaching) throw new Error("Teaching not found");
  const groupId = teaching.transactionGroupId;
  await db.$transaction([
    ...(groupId
      ? languages.flatMap(({ code }) => {
          const table = tableFor(code);
          return table ? [table.deleteMany({ where: { transactionGroupId: groupId } })] : [];
        })
      : []),
    db.teachings.delete({ where: { id } }),
  ]);
  await deleteUnusedImages(teaching.images, id);
  revalidatePath(paths.teacher.teacherPage());
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
};

