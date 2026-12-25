"use client";

import { useEffect, useState } from "react";
import { MobileMenu } from "./mobile-menu";
import type { Locale } from "./page";

const destinations = [
  ["projects", "Research", "Investigación"],
  ["publications", "Publications", "Publicaciones"],
  ["tools", "Software", "Software"],
  ["about", "About", "Sobre mí"],
  ["contact", "Contact", "Contacto"],
] as const;

export function Navigation({ locale, page = "home" }: { locale: Locale; page?: "home" | "publications" }) {
  const es = locale === "es";
  const home = es ? "/es" : "/";
  const archive = page === "publications";
  const [active, setActive] = useState("");
  const [target, setTarget] = useState("");

  useEffect(() => {
    if (archive) return;
    const sections = destinations.map(([id]) => document.getElementById(id)!);
    const trackPosition = () => {
      let current = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 130) current = section.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = "contact";
      }
      setActive(current);
      // Keep a deep link to a specific study when it is still in view.
      const anchor = document.getElementById(window.location.hash.slice(1));
      const rect = anchor?.getBoundingClientRect();
      setTarget(anchor && rect && rect.top >= -20 && rect.top < window.innerHeight ? anchor.id : current);
    };
    trackPosition();
    window.addEventListener("scroll", trackPosition, { passive: true });
    window.addEventListener("resize", trackPosition);
    window.addEventListener("hashchange", trackPosition);
    return () => {
      window.removeEventListener("scroll", trackPosition);
      window.removeEventListener("resize", trackPosition);
      window.removeEventListener("hashchange", trackPosition);
    };
  }, [archive]);

  const links = destinations.map(([id, en, spanish]) => (
    <a
      key={id}
      href={archive ? (id === "publications" ? "#top" : `${home}#${id}`) : `#${id}`}
      aria-current={archive ? (id === "publications" ? "page" : undefined) : id === active ? "location" : undefined}
      onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")}
    >
      {es ? spanish : en}
    </a>
  ));

  return (
    <nav className="topbar" aria-label={es ? "Navegación principal" : "Main navigation"}>
      <a className="wordmark" href={archive ? home : "#top"}>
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
            href={archive ? (es ? "/publications" : "/es/publications") : (es ? "/" : "/es") + (target ? "#" + target : "")}
            hrefLang={lang}
            aria-label={es ? "EN · Ver sitio en inglés" : "ES · View site in Spanish"}
          >
            {lang.toUpperCase()}
          </a>
        ))}
      </div>
      <MobileMenu label={es ? "Menú" : "Menu"} navigationLabel={es ? "Secciones" : "Sections"}>
        {links}
      </MobileMenu>
    </nav>
  );
}
