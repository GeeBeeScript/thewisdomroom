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

export const questionTables = {
  fr: db.frenchQuestions,
  ar: db.arabicQuestions,
  es: db.spanishQuestions,
  pt: db.portugueseQuestions,
  de: db.germanQuestions,
  ru: db.russianQuestions,
  ms: db.malayQuestions,
  sw: db.swahiliQuestions,
  it: db.italianQuestions,
  nl: db.dutchQuestions,
  ja: db.japaneseQuestions,
  ko: db.koreanQuestions,
  zh: db.mandarinQuestions,
  hi: db.hindiQuestions,
  bn: db.bengaliQuestions,
  sv: db.swedishQuestions,
  tr: db.turkishQuestions,
} as const;

export type TranslationTable = typeof db.frenchTeachings;

export type QuestionTranslationTable = typeof db.frenchQuestions;

export const questionTableFor = (code: string) =>
  questionTables[code as keyof typeof questionTables] as unknown as QuestionTranslationTable | undefined;

export const tableFor = (code: string) =>
  translationTables[code as keyof typeof translationTables] as unknown as TranslationTable | undefined;

export const readTableFor = (code: string) =>
  (code === "en"
    ? db.teachings
    : translationTables[code as keyof typeof translationTables] ?? db.teachings) as unknown as TranslationTable;
