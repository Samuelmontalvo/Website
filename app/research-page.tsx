import type { Locale } from "./page";
import { PageHeader, PageShell } from "./page-shell";
import { areas } from "./project-areas";
import { selectedPapers, SelectedPapers } from "./selected-papers";

const researchCopy = {
  en: {
    title: "Research",
    intro: "One study from each of my research areas, with its design, main result and source.",
    areas: "Research areas",
  },
  es: {
    title: "Investigación",
    intro: "Un estudio de cada una de mis áreas de investigación, con su diseño, resultado principal y fuente.",
    areas: "Áreas de investigación",
  },
} as const;

// The area links follow the order of the papers below them.
const areaLinks = selectedPapers.map(paper => areas.find(area => area.study === paper.id)!);

export function ResearchPage({ locale }: { locale: Locale }) {
  const copy = researchCopy[locale];

  return (
    <PageShell locale={locale} path="/research">
      <PageHeader title={copy.title} intro={copy.intro}>
        <nav className="page-links" aria-label={copy.areas}>
          {areaLinks.map(({ icon: Icon, study, ...area }) => (
            <a href={`#${study}`} key={study}><Icon aria-hidden="true" /> {area[locale].title}</a>
          ))}
        </nav>
      </PageHeader>
      <SelectedPapers locale={locale} />
    </PageShell>
  );
}
