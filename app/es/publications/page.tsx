import type { Metadata } from "next";
import { PublicationsPage } from "../../publications-page";

const title = "Publicaciones";
const description = "Busca los artículos revisados por pares, las prepublicaciones y los resúmenes de congresos de Samuel Montalvo, con enlaces a cada registro.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/es/publications", languages: { en: "/publications", es: "/es/publications", "x-default": "/publications" } },
  openGraph: {
    type: "website", title: `${title} | Samuel Montalvo, PhD`, description,
    url: "https://www.samuelmontalvo.com/es/publications", siteName: "Samuel Montalvo, PhD",
    locale: "es_US", alternateLocale: ["en_US"],
    images: [{ url: "/og.jpg", width: 1200, height: 800, alt: "Vista previa del sitio de investigación de Samuel Montalvo" }],
  },
  twitter: { card: "summary_large_image", title: `${title} | Samuel Montalvo, PhD`, description, images: ["/og.jpg"] },
};

export default function SpanishPublications() {
  return <PublicationsPage locale="es" />;
}
