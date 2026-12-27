"use client";

import { useSyncExternalStore } from "react";
import { MobileMenu } from "./mobile-menu";
import type { Locale } from "./page";
import { pageHref, sitePages, type PagePath } from "./site-pages";

function onHashChange(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

export function Navigation({ locale, path }: { locale: Locale; path?: PagePath }) {
  const es = locale === "es";
  // Switching language keeps a link to a specific study or section.
  const hash = useSyncExternalStore(onHashChange, () => window.location.hash, () => "");

  const links = [
    ...sitePages.map(page => ({ href: pageHref(page.path, locale), label: page[locale], current: page.path === path })),
    // Contact is at the end of every page.
    { href: "#contact", label: es ? "Contacto" : "Contact", current: false },
  ].map(({ href, label, current }) => (
    <a
      key={href}
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")}
    >
      {label}
    </a>
  ));

  return (
    <nav className="topbar" aria-label={es ? "Navegación principal" : "Main navigation"}>
      <a className="wordmark" href={pageHref("/", locale)}>
        <strong>Samuel Montalvo<span>, PhD</span></strong>
      </a>
      <div className="nav-links">{links}</div>
      <div className="nav-actions">
        {(["en", "es"] as const).map((lang) => lang === locale ? (
          <span className="language-current" key={lang} aria-current="true">{lang.toUpperCase()}</span>
        ) : (
          <a
            key={lang}
            className="language-switch"
            href={pageHref(path ?? "/", lang) + hash}
            hrefLang={lang}
            aria-label={es ? "EN · Ver sitio en inglés" : "ES · View site in Spanish"}
          >
            {lang.toUpperCase()}
          </a>
        ))}
      </div>
      <MobileMenu label={es ? "Menú" : "Menu"} navigationLabel={es ? "Páginas" : "Pages"}>
        {links}
      </MobileMenu>
    </nav>
  );
}
