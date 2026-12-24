import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { loadTeaching } from "@/lib/seo-data";
import { SITE_NAME } from "@/lib/seo";

const TITLE_FONTS: Record<string, string> = {
  ru: "Noto Serif",
  ja: "Noto Serif JP",
  ko: "Noto Serif KR",
  zh: "Noto Serif SC",
};

const UNSHAPED = new Set(["ar", "hi", "bn"]);

const loadFont = async (family: string, text: string) => {
  try {
    const query = `family=${encodeURIComponent(family)}:wght@700&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(`https://fonts.googleapis.com/css2?${query}`)).text();
    const source = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!source) return null;
    const response = await fetch(source[1]);
    return response.ok ? await response.arrayBuffer() : null;
  } catch {
    return null;
  }
};

const loadLogo = async (origin: string) => {
  try {
    const response = await fetch(new URL("/icon.png", origin));
    if (!response.ok) return null;
    return `data:image/png;base64,${Buffer.from(await response.arrayBuffer()).toString("base64")}`;
  } catch {
    return null;
  }
};

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const requested = searchParams.get("l") ?? routing.defaultLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const teachingId = searchParams.get("t");

  let title: string | null = null;
  if (teachingId && !UNSHAPED.has(locale)) {
    try {
      title = (await loadTeaching(teachingId, locale))?.title ?? null;
    } catch {
      title = null;
    }
  }

  const titleFamily = TITLE_FONTS[locale] ?? "Fraunces";
  const [logo, nameFont, titleFont] = await Promise.all([
    loadLogo(origin),
    loadFont("Fraunces", SITE_NAME),
    title ? loadFont(titleFamily, title) : Promise.resolve(null),
  ]);
  if (!titleFont) title = null;

  const fonts = [
    ...(nameFont ? [{ name: "Fraunces", data: nameFont, weight: 700 as const, style: "normal" as const }] : []),
    ...(titleFont ? [{ name: "Title", data: titleFont, weight: 700 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: title ? "space-between" : "center",
          alignItems: title ? "flex-start" : "center",
          padding: 72,
          background: "#f3f4f6",
          color: "#222222",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {logo ? (
            <img
              src={logo}
              width={title ? 104 : 180}
              height={title ? 104 : 180}
              alt=""
              style={{ borderRadius: 9999, background: "#ffffff", border: "2px solid #d1d5db" }}
            />
          ) : null}
          <div style={{ display: "flex", fontFamily: "Fraunces", fontSize: title ? 44 : 72, fontWeight: 700 }}>
            {SITE_NAME}
          </div>
        </div>
        {title ? (
          <div
            style={{
              display: "flex",
              fontFamily: "Title",
              fontSize: title.length > 120 ? 44 : title.length > 70 ? 52 : 64,
              fontWeight: 700,
              lineHeight: 1.2,
              maxWidth: 1056,
              maxHeight: 320,
              overflow: "hidden",
            }}
          >
            {title}
          </div>
        ) : null}
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts,
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" },
    },
  );
}
