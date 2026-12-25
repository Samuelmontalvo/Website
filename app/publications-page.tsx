import { Download } from "lucide-react";
import { Navigation } from "./navigation";
import type { Locale } from "./page";
import { PublicationBrowser } from "./publication-browser";
import { articleCount, firstAuthorCount, lastAuthorCount } from "./publication-stats";
import { SiteFooter } from "./site-footer";
import { StructuredData } from "./structured-data";

export function PublicationsPage({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const cv = es ? "/samuel-montalvo-cv-es.pdf?v=20261225b" : "/samuel-montalvo-cv.pdf?v=20261225b";
  return (
    <>
      <a className="skip-link" href="#main-content">{es ? "Ir al contenido" : "Skip to content"}</a>
      <StructuredData />
      <Navigation locale={locale} page="publications" />
      <main lang={locale} id="top">
        <div className="publications-page section-shell" id="main-content" tabIndex={-1}>
          <header className="selected-papers-heading">
            <div>
              <h1>{es ? "Publicaciones" : "Publications"}</h1>
              <p>
                {es
                  ? `Primer autor en ${firstAuthorCount} y último autor en ${lastAuthorCount} de ${articleCount} artículos revisados por pares. Un mismo estudio puede aparecer en más de un registro.`
                  : `First author on ${firstAuthorCount} and last author on ${lastAuthorCount} of ${articleCount} peer-reviewed articles. The same study can appear in more than one record.`}
              </p>
            </div>
            <a href={cv} download><Download aria-hidden="true" /> {es ? "CV completo (PDF)" : "Full CV (PDF)"}</a>
          </header>
          <PublicationBrowser locale={locale} />
        </div>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
