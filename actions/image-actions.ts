"use server";

import crypto from "node:crypto";
import db from "@/lib/db";
import { requireTeacher } from "@/lib/teacher-session";
import { deleteObjects, presignPut } from "@/lib/r2";
import { IMAGE_PREFIX, IMAGE_TYPES, MAX_IMAGES, imageProblem, isImageKey } from "@/lib/teaching-images";

interface uploadRequest {
  type: string;
  size: number;
}

export const getImageUploadUrls = async (files: uploadRequest[]) => {
  await requireTeacher();
  if (!Array.isArray(files) || !files.length) return [];
  if (files.length > MAX_IMAGES) throw new Error(`A teaching can have at most ${MAX_IMAGES} images`);
  for (const { type, size } of files) {
    const problem = imageProblem(type, size);
    if (problem) throw new Error(problem);
  }
  return Promise.all(
    files.map(async ({ type, size }) => {
      const key = `${IMAGE_PREFIX}${crypto.randomUUID()}.${IMAGE_TYPES[type]}`;
      return { key, url: await presignPut(key, type, size) };
    }),
  );
};

export const discardUploadedImages = async (keys: string[]) => {
  await requireTeacher();
  const candidates = (Array.isArray(keys) ? keys : []).filter(isImageKey).slice(0, MAX_IMAGES);
  if (!candidates.length) return;
  const inUse = await db.teachings.findMany({
    where: { images: { hasSome: candidates } },
    select: { images: true },
  });
  const used = new Set(inUse.flatMap((t) => t.images));
  await deleteObjects(candidates.filter((key) => !used.has(key)));
};
