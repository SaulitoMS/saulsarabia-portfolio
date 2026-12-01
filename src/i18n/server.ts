import { cache } from "react";
import { notFound } from "next/navigation";
import { defaultLocale, isLocale, type Locale } from "./config";
import { dictionaries, type Dictionary } from "./dictionaries";

// Guarda el idioma por petición para que los componentes lo lean sin props
const store = cache(() => ({ locale: defaultLocale as Locale }));

export async function initLocale(
  params: Promise<{ locale: string }>,
): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  store().locale = locale;
  return locale;
}

export async function getDictionary(): Promise<{
  locale: Locale;
  t: Dictionary;
}> {
  const { locale } = store();
  return { locale, t: dictionaries[locale] };
}