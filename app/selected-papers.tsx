import type { Locale } from "./page";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { articleCount, firstAuthorCount, lastAuthorCount, type AuthorRole } from "./publication-stats";
import { publicationGroups, totalPublicationCount } from "./publications-data";
import { ResultChart, type ChartRow } from "./result-chart";
import { cvHref, pageHref } from "./site-pages";

type LocalizedText = Record<Locale, string>;

type SelectedPaper = {
  id: string;
  year: string;
  role: AuthorRole;
  title: string;
  question: LocalizedText;
  journal: string;
  doi: string;
  focus: LocalizedText;
  design: LocalizedText;
  result: LocalizedText;
  source: LocalizedText;
  // Links to the table or figure the plotted values come from, when it is open access.
  sourceHref?: string;
  chart?: { title: LocalizedText; max: number; rows: ChartRow[] };
  table?: { title: LocalizedText; head?: LocalizedText[]; rows: LocalizedText[][] };
};

const same = (text: string): LocalizedText => ({ en: text, es: text });

// Every value below comes from the cited paper. Keep the source note in step with any edit.
export const selectedPapers: SelectedPaper[] = [
  {
    id: "motrpac-acute-multi-omics",
    year: "2026",
    role: "coauthor",
    question: {
      en: "Do blood, muscle and fat respond alike to exercise?",
      es: "¿Responden igual al ejercicio la sangre, el músculo y el tejido adiposo?",
    },
    title:
      "Multi-Omic, Multi-Tissue Responses to Acute Exercise in Sedentary Adults: Findings from the Molecular Transducers of Physical Activity Consortium",
    journal: "bioRxiv · MoTrPAC Study Group · Katz et al.",
    doi: "10.64898/2026.02.27.702183",
    focus: { en: "MoTrPAC · Preprint (no peer review)", es: "MoTrPAC · Prepublicación sin revisión por pares" },
    design: {
      en: "175 sedentary adults randomized to one session of endurance exercise, resistance exercise or rest.",
      es: "175 adultos sedentarios asignados al azar a una sesión de ejercicio aeróbico, ejercicio de fuerza o reposo.",
    },
    result: {
      en: "Most changes appeared in only one tissue. Of 8,929 transcripts that changed in muscle, 40% also changed in blood, but only 1% in fat.",
      es: "La mayoría de los cambios aparecieron en un solo tejido. De los 8929 transcritos que cambiaron en el músculo, el 40\u00a0% también cambió en la sangre, pero solo el 1\u00a0% en el tejido adiposo.",
    },
    chart: {
      title: { en: "Muscle changes also found in another tissue", es: "Cambios del músculo también presentes en otro tejido" },
      max: 100,
      rows: [
        { label: { en: "Transcripts, blood", es: "Transcritos, sangre" }, value: 40, text: same("40%"), emphasis: true },
        { label: { en: "Transcripts, fat", es: "Transcritos, tejido adiposo" }, value: 1, text: same("1%") },
        { label: { en: "Metabolites, blood", es: "Metabolitos, sangre" }, value: 68, text: same("68%"), emphasis: true },
        { label: { en: "Metabolites, fat", es: "Metabolitos, tejido adiposo" }, value: 11, text: same("11%") },
      ],
    },
    source: {
      en: "Share of 8,929 transcripts and 106 metabolites. Redrawn from the Results text; see Figure 2",
      es: "Proporción de 8929 transcritos y 106 metabolitos. Elaborado con datos del texto de resultados; ver la figura 2",
    },
    sourceHref: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13184684/#F2",
  },
  {
    id: "athlete-ecg-lvh",
    year: "2026",
    role: "first",
    question: {
      en: "How does ECG voltage vary by sex in young athletes?",
      es: "¿Cómo varía el voltaje del ECG según el sexo en deportistas jóvenes?",
    },
    title: "Sex-Specific Electrocardiographic Criteria for Left Ventricular Hypertrophy in Young Athletes",
    journal: "Heart Rhythm · Montalvo et al.",
    doi: "10.1016/j.hrthm.2025.03.162",
    focus: { en: "Sports cardiology · ECG screening", es: "Cardiología deportiva · Evaluación con ECG" },
    design: {
      en: "Retrospective analysis of digital ECGs from 9,254 athletes aged 12–35.",
      es: "Análisis retrospectivo de los ECG digitales de 9254 deportistas de 12 a 35 años.",
    },
    result: {
      en: "QRS voltages were higher in males, which supports separate thresholds by sex. Voltage alone cannot diagnose left ventricular hypertrophy.",
      es: "Los voltajes del QRS fueron más altos en los varones, lo que respalda umbrales distintos por sexo. El voltaje por sí solo no permite diagnosticar hipertrofia ventricular izquierda.",
    },
    table: {
      title: { en: "Proposed thresholds (99th percentile)", es: "Umbrales propuestos (percentil 99)" },
      head: [{ en: "Criterion", es: "Criterio" }, { en: "Male", es: "Varones" }, { en: "Female", es: "Mujeres" }],
      rows: [
        [same("Sokolow–Lyon"), { en: ">6.8 mV", es: ">6,8 mV" }, { en: ">4.7 mV", es: ">4,7 mV" }],
        [{ en: "Limb-lead score", es: "Derivaciones de miembros" }, { en: ">2.3 mV", es: ">2,3 mV" }, { en: ">1.9 mV", es: ">1,9 mV" }],
      ],
    },
    source: { en: "Values from the abstract", es: "Valores del resumen" },
  },
  {
    id: "nmd-cpet-recovery",
    year: "2025",
    role: "coauthor",
    question: {
      en: "How quickly does oxygen uptake fall after exercise?",
      es: "¿Cuánto tarda en bajar el consumo de oxígeno tras el ejercicio?",
    },
    title: "Cardiopulmonary Recovery After Maximal Exercise in Individuals with Neuromuscular Disease and Limited Mobility",
    journal: "Journal of Clinical Medicine · Blumberg et al.",
    doi: "10.3390/jcm14124190",
    focus: { en: "Exercise testing · Neuromuscular disease", es: "Prueba de esfuerzo · Enfermedad neuromuscular" },
    // Table 3 reports the analyzed groups and medians. The abstract gives recruitment counts and means.
    design: {
      en: "Maximal cardiopulmonary exercise tests in 32 people with neuromuscular disease and 15 healthy controls.",
      es: "Pruebas cardiopulmonares de esfuerzo máximo en 32 personas con enfermedad neuromuscular y 15 personas sanas.",
    },
    result: {
      en: "Oxygen uptake took a median of 90 seconds to fall to half its peak in people with neuromuscular disease and 60 seconds in controls (p = 0.02).",
      es: "El consumo de oxígeno tardó una mediana de 90 segundos en bajar a la mitad de su valor pico en las personas con enfermedad neuromuscular y de 60 segundos en las personas sanas (p = 0,02).",
    },
    chart: {
      title: { en: "Seconds to half of peak oxygen uptake", es: "Segundos hasta la mitad del consumo pico de oxígeno" },
      max: 240,
      rows: [
        { label: { en: "Neuromuscular disease", es: "Enfermedad neuromuscular" }, value: 90, low: 50, high: 210, text: same("90 (50–210)"), emphasis: true },
        { label: { en: "Healthy controls", es: "Personas sanas" }, value: 60, low: 30, high: 180, text: same("60 (30–180)") },
      ],
    },
    source: { en: "Median and full range. Redrawn from Table 3", es: "Mediana e intervalo completo. Elaborado con datos de la tabla 3" },
    sourceHref: "https://www.mdpi.com/2077-0383/14/12/4190",
  },
  {
    id: "basketball-monitoring",
    year: "2026",
    role: "last",
    question: {
      en: "Can jump and strength tests predict basketball results?",
      es: "¿Pueden las pruebas de salto y fuerza predecir los resultados en baloncesto?",
    },
    title:
      "Longitudinal Changes in Countermovement Jump and Isometric Mid-Thigh Pull Metrics and Their Relationship With On-Court Basketball Performance in Elite Female Collegiate Basketball Players",
    journal: "Journal of Strength and Conditioning Research · Aguila Camacho et al.",
    doi: "10.1519/JSC.0000000000005468",
    focus: { en: "Sports performance · Athlete monitoring", es: "Rendimiento deportivo · Seguimiento de deportistas" },
    design: {
      en: "18 collegiate women tested over 33 weeks, with results linked to 24 games.",
      es: "18 jugadoras universitarias evaluadas durante 33 semanas, con resultados vinculados a 24 partidos.",
    },
    result: {
      en: "One jump measure, the modified reactive strength index, was related to point differential. No single test predicted game results well.",
      es: "Una medida del salto, el índice de fuerza reactiva modificado, se relacionó con la diferencia de puntos. Ninguna prueba por sí sola predijo bien los resultados.",
    },
    table: {
      title: { en: "Link with point differential", es: "Relación con la diferencia de puntos" },
      rows: [
        [{ en: "Reactive strength index", es: "Índice de fuerza reactiva" }, { en: "ρ = 0.46 (p = 0.024)", es: "ρ = 0,46 (p = 0,024)" }],
        [{ en: "Variance predicted by any one test", es: "Varianza predicha por una sola prueba" }, { en: "4% or less", es: "4\u00a0% o menos" }],
      ],
    },
    source: { en: "Values from the abstract; prediction was cross-validated", es: "Valores del resumen; predicción con validación cruzada" },
  },
  {
    id: "carotid-shear-stress",
    year: "2022",
    role: "first",
    question: {
      en: "Which exercises produce the most carotid shear stress?",
      es: "¿Qué ejercicios generan más esfuerzo de cizallamiento en la carótida?",
    },
    title:
      "Differences in Blood Flow Patterns and Endothelial Shear Stress at the Carotid Artery Using Different Exercise Modalities and Intensities",
    journal: "Frontiers in Physiology · Montalvo et al.",
    doi: "10.3389/fphys.2022.857816",
    focus: { en: "Vascular physiology · Carotid blood flow", es: "Fisiología vascular · Flujo sanguíneo carotídeo" },
    design: {
      en: "14 young adults completed six exercises at three intensities, with ultrasound of the carotid artery.",
      es: "14 adultos jóvenes realizaron seis ejercicios a tres intensidades, con ecografía de la arteria carótida.",
    },
    result: {
      en: "High-intensity treadmill exercise produced the highest estimated shear stress. It was significantly higher than every other high-intensity exercise except cycling.",
      es: "El ejercicio de alta intensidad en cinta generó el mayor esfuerzo de cizallamiento estimado. Fue significativamente mayor que en los demás ejercicios de alta intensidad, excepto el ciclismo.",
    },
    chart: {
      title: { en: "Shear stress at high intensity (dynes/cm²)", es: "Esfuerzo de cizallamiento a alta intensidad (dinas/cm²)" },
      max: 105,
      rows: [
        { label: { en: "Treadmill", es: "Cinta" }, value: 84.7, low: 75, high: 94.4, text: { en: "84.7 ± 9.7", es: "84,7 ± 9,7" }, emphasis: true },
        { label: { en: "Cycling", es: "Ciclismo" }, value: 77.5, low: 57.2, high: 97.8, text: { en: "77.5 ± 20.3", es: "77,5 ± 20,3" } },
        { label: { en: "Arm cycling", es: "Ergómetro de brazos" }, value: 57.8, low: 37.1, high: 78.5, text: { en: "57.8 ± 20.7", es: "57,8 ± 20,7" } },
        { label: { en: "Squat", es: "Sentadilla" }, value: 56.8, low: 43.2, high: 70.4, text: { en: "56.8 ± 13.6", es: "56,8 ± 13,6" } },
        { label: { en: "Biceps curl", es: "Curl de bíceps" }, value: 50.7, low: 36, high: 65.4, text: { en: "50.7 ± 14.7", es: "50,7 ± 14,7" } },
        { label: { en: "Bench press", es: "Press de banca" }, value: 45.6, low: 31.9, high: 59.3, text: { en: "45.6 ± 13.7", es: "45,6 ± 13,7" } },
      ],
    },
    source: { en: "Mean ± SD. Redrawn from Table 2", es: "Media ± DE. Elaborado con datos de la tabla 2" },
    sourceHref: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9127153/#T2",
  },
  {
    id: "my-heart-counts",
    year: "2026",
    role: "coauthor",
    question: {
      en: "Can personalized messages increase daily steps?",
      es: "¿Pueden los mensajes personalizados aumentar los pasos diarios?",
    },
    title:
      "Design and Rationale of the My Heart Counts Cardiovascular Health Study: A Large-Scale, Fully Digital Biobank, and Randomized Trial of Large Language Model-Driven Coaching of Physical Activity",
    journal: "American Journal of Preventive Cardiology · Schmiedmayer et al.",
    doi: "10.1016/j.ajpc.2026.101565",
    focus: { en: "Digital health · Trial protocol", es: "Salud digital · Protocolo de ensayo clínico" },
    design: {
      en: "Randomized crossover trial within a smartphone cohort study. Each participant receives both types of message in separate periods.",
      es: "Ensayo cruzado y aleatorizado dentro de un estudio de cohorte con teléfonos inteligentes. Cada participante recibe ambos tipos de mensaje en periodos distintos.",
    },
    result: {
      en: "No results yet. Recruitment began in March 2026 and was ongoing when the protocol was published.",
      es: "Aún no hay resultados. El reclutamiento comenzó en marzo de 2026 y seguía abierto cuando se publicó el protocolo.",
    },
    table: {
      title: { en: "Trial at a glance", es: "El ensayo en breve" },
      rows: [
        [{ en: "Comparison", es: "Comparación" }, { en: "Language-model vs. generic messages", es: "Mensajes de un modelo de lenguaje frente a genéricos" }],
        [{ en: "Main outcome", es: "Variable principal" }, { en: "Change in daily steps", es: "Cambio en los pasos diarios" }],
        [{ en: "Enrollment target", es: "Meta de inclusión" }, { en: "15,000 adults, US and UK", es: "15\u00a0000 adultos, EE. UU. y Reino Unido" }],
      ],
    },
    source: { en: "Details from the abstract", es: "Datos del resumen" },
  },
];

const selectedCopy = {
  en: {
    title: "Selected papers",
    design: "Design",
    result: "Result",
    source: "source",
    roles: { first: "First author", last: "Last author", coauthor: "Coauthor" },
    newTab: "opens in a new tab",
    cv: "Full CV (PDF)",
    all: `Browse all ${totalPublicationCount} records`,
    authorship: `First author on ${firstAuthorCount} and last author on ${lastAuthorCount} of the ${articleCount} articles.`,
    categories: {
      "peer-reviewed": "peer-reviewed articles",
      preprints: "preprints",
      abstracts: "conference abstracts and proceedings",
    },
  },
  es: {
    title: "Trabajos seleccionados",
    design: "Diseño",
    result: "Resultado",
    source: "fuente",
    roles: { first: "Primer autor", last: "Último autor", coauthor: "Coautor" },
    newTab: "se abre en una pestaña nueva",
    cv: "CV completo (PDF)",
    all: `Consultar los ${totalPublicationCount} registros`,
    authorship: `Primer autor en ${firstAuthorCount} y último autor en ${lastAuthorCount} de los ${articleCount} artículos.`,
    categories: {
      "peer-reviewed": "artículos revisados por pares",
      preprints: "prepublicaciones",
      abstracts: "resúmenes y actas de congresos",
    },
  },
} as const;

export function SelectedPapers({ locale }: { locale: Locale }) {
  const copy = selectedCopy[locale];
  // The publications page and the updates on the home page cover accepted work awaiting publication.
  const counts = publicationGroups
    .filter(group => group.id !== "accepted")
    .map(({ id, items }) => `${items.length} ${copy.categories[id]}`);

  return (
    <section id="selected-papers" className="selected-papers section-shell" aria-labelledby="selected-papers-title">
      <header className="selected-papers-heading">
        <div>
          <h2 id="selected-papers-title">{copy.title}</h2>
          <p>{new Intl.ListFormat(locale).format(counts)}. {copy.authorship}</p>
        </div>
        <div className="selected-papers-actions">
          <a href={pageHref("/publications", locale)}>{copy.all} <ArrowRight aria-hidden="true" /></a>
          <a href={cvHref(locale)} download><Download aria-hidden="true" /> {copy.cv}</a>
        </div>
      </header>

      <div className="selected-paper-grid">
        {selectedPapers.map((paper) => (
          <article className="selected-paper-card" id={paper.id} key={paper.id} tabIndex={-1}>
            <div className="selected-paper-summary">
              <div className="selected-paper-meta">
                <span>{paper.focus[locale]}</span>
                <time dateTime={paper.year}>{paper.year}</time>
              </div>
              <h3>{paper.question[locale]}</h3>
              <dl>
                <div><dt>{copy.design}</dt><dd>{paper.design[locale]}</dd></div>
                <div><dt>{copy.result}</dt><dd>{paper.result[locale]}</dd></div>
              </dl>
            </div>
            <figure className="selected-paper-figure">
              {paper.chart && (
                <ResultChart title={paper.chart.title[locale]} max={paper.chart.max} rows={paper.chart.rows} locale={locale} />
              )}
              {paper.table && (
                <table className="result-table">
                  <caption>{paper.table.title[locale]}</caption>
                  {paper.table.head && (
                    <thead><tr>{paper.table.head.map(cell => <th scope="col" key={cell.en}>{cell[locale]}</th>)}</tr></thead>
                  )}
                  <tbody>
                    {paper.table.rows.map(([label, ...cells]) => (
                      <tr key={label.en}>
                        <th scope="row">{label[locale]}</th>
                        {cells.map(cell => <td key={cell.en}>{cell[locale]}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <figcaption>
                {paper.source[locale]}
                {paper.sourceHref && (
                  <> (<a href={paper.sourceHref} target="_blank" rel="noreferrer">{copy.source}<span className="sr-only"> ({copy.newTab})</span></a>)</>
                )}
                .
              </figcaption>
            </figure>
            <div className="selected-paper-body">
              <cite lang="en">{paper.title}</cite>
              <span lang="en" className="selected-paper-journal">{paper.journal}</span>
              <div className="publication-meta">
                <span className="role-label">{copy.roles[paper.role]}</span>
                <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noreferrer" aria-label={`DOI · ${paper.title} (${copy.newTab})`}>
                  doi:{paper.doi} <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
