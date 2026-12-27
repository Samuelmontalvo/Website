import { pageMetadata } from "../page-metadata";
import { PublicationsPage } from "../publications-page";

export const metadata = pageMetadata(
  "/publications",
  "en",
  "Publications",
  "Search peer-reviewed articles, preprints and conference abstracts by Samuel Montalvo, with links to each record.",
);

export default function Publications() {
  return <PublicationsPage locale="en" />;
}
