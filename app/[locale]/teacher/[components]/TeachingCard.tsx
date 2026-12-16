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
import { deleteTeaching } from "@/actions/teaching-actions";
import { paths } from "@/app/paths";
import { TeachingRecord } from "./DisplayTeachings";
import { PriorityChip, formatDate } from "./TeacherUi";

const TeachingCard = ({
  teaching,
  onDeleted,
}: {
  teaching: TeachingRecord;
  onDeleted: (id: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const { id, title, description, bannerColour, priority, priorityRank, updatedAt, comment } =
    teaching;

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
          className="relative block h-16"
          style={{ backgroundColor: bannerColour || "pink" }}
          aria-label={`View ${title}`}
        >
          <PriorityChip
            priority={priority}
            priorityRank={priorityRank}
            className="absolute left-4 bottom-0 translate-y-1/2 shadow-sm"
          />
        </Link>

        <div className="flex-1 px-5 pt-6 pb-4 flex flex-col gap-2">
          <Link
            href={paths.teacher.viewTeachingPage(id)}
            className="font-hanken font-bold text-[1.05rem] leading-snug text-[#222] line-clamp-2 group-hover:underline underline-offset-4"
          >
            {title}
          </Link>
          <p className="text-sm text-[#666] line-clamp-2">{description}</p>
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
              <DropdownMenuItem asChild>
                <Link href={paths.main.viewTeaching(id)} className="cursor-pointer">
                  <ExternalLink />
                  Open public page
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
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
              It will be permanently removed from the database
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
