import { Activity, ArrowRight, Dna, HeartPulse, PersonStanding, Smartphone, Wind } from "lucide-react";
import type { Locale } from "./page";
import { pageHref } from "./site-pages";

// Each area links to one study on the Research page.
export const areas = [
  {
    icon: Dna,
    study: "motrpac-acute-multi-omics",
    en: {
      title: "Molecular responses",
      body: "In the Molecular Transducers of Physical Activity Consortium (MoTrPAC), I study how fitness relates to molecular changes in blood, muscle and fat after exercise.",
      link: "Explore the MoTrPAC preprint",
    },
    es: {
      title: "Respuestas moleculares",
      body: "En el consorcio MoTrPAC estudio cómo se relaciona la capacidad cardiorrespiratoria con los cambios moleculares en la sangre, el músculo y el tejido adiposo después del ejercicio.",
      link: "Consultar la prepublicación de MoTrPAC",
    },
  },
  {
    icon: Wind,
    study: "nmd-cpet-recovery",
    en: {
      title: "Exercise testing",
      body: "Cardiopulmonary exercise testing (CPET) measures how the body uses oxygen. I check gas exchange data, identify ventilatory thresholds and study recovery after exercise.",
      link: "Read the recovery study",
    },
    es: {
      title: "Pruebas de esfuerzo",
      body: "La prueba cardiopulmonar de ejercicio (CPET) mide cómo utiliza el cuerpo el oxígeno. Reviso los datos de intercambio gaseoso, identifico los umbrales ventilatorios y estudio la recuperación.",
      link: "Ver el estudio sobre recuperación",
    },
  },
  {
    icon: HeartPulse,
    study: "athlete-ecg-lvh",
    en: {
      title: "Sports cardiology",
      body: "What does a typical electrocardiogram (ECG) look like in a young athlete? I study how the voltage and duration of the QRS complex vary with age and sex.",
      link: "See the proposed ECG thresholds",
    },
    es: {
      title: "Cardiología deportiva",
      body: "¿Cómo es el electrocardiograma (ECG) de un deportista joven? Estudio cómo varían el voltaje y la duración del complejo QRS según la edad y el sexo.",
      link: "Ver los umbrales de ECG propuestos",
    },
  },
  {
    icon: PersonStanding,
    study: "basketball-monitoring",
    en: {
      title: "Sports performance",
      body: "With Stanford Baseball and international collaborators, I study how athletes adapt to training. We measure sprint times, jump height and the forces athletes produce.",
      link: "See the basketball season study",
    },
    es: {
      title: "Rendimiento deportivo",
      body: "Con el equipo de béisbol de Stanford y colegas de otros países, estudio cómo se adaptan los deportistas al entrenamiento. Medimos tiempos de carrera, altura de salto y fuerza.",
      link: "Ver el estudio de una temporada de baloncesto",
    },
  },
  {
    icon: Activity,
    study: "carotid-shear-stress",
    en: {
      title: "Vascular physiology",
      body: "How does exercise affect blood vessels? I compare carotid blood flow and shear stress, the frictional force per unit area that flowing blood exerts on the artery wall.",
      link: "Compare exercise modes",
    },
    es: {
      title: "Fisiología vascular",
      body: "¿Cómo afecta el ejercicio a los vasos sanguíneos? Comparo el flujo sanguíneo en la carótida y el esfuerzo de cizallamiento, la fuerza de fricción por unidad de superficie que la sangre ejerce sobre la pared arterial.",
      link: "Comparar modalidades de ejercicio",
    },
  },
  {
    icon: Smartphone,
    study: "my-heart-counts",
    en: {
      title: "Digital health",
      body: "Can personalized text messages help people walk more? The My Heart Counts trial, whose protocol I coauthored, is recruiting participants to test this in English and Spanish.",
      link: "Explore the trial protocol",
    },
    es: {
      title: "Salud digital",
      body: "¿Pueden los mensajes de texto personalizados ayudar a que las personas caminen más? El ensayo My Heart Counts, de cuyo protocolo soy coautor, está reclutando participantes para responder a esta pregunta en inglés y español.",
      link: "Consultar el protocolo del ensayo",
    },
  },
] as const;

export function ProjectAreas({ locale }: { locale: Locale }) {
  return (
    <div className="project-grid" id="research-areas">
      {areas.map(({ icon: Icon, study, ...area }) => (
        <article key={study} className="project-card">
          <Icon size={28} aria-hidden="true" />
          <h3>{area[locale].title}</h3>
          <p>{area[locale].body}</p>
          <a href={`${pageHref("/research", locale)}#${study}`}>{area[locale].link} <ArrowRight aria-hidden="true" /></a>
        </article>
      ))}
    </div>
  );
}
