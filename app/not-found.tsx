import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader, PageShell } from "./page-shell";
import { requestLocale } from "./request-locale";
import { pageHref, sitePages } from "./site-pages";

const notFoundCopy = {
  en: {
    title: "Page not found",
    intro: "No page on this site has that address. You can continue from here:",
    links: "Continue from here",
  },
  es: {
    title: "Página no encontrada",
    intro: "Ninguna página de este sitio tiene esa dirección. Puedes continuar desde aquí:",
    links: "Continuar desde aquí",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  // Without this, the layout would present a missing page as the home page to search engines.
  return { title: notFoundCopy[await requestLocale()].title, alternates: null };
}

export default async function NotFound() {
  const locale = await requestLocale();
  const { title, intro, links } = notFoundCopy[locale];

  return (
    <PageShell locale={locale}>
      <PageHeader title={title} intro={intro}>
        <nav className="page-links" aria-label={links}>
          {sitePages.map(page => (
            <a href={pageHref(page.path, locale)} key={page.path}>{page[locale]} <ArrowRight aria-hidden="true" /></a>
          ))}
        </nav>
      </PageHeader>
    </PageShell>
  );
}
