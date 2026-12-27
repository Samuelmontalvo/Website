import { pageMetadata } from "../../page-metadata";
import { SoftwarePage } from "../../software-page";

export const metadata = pageMetadata(
  "/software",
  "es",
  "Software",
  "Aplicaciones educativas y código de investigación de Samuel Montalvo para analizar saltos, preparar certificaciones y trabajar con pruebas de esfuerzo y metabolómica.",
);

export default function SpanishSoftware() {
  return <SoftwarePage locale="es" />;
}
