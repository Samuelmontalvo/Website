import { ArrowUpRight } from "lucide-react";
import type { Locale } from "./page";
import { PageHeader, PageShell } from "./page-shell";

const softwareCopy = {
  en: {
    title: "Software for research and teaching",
    intro: "Try the teaching apps, request access to research projects or explore the code for exercise testing and metabolomics.",
    apps: "Apps",
  },
  es: {
    title: "Software para investigación y docencia",
    intro: "Prueba las aplicaciones educativas, solicita acceso a los proyectos de investigación o consulta el código para las pruebas de esfuerzo y la metabolómica.",
    apps: "Aplicaciones",
  },
} as const;

const tools = [
  {
    status: "Public beta",
    title: "FlightLab EDU",
    subtitle: "Video-based jump analysis for teaching",
    body: "The app marks takeoff and landing, and students can correct those events before it calculates jump height. Videos stay on the device, and results export locally.",
    href: "https://flightlab-edu.netlify.app/",
    action: "Launch FlightLab EDU",
    image: "/tools/flightlab-evidence-review.jpg",
    imageAlt: {
      en: "FlightLab EDU evidence-review screen with a sample jump, quality score, and manual review step",
      es: "Pantalla de revisión de evidencia de FlightLab EDU con una muestra de salto, una puntuación de calidad y revisión manual",
    },
  },
  {
    status: "Public app",
    title: "Exercise Science Practice Lab",
    subtitle: "Practice questions for exercise science certifications",
    body: "I built this independent multilingual study tool for ACSM-CEP, NSCA-CPSS, and NSCA-CSCS preparation. It uses original question banks and tracks weak areas for targeted review.",
    href: "https://exercise-science-exam-prep.netlify.app/",
    action: "Open Practice Lab",
    image: "/tools/practice-lab.jpg",
    imageAlt: {
      en: "Exercise Science Practice Lab showing an ACSM-CEP practice question and topic filters",
      es: "Exercise Science Practice Lab con una pregunta de práctica del ACSM-CEP y filtros por tema",
    },
  },
  {
    status: "Access by request",
    title: "Vertical Jump Atlas",
    subtitle: "Published vertical-jump data, organized by protocol",
    body: "Compare published cohorts by jump protocol and review reference values from compatible studies. The pooled estimates are exploratory and are not intended for diagnosis or talent selection.",
    href: "mailto:smontal@stanford.edu?subject=Vertical%20Jump%20Atlas",
    action: "Request atlas access",
    image: "/tools/vertical-jump-atlas.jpg",
    imageAlt: {
      en: "Vertical Jump Atlas interface with a filtered forest plot and pooled estimate for volleyball players",
      es: "Interfaz de Vertical Jump Atlas con un diagrama de bosque filtrado y una estimación combinada para jugadores de voleibol",
    },
  },
  {
    status: "In development",
    title: "Metabo-Diet",
    subtitle: "Harmonization training with synthetic data",
    body: "This training module uses synthetic data to teach students how to compare diet, exercise, clinical and metabolomics studies while tracking where each measurement came from.",
    href: "mailto:smontal@stanford.edu?subject=Metabo-Diet collaboration",
    action: "Ask about the project",
    image: "/tools/metabo-diet-harmonization.jpg",
    imageAlt: {
      en: "Metabo-Diet course interface on the lesson about harmonizing metabolites and metadata",
      es: "Interfaz del curso Metabo-Diet en la lección sobre armonización de metabolitos y metadatos",
    },
  },
];

const spanishToolCopy: Record<
  string,
  {
    status: string;
    subtitle: string;
    body: string;
    action: string;
  }
> = {
  "Vertical Jump Atlas": {
    status: "Acceso previa solicitud",
    subtitle: "Datos publicados de salto vertical, organizados por protocolo",
    body: "Compara los grupos de participantes según el protocolo de salto y consulta valores de referencia de estudios compatibles. Las estimaciones combinadas son exploratorias y no están diseñadas para diagnóstico ni selección de talento.",
    action: "Solicitar acceso al atlas",
  },
  "Metabo-Diet": {
    status: "En desarrollo",
    subtitle: "Formación en armonización con datos sintéticos",
    body: "Estoy desarrollando este módulo para enseñar a comparar datos dietéticos, de ejercicio, clínicos y metabolómicos sin perder el contexto ni la procedencia de cada estudio.",
    action: "Consultar sobre el proyecto",
  },
  "FlightLab EDU": {
    status: "Beta pública",
    subtitle: "Análisis de saltos en video para la enseñanza",
    body: "La aplicación marca el despegue y el aterrizaje, y los estudiantes pueden corregir esos eventos antes de calcular la altura del salto. Los videos permanecen en el dispositivo y los resultados se exportan localmente.",
    action: "Abrir FlightLab EDU",
  },
  "Exercise Science Practice Lab": {
    status: "Aplicación pública",
    subtitle: "Preguntas de práctica para certificaciones en ciencias del ejercicio",
    body: "Desarrollé esta herramienta multilingüe e independiente para preparar las certificaciones ACSM-CEP, NSCA-CPSS y NSCA-CSCS. Incluye bancos de preguntas originales y registra las áreas que requieren más repaso.",
    action: "Abrir Practice Lab",
  },
};

const codeByLocale = {
  en: {
    title: "Code and reproducible workflows",
    items: [
      {
        title: "MetaboTyping Agentic Workbench",
        type: "Metabolomics",
        body: "An offline, human-reviewed workflow for finding metabolomics datasets and evaluating whether their variables and assays can be harmonized.",
        href: "https://github.com/Samuelmontalvo/metabotyping-agentic-workbench",
      },
      {
        title: "VT Web Autodetection",
        type: "CPET",
        body: "This app estimates the first and second ventilatory thresholds (VT1 and VT2) from exercise test data for researchers to review.",
        href: "https://github.com/Samuelmontalvo/VT_Web_Autodetection",
      },
      {
        title: "Open S&C PASCO",
        type: "Performance testing",
        body: "An R Shiny workflow for processing countermovement-jump and isometric mid-thigh-pull data from PASCO platforms.",
        href: "https://github.com/Samuelmontalvo/Open_S-C_pasco",
      },
    ],
    action: "View repository",
  },
  es: {
    title: "Código y flujos de trabajo reproducibles",
    items: [
      {
        title: "MetaboTyping Agentic Workbench",
        type: "Metabolómica",
        body: "Flujo de trabajo sin conexión y con revisión humana para localizar datos metabolómicos y evaluar si sus variables y ensayos pueden armonizarse.",
        href: "https://github.com/Samuelmontalvo/metabotyping-agentic-workbench",
      },
      {
        title: "VT Web Autodetection",
        type: "CPET",
        body: "La aplicación estima el primer y segundo umbral ventilatorio (VT1 y VT2) a partir de una prueba de esfuerzo para que el equipo investigador los revise.",
        href: "https://github.com/Samuelmontalvo/VT_Web_Autodetection",
      },
      {
        title: "Open S&C PASCO",
        type: "Evaluación del rendimiento",
        body: "Flujo en R Shiny para procesar datos de salto con contramovimiento y tracción isométrica de medio muslo de plataformas PASCO.",
        href: "https://github.com/Samuelmontalvo/Open_S-C_pasco",
      },
    ],
    action: "Ver repositorio",
  },
} as const;

export function SoftwarePage({ locale }: { locale: Locale }) {
  const copy = softwareCopy[locale];
  const code = codeByLocale[locale];

  return (
    <PageShell locale={locale} path="/software">
      <PageHeader title={copy.title} intro={copy.intro} />
      <section className="apps-section section-shell" id="apps" aria-labelledby="apps-title">
        <h2 id="apps-title">{copy.apps}</h2>
        <ul className="software-list">
          {tools.map((tool) => {
            const text = locale === "es" ? spanishToolCopy[tool.title] : tool;

            return (
              <li className="software-row" key={tool.title}>
                {/* Project screenshots are pre-sized and loaded on demand. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={tool.image} width="1280" height="720" loading="lazy" decoding="async" alt={tool.imageAlt[locale]} />
                <div>
                  <h3>{tool.title}</h3>
                  <p className="software-subtitle">{text.subtitle}</p>
                  <p>{text.body}</p>
                </div>
                <div className="software-action">
                  <span>{text.status}</span>
                  <a href={tool.href} target={tool.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
                    {text.action} <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="code-section section-shell" id="code" aria-labelledby="code-title">
        <h2 id="code-title">{code.title}</h2>
        <div className="code-grid">
          {code.items.map((item) => (
            <article className="code-card" key={item.title}>
              <span>{item.type}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <a href={item.href} target="_blank" rel="noreferrer">
                {code.action} <span className="sr-only">{item.title}</span><ArrowUpRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
