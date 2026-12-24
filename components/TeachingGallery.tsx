"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { imageUrl } from "@/lib/teaching-images";

interface TeachingGalleryProps {
  images?: string[] | null;
  cover?: string | null;
  title: string;
}

const TeachingGallery = ({ images, cover, title }: TeachingGalleryProps) => {
  const [open, setOpen] = useState<number | null>(null);
  const t = useTranslations("ViewTeachingPage");
  if (!images?.length || !process.env.NEXT_PUBLIC_R2_PUBLIC_URL) return null;

  const first = cover && images.includes(cover) ? cover : images[0];
  const ordered = [first, ...images.filter((key) => key !== first)];
  const [main, ...rest] = ordered;
  const step = (by: number) =>
    setOpen((index) => (index === null ? index : (index + by + ordered.length) % ordered.length));

  const thumb = (key: string, index: number, className: string, sizes: string) => (
    <button
      key={key}
      type="button"
      onClick={() => setOpen(index)}
      className={`relative overflow-hidden rounded-lg bg-gray-200 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 ${className}`}
      aria-label={t("viewImage", { number: index + 1, total: ordered.length })}
    >
      <Image
        src={imageUrl(key)}
        alt={title}
        fill
        sizes={sizes}
        priority={index === 0}
        className="object-cover transition-transform duration-300 hover:scale-[1.02]"
      />
    </button>
  );

  return (
    <div className="w-full flex flex-col gap-3">
      {thumb(main, 0, "w-full aspect-video", "(max-width: 768px) 100vw, 768px")}
      {rest.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {rest.map((key, i) => thumb(key, i + 1, "aspect-4/3", "(max-width: 640px) 50vw, 256px"))}
        </div>
      )}

      <Dialog.Root open={open !== null} onOpenChange={(value) => !value && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85" />
          <Dialog.Content
            dir="ltr"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-10 focus:outline-none"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
          >
            <Dialog.Title className="sr-only">{title}</Dialog.Title>
            <Dialog.Description className="sr-only">
              {open !== null ? `${open + 1} / ${ordered.length}` : ""}
            </Dialog.Description>
            {open !== null && (
              <div className="relative w-full h-full">
                <Image src={imageUrl(ordered[open])} alt={title} fill sizes="100vw" className="object-contain" />
              </div>
            )}
            <Dialog.Close className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/30" aria-label={t("closeImage")}>
              <X size={20} />
            </Dialog.Close>
            {ordered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white hover:bg-white/30"
                  aria-label={t("previousImage")}
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white hover:bg-white/30"
                  aria-label={t("nextImage")}
                >
                  <ChevronRight size={24} />
                </button>
                <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80">
                  {open !== null ? open + 1 : 0} / {ordered.length}
                </p>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

export default TeachingGallery;
