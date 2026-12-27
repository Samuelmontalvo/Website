import { pageMetadata } from "../../page-metadata";
import { AboutPage } from "../../about-page";

export const metadata = pageMetadata(
  "/about",
  "es",
  "Sobre mí",
  "Trayectoria, formación académica, financiamiento, servicio y distinciones de Samuel Montalvo, investigador posdoctoral en Medicina Cardiovascular en la Universidad de Stanford.",
);

export default function SpanishAbout() {
  return <AboutPage locale="es" />;
}
