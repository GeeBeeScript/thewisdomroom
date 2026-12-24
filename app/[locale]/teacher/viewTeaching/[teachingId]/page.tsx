"use client";

import { use, useState, useEffect } from "react";

import { getTeacherTeaching } from "@/actions/teaching-actions";
import MainFooter from "@/app/[locale]/main/[components]/MainFooter";
import TeacherNavigation from "@/components/TeacherNavigation";
import CommentSection from "@/app/[locale]/main/[components]/CommentSection";
import { TeachingItemPageLoader } from "@/app/[locale]/main/[components]/LoadingComp";
import { Button } from "@/components/ui/button";
import { paths } from "@/app/paths";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Pencil, StickyNote } from "lucide-react";
import { PriorityChip, formatDate } from "../../[components]/TeacherUi";
import TeachingGallery from "@/components/TeachingGallery";

type particularTeachingItem = NonNullable<Awaited<ReturnType<typeof getTeacherTeaching>>>;

interface viewTeachingPageProps {
  params: Promise<{
    tag: string;
    teachingId: string;
  }>;
}

const ViewTeachingPage = ({ params }: viewTeachingPageProps) => {
  const { teachingId } = use(params);

  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [teachingItems, setTeachingItems] =
    useState<particularTeachingItem | null>(null);

  useEffect(() => {
    const getField = async () => {
      setLoading(true);
      const particularTeaching = await getTeacherTeaching(teachingId);
      setLoading(false);

      if (!particularTeaching) {
        setError(true);
        return;
      }
      setTeachingItems(particularTeaching);
    };

    getField();
  }, [teachingId]);

  return (
    <main className="min-h-screen flex flex-col font-manrope">
      <TeacherNavigation />
      <div className="w-full max-w-290 mx-auto px-4 sm:px-6 pt-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={paths.teacher.teacherPage()}
          className="flex items-center gap-1.5 text-sm font-semibold text-[#666] hover:text-[#222] transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Dashboard</span>
        </Link>
        {teachingItems && (
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <Link href={paths.main.viewTeaching(teachingItems.transactionGroupId ?? teachingItems.id)}>
                <ExternalLink />
                <span>Public page</span>
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link href={paths.teacher.editPage(teachingItems.id)}>
                <Pencil />
                <span>Edit</span>
              </Link>
            </Button>
          </div>
        )}
      </div>

      {error && !loading && (
        <div className="flex-1 w-full flex justify-center items-center py-20">
          <p className="font-hanken font-bold text-lg text-[#333]">Item does not exist</p>
        </div>
      )}
      {!error && loading && (
        <div className="flex-1 w-full max-w-3xl mx-auto">
          <TeachingItemPageLoader />
        </div>
      )}
      {!error && !loading && teachingItems && (
        <article className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div
            className="h-2 w-16 rounded-full mb-6"
            style={{ backgroundColor: teachingItems.bannerColour || "pink" }}
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-xs text-[#777]">
            <PriorityChip
              priority={teachingItems.priority}
              priorityRank={teachingItems.priorityRank}
            />
            <span>Updated {formatDate(teachingItems.updatedAt)}</span>
            <span>Created {formatDate(teachingItems.createdAt)}</span>
          </div>
          <h1 className="font-hanken text-3xl sm:text-4xl font-extrabold tracking-tight text-balance text-[#222]">
            {teachingItems.title}
          </h1>
          <blockquote className="mt-5 border-l-2 border-gray-400 pl-5 italic text-[#555]">
            {teachingItems.description}
          </blockquote>

          {teachingItems.images.length > 0 && (
            <div className="mt-8">
              <TeachingGallery images={teachingItems.images} cover={teachingItems.image} title={teachingItems.title} />
            </div>
          )}

          {teachingItems.comment?.trim() && (
            <aside className="mt-8 rounded-lg bg-gray-200/40 border border-gray-200 px-5 py-4">
              <p className="flex items-center gap-1.5 font-chivo text-xs font-bold uppercase tracking-wider text-[#777] mb-1.5">
                <StickyNote size={13} />
                Your private note
              </p>
              <p className="text-sm text-[#444] whitespace-pre-wrap">{teachingItems.comment}</p>
            </aside>
          )}

          <div className="mt-8 pt-8 border-t border-gray-300">
            <p className="leading-8 text-[#222] whitespace-pre-wrap">
              {teachingItems.mainContent}
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <CommentSection teachingId={teachingId} />
          </div>
        </article>
      )}
      <MainFooter />
    </main>
  );
};

export default ViewTeachingPage;
