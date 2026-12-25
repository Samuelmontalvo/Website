import type { MetadataRoute } from "next";

const site = "https://www.samuelmontalvo.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [["/", "/es"], ["/publications", "/es/publications"]].flatMap(([en, es]) =>
    [en, es].map(path => ({
      url: site + path,
      alternates: { languages: { en: site + en, es: site + es } },
    })),
  );
}
