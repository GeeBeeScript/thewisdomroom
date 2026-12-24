"use client"

import { useEffect, useState } from "react"
import MainNavMenu from "./MainNavMenu"
import { LayoutDashboard, Menu, Search } from "lucide-react"
import { Button } from "./ui/button";
import Link from "next/link";
import Image from "next/image";
import { UserAuth } from "@/app/context/auth-context"
import { paths } from "@/app/paths";
import SearchPage from "@/app/[locale]/main/[components]/SearchPage";
import { useRouter } from "next/navigation";

const TeacherNavigation = () => {
    const [menuIsOpen, setMenuIsOpen] = useState<boolean>(false)
    const { user, isLoading, verifyUserStatus, logOut } = UserAuth()
    const router = useRouter()

    const logUserOut = async () => {
        await logOut()
        router.push(paths.loginPage())
    }
    const [searchIsOpen, setSearchIsOpen] = useState<boolean>(false);

 
  const onCloseSearch = () => {
    setSearchIsOpen(false);
  };

    const onCloseMenu = () => {
        setMenuIsOpen(false)
    }

    const onOpenMenu = () => {
        setMenuIsOpen(true)
    }

    const onOpenSearch = () => {
    setSearchIsOpen(true);
  };

    useEffect(() => {
        verifyUserStatus()
    }, [user, isLoading])

  return (
    <nav className="w-[90%] max-sm:w-[95%] mx-auto lg:w-[85%] px-2 py-2  h-[20%] border-b border-b-gray-300 shadow-[-1px_3px_4px_-4px_rgba(0,0,0,0.19)]">
      <ul className="max-w-full m-auto flex justify-between items-center ">
        <li>
          <div className="flex justify-between items-center max-[400px]:gap-1.5 gap-3">
            <div className="max-[340px]:hidden shrink-0">
              <Image
                src="/icon.png"
                width={50}
                height={50}
                alt="The Wisdom room logo"
                className="h-9 w-auto"
              />
            </div>
            <div className="bg-black/80 w-[0.1rem] h-6 max-[340px]:hidden"></div>
            <Link
              href={paths.homePage()}
              className="font-bold max-[400px]:text-[1rem] text-[1.2rem] font-fraunces whitespace-nowrap"
            >
              TheWisdomRoom
            </Link>
          </div>
        </li>

        <li className="hidden lg:flex justify-between items-center gap-5 mx-4 whitespace-nowrap font-fira">
          <p className="hover:text-gray-400 transition-all duration-75 ease-in">
            <Link href={paths.main.viewTeachings()}>Inspired Teachings</Link>
          </p>
          <p className="hover:text-gray-400 transition-all duration-75 ease-in">
            <Link href={paths.main.videos()}>Videos</Link>
          </p>
          <p className="hover:text-gray-400 transition-all duration-75 ease-in">
            <Link href={paths.main.questions()}>Questions</Link>
          </p>
          <p className="hover:text-gray-400 transition-all duration-75 ease-in">
            <Link href={paths.main.askAQuestion()}>Chat</Link>
          </p>
        </li>

        <li className="max-xl:hidden flex justify-between items-center gap-5 whitespace-nowrap font-fira">
          <div className="flex gap-2">
            <Button asChild variant="link" className="cursor-pointer">
              <Link href={paths.main.aboutUsPage()}>
                About us
              </Link>
            </Button>
            <Button
              asChild
              className="cursor-pointer px-4"
            >
              <Link href={paths.teacher.teacherPage()}>
                <LayoutDashboard />
                Dashboard
              </Link>
            </Button>
            {user && (
              <Button variant="outline" className="cursor-pointer" onClick={logUserOut}>
                Log Out
              </Button>
            )}
          </div>
          <button
            type="button"
            aria-label="Search"
            onClick={onOpenSearch}
            className="cursor-pointer p-1 rounded-md hover:bg-gray-100 transition-colors"
          >
            <Search className="max-sm:size-6" />
          </button>
        </li>
        <li className="xl:hidden shrink-0 flex justify-center items-center gap-2 min-[400px]:gap-4 sm:gap-6">
          <Link
            href={paths.teacher.teacherPage()}
            aria-label="Dashboard"
            className="p-1 rounded-md hover:bg-gray-100 transition-colors"
          >
            <LayoutDashboard className="size-6" />
          </Link>
          <button
            type="button"
            aria-label="Search"
            onClick={onOpenSearch}
            className="cursor-pointer p-1 rounded-md hover:bg-gray-100 transition-colors"
          >
            <Search className="max-sm:size-6" />
          </button>
          <button
            type="button"
            aria-label="Menu"
            onClick={onOpenMenu}
            className="cursor-pointer p-1 rounded-md hover:bg-gray-100 transition-colors"
          >
            <Menu className="size-6" />
          </button>
        </li>
      </ul>
      <SearchPage isOpen={searchIsOpen} onClose={onCloseSearch} />
      <MainNavMenu isOpen={menuIsOpen} onClose={onCloseMenu} />
    </nav>
  )
}

export default TeacherNavigation