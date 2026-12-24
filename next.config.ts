import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin'

const imageHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_R2_PUBLIC_URL ?? "").hostname;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  /* config options here */
  htmlLimitedBots: /.*/,
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    remotePatterns: imageHost ? [{ protocol: "https", hostname: imageHost, pathname: "/teachings/**" }] : [],
  },
};

const withNextIntl = createNextIntlPlugin()
export default withNextIntl(nextConfig);
