"use client";

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search, SquareArrowOutUpRightIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";
import TeachingCover from "@/components/TeachingCover";
import { UserAuth } from "@/app/context/auth-context";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import { getTeachingsTitleandDesc } from "@/actions/teaching-actions";
import { paths } from "@/app/paths";
import { useTranslations } from "next-intl";

interface SearchPageProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchStoreItems {
  id: string;
  transactionGroupId: string | null;
  slug: string | null;
  title: string;
  description: string;
  bannerColour: string | null;
  image: string | null;
}

const SearchPage = ({ isOpen, onClose }: SearchPageProps) => {
  const [searchStore, setSearchStore] = useState<SearchStoreItems[] | null>(null)
  const [searchInput, setSearchInput] = useState<string>("")
  const [searchOutput, setSearchOutput] = useState<SearchStoreItems[] | null>(null)

  const t = useTranslations("TeachingSearchComp")
  
  useEffect(() => {
  if (isOpen) {
    document.body.classList.add("overflow-hidden");
  } else {
    document.body.classList.remove("overflow-hidden");
  }

  return () => document.body.classList.remove("overflow-hidden");
}, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return
    const searchTeaching = async () => {
      const searchFields = await getTeachingsTitleandDesc()
      setSearchStore(searchFields)
    }
    searchTeaching()
  }, [isOpen])

  const onSearch = (text: string) => {
    const query = text.toLowerCase()
    const filteredSearch = searchStore?.filter((item) => (
      item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)
    ))

    if (!filteredSearch) return

    setSearchOutput(filteredSearch)
  }

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e?.currentTarget?.value)

    onSearch(e?.currentTarget?.value)
  }


    if (!isOpen) return null;

  return (
    // Full viewport overlay with dark semi-transparent bg
    <div
      className={cn(
        "fixed inset-0 z-50 bg-black/70 transition-opacity font-fira",
        "backdrop-blur-sm font-manrope",
      )}
      onClick={onClose}
      aria-hidden="true"
    >
      {/* White menu container - 40% width on mobile, full height */}
      <div
        className={cn(
          "fixed top-0 left-0 h-full w-full",
          "bg-transparent flex flex-col",
          "animate-in slide-in-from-top-3 duration-100",
        )}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking menu
        role="dialog"
        aria-modal="true"
        aria-label="Main navigation menu"
      >
        {/* Header Section */}
        <form onSubmit={(e) => e.preventDefault()} className="gap-5 py-4 border-b w-full bg-white">
          <div className="w-full flex items-center gap-4 max-w-290 mx-auto px-2">
            <div className="cursor-pointer" onClick={onClose}>
              <ArrowLeft className="text-gray-500 size-6" />
            </div>
            <div className="flex-1">
              <input
                onChange={onInputChange}
                value={searchInput}
                type="text"
                placeholder={t('searchForTeaching')}
                className="w-full px-2 py-2 bg-gray-50 outline-0 border-0 ring-0"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close menu"
              className="px-2 py-2 rounded-md bg-text-gray"
            >
              <Search className="size-6 text-gray-500 " />
            </Button>
          </div>
        </form>

        {/* Scrollable Content Section */}
        <div className="flex-1 overflow-y-auto py-4 px-6">
          <div className="flex flex-col space-y-3 max-w-290 mx-auto">
            {!searchInput && (
              <div className="w-full text-center text-zinc py-5 max-sm:text-lg text-2xl font-bold">
                {t('typeToSearch')}
              </div>
            )}
            
            {searchInput && searchOutput?.map((item) => (
              <Link
                key={item.id}
                href={paths.main.viewTeaching(item.transactionGroupId ?? item.id, item.slug)}
                className={cn(
                  "flex justify-between gap-4 items-center py-3 px-4 rounded-lg bg-white",
                  "text-gray-700 hover:bg-gray-50 hover:text-gray-900",
                  "transition-colors font-medium",
                  "focus:outline-none focus:bg-gray-100 focus:ring-2 focus:ring-blue-500",
                )}
                onClick={onClose}
              >
                <div className="flex gap-4 items-center">
                    <TeachingCover image={item.image} bannerColour={item.bannerColour} fallback="green" sizes="28px" className="w-7 h-7 shrink-0 rounded-sm" />
                    <div className="flex flex-col space-y-1">
                        <div className="font-bold">{item.title}</div>
                        <div>{item.description}</div>
                    </div>
                </div>
              
                <Button asChild size="icon" className="px-2 py-2 rounded-md bg-gray-300/20">
                  <span>
                    <SquareArrowOutUpRightIcon className="size-6 text-gray-500"/>
                  </span>
                </Button>
                {/* {item.label} */}
              </Link>
            ))}
            {searchInput && !searchOutput?.[0] && (
              <div className="w-full text-center text-zinc py-5 max-sm:text-lg text-2xl font-bold">{t('noTeachingsMatchSearch')}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
