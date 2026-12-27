import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Navigation } from "./navigation";
import type { Locale } from "./page";
import { SiteFooter } from "./site-footer";
import type { PagePath } from "./site-pages";
import { StructuredData } from "./structured-data";

const shellCopy = {
  en: {
    skip: "Skip to content",
    contact: {
      eyebrow: "Contact",
      title: "Interested in working together?",
      body:
        "If your project overlaps with my work, email me with a short description of the question and the collaboration you have in mind.",
    },
  },
  es: {
    skip: "Ir al contenido",
    contact: {
      eyebrow: "Contacto",
      title: "¿Te interesa colaborar?",
      body:
        "Escríbeme con una breve descripción de la pregunta que quieres investigar y de la colaboración que tienes en mente.",
    },
  },
} as const;

// Everything the pages share. Each page marks its first block with id="main-content" for the skip link.
// The "page not found" page has no path: no tab is marked and the language switch opens the home page.
export function PageShell({ locale, path, children }: { locale: Locale; path?: PagePath; children: ReactNode }) {
  const { skip, contact } = shellCopy[locale];

  return (
    <>
      <a className="skip-link" href="#main-content">{skip}</a>
      <StructuredData />
      <Navigation locale={locale} path={path} />
      <main lang={locale} id="top">
        {children}
        <section className="contact-section" id="contact">
          <div className="section-shell contact-inner">
            <span className="eyebrow">{contact.eyebrow}</span>
            <h2>{contact.title}</h2>
            <p>{contact.body}</p>
            <div className="contact-actions">
              <a className="button button-light" href="mailto:smontal@stanford.edu">
                smontal@stanford.edu <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export function PageHeader({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <header className="page-header">
      <div className="section-shell" id="main-content" tabIndex={-1}>
        <h1>{title}</h1>
        <p>{intro}</p>
        {children}
      </div>
    </header>
  );
}
