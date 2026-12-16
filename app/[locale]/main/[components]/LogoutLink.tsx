"use client"

import { UserAuth } from "@/app/context/auth-context";
import { paths } from "@/app/paths";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

const LogoutLink = () => {
  const { logOut } = UserAuth();
  const router = useRouter();

  const logUserOut = async () => {
    await logOut();
    localStorage.removeItem("adminStatus");
    router.push(paths.loginPage())
  };

  const t = useTranslations("FooterComp")

  return (
    <button
      onClick={logUserOut}
      className="hover:text-gray-500 transition-all duration-100 ease-in pointer"
    >
      {t('logOut')}
    </button>
  );
};

export default LogoutLink;
