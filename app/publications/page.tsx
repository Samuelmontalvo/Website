import type { Metadata } from "next";
import { PublicationsPage } from "../publications-page";

const title = "Publications";
const description = "Search peer-reviewed articles, preprints and conference abstracts by Samuel Montalvo, with links to each record.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/publications", languages: { en: "/publications", es: "/es/publications", "x-default": "/publications" } },
  openGraph: {
    type: "website", title: `${title} | Samuel Montalvo, PhD`, description,
    url: "https://www.samuelmontalvo.com/publications", siteName: "Samuel Montalvo, PhD",
    locale: "en_US", alternateLocale: ["es_US"],
    images: [{ url: "/og.jpg", width: 1200, height: 800, alt: "Samuel Montalvo personal research website preview" }],
  },
  twitter: { card: "summary_large_image", title: `${title} | Samuel Montalvo, PhD`, description, images: ["/og.jpg"] },
};

export default function Publications() {
  return <PublicationsPage locale="en" />;
}
