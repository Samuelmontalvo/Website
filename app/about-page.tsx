import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Locale } from "./page";
import { PageShell } from "./page-shell";
import { cvHref } from "./site-pages";

// The university's repository opens over http only.
const thesisRecord = "http://eprints.uanl.mx/31086/";

const aboutCopy = {
  en: {
    eyebrow: "About me",
    title: "From El Paso to Stanford",
    lead:
      "I was born in Ciudad Juárez, Chihuahua, Mexico, and went to elementary school there. I then migrated to El Paso, Texas, where I did the rest of my schooling. I am a US citizen.",
    training:
      "I earned my bachelor's, master's, and doctoral degrees at The University of Texas at El Paso, where I studied clinical exercise physiology and biomechanics. I taught kinesiology at El Paso Community College and later worked as a research associate in UTEP’s Doctor of Physical Therapy program.",
    body:
      "I joined Stanford in 2022 as a Wu Tsai Human Performance Alliance postdoctoral fellow. Since 2024, I have worked in the Division of Cardiovascular Medicine. My affiliations include the Stanford Bioinformatics Center, the Stanford Cardiovascular Institute, and the Wu Tsai Human Performance Alliance. I belong to the American Heart Association, SACNAS, the American College of Sports Medicine and the National Strength and Conditioning Association.",
    heritage:
      "As a first-generation college graduate and Mexican American scientist with Indigenous heritage, I am committed to inclusive mentorship as a Stanford OPA Postdoctoral Mentoring Coach and a mentor for CVI MAVERICs. I was a participant in the 2020 Stanford PRISM cohort.",
    cv: "View my CV",
    educationTitle: "Academic training",
    serviceTitle: "Funding, service and honors",
    service: [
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
          { year: "2025–26", text: "Thesis co-supervisor, Pablo Tadeo Ríos Gallardo, UANL", href: thesisRecord, action: "Read the thesis" },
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
  es: {
    eyebrow: "Sobre mí",
    title: "De El Paso a Stanford",
    lead:
      "Nací en Ciudad Juárez, Chihuahua, México, donde estudié la primaria. Después emigré a El Paso, Texas, donde hice el resto de mis estudios. Soy ciudadano estadounidense.",
    training:
      "Cursé la licenciatura, la maestría y el doctorado en la Universidad de Texas en El Paso (UTEP), donde estudié fisiología clínica del ejercicio y biomecánica. Enseñé kinesiología en El Paso Community College y después trabajé como investigador asociado en el programa de doctorado en fisioterapia de UTEP.",
    body:
      "Llegué a Stanford en 2022 con una beca posdoctoral de la Wu Tsai Human Performance Alliance. Desde 2024 trabajo en la División de Medicina Cardiovascular. Mis afiliaciones incluyen el Stanford Bioinformatics Center, el Stanford Cardiovascular Institute y la Wu Tsai Human Performance Alliance. Soy miembro de la American Heart Association, SACNAS, el American College of Sports Medicine y la National Strength and Conditioning Association.",
    heritage:
      "Como universitario de primera generación y científico mexicoamericano con raíces indígenas, impulso la mentoría inclusiva como asesor de mentores en Stanford OPA y mentor en el programa CVI MAVERICs. Participé en Stanford PRISM como parte de la generación de 2020.",
    cv: "Ver mi CV",
    educationTitle: "Formación académica",
    serviceTitle: "Financiamiento, servicio y distinciones",
    service: [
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
          { year: "2025–26", text: "Codirector de la tesis de Pablo Tadeo Ríos Gallardo, UANL", href: thesisRecord, action: "Leer la tesis" },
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
} as const;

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

export function AboutPage({ locale }: { locale: Locale }) {
  const copy = aboutCopy[locale];

  return (
    <PageShell locale={locale} path="/about">
      <section className="about-section section-shell">
        <div className="about-copy" id="main-content" tabIndex={-1}>
          <span className="eyebrow">{copy.eyebrow}</span>
          <h1>{copy.title}</h1>
          <p className="about-lead">{copy.lead}</p>
          <p>{copy.training}</p>
          <p>{copy.body}</p>
          <p>{copy.heritage}</p>
          <div className="page-links">
            <a href={cvHref(locale)} target="_blank" rel="noreferrer">
              {copy.cv} <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="#education">{copy.educationTitle} <ArrowDown aria-hidden="true" /></a>
            <a href="#service">{locale === "es" ? "Mentoría y servicio" : "Service"} <ArrowDown aria-hidden="true" /></a>
          </div>
        </div>
        <aside className="about-context" aria-label={locale === "es" ? "Afiliación y especialidad" : "Affiliation and expertise"}>
          <div><span>{locale === "es" ? "Área" : "Focus"}</span><p>{locale === "es" ? "Biología del ejercicio · Fisiología clínica del ejercicio · Ciencias del deporte · Biomecánica" : "Exercise biology · Clinical exercise physiology · Sport science · Biomechanics"}</p></div>
          <div><span>{locale === "es" ? "Certificaciones" : "Credentials"}</span><p>CPSS,*D · CSCS,*D · ACSM-CEP</p></div>
        </aside>
      </section>

      <section className="education-section section-shell" id="education">
        <h2>{copy.educationTitle}</h2>
        <div className="education-list">
          {educationByLocale[locale].map((item) => (
            <article className="education-row" key={`${item.type}-${item.period}`}>
              <span className="period">{item.period}</span>
              <h3><span>{item.type}</span> {item.title}</h3>
              <p>{item.institution}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="credentials-block section-shell" id="service">
        <h2>{copy.serviceTitle}</h2>
        <div className="credentials-grid">
          {copy.service.map((group) => (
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
    </PageShell>
  );
}
