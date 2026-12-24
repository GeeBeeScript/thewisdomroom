import IndexNavigation from "@/components/IndexNavigation";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import AboutUsContent from "../[components]/AboutUsContent";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { paths } from "@/app/paths";
import { staticPageMetadata } from "@/lib/seo-pages";

export const generateMetadata = staticPageMetadata(paths.main.aboutUsPage(), "FooterComp", "aboutUs");

const AboutUsPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  setRequestLocale((await params).locale);
  const t = await getTranslations("AboutUsPage")
  return (
    <>
      <IndexNavigation />
      <div className="flex-1 max-w-290 max-2xl:px-5 mx-auto w-full flex flex-col gap-5 items-center font-manrope">
        <div className="w-full max-w-4xl flex flex-col gap-6 mt-8 mb-5">
          <h1 className="w-full text-center text-3xl sm:text-4xl font-bold font-fraunces">
            TheWisdomRoom
          </h1>
          <div className="bg-gray-200/40 rounded-xl px-5 py-6 sm:px-8 sm:py-8 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            <Image
              src="/icon.png"
              width="100"
              height="100"
              alt="TheWisdomroom logo"
              className="shrink-0 rounded-lg shadow-sm"
            />
            <div className="leading-8 text-[#444]">
             <AboutUsContent />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 w-full mb-6">
          <h2 className="font-bold font-hanken text-2xl w-full text-center">{t('links')}</h2>
          <div className="w-full my-4 flex flex-col sm:flex-row sm:flex-wrap justify-center items-center gap-5 sm:gap-4 [&>a]:transition-opacity [&>a:hover]:opacity-80">
            <Link
              href="https://youtube.com/@thewisdomroom?si=E9f7si1zQbI1P0El"
              className="flex justify-center items-center gap-2 px-4 rounded-[2rem] font-bold bg-red-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/ytsvg.svg"
                width={45}
                height={45}
                alt="YouTube svg"
              />
              <div className="text-[#ff0000]">@TheWisdomRoom</div>
            </Link>

            <Link
              href="https://web.facebook.com/Thewisdomroomtv/videos/158231059711080?_rdc=1&_rdr#"
              className="flex justify-center items-center gap-2 px-4 rounded-[2rem] font-bold bg-blue-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/fbsvg.svg"
                width={45}
                height={45}
                alt="facebook svg"
              />
              <div className="text-[#1877F2]">The Wisdom Room</div>
            </Link>

            <Link
              href="https://www.instagram.com/the_wisdom_room_tv?igsh=MTM4cmU4MHByYzV5MQ=="
              className="flex justify-center items-center gap-2 px-4 py-1 rounded-[2rem] font-bold bg-purple-400"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/igsvg.svg"
                width={40}
                height={40}
                alt="Instagram svg"
              />
              <div className="text-[#962fbf]">
                the_wisdom_room_tv
              </div>
            </Link>

            <Link
              href="https://x.com/God2Evolution?s=20"
              className="flex justify-center items-center gap-2 px-4 rounded-[2rem] font-bold bg-gray-400"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src="/xsvg.svg" width={45} height={45} alt="X svg" />
              <div className="text-black">@God2Evolution</div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUsPage;
