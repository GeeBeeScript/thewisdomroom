"use client";

import { useEffect, useState } from "react";
import { getAllTeachings, getTeachingQty } from "@/actions/teaching-actions";
import Link from "next/link";
import ViewTeachingsItem from "./(components)/ViewTeachingsItem";
import IndexNavigation from "@/components/IndexNavigation";
import { Spinner } from "@/components/ui/spinner";
import { ViewTeachingsPageLoader } from "../[components]/LoadingComp";
import { useTranslations } from "next-intl";

interface particularTeachingItem {
  id: string;
  transactionGroupId: string | null;
  title: string;
  image: string | null;
  description: string;
  mainContent: string;
  comment?: string;
  bannerColour: string | null;
  teacherId: string | null;
  teacherName: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const ViewTeachings = () => {
  const [teachings, setTeachings] = useState<
    particularTeachingItem[] | undefined
  >(undefined);
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  const t = useTranslations("ViewTeachingPage")
  const tList = useTranslations("QuestionsComp")

  useEffect(() => {
    const getTeaching = async () => {
      setLoading(true);
      const getTeachings = await getAllTeachings();
      setLoading(false);

      if (!getTeachings) {
        setError(true);
        return;
      }

      setTeachings(getTeachings);
    };

    getTeaching();
  }, []);
  return (
    <>
      <IndexNavigation />
      <section className="w-full flex-1 px-2 py-4 max-w-290 mx-auto font-manrope">
        <div className="px-5 pt-4 pb-2 flex items-baseline gap-3">
          <h1 className="font-bold font-hanken text-2xl text-[#222]">{tList('title')}</h1>
          {!loading && !error && teachings && (
            <span className="text-sm font-semibold text-[#666] bg-gray-100 border border-gray-200 rounded-full px-2.5 py-0.5">
              {teachings.length}
            </span>
          )}
        </div>
        {/* Scroll wrapper */}
        <div className="w-full my-2">
          <div
            className="
            flex flex-col gap-4 px-5 pb-6
            max-sm:w-full max-sm:items-center
            sm:grid sm:grid-cols-3 sm:gap-6 sm:pt-4
          "
          >
            {error && !loading && (
              <div className="w-[90vw] sm:w-[40vw] h-[70vh] flex justify-center items-center">
                <p className="flex items-center gap-2 font-bold">
                  {t('noTeachingsPresent')}
                </p>
              </div>
            )}
            {!error && loading && (
              <ViewTeachingsPageLoader />
            )}
            {!error &&
              !loading &&
              teachings?.map((item) => (
                <ViewTeachingsItem
                  key={item.id}
                  id={item.transactionGroupId ?? item.id}
                  title={item.title}
                  description={item.description}
                  mainContent={item.mainContent}
                  bannerColour={item.bannerColour}
                  image={item.image}
                />
              ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ViewTeachings;
