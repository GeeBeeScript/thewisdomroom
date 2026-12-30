import { languages } from "@/actions/action-helpers";
import { mapWithLimit } from "@/lib/map-with-limit";

export type TranslationStatus = "pending" | "running" | "done" | "failed";

export const translationCodes = languages.map(({ code }) => code);

export async function runTranslations(
  teachingId: string,
  codes: string[],
  onStatus: (code: string, status: TranslationStatus) => void,
  { force = false, kind = "teaching" }: { force?: boolean; kind?: "teaching" | "question" } = {},
) {
  const results = await mapWithLimit(codes, 4, async (code) => {
    onStatus(code, "running");
    const res = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ teachingId, lang: code, force, kind }),
    }).catch(() => null);
    const status: TranslationStatus = res?.ok ? "done" : "failed";
    onStatus(code, status);
    return { code, status };
  });
  return results.filter((r) => r.status === "failed").map((r) => r.code);
}
