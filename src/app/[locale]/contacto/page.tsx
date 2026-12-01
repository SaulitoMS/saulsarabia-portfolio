import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { isLocale, pageAlternates, routePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { initLocale } from "@/i18n/server";
import ContactForm from "@/components/sections/ContactForm/ContactForm";
import Footer from "@/components/layout/Footer/Footer";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = dictionaries[locale];
  const { title, description } = t.meta.contact;

  return {
    title,
    description,
    alternates: pageAlternates(locale, "contact"),
    openGraph: {
      type: "website",
      locale: t.meta.ogLocale,
      siteName: siteConfig.name,
      url: `${siteConfig.url}${routePath(locale, "contact")}`,
      title: `${title} | ${siteConfig.name}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
    },
  };
}

export default async function ContactoPage({ params }: Props) {
  const locale = await initLocale(params);
  const t = dictionaries[locale];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `${t.meta.contact.title} | ${siteConfig.name}`,
    url: `${siteConfig.url}${routePath(locale, "contact")}`,
    inLanguage: locale,
    description: t.meta.contact.description,
    mainEntity: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
      email: "saulsarabia2003@gmail.com",
      jobTitle: t.meta.jobTitle,
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ContactForm t={t.contact} />
      <Footer />
    </main>
  );
}