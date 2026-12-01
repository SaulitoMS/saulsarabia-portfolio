import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/i18n/server";
import "./globals.css";
import Navbar from "@/components/layout/Navbar/Navbar";

const montserrat = Montserrat({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-montserrat",
});

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();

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
    alternates: { canonical: "/" },
    appleWebApp: {
      capable: true,
      title: siteConfig.name,
      statusBarStyle: "black-translucent",
    },
    formatDetection: { telephone: false },
    openGraph: {
      type: "website",
      locale: t.meta.ogLocale,
      url: siteConfig.url,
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
}: Readonly<{ children: React.ReactNode }>) {
  const { locale, t } = await getDictionary();

  return (
    <html lang={locale} className={montserrat.variable}>
      <body>
        <Navbar locale={locale} dict={t.nav} />
        {children}
      </body>
    </html>
  );
}