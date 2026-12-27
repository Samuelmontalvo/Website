import { pageMetadata } from "../../page-metadata";
import { SoftwarePage } from "../../software-page";

export const metadata = pageMetadata(
  "/software",
  "es",
  "Software",
  "Software de Samuel Montalvo: una aplicación para preparar certificaciones en ciencias del ejercicio y código para pruebas de esfuerzo, evaluación del rendimiento y metabolómica.",
);

export default function SpanishSoftware() {
  return <SoftwarePage locale="es" />;
}
