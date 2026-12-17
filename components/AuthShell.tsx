import { BookOpen, CircleHelp, CirclePlay, MessagesSquare } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import AuthNavigation from "./AuthNavigation";

const AuthShell = ({ children }: { children: React.ReactNode }) => {
  const t = useTranslations("IndexNavigation");

  const features = [
    { icon: BookOpen, label: t("inspiredTeachings") },
    { icon: CirclePlay, label: t("videos") },
    { icon: CircleHelp, label: t("questions") },
    { icon: MessagesSquare, label: t("chats") },
  ];

  return (
    <section className="min-h-screen flex flex-col bg-gray-50 font-manrope text-[#333]">
      <AuthNavigation />
      <div className="flex-1 w-full flex justify-center items-center px-4 py-10 sm:py-14">
        <div className="w-full max-w-md md:max-w-4xl grid md:grid-cols-[0.9fr_1.1fr] rounded-2xl overflow-hidden bg-white border border-gray-200/80 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.35)]">
          <aside className="hidden md:flex flex-col justify-between gap-10 bg-zinc-950 text-white p-10">
            <div className="flex items-center gap-3">
              <Image
                src="/icon.png"
                width={50}
                height={50}
                alt="TheWisdomRoom logo"
                className="h-10 w-auto rounded-sm ring-1 ring-white/20"
              />
              <span className="bg-white/60 w-[0.1rem] h-6" />
              <span className="font-fraunces font-bold text-xl">TheWisdomRoom</span>
            </div>

            <ul className="space-y-4">
              {features.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="size-9 shrink-0 rounded-lg bg-white/10 flex items-center justify-center">
                    <Icon size={18} />
                  </span>
                  <span className="font-fira text-[1.05rem] text-white/90">{label}</span>
                </li>
              ))}
            </ul>

            <div className="h-px w-16 bg-white/30" />
          </aside>

          <div className="px-5 py-8 sm:px-10 sm:py-10">{children}</div>
        </div>
      </div>
    </section>
  );
};

export default AuthShell;
