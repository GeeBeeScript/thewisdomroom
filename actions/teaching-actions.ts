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

const availableTeachings = [
  {
    code: "en",
    dbTable: db.teachings,
  },
  {
    code: "fr",
    dbTable: db.frenchTeachings,
  },
  {
    code: "es",
    dbTable: db.spanishTeachings,
  },
  {
    code: "ar",
    dbTable: db.arabicTeachings,
  },
  {
    code: "pt",
    dbTable: db.portugueseTeachings,
  },
  {
    code: "de",
    dbTable: db.germanTeachings,
  },
  {
    code: "ru",
    dbTable: db.russianTeachings,
  },
  {
    code: "ms",
    dbTable: db.malayTeachings,
  },
  {
    code: "sw",
    dbTable: db.swahiliTeachings,
  },
  {
    code: "it",
    dbTable: db.italianTeachings,
  },
  {
    code: "nl",
    dbTable: db.dutchTeachings,
  },
  {
    code: "ja",
    dbTable: db.japaneseTeachings,
  },
  {
    code: "ko",
    dbTable: db.koreanTeachings,
  },
  {
    code: "zh",
    dbTable: db.mandarinTeachings,
  },
  {
    code: "hi",
    dbTable: db.hindiTeachings,
  },
  {
    code: "bn",
    dbTable: db.bengaliTeachings,
  },
  {
    code: "sv",
    dbTable: db.bengaliTeachings,
  },
  {
    code: "tr",
    dbTable: db.turkishTeachings,
  },
]


const getLocaleValue = async () => {
  const localeValue = await getLocale()
  return localeValue
}

const teachingTable = async () => {
  const localeValue = await getLocale()
  const particularTable = availableTeachings.find((availableTeaching) => ( availableTeaching.code === localeValue))?.dbTable
  if (!particularTable) return

  return await particularTable
}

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
  imageUrl,
  imageColor,
  description,
  todaysWord,
  priority,
  priorityRank,
  content,
  comment,
}: createTeachingParams) => {
  await requireTeacher();
  await db.teachings.create({
    data: {
      title: title,
      bannerColour: imageColor,
      description: description,
      priority: priority,
      priorityRank: priorityRank,
      mainContent: content,
      comment: comment,
    },
  });
};

export const getAllTeachings = async () => {
  const allTeachings = await db.teachings.findMany({
    omit: { comment: true },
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
  const allTeachings = await db.teachings.findMany({
    select: {
      id: true,
      title: true,
      description: true,
      bannerColour: true,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });
  return allTeachings;
};

export const getTeaching = async (id: string) => {
  let particularTeaching;
  try {
    particularTeaching = await db.teachings.findUniqueOrThrow({
      where: {
        id: id,
      },
      omit: { comment: true },
    });
    return particularTeaching;
  } catch (error) {
    particularTeaching = null;
    console.log(error);
    return particularTeaching;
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
};

export const getTeachingQty = async (quantity: number) => {
  try {
    const fiveTeachings = await db.teachings.findMany({
      take: quantity,
      omit: { comment: true },
      orderBy: {
        updatedAt: "desc",
      },
    });

    if (!fiveTeachings) throw new Error("Not enough Teachings");
    return fiveTeachings;
  } catch (error) {
    console.log(error);
  }
};

export const deleteTeaching = async (id: string) => {
  await requireTeacher();
  await db.teachings.delete({
    where: {
      id: id,
    },
  });
  revalidatePath(paths.teacher.teacherPage());
};

