import { Download } from "lucide-react";
import type { Locale } from "./page";
import { PageHeader, PageShell } from "./page-shell";
import { PublicationBrowser } from "./publication-browser";
import { articleCount, firstAuthorCount, lastAuthorCount } from "./publication-stats";
import { cvHref } from "./site-pages";

export function PublicationsPage({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <PageShell locale={locale} path="/publications">
      <PageHeader
        title={es ? "Publicaciones" : "Publications"}
        intro={es
          ? `Primer autor en ${firstAuthorCount} y último autor en ${lastAuthorCount} de ${articleCount} artículos revisados por pares. Un mismo estudio puede aparecer en más de un registro.`
          : `First author on ${firstAuthorCount} and last author on ${lastAuthorCount} of ${articleCount} peer-reviewed articles. The same study can appear in more than one record.`}
      >
        <div className="page-links">
          <a href={cvHref(locale)} download><Download aria-hidden="true" /> {es ? "CV completo (PDF)" : "Full CV (PDF)"}</a>
        </div>
      </PageHeader>
      <div className="publications-page section-shell">
        <PublicationBrowser locale={locale} />
      </div>
    </PageShell>
  );
}
