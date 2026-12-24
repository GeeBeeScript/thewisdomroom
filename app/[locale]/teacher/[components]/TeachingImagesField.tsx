"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ImagePlus, RefreshCw, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { IMAGE_ACCEPT, MAX_IMAGES, imageProblem, imageUrl } from "@/lib/teaching-images";
import type { ImageItem } from "@/lib/upload-images";

interface TeachingImagesFieldProps {
  id: string;
  items: ImageItem[];
  coverId: string | null;
  onChange: (items: ImageItem[], coverId: string | null) => void;
  disabled?: boolean;
}

const newItem = (file: File): ImageItem => ({
  id: crypto.randomUUID(),
  kind: "new",
  file,
  preview: URL.createObjectURL(file),
});

const release = (item: ImageItem) => {
  if (item.kind === "new") URL.revokeObjectURL(item.preview);
};

const accepted = (files: File[]) =>
  files.filter((file) => {
    const problem = imageProblem(file.type, file.size);
    if (problem) toast.error(`${file.name} was not added`, { description: problem });
    return !problem;
  });

const TeachingImagesField = ({ id, items, coverId, onChange, disabled }: TeachingImagesFieldProps) => {
  const addRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);
  const replaceTarget = useRef<string | null>(null);
  const latest = useRef(items);

  useEffect(() => {
    latest.current = items;
  }, [items]);

  useEffect(() => () => latest.current.forEach(release), []);

  const cover = items.some((item) => item.id === coverId) ? coverId : items[0]?.id ?? null;

  const addFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = accepted(Array.from(event.target.files ?? []));
    event.target.value = "";
    const room = MAX_IMAGES - items.length;
    if (files.length > room) {
      toast.error(`A teaching can have at most ${MAX_IMAGES} images`, {
        description: room > 0 ? `Only the first ${room} were added.` : "Remove one before adding another.",
      });
    }
    const added = files.slice(0, Math.max(room, 0)).map(newItem);
    if (!added.length) return;
    const next = [...items, ...added];
    onChange(next, cover ?? next[0].id);
  };

  const replaceFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const [file] = accepted(Array.from(event.target.files ?? []));
    event.target.value = "";
    const target = items.find((item) => item.id === replaceTarget.current);
    replaceTarget.current = null;
    if (!file || !target) return;
    release(target);
    const replacement = newItem(file);
    onChange(
      items.map((item) => (item.id === target.id ? replacement : item)),
      cover === target.id ? replacement.id : cover,
    );
  };

  const remove = (target: ImageItem) => {
    release(target);
    const next = items.filter((item) => item.id !== target.id);
    onChange(next, cover === target.id ? next[0]?.id ?? null : cover);
  };

  const removeAll = () => {
    items.forEach(release);
    onChange([], null);
  };

  return (
    <Field>
      <div className="flex items-center justify-between gap-3">
        <FieldLabel htmlFor={id}>Images (optional)</FieldLabel>
        {items.length > 1 && (
          <button
            type="button"
            disabled={disabled}
            onClick={removeAll}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700 hover:underline underline-offset-4 disabled:opacity-60"
          >
            <Trash2 size={14} />
            Remove all images
          </button>
        )}
      </div>
      <div className="relative">
        <input
          id={id}
          ref={addRef}
          type="file"
          accept={IMAGE_ACCEPT}
          multiple
          className="sr-only left-0 top-0"
          onChange={addFiles}
          disabled={disabled}
        />
        <input
          ref={replaceRef}
          type="file"
          accept={IMAGE_ACCEPT}
          className="sr-only left-0 top-0"
          tabIndex={-1}
          aria-hidden
          onChange={replaceFile}
          disabled={disabled}
        />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map((item, index) => {
          const isCover = item.id === cover;
          return (
            <figure
              key={item.id}
              className={cn(
                "relative aspect-4/3 overflow-hidden rounded-lg border bg-gray-100",
                isCover ? "border-gray-900 ring-2 ring-gray-900" : "border-gray-200",
              )}
            >
              <Image
                src={item.kind === "new" ? item.preview : imageUrl(item.key)}
                alt={`Image ${index + 1}`}
                fill
                unoptimized
                className="object-cover"
              />
              {isCover && (
                <span className="absolute left-2 top-2 rounded-full bg-gray-900 px-2 py-0.5 text-[0.7rem] font-semibold text-white">
                  Card image
                </span>
              )}
              <figcaption className="absolute inset-x-0 bottom-0 flex justify-end gap-1 bg-linear-to-t from-black/60 to-transparent p-1.5">
                <button
                  type="button"
                  disabled={disabled || isCover}
                  onClick={() => onChange(items, item.id)}
                  className="rounded-md bg-white/90 p-1.5 text-[#333] hover:bg-white disabled:opacity-60"
                  aria-label={isCover ? "This is the card image" : "Use as card image"}
                  title={isCover ? "This is the card image" : "Use as card image"}
                >
                  <Star size={15} className={isCover ? "fill-current" : undefined} />
                </button>
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    replaceTarget.current = item.id;
                    replaceRef.current?.click();
                  }}
                  className="rounded-md bg-white/90 p-1.5 text-[#333] hover:bg-white disabled:opacity-60"
                  aria-label="Replace image"
                  title="Replace image"
                >
                  <RefreshCw size={15} />
                </button>
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => remove(item)}
                  className="rounded-md bg-white/90 p-1.5 text-red-700 hover:bg-white disabled:opacity-60"
                  aria-label="Remove image"
                  title="Remove image"
                >
                  <Trash2 size={15} />
                </button>
              </figcaption>
            </figure>
          );
        })}
        {items.length < MAX_IMAGES && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => addRef.current?.click()}
            className="aspect-4/3 flex flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-gray-300 text-sm font-medium text-[#666] hover:border-gray-500 hover:text-[#222] transition-colors disabled:opacity-60"
          >
            <ImagePlus size={22} />
            {items.length ? "Add more" : "Add images"}
          </button>
        )}
      </div>
      <FieldDescription>
        Up to {MAX_IMAGES} JPEG, PNG, WebP or AVIF images, 5 MB each. The starred image replaces the colour
        block on teaching cards; all images appear above the content. With no images, the colour is used.
      </FieldDescription>
    </Field>
  );
};

export default TeachingImagesField;
