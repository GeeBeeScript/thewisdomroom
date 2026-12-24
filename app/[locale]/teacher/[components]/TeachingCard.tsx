"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  Clock,
  ExternalLink,
  Eye,
  MoreHorizontalIcon,
  Pencil,
  StickyNote,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { deleteTeaching, getMissingLanguages, publishTeaching } from "@/actions/teaching-actions";
import { runTranslations } from "@/lib/run-translations";
import { paths } from "@/app/paths";
import { TeachingRecord } from "./DisplayTeachings";
import { PriorityChip, formatDate } from "./TeacherUi";
import TeachingCover from "@/components/TeachingCover";

const TeachingCard = ({
  teaching,
  onDeleted,
}: {
  teaching: TeachingRecord;
  onDeleted: (id: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const {
    id,
    title,
    description,
    bannerColour,
    image,
    priority,
    priorityRank,
    updatedAt,
    comment,
    isTranslated,
    transactionGroupId,
    featuredRank,
  } = teaching;
  const [published, setPublished] = useState(isTranslated);
  const [finishing, setFinishing] = useState(false);

  const finishTranslations = async () => {
    setFinishing(true);
    try {
      const missing = await getMissingLanguages(id);
      const failed = await runTranslations(id, missing, () => {});
      if (failed.length) throw new Error("Translations failed");
      await publishTeaching(id);
      setPublished(true);
      toast.success("Teaching published");
    } catch {
      toast.error("Some translations failed", { description: "Try again in a moment." });
    } finally {
      setFinishing(false);
    }
  };

  const deleteTeachingHandler = async () => {
    toast.promise(
      async () => {
        await deleteTeaching(id);
        onDeleted(id);
      },
      {
        loading: "Deleting...",
        success: () => "Item has been deleted",
        error: "Error",
      },
    );
  };

  return (
    <>
      <article className="group bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col transition-shadow hover:shadow-md">
        <Link
          href={paths.teacher.viewTeachingPage(id)}
          className={`relative block ${image ? "h-28" : "h-16"}`}
          aria-label={`View ${title}`}
        >
          <TeachingCover
            image={image}
            bannerColour={bannerColour}
            sizes="(max-width: 768px) 100vw, 400px"
            className="absolute inset-0"
          />
          <PriorityChip
            priority={priority}
            priorityRank={priorityRank}
            className="absolute left-4 bottom-0 translate-y-1/2 shadow-sm"
          />
          {featuredRank && (
            <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-[#333] shadow-sm">
              Homepage · slot {featuredRank}
            </span>
          )}
        </Link>

        <div className="flex-1 px-5 pt-6 pb-4 flex flex-col gap-2">
          <Link
            href={paths.teacher.viewTeachingPage(id)}
            className="font-hanken font-bold text-[1.05rem] leading-snug text-[#222] line-clamp-2 group-hover:underline underline-offset-4"
          >
            {title}
          </Link>
          <p className="text-sm text-[#666] line-clamp-2">{description}</p>
          {!published && (
            <div className="flex items-center justify-between gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
              <span>Translations incomplete. Not public yet.</span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-7"
                disabled={finishing}
                onClick={finishTranslations}
              >
                {finishing ? "Translating…" : "Finish"}
              </Button>
            </div>
          )}
          <div className="mt-auto pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#888]">
            <span className="flex items-center gap-1">
              <Clock size={13} />
              {formatDate(updatedAt)}
            </span>
            {comment?.trim() && (
              <span className="flex items-center gap-1" title={comment}>
                <StickyNote size={13} />
                Has note
              </span>
            )}
          </div>
        </div>

        <div className="border-t border-gray-100 px-5 py-3 flex items-center gap-2">
          <Button asChild size="sm" className="flex-1">
            <Link href={paths.teacher.editPage(id)}>
              <Pencil />
              <span>Edit</span>
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="flex-1">
            <Link href={paths.teacher.viewTeachingPage(id)}>
              <Eye />
              <span>View</span>
            </Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="size-8 cursor-pointer">
                <MoreHorizontalIcon />
                <span className="sr-only">More actions</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {published && transactionGroupId && (
                <>
                  <DropdownMenuItem asChild>
                    <Link href={paths.main.viewTeaching(transactionGroupId)} className="cursor-pointer">
                      <ExternalLink />
                      Open public page
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem
                variant="destructive"
                className="cursor-pointer"
                onSelect={(e) => {
                  e.preventDefault();
                  setOpen(true);
                }}
              >
                <Trash2 />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </article>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete “{title}”?</AlertDialogTitle>
            <AlertDialogDescription>
              It will be permanently removed from the database, along with all of its translations and images.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Go Back</AlertDialogCancel>
            <AlertDialogAction
              onClick={deleteTeachingHandler}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default TeachingCard;
