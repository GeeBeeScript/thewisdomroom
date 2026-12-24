"use client";

import { ChevronDown, ChevronUp, MoveRight } from "lucide-react";
import MainTeachingItem from "./MainTeachingItem";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { paths } from "@/app/paths";
import { useTranslations } from "next-intl";

interface particularTeachingItem {
  id: string;
  transactionGroupId: string | null;
  slug: string | null;
  title: string;
  image: string | null;
  description: string;
  mainContent: string;
  bannerColour: string | null;
}

const MainTeachingsList = ({ teachings }: { teachings: particularTeachingItem[] }) => {
  const [listExpanded, setListExpanded] = useState<boolean>(false)

  const t = useTranslations("QuestionsComp")
  const tViewTeachingPage = useTranslations("ViewTeachingPage")

  return (
    <section className="w-full font-manrope bg-gray-100 mb-4">
      {/* Header */}
      <div className="w-full">
        <Link
          href={paths.main.viewTeachings()}
          className="flex justify-between items-center px-5 py-3 my-3"
        >
          <p className="font-bold text-[#222] text-xl font-hanken">{t('title')}</p>
          <MoveRight />
        </Link>
      </div>

      {/* Scroll wrapper */}
      <div className={`w-full overflow-x-auto md:relative md:overflow-visible ${!listExpanded && "md:h-250 md:overflow-y-clip"}`}>
        {/* Inner content */}
        <div
          className="
            flex gap-4 px-5 pb-6
            snap-x snap-mandatory
            md:grid md:grid-cols-3 md:gap-6
          "
        >
          {teachings.length === 0 && (
            <div className="flex-1 w-full h-full relative snap-start flex justify-center items-center">
              <p className="flex items-center gap-2 font-bold">
                {tViewTeachingPage('itemDoesNotExist')}
              </p>
            </div>
          )}
          {teachings.map((item) => (
              <MainTeachingItem
                key={item.id}
                id={item.transactionGroupId ?? item.id}
                slug={item.slug}
                title={item.title}
                description={item.description}
                mainContent={item.mainContent}
                bannerColour={item.bannerColour}
                image={item.image}
              />
            ))}
            
        </div>
        {!listExpanded && (
          <div onClick={() => setListExpanded(true)} className="absolute bottom-0 z-10 w-full place-self-center bg-white hidden md:flex justify-center items-center border-gray-400 border py-5 my-3 mx-2 shadow-2xl rounded-lg hover:bg-white/80 transition-all duration-100 ease-in cursor-pointer">
            <ChevronDown size={20} />
        </div>
        )}
        {listExpanded && (
          <div onClick={() => setListExpanded(false)} className="hidden md:flex justify-center items-center border-gray-400 border py-5 my-3 mx-2 shadow-lg rounded-lg hover:bg-gray-200 transition-all duration-100 ease-in cursor-pointer">
              <ChevronUp size={20}/>
          </div>
        )}
      </div>
    </section>
  );
};

export default MainTeachingsList;
