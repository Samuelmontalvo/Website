import { ArrowRight, ArrowUpRight, ChevronDown, Download } from "lucide-react";
import { ExerciseNetwork } from "./exercise-network";
import { OldLinks } from "./old-links";
import { PageShell } from "./page-shell";
import { ProjectAreas } from "./project-areas";
import { cvHref, pageHref } from "./site-pages";

const externalIcon = <ArrowUpRight aria-hidden="true" />;

export type Locale = "en" | "es";

const homeCopy = {
  en: {
    title: "Exercise biology",
    role: "Postdoctoral Scholar in Cardiovascular Medicine",
    affiliation: "Stanford University School of Medicine",
    question: "Why do people respond differently to exercise?",
    intro: "I study how exercise changes molecules in blood and muscle, how patients recover after an exercise test, and how athletes adapt to training.",
    primary: "Explore research",
    secondary: "Download CV",
    profile: "Stanford profile",
    profilesLabel: "Professional profiles",
    researchTitle: "Research areas",
  },
  es: {
    title: "Biología del ejercicio",
    role: "Investigador posdoctoral en Medicina Cardiovascular",
    affiliation: "Facultad de Medicina de la Universidad de Stanford",
    question: "¿Por qué respondemos de forma distinta al ejercicio?",
    intro: "Estudio los cambios moleculares en sangre y músculo tras el ejercicio, la recuperación de pacientes después de una prueba de esfuerzo y la adaptación de deportistas al entrenamiento.",
    primary: "Ver investigación",
    secondary: "Descargar CV",
    profile: "Perfil de Stanford",
    profilesLabel: "Perfiles profesionales",
    researchTitle: "Áreas de investigación",
  },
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
        text: "De 10\u00a0366 deportistas jóvenes, 53 tenían bloqueo completo de rama derecha según la revisión de expertos. Los criterios convencionales de ECG identificaron el 84,9\u00a0% de esos casos y los específicos para deportistas, el 62,3\u00a0%. La especificidad superó el 99,9\u00a0% con ambos.",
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
        text: "En un ensayo cruzado y aleatorizado, 15 hombres entrenados en fuerza completaron en promedio 10,7 repeticiones más de sentadilla en máquina hack con malato de citrulina que con placebo (IC del 95\u00a0%, de 1,4 a 20,0).",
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

export function HomePage({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const recentUpdates = recentUpdatesByLocale[locale];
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
    <PageShell locale={locale} path="/">
      <OldLinks locale={locale} />
      <header className="hero">
        <div className="hero-inner section-shell" id="main-content" tabIndex={-1}>
          <div className="hero-copy">
            <div className="hero-kicker">{copy.title}</div>
            <h1>Samuel Montalvo<span>, PhD</span></h1>
            <p className="hero-affiliation"><strong>{copy.role}</strong>{copy.affiliation}</p>
            <p className="hero-question">{copy.question}</p>
            <p className="hero-intro">{copy.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={pageHref("/research", locale)}>
                {copy.primary} <ArrowRight aria-hidden="true" />
              </a>
              <a className="button button-secondary" href={cvHref(locale)} download>
                <Download aria-hidden="true" /> {copy.secondary}
              </a>
            </div>
            <nav className="hero-links" aria-label={copy.profilesLabel}>
              <a href="https://profiles.stanford.edu/samuel-montalvo-hernandez" target="_blank" rel="noreferrer">{copy.profile} {externalIcon}</a>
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
        <h2>{copy.researchTitle}</h2>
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
    </PageShell>
  );
}

export default function Home() {
  return <HomePage locale="en" />;
}
