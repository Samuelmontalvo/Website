import type { Metadata } from "next";
import { PortfolioPage } from "../page";

export const metadata: Metadata = {
  title: {
    absolute: "Samuel Montalvo, PhD | Medicina del ejercicio personalizada",
  },
  description:
    "Samuel Montalvo investiga cómo responde el cuerpo al ejercicio. Explora sus estudios sobre fisiología, cardiología deportiva y cambios moleculares, y sus herramientas de investigación.",
  keywords: [
    "medicina personalizada del ejercicio",
    "fisiología clínica del ejercicio",
    "multiómica",
    "biomecánica",
    "MoTrPAC",
    "prueba cardiopulmonar de ejercicio",
    "electrocardiografía",
    "cardiología deportiva",
    "rendimiento deportivo",
    "agentes de IA",
    "aplicaciones de investigación",
    "Stanford",
    "Samuel Montalvo",
  ],
  alternates: {
    canonical: "/es",
    languages: {
      en: "/",
      es: "/es",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_US",
    alternateLocale: ["en_US"],
    title: "Samuel Montalvo, PhD | Medicina del ejercicio personalizada",
    description:
      "Samuel Montalvo investiga cómo responde el cuerpo al ejercicio. Explora sus estudios sobre fisiología, cardiología deportiva y cambios moleculares, y sus herramientas de investigación.",
    url: "https://www.samuelmontalvo.com/es",
    siteName: "Samuel Montalvo, PhD",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 800,
        alt: "Vista previa del sitio de investigación de Samuel Montalvo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samuel Montalvo, PhD | Medicina del ejercicio personalizada",
    description:
      "Samuel Montalvo investiga cómo responde el cuerpo al ejercicio. Explora sus estudios sobre fisiología, cardiología deportiva y cambios moleculares, y sus herramientas de investigación.",
    images: ["/og.jpg"],
  },
};

export default function SpanishHome() {
  return <PortfolioPage locale="es" />;
}
