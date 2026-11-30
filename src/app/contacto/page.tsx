import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import ContactForm from "@/components/sections/ContactForm/ContactForm";
import Footer from "@/components/layout/Footer/Footer";

const description =
  "Contacta a Saúl Sarabia, desarrollador full stack. Cuéntame tu idea o proyecto y te respondo lo antes posible.";

export const metadata: Metadata = {
  title: "Contacto",
  description,
  alternates: { canonical: "/contacto" },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/contacto`,
    title: `Contacto | ${siteConfig.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `Contacto | ${siteConfig.name}`,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contacto | ${siteConfig.name}`,
  url: `${siteConfig.url}/contacto`,
  description,
  mainEntity: {
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    email: "saulsarabia2003@gmail.com",
    jobTitle: "Desarrollador Full Stack",
  },
};

export default function ContactoPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactForm />
      <Footer />
    </main>
  );
}