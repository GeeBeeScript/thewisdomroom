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
  { code: "ar", name: "Arabic" },
  { code: "es", name: "Spanish" },
  { code: "pt", name: "Portuguese" },
  // { code: "de", name: "German" },
  // { code: "ru", name: "Russian" },
  // { code: "ms", name: "Malay" },
  // { code: "sw", name: "Swahili" },
  // { code: "it", name: "Italian" },
  // { code: "nl", name: "Dutch" },
  // { code: "ja", name: "Japanese" },
  // { code: "ko", name: "Korean" },
  // { code: "zh", name: "Mandarin Chinese" },
  // { code: "hi", name: "Hindi" },
  // { code: "bn", name: "Bengali" },
  // { code: "tr", name: "Turkish" },
];