import type { Locale } from "./page";
import { GitHubIcon, LinkedInIcon, OrcidIcon, PubMedIcon, ResearchGateIcon, ScholarIcon, StanfordIcon } from "./profile-icons";

export const profileLinks = [
  { label: "Google Scholar", icon: ScholarIcon, href: "https://scholar.google.com/citations?user=whonnOUAAAAJ&hl=en" },
  // A search by full name or ORCID. Surname and initials also return other authors.
  { label: "PubMed", icon: PubMedIcon, search: true, href: "https://pubmed.ncbi.nlm.nih.gov/?term=Montalvo+Samuel%5BAuthor%5D+OR+0000-0003-3104-3428%5Bauid%5D&sort=date" },
  { label: "ORCID", icon: OrcidIcon, href: "https://orcid.org/0000-0003-3104-3428" },
  { label: "Stanford", icon: StanfordIcon, href: "https://profiles.stanford.edu/samuel-montalvo-hernandez" },
  { label: "GitHub", icon: GitHubIcon, href: "https://github.com/Samuelmontalvo" },
  { label: "LinkedIn", icon: LinkedInIcon, href: "https://www.linkedin.com/in/samuel-montalvo-ph-d-a4872282" },
  { label: "ResearchGate", icon: ResearchGateIcon, href: "https://www.researchgate.net/profile/Samuel-Montalvo" },
];

export function SiteFooter({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <footer className="footer section-shell">
      <nav className="footer-links" aria-label={es ? "Todos los perfiles profesionales" : "All professional profiles"}>
        {profileLinks.map(({ label, icon: Icon, href }) => (
          <a href={href} target="_blank" rel="noreferrer" key={label}>
            <span className="footer-icon"><Icon /></span>
            {label}
          </a>
        ))}
      </nav>
      <div className="footer-bar">
        <strong className="footer-mark">Samuel Montalvo, PhD</strong>
        <a href="#top">{es ? "Volver arriba ↑" : "Back to top ↑"}</a>
      </div>
    </footer>
  );
}
