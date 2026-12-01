import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/i18n/server";
import ContactForm from "@/components/sections/ContactForm/ContactForm";
import Footer from "@/components/layout/Footer/Footer";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  const { title, description } = t.meta.contact;

  return {
    title,
    description,
    alternates: { canonical: "/contacto" },
    openGraph: {
      type: "website",
      url: `${siteConfig.url}/contacto`,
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

export default async function ContactoPage() {
  const { t } = await getDictionary();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `${t.meta.contact.title} | ${siteConfig.name}`,
    url: `${siteConfig.url}/contacto`,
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