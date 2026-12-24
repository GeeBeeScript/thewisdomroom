import { getImageUploadUrls } from "@/actions/image-actions";

export type ImageItem =
  | { id: string; kind: "saved"; key: string }
  | { id: string; kind: "new"; file: File; preview: string };

export const savedImageItems = (keys: string[] | null | undefined): ImageItem[] =>
  (keys ?? []).map((key) => ({ id: key, kind: "saved", key }));

export const uploadImages = async (
  items: ImageItem[],
  coverId: string | null,
  onProgress?: (done: number, total: number) => void,
) => {
  const pending = items.filter((item) => item.kind === "new");
  const targets = pending.length
    ? await getImageUploadUrls(pending.map(({ file }) => ({ type: file.type, size: file.size })))
    : [];
  const keyFor = new Map<string, string>();
  const uploaded: string[] = [];
  let done = 0;
  onProgress?.(0, pending.length);

  const queue = pending.map((item, i) => ({ item, target: targets[i] }));
  let failure: unknown = null;
  const worker = async () => {
    for (let next = queue.shift(); next && !failure; next = queue.shift()) {
      const { item, target } = next;
      try {
        const response = await fetch(target.url, {
          method: "PUT",
          body: item.file,
          headers: { "Content-Type": item.file.type },
          signal: AbortSignal.timeout(10 * 60 * 1000),
        });
        if (!response.ok) throw new Error(`Image upload failed (${response.status})`);
        keyFor.set(item.id, target.key);
        uploaded.push(target.key);
        onProgress?.(++done, pending.length);
      } catch (error) {
        failure ??= error;
      }
    }
  };

  await Promise.all(Array.from({ length: Math.min(3, pending.length) }, worker));
  if (failure) {
    const error = failure instanceof Error && /upload/i.test(failure.message) ? failure : new Error("Image upload failed");
    throw Object.assign(error, { uploaded });
  }

  const keyOf = (item: ImageItem) => (item.kind === "saved" ? item.key : (keyFor.get(item.id) as string));
  const images = items.map(keyOf);
  const cover = items.find((item) => item.id === coverId);
  return { images, coverImage: cover ? keyOf(cover) : images[0] ?? null, uploaded };
};
