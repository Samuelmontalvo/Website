import { publicationGroups } from "./publications-data";

export type AuthorRole = "first" | "last" | "coauthor";

// Uses the CV's author order. Shortened author lists ("et al.") never count as last author.
export function authorRole(citation: string): AuthorRole {
  if (/^Montalvo(?: Hernandez)?, S\./.test(citation)) return "first";
  if (/& Montalvo(?: Hernandez)?, S\. \(\d{4}/.test(citation)) return "last";
  return "coauthor";
}

const articles = publicationGroups.find(group => group.id === "peer-reviewed")!.items;

export const articleCount = articles.length;
export const firstAuthorCount = articles.filter(item => authorRole(item.citation) === "first").length;
export const lastAuthorCount = articles.filter(item => authorRole(item.citation) === "last").length;
