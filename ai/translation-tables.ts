import db from "@/lib/db";

export const translationTables = {
  fr: db.frenchTeachings,
  ar: db.arabicTeachings,
  es: db.spanishTeachings,
  pt: db.portugueseTeachings,
  de: db.germanTeachings,
  ru: db.russianTeachings,
  ms: db.malayTeachings,
  sw: db.swahiliTeachings,
  it: db.italianTeachings,
  nl: db.dutchTeachings,
  ja: db.japaneseTeachings,
  ko: db.koreanTeachings,
  zh: db.mandarinTeachings,
  hi: db.hindiTeachings,
  bn: db.bengaliTeachings,
  sv: db.swedishTeachings,
  tr: db.turkishTeachings,
} as const;

export type TranslationTable = typeof db.frenchTeachings;

export const tableFor = (code: string) =>
  translationTables[code as keyof typeof translationTables] as unknown as TranslationTable | undefined;

export const readTableFor = (code: string) =>
  (code === "en"
    ? db.teachings
    : translationTables[code as keyof typeof translationTables] ?? db.teachings) as unknown as TranslationTable;
