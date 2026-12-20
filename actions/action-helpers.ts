export function createSlug(value: string) {
  return value
    .normalize("NFC")
    .trim()
    .toLowerCase()
    .replace(/\s+/gu, "-")
    .replace(/[^\p{L}\p{N}\p{M}-]/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export const languages = [
  { code: "fr", name: "French" },
  { code: "ar", name: "Modern Standard Arabic" },
  { code: "es", name: "Spanish" },
  { code: "pt", name: "Brazilian Portuguese" },
  { code: "de", name: "German" },
  { code: "ru", name: "Russian" },
  { code: "ms", name: "Malay" },
  { code: "sw", name: "Swahili" },
  { code: "it", name: "Italian" },
  { code: "nl", name: "Dutch" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "zh", name: "Simplified Chinese (Mandarin)" },
  { code: "hi", name: "Hindi" },
  { code: "bn", name: "Bengali" },
  { code: "sv", name: "Swedish" },
  { code: "tr", name: "Turkish" },
];