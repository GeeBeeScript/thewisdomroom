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

interface createTeachingParams {
  title: string;
  imageUrl: string;
  imageColor: string;
  description: string;
  todaysWord: boolean;
  priority: string;
  priorityRank: number;
  content: string;
  comment: string;
}

interface updateTeachingParams {
  id?: string;
  title?: string;
  image?: string;
  description?: string;
  mainContent?: string;
  priority?: string;
  priorityRank: number;
  comment?: string;
}

interface addQuestionParams {
  title: string;
  content: string;
  linkId?: string;
  priority?: string;
  priorityRank?: number;
}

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
  imageColor,
  description,
  priority,
  priorityRank,
  content,
  comment,
}: createTeachingParams) => {
  await requireTeacher();
  const created = await db.teachings.create({
    data: {
      title,
      slug: createSlug(title),
      transactionGroupId: crypto.randomUUID(),
      bannerColour: imageColor,
      description,
      priority,
      priorityRank,
      mainContent: content,
      comment,
    },
    select: { id: true },
  });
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
};

export const getTeachingBySlug = async (slug: string, locale: string) => {
  try {
    const english = await db.teachings.findFirst({
      where: { slug, isTranslated: true },
      select: { title: true, mainContent: true, transactionGroupId: true },
    });
    if (!english?.transactionGroupId || locale === "en") return english;
    const translated = await readTableFor(locale).findUnique({
      where: { transactionGroupId: english.transactionGroupId },
      select: { title: true, mainContent: true, transactionGroupId: true },
    });
    return translated ?? english;
  } catch (error) {
    console.log(error);
    return null;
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
    select: { id: true, transactionGroupId: true, title: true, description: true, bannerColour: true },
    orderBy: { updatedAt: "desc" },
  });
};

export const getTeaching = async (groupId: string) => {
  try {
    const english = await db.teachings.findUnique({
      where: { transactionGroupId: groupId },
      select: { isTranslated: true },
    });
    if (!english?.isTranslated) return null;
    const table = readTableFor(await getLocale());
    return await table.findUnique({ where: { transactionGroupId: groupId }, omit: { comment: true } });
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
  image,
  description,
  mainContent,
  priority,
  priorityRank,
  comment,
}: updateTeachingParams) => {
  await requireTeacher();
  await db.teachings.update({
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
    },
  });
  revalidatePath("/", "layout");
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
  const teaching = await db.teachings.findUnique({ where: { id }, select: { transactionGroupId: true } });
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
  revalidatePath(paths.teacher.teacherPage());
  revalidatePath("/", "layout");
};

