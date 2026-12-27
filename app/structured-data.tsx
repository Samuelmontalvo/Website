import { profileLinks } from "./site-footer";

// Identifies the author to search engines and scholarly indexes.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.samuelmontalvo.com/#person",
  name: "Samuel Montalvo",
  honorificSuffix: "PhD",
  url: "https://www.samuelmontalvo.com/",
  image: "https://www.samuelmontalvo.com/samuel-montalvo-800.jpg",
  jobTitle: "Postdoctoral Scholar in Cardiovascular Medicine",
  affiliation: { "@type": "CollegeOrUniversity", name: "Stanford University School of Medicine" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "The University of Texas at El Paso" },
  knowsAbout: ["Exercise biology", "Exercise physiology", "Cardiopulmonary exercise testing", "Sports cardiology", "Multi-omics", "Biomechanics"],
  sameAs: profileLinks.filter(link => !link.search).map(link => link.href),
};

export function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />;
}
