"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { X } from "lucide-react";
import { cn } from "@/lib/utils"; // Ensure you have cn utility (standard in shadcn)
import { UserAuth } from "@/app/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { paths } from "@/app/paths";
import { useTranslations } from "next-intl";

interface MainNavMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MainNavMenu = ({ isOpen, onClose }: MainNavMenuProps) => {
  const { logOut, user } = UserAuth();
  const router = useRouter();
  const t = useTranslations("IndexNavigation")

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

  if (!isOpen) return null;

  const logUserOut = async () => {
    onClose();
    await logOut();
    localStorage.removeItem("adminStatus");
    router.push(paths.loginPage());
  };

  return (
    // Full viewport overlay with dark semi-transparent bg
    <div
      className={cn(
        "fixed inset-0 z-50 bg-black/70 transition-opacity font-fira",
        "backdrop-blur-sm",
        "lg:hidden", // Only show overlay on mobile; desktop handled differently
      )}
      onClick={onClose}
    >
      {/* White menu container - 40% width on mobile, full height */}
      <div
        className={cn(
          "fixed top-0 left-0 h-full max-sm:w-[90vw] w-[40vw] min-w-[200px]",
          "bg-white shadow-2xl flex flex-col",
          "animate-in slide-in-from-left-5 duration-300",
          "border-r border-gray-200",
        )}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking menu
        role="dialog"
        aria-modal="true"
        aria-label="Main navigation menu"
      >
        {/* Header Section */}
        <div className="flex items-center justify-start gap-5 p-6 border-b border-gray-200">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-full hover:bg-gray-100"
          >
            <X className="size-7 text-gray-700" />
          </Button>
          <h1 className="text-xl font-bold font-fraunces text-gray-800 tracking-tight">
            TheWisdomRoom
          </h1>
        </div>

        {/* Scrollable Content Section */}
        <div className="flex-1 overflow-y-auto py-4 px-6">
          <p className="text-sm font-medium text-gray-500 mb-3 pl-1">{t('goTo')}</p>
          <nav className="flex flex-col space-y-1">
            {[
              { href: paths.main.viewTeachings(), label: t('inspiredTeachings') },
              { href: paths.main.videos(), label: t('videos') },
              { href: paths.main.questions(), label: t('questions') },
              { href: paths.main.askAQuestion(), label: t('chats') },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center py-3 px-4 rounded-lg text-[1.1rem]",
                  "text-gray-700 hover:bg-gray-50 hover:text-gray-900",
                  "transition-colors font-medium",
                  "focus:outline-none focus:bg-gray-100 focus:ring-2 focus:ring-blue-500",
                )}
                onClick={onClose}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <Link
            href={paths.main.aboutUsPage()}
            onClick={onClose}
            className="mx-6 my-5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 flex justify-start items-center py-3 px-4 rounded-lg text-[1.1rem]"
          >
           {t('aboutUs')}
          </Link>
        </div>

        {/* Footer Section - Sticks to bottom */}
        <div className="p-6 border-t border-gray-200">
          {user ? (
            <Button
              variant="destructive"
              className="w-full py-6 text-base font-medium"
              onClick={logUserOut}
            >
              {t('logOut')}
            </Button>
          ) : (
            <Button
              asChild
              variant="outline"
              className="bg-black w-full py-6 text-base font-medium text-white hover:bg-zinc-800 hover:text-white"
            >
              <Link href={paths.loginPage()} onClick={onClose}>
                {t('signUp')}
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainNavMenu;
