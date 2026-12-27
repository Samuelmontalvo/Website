import type { Locale } from "./page";

// The tabs, in menu order. The sitemap uses the same list.
export const sitePages = [
  { path: "/", en: "Home", es: "Inicio" },
  { path: "/research", en: "Research", es: "Investigación" },
  { path: "/publications", en: "Publications", es: "Publicaciones" },
  { path: "/software", en: "Software", es: "Software" },
  { path: "/about", en: "About", es: "Sobre mí" },
] as const;

export type PagePath = (typeof sitePages)[number]["path"];

// Spanish pages keep the English address under /es.
export function pageHref(path: PagePath, locale: Locale) {
  if (locale === "en") return path;
  return path === "/" ? "/es" : `/es${path}`;
}

export function cvHref(locale: Locale) {
  return locale === "es" ? "/samuel-montalvo-cv-es.pdf?v=20261225b" : "/samuel-montalvo-cv.pdf?v=20261225b";
}
