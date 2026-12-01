import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { isLocale, locales, pageAlternates, routePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { initLocale } from "@/i18n/server";
import "../globals.css";
import Navbar from "@/components/layout/Navbar/Navbar";
import { GoogleAnalytics } from "@next/third-parties/google";

const montserrat = localFont({
  src: [
    {
      path: "../../../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2",
      style: "normal",
      weight: "100 900",
    },
    {
      path: "../../../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-italic.woff2",
      style: "italic",
      weight: "100 900",
    },
  ],
  display: "swap",
  variable: "--font-montserrat",
});

type Params = { params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = dictionaries[locale];

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: t.meta.home.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: t.meta.home.description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    keywords: [
      "desarrollador full stack",
      "full stack developer",
      "Next.js",
      "React",
      "TypeScript",
      "portafolio",
      "Sinaloa",
      "México",
    ],
    alternates: pageAlternates(locale, "home"),
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
    },
    appleWebApp: {
      capable: true,
      title: siteConfig.name,
      statusBarStyle: "black-translucent",
    },
    formatDetection: { telephone: false },
    openGraph: {
      type: "website",
      locale: t.meta.ogLocale,
      url: `${siteConfig.url}${routePath(locale, "home")}`,
      siteName: siteConfig.name,
      title: t.meta.home.title,
      description: t.meta.home.description,
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.home.title,
      description: t.meta.home.description,
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: siteConfig.themeColor,
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode } & Params>) {
  const locale = await initLocale(params);
  const t = dictionaries[locale];

  return (
    <html lang={locale} className={montserrat.variable}>
      <body>
        <Navbar locale={locale} dict={t.nav} />
        {children}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}