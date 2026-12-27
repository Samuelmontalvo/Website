import { pageMetadata } from "../../page-metadata";
import { ResearchPage } from "../../research-page";

export const metadata = pageMetadata(
  "/research",
  "es",
  "Investigación",
  "Estudios de Samuel Montalvo sobre respuestas moleculares al ejercicio, pruebas de esfuerzo, cardiología deportiva y rendimiento, con el diseño y el resultado principal de cada uno.",
);

export default function SpanishResearch() {
  return <ResearchPage locale="es" />;
}
