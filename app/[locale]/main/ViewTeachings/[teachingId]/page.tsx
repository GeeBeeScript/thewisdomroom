"use client";

import { use, useState, useEffect } from "react";

import { getTeaching } from "@/actions/teaching-actions";
import { Separator } from "@/components/ui/separator";
import IndexNavigation from "@/components/IndexNavigation";
import CommentSection from "../../[components]/CommentSection";
import { TeachingItemPageLoader } from "../../[components]/LoadingComp";
import GoHomeSection from "../(components)/GoHomeSection";
import { useTranslations } from "next-intl";
import TeachingGallery from "@/components/TeachingGallery";

interface particularTeachingItem {
  id: string;
  title: string;
  image: string | null;
  images: string[];
  bannerColour: string | null;
  description: string;
  mainContent: string;
  comment?: string;
  teacherId: string | null;
  teacherName: string | null;
  createdAt: Date;
  updatedAt: Date;
}

interface viewTeachingPageProps {
  params: Promise<{
    tag: string;
    teachingId: string;
  }>;
}

const ViewTeachingPage = ({ params }: viewTeachingPageProps) => {
  const { tag, teachingId } = use(params);

  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [teachingItems, setTeachingItems] =
    useState<particularTeachingItem | null>(null);

  const t = useTranslations('ViewTeachingPage')

  useEffect(() => {
    const getField = async () => {
      setLoading(true);
      const particularTeaching = await getTeaching(teachingId);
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
    <>
      <IndexNavigation />
      <main className="min-h-screen flex flex-col items-center gap-6 sm:gap-8 font-chivo">
        <GoHomeSection />
        {error && !loading && (
          <div className="flex-1 w-full h-full flex justify-center items-center">
            <p className="flex items-center gap-2 font-bold">
              {t('itemDoesNotExist')}
            </p>
          </div>
        )}
        {!error && loading && <div className="w-full max-w-3xl mx-auto"><TeachingItemPageLoader /></div>}
        {!error && !loading && (
          <section className="relative flex-1 w-full max-w-3xl mx-auto flex flex-col items-center px-5 sm:px-6 pb-4 sm:my-2">
            <div className="w-full flex flex-col items-start">
              <h1 className="scroll-m-20 text-3xl sm:text-4xl font-extrabold tracking-tight text-balance text-[#222]">
                {teachingItems?.title}
              </h1>
              <div className="mt-3 mb-6">
                <h2>
                  <blockquote className="mt-4 border-l-2 border-gray-400 pl-5 italic text-[#555]">
                    {teachingItems?.description}
                  </blockquote>
                </h2>
              </div>
              <Separator className="bg-[#999]" />
            </div>

            {teachingItems?.images.length ? (
              <div className="mt-8 w-full">
                <TeachingGallery images={teachingItems.images} cover={teachingItems.image} title={teachingItems.title} />
              </div>
            ) : null}

            <div className="mt-8 w-full flex flex-col items-start mb-5">
              <p className="leading-8 not-first:mt-6 text-[#222] whitespace-pre-wrap">
                {teachingItems?.mainContent}
              </p>
            </div>

            <Separator className="bg-[#bebebe]" />

            <div className="w-full mt-10 mb-5 flex flex-col justify-start items-start gap-5">
              <div className="w-full">
                <CommentSection teachingId={teachingId} />
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
};

export default ViewTeachingPage;
