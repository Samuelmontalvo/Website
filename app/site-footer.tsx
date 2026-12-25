import type { Locale } from "./page";

export const profileLinks = [
  { label: "GitHub", href: "https://github.com/Samuelmontalvo" },
  { label: "ORCID", href: "https://orcid.org/0000-0003-3104-3428" },
  { label: "ResearchGate", href: "https://www.researchgate.net/profile/Samuel-Montalvo" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samuel-montalvo-ph-d-a4872282" },
  { label: "Stanford Profile", labelEs: "Perfil de Stanford", href: "https://profiles.stanford.edu/samuel-montalvo-hernandez" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=whonnOUAAAAJ&hl=en" },
];

export function SiteFooter({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <footer className="footer section-shell">
      <div className="wordmark footer-mark"><strong>Samuel Montalvo, PhD</strong></div>
      <nav className="footer-links" aria-label={es ? "Perfiles profesionales" : "Professional profiles"}>
        {profileLinks.map(link => (
          <a href={link.href} target="_blank" rel="noreferrer" key={link.label}>
            {es && link.labelEs ? link.labelEs : link.label}
          </a>
        ))}
      </nav>
      <div className="footer-top"><a href="#top">{es ? "Volver arriba ↑" : "Back to top ↑"}</a></div>
    </footer>
  );
}
