import { pageMetadata } from "../../page-metadata";
import { PublicationsPage } from "../../publications-page";

export const metadata = pageMetadata(
  "/publications",
  "es",
  "Publicaciones",
  "Busca los artículos revisados por pares, las prepublicaciones y los resúmenes de congresos de Samuel Montalvo, con enlaces a cada registro.",
);

export default function SpanishPublications() {
  return <PublicationsPage locale="es" />;
}
