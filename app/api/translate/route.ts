import { z } from "zod/v4";
import db from "@/lib/db";
import { requireTeacher } from "@/lib/teacher-session";
import { translateQuestion, translateTeaching } from "@/ai/openai-translate";
import { questionTableFor, tableFor } from "@/ai/translation-tables";
import { createSlug, languages } from "@/actions/action-helpers";

export const maxDuration = 300;

const Body = z.object({
  teachingId: z.string().min(1),
  lang: z.string().min(2),
  force: z.boolean().optional(),
  kind: z.enum(["teaching", "question"]).optional(),
});

async function translateQuestionRow(id: string, lang: { code: string; name: string }, force?: boolean) {
  const table = questionTableFor(lang.code);
  if (!table) return Response.json({ error: "Unsupported language" }, { status: 400 });

  const question = await db.questions.findUnique({ where: { id } });
  const groupId = question?.transactionGroupId;
  if (!question || !groupId) return Response.json({ error: "Not found" }, { status: 404 });

  const existing = await table.findUnique({ where: { transactionGroupId: groupId }, select: { id: true } });
  if (existing && !force) return Response.json({ ok: true, skipped: true });

  try {
    const translated = await translateQuestion({ title: question.title, content: question.content }, lang, question.id);
    const data = {
      title: translated.title,
      slug: createSlug(translated.title),
      englishSlug: question.slug,
      content: translated.content,
      linkId: question.linkId,
      priority: question.priority,
      priorityRank: question.priorityRank,
      transactionGroupId: groupId,
    };
    await table.upsert({ where: { transactionGroupId: groupId }, create: data, update: data });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("question translate failed", lang.code, error);
    return Response.json({ error: "Translation failed" }, { status: 502 });
  }
}

export async function POST(req: Request) {
  try {
    await requireTeacher();
  } catch {
    return Response.json({ error: "Not authorised" }, { status: 401 });
  }

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Bad request" }, { status: 400 });

  const lang = languages.find((l) => l.code === parsed.data.lang);
  if (lang && parsed.data.kind === "question") return translateQuestionRow(parsed.data.teachingId, lang, parsed.data.force);
  const table = lang ? tableFor(lang.code) : undefined;
  if (!lang || !table) return Response.json({ error: "Unsupported language" }, { status: 400 });

  const teaching = await db.teachings.findUnique({ where: { id: parsed.data.teachingId } });
  const groupId = teaching?.transactionGroupId;
  if (!teaching || !groupId) return Response.json({ error: "Not found" }, { status: 404 });

  const existing = await table.findUnique({ where: { transactionGroupId: groupId }, select: { id: true } });
  if (existing && !parsed.data.force) return Response.json({ ok: true, skipped: true });

  try {
    const translated = await translateTeaching(
      { title: teaching.title, description: teaching.description, content: teaching.mainContent },
      lang,
      teaching.id,
    );
    const data = {
      title: translated.title,
      slug: createSlug(translated.title),
      englishSlug: teaching.slug,
      description: translated.description,
      mainContent: translated.content,
      comment: "",
      image: teaching.image,
      bannerColour: teaching.bannerColour,
      priority: teaching.priority,
      priorityRank: teaching.priorityRank,
      teacherId: teaching.teacherId,
      teacherName: teaching.teacherName,
      transactionGroupId: groupId,
    };
    await table.upsert({ where: { transactionGroupId: groupId }, create: data, update: data });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("translate failed", lang.code, error);
    return Response.json({ error: "Translation failed" }, { status: 502 });
  }
}
