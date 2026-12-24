export const MAX_IMAGES = 10;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const IMAGE_PREFIX = "teachings/";

export const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

export const IMAGE_ACCEPT = Object.keys(IMAGE_TYPES).join(",");

export const imageProblem = (type: string, size: number) => {
  if (!IMAGE_TYPES[type]) return "Only JPEG, PNG, WebP or AVIF images can be uploaded";
  if (size <= 0) return "The image is empty";
  if (size > MAX_IMAGE_BYTES) return "Each image must be 5 MB or smaller";
  return null;
};

export const isImageKey = (key: unknown): key is string =>
  typeof key === "string" && /^teachings\/[0-9a-f-]{36}\.(jpg|png|webp|avif)$/.test(key);

export const imageUrl = (key: string) =>
  `${(process.env.NEXT_PUBLIC_R2_PUBLIC_URL ?? "").replace(/\/+$/, "")}/${key}`;
