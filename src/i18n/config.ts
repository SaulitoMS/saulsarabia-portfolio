export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export function isLocale(value: unknown): value is Locale {
  return locales.includes(value as Locale);
}

export type RouteKey = "home" | "projects" | "about" | "contact";

// Español en la raíz, inglés bajo /en
const paths: Record<RouteKey, Record<Locale, string>> = {
  home: { es: "/", en: "/en" },
  projects: { es: "/proyectos", en: "/en/projects" },
  about: { es: "/sobre-mi", en: "/en/about" },
  contact: { es: "/contacto", en: "/en/contact" },
};

export function routePath(locale: Locale, key: RouteKey, slug?: string) {
  const base = paths[key][locale];
  return slug ? `${base}/${slug}` : base;
}

// Devuelve la URL equivalente en otro idioma a partir de la ruta actual
export function alternatePath(pathname: string, to: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "en" || parts[0] === "es") parts.shift();
  const [first, slug] = parts;

  const key = (Object.keys(paths) as RouteKey[]).find(
    (k) =>
      k !== "home" &&
      (paths[k].es === `/${first}` || paths[k].en === `/en/${first}`),
  );

  return key ? routePath(to, key, slug) : routePath(to, "home");
}

// canonical + hreflang para el metadata de cada página
export function pageAlternates(locale: Locale, key: RouteKey, slug?: string) {
  return {
    canonical: routePath(locale, key, slug),
    languages: {
      es: routePath("es", key, slug),
      en: routePath("en", key, slug),
      "x-default": routePath("es", key, slug),
    },
  };
}