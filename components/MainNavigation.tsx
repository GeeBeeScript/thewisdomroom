"use client";

import MainNavSearch from "./MainNavSearch";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import MainNavMenu from "./MainNavMenu";
import Link from "next/link";
import { UserAuth } from "@/app/context/auth-context";
import { paths } from "@/app/paths";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";

const MainNavigation = () => {
  const [menuIsOpen, setMenuIsOpen] = useState<boolean>(false);
  const { user, isLoading, verifyUserStatus } = UserAuth()

  const t = useTranslations("IndexNavigation")

  const onCloseMenu = () => {
    setMenuIsOpen(false);
  };

  const onOpenMenu = () => {
    setMenuIsOpen(true);
  };

  useEffect(() => {
    verifyUserStatus()
  }, [user, isLoading])

  return (
    <nav className="w-full px-2 py-2  h-[20%] border-b border-b-gray-300">
      <ul className="sm:max-w-[80%] md:max-w-[90%] lg:max-2xl:max-w-[80%] m-auto flex justify-between items-center ">
        <li className="sm:max-2xl:hidden mr-3" onClick={onOpenMenu}>
          <Menu />
        </li>
        <li className="flex items-center gap-1.5 sm:gap-3">
          <p className="font-bold text-[1.2rem] font-fraunces">The Wisdom Room</p>
          <LanguageSwitcher />
        </li>

        <li className="hidden md:flex justify-between items-center gap-4 mx-4">
          <p className="hover:text-gray-400 transition-all duration-75 ease-in">
            <Link href={paths.main.videos()}>{t('videos')}</Link>
          </p>
          <p className="hover:text-gray-400 transition-all duration-75 ease-in">
            <Link href={paths.main.questions()}>{t('questions')}</Link>
          </p>
          <p className="hover:text-gray-400 transition-all duration-75 ease-in">
            <Link href={paths.main.askAQuestion()}>{t('chats')}</Link>
          </p>
          <p className="hover:text-gray-400 transition-all duration-75 ease-in">
            <Link href={paths.main.viewTeachings()}>{t('inspiredTeachings')}</Link>
          </p>
        </li>

        <li>
          <MainNavSearch />
        </li>
      </ul>
      <MainNavMenu isOpen={menuIsOpen} onClose={onCloseMenu} />
    </nav>
  );
};

export default MainNavigation;
