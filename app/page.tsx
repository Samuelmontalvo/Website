import { ProjectAreas } from "./project-areas";
import { SelectedPapers } from "./selected-papers";
import { StructuredData } from "./structured-data";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Download } from "lucide-react";
import { Navigation } from "./navigation";
import { SiteFooter } from "./site-footer";
import { ExerciseNetwork } from "./exercise-network";

const externalIcon = <ArrowUpRight aria-hidden="true" />;
const arrowIcon = <ArrowRight aria-hidden="true" />;

export type Locale = "en" | "es";

const pageCopy = {
  en: {
    skip: "Skip to content",
    hero: {
      title: "Exercise biology",
      role: "Postdoctoral Scholar in Cardiovascular Medicine",
      affiliation: "Stanford University School of Medicine",
      question: "Why do people respond differently to exercise?",
      intro: "I study how exercise changes molecules in blood and muscle, how patients recover after an exercise test, and how athletes adapt to training.",
      primary: "Explore research",
      secondary: "Download CV",
      profile: "Stanford profile",
    },
    research: {
      title: "Research areas",
      credentialsTitle: "Funding, service and honors",
      credentials: [
        {
          title: "Funding and fellowships",
          items: [
            { year: "2026", text: "NIH/NHLBI Loan Repayment Program award (LRP-REACH), two years, for research in precision exercise medicine" },
            { year: "2026", text: "NIH Common Fund Data Ecosystem, $5,000: Cataloging MoTrPAC and Metabolomics Workbench Data" },
            { year: "2024–26", text: "NIH T32 fellowship in myocardial biology (TIMBS), Stanford" },
            { year: "2022–24", text: "Wu Tsai Human Performance Alliance postdoctoral fellowship" },
          ],
        },
        {
          title: "Editorial and service",
          items: [
            { year: "2026–", text: "Senior Editor, Journal of Strength and Conditioning Research" },
            { year: "2026–", text: "Financial Officer, Stanford University Postdoctoral Association (SURPAS)" },
            { year: "2025–26", text: "Thesis co-supervisor, Pablo Tadeo Ríos Gallardo, UANL", href: "https://eprints.uanl.mx/31086/1/1080263196.pdf", action: "Read the thesis" },
            { year: "", text: "Section Editor, Journal of Taiji Science", href: "https://www.wtsf.org/ojs/index.php/jts/en/editorial-board", action: "Editorial board" },
          ],
        },
        {
          title: "Talks and honors",
          items: [
            { year: "2025", text: "Keynote, Science of Wushu & Human Performance: From Molecules to Movement, Henan Polytechnic University" },
            { year: "2025", text: "Keynote, From Molecules to High Performance in Exercise Science, UANL" },
            { year: "2024", text: "Keynote, Data Science en las Ciencias del Deporte, UANL" },
            { year: "2024", text: "Scientific Research Recognition, FEMECAD/CODEME" },
            { year: "2011", text: "Luchador Olmeca National Sports Award, Confederación Deportiva Mexicana" },
          ],
        },
      ],
    },
    tools: {
      title: "Software for research and teaching",
      intro: "Try the teaching apps, request access to research projects or explore the code for exercise testing and metabolomics.",
    },
    education: {
      title: "Academic training",
    },
    about: {
      eyebrow: "About me",
      title: "From El Paso to Stanford",
      lead:
        "I earned my bachelor's, master's, and doctoral degrees at The University of Texas at El Paso, where I studied clinical exercise physiology and biomechanics. I taught kinesiology at El Paso Community College and later worked as a research associate in UTEP’s Doctor of Physical Therapy program.",
      body:
        "I joined Stanford in 2022 as a Wu Tsai Human Performance Alliance postdoctoral fellow. Since 2024, I have worked in the Division of Cardiovascular Medicine. My affiliations include the Stanford Bioinformatics Center, the Stanford Cardiovascular Institute, and the Wu Tsai Human Performance Alliance. I belong to the American Heart Association, SACNAS, the American College of Sports Medicine and the National Strength and Conditioning Association.",
      heritage:
        "As a first-generation college graduate and Mexican American scientist with Indigenous heritage, I am committed to inclusive mentorship as a Stanford OPA Postdoctoral Mentoring Coach and a mentor for CVI MAVERICs. I was a participant in the 2020 Stanford PRISM cohort.",
      cv: "View my CV",
    },
    contact: {
      eyebrow: "Contact",
      title: "Interested in working together?",
      body:
        "If your project overlaps with my work, email me with a short description of the question and the collaboration you have in mind.",
    },
    footer: {
      profilesLabel: "Professional profiles",
    },
  },
  es: {
    skip: "Ir al contenido",
    hero: {
      title: "Biología del ejercicio",
      role: "Investigador posdoctoral en Medicina Cardiovascular",
      affiliation: "Facultad de Medicina de la Universidad de Stanford",
      question: "¿Por qué respondemos de forma distinta al ejercicio?",
      intro: "Estudio los cambios moleculares en sangre y músculo tras el ejercicio, la recuperación de pacientes después de una prueba de esfuerzo y la adaptación de deportistas al entrenamiento.",
      primary: "Ver investigación",
      secondary: "Descargar CV",
      profile: "Perfil de Stanford",
    },
    research: {
      title: "Áreas de investigación",
      credentialsTitle: "Financiamiento, servicio y distinciones",
      credentials: [
        {
          title: "Financiamiento y becas",
          items: [
            { year: "2026", text: "Programa de reembolso de préstamos de los NIH/NHLBI (LRP-REACH), dos años, para investigar medicina del ejercicio de precisión" },
            { year: "2026", text: "NIH Common Fund Data Ecosystem, 5000 dólares: Cataloging MoTrPAC and Metabolomics Workbench Data" },
            { year: "2024–26", text: "Beca T32 de los NIH en biología del miocardio (TIMBS), Stanford" },
            { year: "2022–24", text: "Beca posdoctoral de la Wu Tsai Human Performance Alliance" },
          ],
        },
        {
          title: "Labor editorial y servicio",
          items: [
            { year: "2026–", text: "Editor sénior, Journal of Strength and Conditioning Research" },
            { year: "2026–", text: "Responsable de finanzas, Asociación Posdoctoral de Stanford (SURPAS)" },
            { year: "2025–26", text: "Codirector de la tesis de Pablo Tadeo Ríos Gallardo, UANL", href: "https://eprints.uanl.mx/31086/1/1080263196.pdf", action: "Leer la tesis" },
            { year: "", text: "Editor de sección, Journal of Taiji Science", href: "https://www.wtsf.org/ojs/index.php/jts/en/editorial-board", action: "Comité editorial" },
          ],
        },
        {
          title: "Conferencias y distinciones",
          items: [
            { year: "2025", text: "Conferencia magistral, Science of Wushu & Human Performance: From Molecules to Movement, Henan Polytechnic University" },
            { year: "2025", text: "Conferencia magistral, From Molecules to High Performance in Exercise Science, UANL" },
            { year: "2024", text: "Conferencia magistral, Data Science en las Ciencias del Deporte, UANL" },
            { year: "2024", text: "Reconocimiento a la Investigación Científica, FEMECAD/CODEME" },
            { year: "2011", text: "Premio Nacional del Deporte Luchador Olmeca, Confederación Deportiva Mexicana" },
          ],
        },
      ],
    },
    tools: {
      title: "Software para investigación y docencia",
      intro: "Prueba las aplicaciones educativas, solicita acceso a los proyectos de investigación o consulta el código para las pruebas de esfuerzo y la metabolómica.",
    },
    education: {
      title: "Formación académica",
    },
    about: {
      eyebrow: "Sobre mí",
      title: "De El Paso a Stanford",
      lead:
        "Cursé la licenciatura, la maestría y el doctorado en la Universidad de Texas en El Paso (UTEP), donde estudié fisiología clínica del ejercicio y biomecánica. Enseñé kinesiología en El Paso Community College y después trabajé como investigador asociado en el programa de doctorado en fisioterapia de UTEP.",
      body:
        "Llegué a Stanford en 2022 con una beca posdoctoral de la Wu Tsai Human Performance Alliance. Desde 2024 trabajo en la División de Medicina Cardiovascular. Mis afiliaciones incluyen el Stanford Bioinformatics Center, el Stanford Cardiovascular Institute y la Wu Tsai Human Performance Alliance. Soy miembro de la American Heart Association, SACNAS, el American College of Sports Medicine y la National Strength and Conditioning Association.",
      heritage:
        "Como universitario de primera generación y científico mexicoamericano con raíces indígenas, impulso la mentoría inclusiva como asesor de mentores en Stanford OPA y mentor en el programa CVI MAVERICs. Participé en Stanford PRISM como parte de la generación de 2020.",
      cv: "Ver mi CV",
    },
    contact: {
      eyebrow: "Contacto",
      title: "¿Te interesa colaborar?",
      body:
        "Escríbeme con una breve descripción de la pregunta que quieres investigar y de la colaboración que tienes en mente.",
    },
    footer: {
      profilesLabel: "Perfiles profesionales",
    },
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

const educationByLocale = {
  en: [
    {
      type: "Postdoctoral training",
      title: "Myocardial biology and bioinformatics",
      institution: "Stanford University",
      period: "Aug 2024 — Present",
    },
    {
      type: "Postdoctoral fellowship",
      title: "Human performance and clinical exercise physiology",
      institution: "Stanford University",
      period: "Aug 2022 — Aug 2024",
    },
    {
      type: "PhD",
      title: "Interdisciplinary Health Science",
      institution: "Exercise Physiology · Biomechanics · University of Texas at El Paso",
      period: "Aug 2016 — May 2021",
    },
    {
      type: "MS",
      title: "Kinesiology",
      institution: "Clinical Exercise Physiology · University of Texas at El Paso",
      period: "Aug 2011 — Aug 2015",
    },
    {
      type: "BS",
      title: "Kinesiology",
      institution: "Physical Education · University of Texas at El Paso",
      period: "Aug 2007 — Aug 2011",
    },
  ],
  es: [
    {
      type: "Formación posdoctoral",
      title: "Biología del miocardio y bioinformática",
      institution: "Stanford University",
      period: "Ago. 2024 — Actualidad",
    },
    {
      type: "Beca posdoctoral",
      title: "Rendimiento humano y fisiología clínica del ejercicio",
      institution: "Stanford University",
      period: "Ago. 2022 — Ago. 2024",
    },
    {
      type: "Doctorado",
      title: "Ciencias interdisciplinarias de la salud",
      institution: "Fisiología del ejercicio · Biomecánica · University of Texas at El Paso",
      period: "Ago. 2016 — Mayo 2021",
    },
    {
      type: "Maestría",
      title: "Kinesiología",
      institution: "Fisiología clínica del ejercicio · University of Texas at El Paso",
      period: "Ago. 2011 — Ago. 2015",
    },
    {
      type: "Licenciatura",
      title: "Kinesiología",
      institution: "Educación física · University of Texas at El Paso",
      period: "Ago. 2007 — Ago. 2011",
    },
  ],
} as const;

const recentUpdatesByLocale = {
  en: {
    eyebrow: "Research updates",
    title: "2026",
    items: [
      {
        date: "Dec 17",
        dateTime: "2026-12-17",
        text: "Among 10,366 young athletes, 53 had complete right bundle branch block on expert review. Conventional ECG criteria identified 84.9% of them, compared with 62.3% for athlete-specific criteria. Specificity was above 99.9% for both.",
        href: "https://pubmed.ncbi.nlm.nih.gov/43200194/",
        action: "Read the paper",
      },
      {
        date: "Dec 16",
        dateTime: "2026-12-16",
        text: "Frontiers in Physiology accepted our manuscript on how muscles recover after exercise in people with neuromuscular diseases.",
        status: "In press",
      },
      {
        date: "Dec 13",
        dateTime: "2026-12-13",
        text: "We compared patterns of athletic identity among Fireball Extreme Challenge™ athletes from Mexico and the United States.",
        href: "https://doi.org/10.1177/01937235261513604",
        action: "Read the paper",
      },
      {
        date: "Dec 1",
        dateTime: "2026-12-01",
        text: "In 23 male youth hockey players, faster 10-yard running times were associated with faster skating times over the same distance. We found no clear evidence that this relationship changed after eight weeks of training.",
        href: "https://pubmed.ncbi.nlm.nih.gov/43117886/",
        action: "Read the paper",
      },
      {
        date: "Nov 24",
        dateTime: "2026-11-24",
        text: "In a MoTrPAC preprint, we identified seven patterns of molecular change in the hearts of rats during eight weeks of endurance training. One sustained pattern was associated with improved VO₂max.",
        href: "https://pubmed.ncbi.nlm.nih.gov/43134289/",
        action: "Read the preprint",
      },
      {
        date: "Nov 23",
        dateTime: "2026-11-23",
        text: "In a randomized crossover trial, 15 resistance-trained men completed an average of 10.7 more hack squat repetitions with citrulline malate than with placebo (95% CI, 1.4 to 20.0).",
        href: "https://pubmed.ncbi.nlm.nih.gov/43070796/",
        action: "Read the paper",
      },
      {
        date: "Nov 6",
        dateTime: "2026-11-06",
        text: "In Heart Rhythm, we reported reference values for QRS duration by age and sex using ECGs from 9,084 athletes aged 12–35.",
        href: "https://pubmed.ncbi.nlm.nih.gov/42988237/",
        action: "Read the paper",
      },
      {
        date: "Oct 12",
        dateTime: "2026-10-12",
        text: "Our study in Progress in Cardiovascular Diseases used clinical measurements to estimate peak oxygen uptake in 5,176 patients with heart failure.",
        href: "https://pubmed.ncbi.nlm.nih.gov/42863622/",
        action: "Read the paper",
      },
      {
        date: "Sep 14",
        dateTime: "2026-09-14",
        text: "In a MoTrPAC conference abstract, we examined how fitness and clinical measures relate to molecular profiles at rest and after exercise in sedentary adults.",
        href: "https://doi.org/10.1249/01.mss.0001263628.46584.b4",
        action: "DOI",
      },
      {
        date: "Sep 14",
        dateTime: "2026-09-14",
        text: "A second MoTrPAC conference abstract examined whether activity measured by accelerometer predicts cardiorespiratory fitness in sedentary adults.",
        href: "https://doi.org/10.1249/01.mss.0001260292.05388.29",
        action: "DOI",
      },
      {
        date: "Aug 21",
        dateTime: "2026-08-21",
        text: "Our critical review of sleep and muscle hypertrophy was published online in Strength & Conditioning Journal.",
        href: "https://doi.org/10.1519/SSC.0000000000001000",
        action: "Read the paper",
      },
      {
        date: "Aug 11",
        dateTime: "2026-08-11",
        text: "In 30 male basketball players, three-point accuracy was unrelated to dominant shoulder strength. Only one overhead test of the nondominant shoulder showed an association.",
        href: "https://pubmed.ncbi.nlm.nih.gov/42580351/",
        action: "PubMed",
      },
      {
        date: "2026",
        dateTime: "2026",
        text: "I received a two-year NHLBI LRP-REACH award for research in precision exercise medicine and was appointed Senior Editor at JSCR and SURPAS Financial Officer.",
      },
    ],
  },
  es: {
    eyebrow: "Novedades de investigación",
    title: "2026",
    items: [
      {
        date: "17 dic.",
        dateTime: "2026-12-17",
        text: "De 10 366 deportistas jóvenes, 53 tenían bloqueo completo de rama derecha según la revisión de expertos. Los criterios convencionales de ECG identificaron el 84,9 % de esos casos y los específicos para deportistas, el 62,3 %. La especificidad superó el 99,9 % con ambos.",
        href: "https://pubmed.ncbi.nlm.nih.gov/43200194/",
        action: "Leer el artículo",
      },
      {
        date: "16 dic.",
        dateTime: "2026-12-16",
        text: "Frontiers in Physiology aceptó nuestro manuscrito sobre la recuperación muscular después del ejercicio en personas con enfermedades neuromusculares.",
        status: "En prensa",
      },
      {
        date: "13 dic.",
        dateTime: "2026-12-13",
        text: "Comparamos los patrones de identidad deportiva de atletas de México y Estados Unidos que practican Fireball Extreme Challenge™.",
        href: "https://doi.org/10.1177/01937235261513604",
        action: "Leer el artículo",
      },
      {
        date: "1 dic.",
        dateTime: "2026-12-01",
        text: "En 23 jugadores juveniles de hockey, quienes corrían 10 yardas en menos tiempo también tendían a patinar esa distancia más rápido. No encontramos evidencia clara de que la relación cambiara tras ocho semanas de entrenamiento.",
        href: "https://pubmed.ncbi.nlm.nih.gov/43117886/",
        action: "Leer el artículo",
      },
      {
        date: "24 nov.",
        dateTime: "2026-11-24",
        text: "En una prepublicación de MoTrPAC identificamos siete patrones de cambio molecular en el corazón de ratas durante ocho semanas de entrenamiento aeróbico. Uno de los patrones sostenidos se asoció con la mejora del VO₂máx.",
        href: "https://pubmed.ncbi.nlm.nih.gov/43134289/",
        action: "Leer la prepublicación",
      },
      {
        date: "23 nov.",
        dateTime: "2026-11-23",
        text: "En un ensayo cruzado y aleatorizado, 15 hombres entrenados en fuerza completaron en promedio 10,7 repeticiones más de sentadilla en máquina hack con malato de citrulina que con placebo (IC del 95 %, de 1,4 a 20,0).",
        href: "https://pubmed.ncbi.nlm.nih.gov/43070796/",
        action: "Leer el artículo",
      },
      {
        date: "6 nov.",
        dateTime: "2026-11-06",
        text: "En Heart Rhythm publicamos valores de referencia de la duración del QRS según la edad y el sexo, a partir de electrocardiogramas de 9084 deportistas de 12 a 35 años.",
        href: "https://pubmed.ncbi.nlm.nih.gov/42988237/",
        action: "Leer el artículo",
      },
      {
        date: "12 oct.",
        dateTime: "2026-10-12",
        text: "En Progress in Cardiovascular Diseases publicamos un estudio en el que estimamos el consumo pico de oxígeno a partir de mediciones clínicas en 5176 pacientes con insuficiencia cardiaca.",
        href: "https://pubmed.ncbi.nlm.nih.gov/42863622/",
        action: "Leer el artículo",
      },
      {
        date: "14 sep.",
        dateTime: "2026-09-14",
        text: "En un resumen de congreso de MoTrPAC examinamos la relación de la aptitud física y las medidas clínicas con los perfiles moleculares en reposo y después del ejercicio en adultos sedentarios.",
        href: "https://doi.org/10.1249/01.mss.0001263628.46584.b4",
        action: "DOI",
      },
      {
        date: "14 sep.",
        dateTime: "2026-09-14",
        text: "En otro resumen de congreso de MoTrPAC estudiamos si la actividad medida por acelerometría permite predecir la aptitud cardiorrespiratoria en adultos sedentarios.",
        href: "https://doi.org/10.1249/01.mss.0001260292.05388.29",
        action: "DOI",
      },
      {
        date: "21 ago.",
        dateTime: "2026-08-21",
        text: "Nuestra revisión crítica sobre el sueño y la hipertrofia muscular se publicó en línea en Strength & Conditioning Journal.",
        href: "https://doi.org/10.1519/SSC.0000000000001000",
        action: "Leer el artículo",
      },
      {
        date: "11 ago.",
        dateTime: "2026-08-11",
        text: "En 30 jugadores de baloncesto, la precisión en tiros de tres puntos no se asoció con la fuerza del hombro dominante. Solo una prueba del hombro no dominante mostró una asociación.",
        href: "https://pubmed.ncbi.nlm.nih.gov/42580351/",
        action: "PubMed",
      },
      {
        date: "2026",
        dateTime: "2026",
        text: "Recibí un premio NHLBI LRP-REACH de dos años para investigar medicina del ejercicio de precisión y fui nombrado Editor Sénior en JSCR y Oficial Financiero de SURPAS.",
      },
    ],
  },
} as const;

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

export function PortfolioPage({ locale }: { locale: Locale }) {
  const copy = pageCopy[locale];
  const education = educationByLocale[locale];
  const recentUpdates = recentUpdatesByLocale[locale];
  const code = codeByLocale[locale];
  const cv = locale === "es" ? "/samuel-montalvo-cv-es.pdf?v=20261225b" : "/samuel-montalvo-cv.pdf?v=20261225b";
  const updates = recentUpdates.items.map(item => (
    <li key={item.text}>
      <time dateTime={item.dateTime}>{item.date}</time>
      <p>{item.text}</p>
      {"href" in item ? (
        <a href={item.href} target="_blank" rel="noreferrer">
          {item.action} <span className="sr-only">{item.date}</span>{externalIcon}
        </a>
      ) : "status" in item ? <span className="update-status">{item.status}</span> : null}
    </li>
  ));

  return (
    <>
      <a className="skip-link" href="#main-content">{copy.skip}</a>
      <StructuredData />
      <Navigation locale={locale} />
      <main lang={locale}>
        <header className="hero" id="top">
          <div className="hero-inner section-shell" id="main-content" tabIndex={-1}>
            <div className="hero-copy">
              <div className="hero-kicker">{copy.hero.title}</div>
              <h1>Samuel Montalvo<span>, PhD</span></h1>
              <p className="hero-affiliation"><strong>{copy.hero.role}</strong>{copy.hero.affiliation}</p>
              <p className="hero-question">{copy.hero.question}</p>
              <p className="hero-intro">{copy.hero.intro}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  {copy.hero.primary} <ArrowDown aria-hidden="true" />
                </a>
                <a className="button button-secondary" href={cv} download>
                  <Download aria-hidden="true" /> {copy.hero.secondary}
                </a>
              </div>
              <nav className="hero-links" aria-label={copy.footer.profilesLabel}>
                <a href="https://profiles.stanford.edu/samuel-montalvo-hernandez" target="_blank" rel="noreferrer">{copy.hero.profile} {externalIcon}</a>
                <a href="https://scholar.google.com/citations?user=whonnOUAAAAJ&hl=en" target="_blank" rel="noreferrer">Google Scholar {externalIcon}</a>
                <a href="https://orcid.org/0000-0003-3104-3428" target="_blank" rel="noreferrer">ORCID {externalIcon}</a>
                <a href="https://github.com/Samuelmontalvo" target="_blank" rel="noreferrer">GitHub {externalIcon}</a>
              </nav>
            </div>
            <div className="profile-card">
              <div className="portrait-frame">
                {/* Pre-sized static portraits use the local 480w/800w source set. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/samuel-montalvo-800.jpg"
                  srcSet="/samuel-montalvo-480.jpg 480w, /samuel-montalvo-800.jpg 800w"
                  sizes="(max-width: 760px) 152px, 348px"
                  alt={locale === "es" ? "Retrato de Samuel Montalvo" : "Portrait of Samuel Montalvo"}
                  width="800" height="800" loading="eager" fetchPriority="high"
                />
              </div>
            </div>
          </div>
          <ExerciseNetwork locale={locale} />
        </header>

        <section className="research-section section-shell" id="projects">
          <h2>{copy.research.title}</h2>
          <ProjectAreas locale={locale} />
          <section className="recent-updates" aria-labelledby="recent-updates-title">
            <header>
              <span className="eyebrow">{recentUpdates.title}</span>
              <h3 id="recent-updates-title">{recentUpdates.eyebrow}</h3>
            </header>
            <div>
              <ol>{updates.slice(0, 3)}</ol>
              <details>
                <summary>
                  {locale === "es" ? "Novedades anteriores" : "Earlier updates"}
                  <ChevronDown aria-hidden="true" />
                </summary>
                <ol start={4}>{updates.slice(3)}</ol>
              </details>
            </div>
          </section>
        </section>

        <section className="publications-section" id="publications">
          <div className="section-shell">
            <SelectedPapers locale={locale} cv={cv} />
          </div>
        </section>

        <section className="tools-section" id="tools">
          <div className="section-shell">
            <div className="section-heading">
              <h2>{copy.tools.title}</h2>
              <p>{copy.tools.intro}</p>
            </div>
            <ul id="apps" className="software-list">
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
                        {text.action} {externalIcon}
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
            <section id="code" className="code-section" aria-labelledby="code-section-title">
              <h3 id="code-section-title">{code.title}</h3>
              <div className="code-grid">
                {code.items.map((item) => (
                  <article className="code-card" key={item.title}>
                    <span>{item.type}</span>
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      {code.action} <span className="sr-only">{item.title}</span>{externalIcon}
                    </a>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>

        <section className="about-section section-shell" id="about">
          <div className="about-copy">
            <span className="eyebrow">{copy.about.eyebrow}</span>
            <h2>{copy.about.title}</h2>
            <p className="about-lead">{copy.about.lead}</p>
            <p>{copy.about.body}</p>
            <p>{copy.about.heritage}</p>
            <div className="about-links">
              <a
                href={cv}
                target="_blank"
                rel="noreferrer"
              >
                {copy.about.cv} {externalIcon}
              </a>
              <a href="#education">{copy.education.title} <ArrowDown aria-hidden="true" /></a>
              <a href="#service">{locale === "es" ? "Mentoría y servicio" : "Service"} <ArrowDown aria-hidden="true" /></a>
            </div>
          </div>
          <aside className="about-context" aria-label={locale === "es" ? "Afiliación y especialidad" : "Affiliation and expertise"}>
            <div><span>{locale === "es" ? "Área" : "Focus"}</span><p>{locale === "es" ? "Biología del ejercicio · Fisiología clínica del ejercicio · Ciencias del deporte · Biomecánica" : "Exercise biology · Clinical exercise physiology · Sport science · Biomechanics"}</p></div>
            <div><span>{locale === "es" ? "Certificaciones" : "Credentials"}</span><p>CPSS,*D · CSCS,*D · ACSM-CEP</p></div>
          </aside>
        </section>

        <section className="education-section section-shell" id="education">
          <h2>{copy.education.title}</h2>
          <div className="education-list">
            {education.map((item) => (
              <article className="education-row" key={`${item.type}-${item.period}`}>
                <span className="period">{item.period}</span>
                <h3><span>{item.type}</span> {item.title}</h3>
                <p>{item.institution}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="credentials-block section-shell" id="service">
          <h2>{copy.research.credentialsTitle}</h2>
          <div className="credentials-grid">
            {copy.research.credentials.map((group) => (
              <section key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.text}>
                      <span className="credential-year">{item.year}</span>
                      <p>
                        {item.text}
                        {"href" in item ? (
                          <>
                            {". "}
                            <a href={item.href} target="_blank" rel="noreferrer">{item.action}</a>
                          </>
                        ) : null}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-shell contact-inner">
            <span className="eyebrow">{copy.contact.eyebrow}</span>
            <h2>{copy.contact.title}</h2>
            <p>{copy.contact.body}</p>
            <div className="contact-actions">
              <a className="button button-light" href="mailto:smontal@stanford.edu">
                smontal@stanford.edu {arrowIcon}
              </a>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter locale={locale} />
    </>
  );
}

export default function Home() {
  return <PortfolioPage locale="en" />;
}
