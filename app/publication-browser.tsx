"use client";

import { ArrowUpRight, Search } from "lucide-react";
import { useRef, useState } from "react";
import { publicationGroups, totalPublicationCount } from "./publications-data";
import type { Locale } from "./page";
import { authorRole, type AuthorRole } from "./publication-stats";

const copy = {
  en: {
    groups: {
      "peer-reviewed": "Peer-reviewed publications",
      preprints: "Preprints",
      abstracts: "Conference abstracts and proceedings",
      accepted: "Accepted manuscripts",
    },
    search: "Search publications",
    hint: "Title, author, journal or keyword",
    year: "Publication year",
    all: "All years",
    role: "Author role",
    allRoles: "All roles",
    roles: { first: "First author", last: "Last author" },
    inPress: "In press",
    clear: "Clear filters",
    empty: "No matching publications. Try another keyword or year.",
    count: (n: number) => `${n} of ${totalPublicationCount} records`,
    tab: "opens in a new tab",
    repository: "Repository",
    scholar: "Search Google Scholar",
  },
  es: {
    groups: {
      "peer-reviewed": "Publicaciones revisadas por pares",
      preprints: "Prepublicaciones",
      abstracts: "Resúmenes y actas de congresos",
      accepted: "Manuscritos aceptados",
    },
    search: "Buscar publicaciones",
    hint: "Título, autor, revista o tema",
    year: "Año de publicación",
    all: "Todos los años",
    role: "Posición de autoría",
    allRoles: "Toda autoría",
    roles: { first: "Primer autor", last: "Último autor" },
    inPress: "En prensa",
    clear: "Borrar filtros",
    empty: "No se encontraron publicaciones. Prueba con otro término o año.",
    count: (n: number) => `${n} de ${totalPublicationCount} registros`,
    tab: "se abre en una pestaña nueva",
    repository: "Repositorio",
    scholar: "Buscar en Google Académico",
  },
} as const;

const years = Array.from(new Set(publicationGroups.flatMap(group =>
  group.items.map(item => item.year)
))).sort().reverse();

function normalize(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, " ").trim();
}

// Titles stay in the language of publication. Also match common Spanish terms
// and abbreviations against their English equivalents in the citation.
const aliases: Record<string, string[]> = {
  ejercicio: ["exercise"], entrenamiento: ["training"], fuerza: ["strength", "force"],
  salto: ["jump"], saltos: ["jump"], deportistas: ["athlete"], atletas: ["athlete"],
  rendimiento: ["performance"], recuperacion: ["recovery"], sueno: ["sleep"],
  oxigeno: ["oxygen", "vo2"], insuficiencia: ["failure"], cardiaca: ["cardiac", "heart"],
  hipertrofia: ["hypertrophy"], metabolomica: ["metabolomic"], carrera: ["running", "sprint"],
  ecg: ["electrocardiogra"], electrocardiograma: ["electrocardiogra", "ecg"],
  cpet: ["cardiopulmonary"], motrpac: ["molecular transducers of physical activity"],
};

function PublicationCitation({ citation }: { citation: string }) {
  return citation.split(/(Montalvo(?: Hernandez)?, S\.)/g).map((part, index) =>
    index % 2 ? <strong key={index}>{part}</strong> : part
  );
}

export function PublicationBrowser({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const field = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [role, setRole] = useState<AuthorRole | "">("");
  const terms = normalize(query).split(" ").filter(Boolean);
  const filtering = Boolean(terms.length || year || role);

  const groups = publicationGroups.map(group => ({
    id: group.id,
    items: group.items.filter(item => {
      if (year && year !== item.year) return false;
      if (role && role !== authorRole(item.citation)) return false;
      if (!terms.length) return true;
      const citation = normalize([item.citation, item.href, text.groups[group.id]].join(" "));
      return terms.every(term => citation.includes(term) ||
        aliases[term]?.some(alias => citation.includes(alias)));
    }),
  }));
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="publication-groups">
      <div className="publication-filters" role="search" aria-label={text.search}>
        <label className="search-box">
          <Search size={18} aria-hidden="true" />
          <input ref={field} type="search" aria-label={text.search} placeholder={text.hint}
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <select aria-label={text.year} value={year} onChange={event => setYear(event.target.value)}>
          <option value="">{text.all}</option>
          {years.map(value => <option key={value}>{value}</option>)}
        </select>
        <select aria-label={text.role} value={role} onChange={event => setRole(event.target.value as AuthorRole | "")}>
          <option value="">{text.allRoles}</option>
          <option value="first">{text.roles.first}</option>
          <option value="last">{text.roles.last}</option>
        </select>
        <div className="filter-summary">
          <span role="status">{count ? text.count(count) : text.empty}</span>
          {(query || year || role) && (
            <button type="button" onClick={() => {
              setQuery("");
              setYear("");
              setRole("");
              field.current?.focus();
            }}>{text.clear}</button>
          )}
        </div>
      </div>
      {groups.map(({id, items}) => items.length > 0 && (
        <details className="publication-group" key={`${id}-${query}-${year}-${role}`} open={filtering || id === "peer-reviewed"}>
          <summary>
            <span>{text.groups[id]}</span>
            <span>{items.length}</span>
          </summary>
          <div className="publication-list">
            {items.map(item => {
              const itemRole = authorRole(item.citation);
              return (
              <article className="publication-row" key={item.id}>
                <span className="publication-year">{item.year}</span>
                <div>
                  <p className="publication-citation" id={`${item.id}-citation`}>
                    <PublicationCitation citation={item.citation} />
                  </p>
                  <div className="publication-meta">
                    {itemRole !== "coauthor" && <span className="role-label">{text.roles[itemRole]}</span>}
                    {/* A DOI for accepted work may not resolve until the journal publishes it. */}
                    {id === "accepted" ? <span>{text.inPress}</span> : (
                      <a className="publication-source" href={item.href} target="_blank" rel="noreferrer"
                        aria-describedby={`${item.id}-citation`}>
                        {item.label === "Repository" ? text.repository :
                          item.label === "Google Scholar" ? text.scholar : item.label}
                        <ArrowUpRight aria-hidden="true" />
                        <span className="sr-only">({text.tab})</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </details>
      ))}
    </div>
  );
}
