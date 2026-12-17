"use client";

import { paths } from "@/app/paths";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const AuthNavigation = () => {
  const t = useTranslations("SignUpPage")
  const pathname = usePathname();
  const onLogin = pathname.endsWith(paths.loginPage());
  const onSignup = pathname.endsWith(paths.signupPage());

  return (
    <nav className="w-[90%] max-sm:w-[95%] lg:w-[85%] mx-auto px-2 py-2 border-b border-b-gray-300 font-manrope">
      <ul className="flex justify-between items-center gap-3">
        <li>
          <div className="flex justify-between items-center max-[350px]:gap-1 gap-3">
            <div className="max-[300px]:hidden shrink-0">
              <Image
                src="/icon.png"
                width={50}
                height={50}
                alt="The Wisdom room logo"
                className="h-9 w-auto"
              />
            </div>
            <div className="bg-black/80 w-[0.1rem] h-6 max-[300px]:hidden"></div>
            <Link
              href={paths.homePage()}
              className="font-bold max-[310px]:text-[1rem] text-[1.2rem] font-fraunces"
            >
              TheWisdomRoom
            </Link>
          </div>
        </li>

        <li className="flex justify-between items-center gap-3 sm:gap-4 font-fira">
          {!onSignup && (
            <Button asChild className="px-5 max-sm:h-8 max-sm:px-3 max-sm:text-[0.8rem] bg-zinc-950 hover:bg-zinc-800">
              <Link href={paths.signupPage()}>{t('signUp')}</Link>
            </Button>
          )}
          {!onLogin && (
            <Button asChild variant="outline" className="px-5 max-sm:h-8 max-sm:px-3 max-sm:text-[0.8rem] border-zinc-950 text-zinc-950">
              <Link href={paths.loginPage()}>{t('logIn')}</Link>
            </Button>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default AuthNavigation;
