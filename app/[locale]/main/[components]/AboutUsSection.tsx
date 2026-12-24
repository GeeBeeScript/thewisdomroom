import Image from "next/image";
import Link from "next/link";
import { Link as LocaleLink } from "@/i18n/navigation";
import { MoveRight } from "lucide-react";
import AboutUsContent from "./AboutUsContent";
import { paths } from "@/app/paths";
import { Button } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";

export const SOCIAL_LINKS = [
  { label: "YouTube", href: "https://youtube.com/@thewisdomroom?si=E9f7si1zQbI1P0El", icon: "/ytsvg.svg", size: 30 },
  { label: "Facebook", href: "https://web.facebook.com/Thewisdomroomtv/videos/158231059711080?_rdc=1&_rdr#", icon: "/fbsvg.svg", size: 30 },
  { label: "Instagram", href: "https://www.instagram.com/the_wisdom_room_tv?igsh=MTM4cmU4MHByYzV5MQ==", icon: "/igsvg.svg", size: 26 },
  { label: "X", href: "https://x.com/God2Evolution?s=20", icon: "/xsvg.svg", size: 26 },
];

const AboutUsSection = async () => {
  const t = await getTranslations("HomePage");
  const tFooter = await getTranslations("FooterComp");

  return (
    <section className="w-full px-5 my-6 font-manrope">
      <LocaleLink href={paths.main.aboutUsPage()} className="flex justify-between items-center py-3 mb-3">
        <h2 className="font-bold text-[#222] text-xl font-hanken">{tFooter("aboutUs")}</h2>
        <MoveRight className="rtl:-scale-x-100" />
      </LocaleLink>

      <div className="bg-gray-200/40 rounded-xl px-5 py-6 sm:px-8 sm:py-8 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
        <div className="shrink-0 flex flex-col items-center gap-3">
          <Image
            src="/icon.png"
            width={160}
            height={160}
            alt="TheWisdomRoom logo"
            className="size-28 sm:size-36 object-contain rounded-full bg-white ring-1 ring-gray-300 ring-offset-4"
          />
          <p className="font-bold text-[#333] font-fira">Apostle Abraham</p>
        </div>

        <div className="flex-1 min-w-0 flex flex-col items-center md:items-start gap-4">
          <h3 className="font-fraunces font-bold text-2xl text-[#222]">TheWisdomRoom</h3>
          <p className="text-[#444] leading-7 text-center md:text-start line-clamp-6 md:line-clamp-4">
            <AboutUsContent />
          </p>
          <div className="w-full flex flex-col sm:flex-row items-center sm:justify-between gap-5 pt-1">
            <Button asChild className="px-7">
              <LocaleLink href={paths.main.aboutUsPage()}>{t("readMore")}</LocaleLink>
            </Button>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon, size }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="size-11 flex justify-center items-center rounded-full bg-white shadow-sm ring-1 ring-gray-200 transition-opacity hover:opacity-80"
                >
                  <Image src={icon} width={size} height={size} alt="" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
