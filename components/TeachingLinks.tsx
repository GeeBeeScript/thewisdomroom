import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { paths } from "@/app/paths";

export interface TeachingLinkCard {
  groupId: string;
  slug: string | null;
  title: string;
  description: string;
  excerpt: string;
}

interface TeachingLinksProps {
  kind: "previous" | "next";
  items: TeachingLinkCard[];
}

const TeachingLinks = async ({ kind, items }: TeachingLinksProps) => {
  if (!items.length) return null;
  const t = await getTranslations("TeachingLinks");
  const label = kind === "previous" ? t("previousPart") : t("nextPart");

  return (
    <nav
      aria-label={label}
      data-teaching-links={kind}
      className={`w-full grid grid-cols-1 gap-3 ${items.length > 1 ? "md:grid-cols-2" : ""}`}
    >
      {items.map((item) => (
        <div key={item.groupId} className="bg-gray-200/40 rounded-lg px-5 py-3 flex font-manrope">
          <Link
            href={paths.main.viewTeaching(item.groupId, item.slug)}
            className="flex flex-col justify-between items-start gap-2 w-full"
          >
            <div className="bg-gray-400 font-bold font-chivo px-3 py-1 text-[#333] tracking-wider">{label}</div>
            <div className="w-full">
              <h2 className="font-bold text-[#444] text-[1.2rem]">{item.title}</h2>
              {item.description ? (
                <p className="px-2 my-2 text-[#444] text-sm italic border-s border-gray-500 line-clamp-2">
                  {item.description}
                </p>
              ) : null}
              <div className="relative text-sm text-[#444]">
                <div className="line-clamp-2">{item.excerpt}</div>
                <div className="font-bold absolute end-0 bottom-0 bg-gray-200/60 px-3 hover:text-gray-700 hover:bg-gray-400 transition-all duration-75 ease-in">
                  {t("readMore")}
                </div>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </nav>
  );
};

export default TeachingLinks;
