"use client";

import "flag-icons/css/flag-icons.min.css";
import { useTransition } from "react";
import { useLocale } from "next-intl";
import { Check, ChevronDown } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Locale = (typeof routing.locales)[number];

export type LocalePaths = Partial<Record<string, string>>;

const LANGUAGES: Record<Locale, { name: string; flag: string }> = {
  en: { name: "English", flag: "gb" },
  fr: { name: "Français", flag: "fr" },
  es: { name: "Español", flag: "es" },
  ar: { name: "العربية", flag: "sa" },
  pt: { name: "Português", flag: "br" },
  de: { name: "Deutsch", flag: "de" },
  ru: { name: "Русский", flag: "ru" },
  ms: { name: "Bahasa Melayu", flag: "my" },
  sw: { name: "Kiswahili", flag: "tz" },
  it: { name: "Italiano", flag: "it" },
  nl: { name: "Nederlands", flag: "nl" },
  ja: { name: "日本語", flag: "jp" },
  ko: { name: "한국어", flag: "kr" },
  zh: { name: "中文", flag: "cn" },
  hi: { name: "हिन्दी", flag: "in" },
  bn: { name: "বাংলা", flag: "bd" },
  sv: { name: "Svenska", flag: "se" },
  tr: { name: "Türkçe", flag: "tr" },
};

const Flag = ({ code }: { code: string }) => (
  <span className={`fi fi-${code} shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]`} aria-hidden />
);

const LanguageSwitcher = ({ localePaths }: { localePaths?: LocalePaths }) => {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const current = LANGUAGES[locale] ?? LANGUAGES.en;

  const changeLanguage = (next: Locale) => {
    if (next === locale) return;
    startTransition(() => router.replace(localePaths?.[next] ?? pathname, { locale: next }));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Language: ${current.name}`}
        disabled={isPending}
        className="flex items-center gap-1.5 max-sm:gap-1 rounded-md px-2 max-sm:px-1 py-1 text-sm shrink-0 cursor-pointer hover:bg-gray-100 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-gray-300 disabled:opacity-60"
      >
        <Flag code={current.flag} />
        <span className="max-xl:hidden">{current.name}</span>
        <ChevronDown size={14} className="text-[#777] max-sm:hidden" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="max-h-80 w-52 overflow-y-auto">
        {routing.locales.map((code) => (
          <DropdownMenuItem
            key={code}
            onSelect={() => changeLanguage(code)}
            className="flex items-center gap-2.5 cursor-pointer"
            lang={code}
          >
            <Flag code={LANGUAGES[code].flag} />
            <span className="flex-1">{LANGUAGES[code].name}</span>
            {code === locale && <Check size={14} aria-hidden />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
