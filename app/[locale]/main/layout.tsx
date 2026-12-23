import MainNavigation from "@/components/MainNavigation";
import MainFooter from "./[components]/MainFooter";
import { setRequestLocale } from "next-intl/server";

export default async function MainLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  setRequestLocale((await params).locale);
  return (
    <main className="w-full min-h-screen flex flex-col">
        {children}
        <MainFooter />
    </main>
  )
}
