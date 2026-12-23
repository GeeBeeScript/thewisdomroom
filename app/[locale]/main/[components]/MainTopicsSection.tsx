"use client";
import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { paths } from "@/app/paths";
import { useTranslations } from "next-intl";
import { Link as LocaleLink } from "@/i18n/navigation";
import type { getFeaturedTeachings } from "@/actions/teaching-actions";

type FeaturedTeaching = Awaited<ReturnType<typeof getFeaturedTeachings>>[number];

const PopularCard = ({
  item,
  hideOnMobile,
  label,
  readMore,
}: {
  item: FeaturedTeaching;
  hideOnMobile: boolean;
  label: string;
  readMore: string;
}) => (
  <div
    className={`${hideOnMobile ? "max-md:hidden " : ""}bg-gray-200/40 rounded-lg px-5 py-3 flex justify-center items-center font-manrope`}
  >
    <LocaleLink
      href={paths.main.viewTeaching(item.groupId)}
      className="flex flex-col justify-between items-start gap-2 w-full"
    >
      <div>
        <div className="bg-gray-400 font-bold font-chivo px-3 py-1 text-[#333] tracking-wider">
          {label}
        </div>
      </div>
      <div className="w-full">
        <h2 className="font-bold text-[#444] text-[1.2rem]">{item.title}</h2>
        <h3 className="px-2 my-2 text-[#444] text-sm italic border-l border-gray-500 line-clamp-2">
          {item.description}
        </h3>
        <div className="relative text-sm text-[#444]">
          <div className="line-clamp-1 md:line-clamp-2">{item.mainContent}</div>
          <div className="font-bold absolute right-0 bottom-0 bg-gray-200/60 px-3 hover:text-gray-700 hover:bg-gray-400 transition-all duration-75 ease-in">
            {readMore}
          </div>
        </div>
      </div>
    </LocaleLink>
  </div>
);

function limitWords(text: string, wordamount: number) {
  return text.split(" ").slice(0, wordamount).join(" ");
}

interface MainTopicsSectionProps {
  featured: FeaturedTeaching[];
}

const MainTopicsSection = ({ featured }: MainTopicsSectionProps) => {
  const word = featured.find((item) => item.rank === 1) ?? null;
  const [mainExpandStatus, setMainExpandStatus] = useState<boolean>(false);
  const [chatNameError, setChatNameError] = useState<boolean>(false);
  const chatRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const t = useTranslations("HomePage")

  const toggleMainExpand = () => {
    setMainExpandStatus((prevState) => !prevState);
  };

  const onSubmitAskChat = () => {
    if (chatRef.current?.value === "") {
      setChatNameError(true);
      return;
    }
    setChatNameError(false);
    router.push(`/main/AskAQuestion?username=${encodeURIComponent(chatRef.current?.value ?? "")}`);
  };

  const onChatNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length == 1) {
      setChatNameError(false);
    }
  };

  return (
    <section className="sm:mt-3 sm:mb-5 px-2">
      <div className="my-2">
        <h1 className="font-bold font-hanken text-[1.2rem] py-2 ml-2">
          {t('majorTopics')}
        </h1>
      </div>
      <div className=" grid grid-cols-1 max-md:gap-4 gap-2 md:grid-cols-2 md:grid-rows-3">
        {word && (
        <div
          className={`${!mainExpandStatus ? "md:row-span-3" : "md:col-span-2 md:row-span-3 mb-5"} md:mr-3 px-5 py-3 bg-white shadow-[2px_2px_3px_1px_rgba(0,0,0,0.49)]`}
        >
          <div className="flex flex-col justify-evenly items-center gap-2 font-manrope text-[#444]">
            <p className="font-bold my-2 py-2 font-chivo text-3xl  border-b border-black/20 text-center">
              {word.title}
            </p>
            <div
              className={`px-2 relative whitespace-pre-line max-md:hidden ${mainExpandStatus ? "" : "line-clamp-20"}`}
            >
              {word.mainContent}
              {mainExpandStatus ? (
                <div
                  className="absolute right-0 bottom-0 font-bold text-[#333] cursor-pointer px-2 shadow-3xl bg-white"
                  onClick={toggleMainExpand}
                >
                  {t('readLess')}
                </div>
              ) : (
                <div
                  className="absolute right-0 bottom-0 font-bold text-[#333] cursor-pointer px-2 shadow-3xl bg-white"
                  onClick={toggleMainExpand}
                >
                  {t('readMore')}
                </div>
              )}
            </div>
            <div
              className={`px-2 relative whitespace-pre-line md:hidden ${mainExpandStatus ? "" : "line-clamp-2"}`}
            >
              {word.mainContent}
              {mainExpandStatus ? (
                <div
                  className="absolute right-0 bottom-0 font-bold text-[#333] cursor-pointer px-2 shadow-3xl bg-white"
                  onClick={toggleMainExpand}
                >
                  {t('readLess')}
                </div>
              ) : (
                <div
                  className="absolute right-0 bottom-0 font-bold text-[#333] cursor-pointer px-2 shadow-3xl bg-white"
                  onClick={toggleMainExpand}
                >
                  {t('readMore')}
                </div>
              )}
            </div>
            <div className="my-3">
              <Button asChild className="px-7">
                <Link href={paths.main.viewTeachings()}>
                  {t('exploreQuestions')}
                </Link>
              </Button>
            </div>
          </div>
        </div>
        )}
        {[2, 3].map((rank) => {
          const item = featured.find((f) => f.rank === rank);
          return item ? (
            <PopularCard
              key={rank}
              item={item}
              hideOnMobile={rank === 2}
              label={t("popular")}
              readMore={t("readMore")}
            />
          ) : null;
        })}
        <div className="max-md:hidden bg-gray-100/90 rounded-lg px-3 sm:px-7 py-3 flex flex-col gap-2 justify-center items-start font-manrope w-full">
          <p className="font-bold text-[1.2rem] text-[#555]">
            {t('curious')}
          </p>
          <div className="w-full">
            <form className="w-full py-2 border-b border-gray-400">
              <input
                type="text"
                placeholder={t('yourName')}
                ref={chatRef}
                onChange={onChatNameChange}
                className="w-[70%] outline-0 border-0 ring-0 py-3 px-2"
              />
              <Button
                onClick={onSubmitAskChat}
                type="button"
                className="w-[30%] cursor-pointer from-primary via-primary/60 to-primary border-0 bg-transparent bg-linear-to-r bg-size-[200%_auto] hover:bg-transparent hover:bg-position-[99%_center]"
              >
                {t('askAway')}
              </Button>
            </form>
            {chatNameError && (
              <div className="py-1 mt-2 mb-3 underline underline-offset-4 text-red-400 text-sm font-bold italic font-fira">
                {t('addAName')}
              </div>
            )}
            <div className="py-1 my-2 underline underline-offset-4 text-[#555]">
              {t('directedToChat')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainTopicsSection;
