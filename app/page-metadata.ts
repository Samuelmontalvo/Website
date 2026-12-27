import type { Metadata } from "next";
import type { Locale } from "./page";
import { pageHref, type PagePath } from "./site-pages";

const siteName = "Samuel Montalvo, PhD";

// Search and share data for every page except the two home pages, which set their own.
export function pageMetadata(path: PagePath, locale: Locale, title: string, description: string): Metadata {
  const es = locale === "es";
  const canonical = pageHref(path, locale);
  const shareTitle = `${title} | ${siteName}`;

  return {
    title,
    description,
    alternates: { canonical, languages: { en: path, es: pageHref(path, "es"), "x-default": path } },
    openGraph: {
      type: "website", title: shareTitle, description,
      url: `https://www.samuelmontalvo.com${canonical}`, siteName,
      locale: es ? "es_US" : "en_US", alternateLocale: [es ? "en_US" : "es_US"],
      images: [{
        url: "/og.jpg", width: 1200, height: 800,
        alt: es ? "Vista previa del sitio de investigación de Samuel Montalvo" : "Samuel Montalvo personal research website preview",
      }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: ["/og.jpg"] },
  };
}
