import { NextResponse, type NextRequest } from "next/server";

const enToInternal: Record<string, string> = {
  projects: "proyectos",
  about: "sobre-mi",
  contact: "contacto",
};
const internalToEn: Record<string, string> = {
  proyectos: "projects",
  "sobre-mi": "about",
  contacto: "contact",
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();
  const [first, section, ...tail] = pathname.split("/").filter(Boolean);

  // /es/... -> sin prefijo (el español vive en la raíz)
  if (first === "es") {
    url.pathname = "/" + [section, ...tail].filter(Boolean).join("/");
    return NextResponse.redirect(url, 308);
  }

  if (first === "en") {
    // /en/proyectos -> /en/projects
    if (section && internalToEn[section]) {
      url.pathname = ["/en", internalToEn[section], ...tail].join("/");
      return NextResponse.redirect(url, 308);
    }
    // /en/projects -> ruta interna /en/proyectos
    const internal = section ? (enToInternal[section] ?? section) : undefined;
    url.pathname =
      "/" + ["en", internal, ...tail].filter(Boolean).join("/");
    return NextResponse.rewrite(url);
  }

  // /proyectos -> ruta interna /es/proyectos
  url.pathname = "/es" + (pathname === "/" ? "" : pathname);
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*|.*opengraph-image).*)"],
};