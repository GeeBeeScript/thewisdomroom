"use client";

import { paths } from "@/app/paths";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";

const AuthNavigation = () => {
  const t = useTranslations("SignUpPage")
  return (
    <nav className="w-full px-2 py-2  h-[20%] border-b border-b-gray-300 font-manrope">
      <ul className="sm:max-2xl:max-w-[80%] m-auto flex justify-between items-center ">
        <li>
          <div className="flex justify-between items-center gap-3">
            <div className="max-[300px]:hidden shrink-0">
              <Image
                src="/icon.png"
                width={50}
                height={50}
                alt="The Wisdom room logo"
                className="h-9 w-auto"
              />
            </div>
            <div className="bg-black/80 w-[0.1rem] h-6"></div>
            <Link
              href={paths.homePage()}
              className="font-bold max-[310px]:text-[1rem] text-[1.2rem] font-fraunces"
            >
              TheWisdomRoom
            </Link>
          </div>
        </li>

        <li className="max-[450px]:hidden flex justify-between items-center gap-5">
          <Button asChild>
            <Link href={paths.signupPage()}>{t('signUp')}</Link>
          </Button>
          <Button asChild variant="outline" className="border-zinc-950 text-zinc-950">
            <Link href={paths.loginPage()}>
              {t('logIn')}
            </Link>
          </Button>
        </li>
      </ul>
    </nav>
  );
};

export default AuthNavigation;
