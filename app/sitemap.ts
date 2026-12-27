import type { MetadataRoute } from "next";
import { pageHref, sitePages } from "./site-pages";

const site = "https://www.samuelmontalvo.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.flatMap(({ path }) => {
    const languages = { en: site + pageHref(path, "en"), es: site + pageHref(path, "es") };
    return Object.values(languages).map(url => ({ url, alternates: { languages } }));
  });
}
