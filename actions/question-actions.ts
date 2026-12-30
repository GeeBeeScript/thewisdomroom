"use server";

import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import db from "@/lib/db";
import { paths } from "@/app/paths";
import { requireTeacher } from "@/lib/teacher-session";
import { questionTableFor, readTableFor } from "@/ai/translation-tables";
import { createSlug, languages } from "./action-helpers";

interface questionParams {
  title: string;
  content: string;
  linkId?: string;
  priority?: string;
  priorityRank?: number;
}

interface updateQuestionParams extends questionParams {
  id: string;
}

const required = (value: unknown, name: string) => {
  if (typeof value !== "string" || !value.trim()) throw new Error(`${name} is required`);
  return value.trim();
};

const refresh = () => {
  revalidatePath(paths.teacher.teacherPage());
  revalidatePath("/", "layout");
};

export const addQuestion = async ({ title, content, linkId, priority, priorityRank }: questionParams) => {
  await requireTeacher();
  const cleanTitle = required(title, "Title");
  const created = await db.questions.create({
    data: {
      title: cleanTitle,
      slug: createSlug(cleanTitle),
      content: required(content, "Content"),
      linkId: linkId?.trim() || null,
      priority,
      priorityRank,
      transactionGroupId: crypto.randomUUID(),
    },
    select: { id: true },
  });
  refresh();
  return created.id;
};

export const getQuestions = async (amount?: number) =>
  db.questions.findMany({
    orderBy: [{ priorityRank: "asc" }, { updatedAt: "desc" }],
    take: amount ? amount : undefined,
  });

export const getTeacherQuestion = async (id: string) => {
  await requireTeacher();
  return db.questions.findUnique({ where: { id } });
};

export const updateQuestion = async ({ id, title, content, linkId, priority, priorityRank }: updateQuestionParams) => {
  await requireTeacher();
  const current = await db.questions.findUnique({ where: { id }, select: { title: true, content: true, transactionGroupId: true } });
  if (!current) throw new Error("Question not found");
  const cleanTitle = required(title, "Title");
  const cleanContent = required(content, "Content");
  const link = linkId?.trim() || null;
  const groupId = current.transactionGroupId;
  const textChanged = cleanTitle !== current.title || cleanContent !== current.content;
  await db.$transaction([
    db.questions.update({
      where: { id },
      data: {
        title: cleanTitle,
        slug: createSlug(cleanTitle),
        content: cleanContent,
        linkId: link,
        priority,
        priorityRank,
        ...(textChanged ? { isTranslated: false } : {}),
      },
    }),
    ...(groupId
      ? languages.flatMap(({ code }) => {
          const table = questionTableFor(code);
          return table
            ? [table.updateMany({ where: { transactionGroupId: groupId }, data: { linkId: link, priority, priorityRank, englishSlug: createSlug(cleanTitle) } })]
            : [];
        })
      : []),
  ]);
  refresh();
  return { retranslate: textChanged };
};

export const deleteQuestion = async (id: string) => {
  await requireTeacher();
  const question = await db.questions.findUnique({ where: { id }, select: { transactionGroupId: true } });
  if (!question) throw new Error("Question not found");
  const groupId = question.transactionGroupId;
  await db.$transaction([
    ...(groupId
      ? languages.flatMap(({ code }) => {
          const table = questionTableFor(code);
          return table ? [table.deleteMany({ where: { transactionGroupId: groupId } })] : [];
        })
      : []),
    db.questions.delete({ where: { id } }),
  ]);
  refresh();
};

const missingQuestionLanguages = async (groupId: string) => {
  const found = await Promise.all(
    languages.map(async ({ code }) => ((await questionTableFor(code)?.count({ where: { transactionGroupId: groupId } })) ?? 0) > 0),
  );
  return languages.filter((_, i) => !found[i]).map(({ code }) => code);
};

export const prepareQuestionTranslation = async (id: string) => {
  await requireTeacher();
  const question = await db.questions.findUnique({ where: { id }, select: { transactionGroupId: true, updatedAt: true, title: true, slug: true } });
  if (!question) throw new Error("Question not found");
  let groupId = question.transactionGroupId;
  if (!groupId) {
    groupId = crypto.randomUUID();
    await db.questions.update({
      where: { id },
      data: { transactionGroupId: groupId, slug: question.slug ?? createSlug(question.title), updatedAt: question.updatedAt },
    });
  }
  return missingQuestionLanguages(groupId);
};

export const markQuestionTranslated = async (id: string) => {
  await requireTeacher();
  const question = await db.questions.findUnique({ where: { id }, select: { transactionGroupId: true, updatedAt: true } });
  if (!question?.transactionGroupId) throw new Error("Question not found");
  const missing = await missingQuestionLanguages(question.transactionGroupId);
  if (missing.length) throw new Error(`Missing translations: ${missing.join(", ")}`);
  await db.questions.update({ where: { id }, data: { isTranslated: true, updatedAt: question.updatedAt } });
  refresh();
};

const linkCandidates = (linkId: string | null) => {
  const value = linkId?.trim();
  if (!value) return [];
  let path = value;
  try {
    path = new URL(value).pathname;
  } catch {}
  const parts = path.split(/[/?#]/).flatMap((part) => {
    if (!part) return [];
    try {
      return [decodeURIComponent(part)];
    } catch {
      return [part];
    }
  });
  return [...new Set([value, ...parts])];
};

export const getPublicQuestions = async (locale: string, amount?: number) => {
  const questions = await getQuestions(amount);
  const table = locale === "en" ? undefined : questionTableFor(locale);
  const questionGroups = questions.flatMap((question) => (question.transactionGroupId ? [question.transactionGroupId] : []));
  const translated = table && questionGroups.length
    ? await table.findMany({
        where: { transactionGroupId: { in: questionGroups } },
        select: { transactionGroupId: true, title: true, content: true },
      })
    : [];

  const candidates = new Map(questions.map((question) => [question.id, linkCandidates(question.linkId)]));
  const values = [...new Set([...candidates.values()].flat())];
  const teachings = values.length
    ? await db.teachings.findMany({
        where: { isTranslated: true, OR: [{ transactionGroupId: { in: values } }, { id: { in: values } }] },
        select: { id: true, transactionGroupId: true },
      })
    : [];
  const sourceOf = (questionId: string) => {
    for (const value of candidates.get(questionId) ?? []) {
      const match = teachings.find((teaching) => teaching.transactionGroupId === value || teaching.id === value);
      if (match?.transactionGroupId) return match.transactionGroupId;
    }
    return null;
  };
  const groups = new Map(questions.map((question) => [question.id, sourceOf(question.id)]));
  const groupIds = [...new Set([...groups.values()].flatMap((id) => (id ? [id] : [])))];
  const rows = groupIds.length
    ? await readTableFor(locale).findMany({
        where: { transactionGroupId: { in: groupIds } },
        select: { transactionGroupId: true, slug: true },
      })
    : [];

  return questions.map((question) => {
    const local = question.transactionGroupId
      ? translated.find((item) => item.transactionGroupId === question.transactionGroupId)
      : undefined;
    const groupId = groups.get(question.id);
    const row = groupId ? rows.find((item) => item.transactionGroupId === groupId) : undefined;
    return {
      ...question,
      title: local?.title ?? question.title,
      content: local?.content ?? question.content,
      source: groupId && row ? { groupId, slug: row.slug } : null,
    };
  });
};
