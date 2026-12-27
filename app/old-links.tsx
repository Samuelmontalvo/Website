import type { Locale } from "./page";
import { areas } from "./project-areas";

// The site was a single page until December 2026, so saved links such as /#publications still open the home page.
// Servers never see the part after "#", so this runs in the browser as the page loads and opens the right page.
const moved = {
  publications: "publications",
  "selected-papers": "research",
  tools: "software",
  apps: "software#apps",
  code: "software#code",
  about: "about",
  education: "about#education",
  service: "about#service",
  ...Object.fromEntries(areas.map(({ study }) => [study, `research#${study}`])),
};

export function OldLinks({ locale }: { locale: Locale }) {
  const root = locale === "es" ? "/es/" : "/";
  const script = `{const page=new Map(${JSON.stringify(Object.entries(moved))}).get(location.hash.slice(1));if(page)location.replace("${root}"+page)}`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
