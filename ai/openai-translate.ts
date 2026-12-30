import { openai } from "@ai-sdk/openai";
import { z } from "zod/v4";
import { generateText, Output } from "ai"
import { splitIntoChunks } from "./chunk";
import { mapWithLimit } from "@/lib/map-with-limit";

const model = openai(process.env.OPENAI_TRANSLATION_MODEL!);

const SYSTEM = `You are a professional translator of spiritual teachings.
Translate faithfully and naturally, the way a native speaker would write it; keep the author's tone and meaning.
Do not add, remove, summarise or explain anything.
Keep every line break and paragraph break exactly as in the source.
Keep scripture references, names and numbers accurate, using the standard form in the target language.
Return only the requested JSON fields.`;

const GLOSSARY: Record<string, string> = {
  fr: "",
  es: "",
};

const full = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  content: z.string().min(1),
});

const head = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
});

const body = z.object({
  content: z.string().min(1),
});

const question = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
});

const questionHead = z.object({
  title: z.string().min(1),
});

type Lang = {
  code: string;
  name: string;
};

type Source = {
  title: string;
  description: string;
  content: string;
};

export async function call<S extends z.ZodType>(
  schema: S,
  payload: object,
  lang: Lang,
  cacheKey: string,
): Promise<z.infer<S>> {
  const sourceChars = JSON.stringify(payload).length;
  const { output, finishReason, usage } = await generateText({
    model,
    instructions: SYSTEM,
    prompt: `${JSON.stringify(payload)}\n\nTranslate the JSON values above into ${lang.name} (${lang.code}).${
      GLOSSARY[lang.code] ? `\nUse this glossary:\n${GLOSSARY[lang.code]}` : ""
    }`,
    output: Output.object({ schema }),
    maxRetries: 2,
    maxOutputTokens: Math.ceil(sourceChars / 2) + 2000,
    providerOptions: {
        openai: {
            reasoningEffort: process.env.OPENAI_REASONING_EFFORT ?? "none",
            promptCacheKey: cacheKey
        }
    }
  });

  if (finishReason === "length") throw new Error(`Truncated output (${lang.code})`)
    console.info("translate", lang.code, { input: usage.inputTokens, cached: usage.inputTokenDetails?.cacheReadTokens, output: usage.outputTokens })
    return output as z.infer<S>
}

function checkLength(source: string, output: string, code: string) {
    const ratio = output.length / Math.max(source.length, 1)
    const min = ["zh", "ja", "ko"].includes(code) ? 0.2 : 0.5
    if (ratio < min || ratio > 3) throw new Error(`Suspicious length (${code}, ratio ${ratio.toFixed(2)})`)
}

export async function translateTeaching(src: Source, lang: Lang, cacheKey: string) {
    const chunks = splitIntoChunks(src.content)

    if (chunks.length === 1) {
        const out = await call(full, src, lang, cacheKey)
        checkLength(src.content, out.content, lang.code)
        return out
    }

    const context = {
        title: src.title,
        description: src.description,
    }
    const [h, parts] = await Promise.all([
        call(head, context, lang, cacheKey),
        mapWithLimit(chunks, 4, (chunk) => call(body, { ...context, content: chunk }, lang, cacheKey))
    ])

    const content = parts.map((p) => p.content.trim()).join("\n\n")
    checkLength(src.content, content, lang.code)
    return { ...h, content }
}

export async function translateQuestion(src: { title: string; content: string }, lang: Lang, cacheKey: string) {
    const chunks = splitIntoChunks(src.content)

    if (chunks.length === 1) {
        const out = await call(question, src, lang, cacheKey)
        checkLength(src.content, out.content, lang.code)
        return out
    }

    const [h, parts] = await Promise.all([
        call(questionHead, { title: src.title }, lang, cacheKey),
        mapWithLimit(chunks, 4, (chunk) => call(body, { title: src.title, content: chunk }, lang, cacheKey))
    ])

    const content = parts.map((p) => p.content.trim()).join("\n\n")
    checkLength(src.content, content, lang.code)
    return { ...h, content }
}