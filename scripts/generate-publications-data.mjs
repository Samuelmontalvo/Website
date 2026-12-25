import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const [cvPath, outputPath] = process.argv.slice(2);

if (!cvPath || !outputPath) {
  throw new Error(
    "Usage: node scripts/generate-publications-data.mjs <cv-markdown> <output-file>",
  );
}

const cv = readFileSync(cvPath, "utf8").replaceAll("\r\n", "\n");
const publicationSection = cv.split("## Publications\n")[1]?.split("\n## ")[0];
if (!publicationSection) throw new Error("The CV does not contain a Publications section.");

const groupMetadata = [
  ["peer-reviewed", "Peer-reviewed publications", "Peer-Reviewed Publications"],
  ["preprints", "Preprints", "Preprints"],
  ["abstracts", "Conference abstracts and proceedings", "Conference Abstracts and Proceedings"],
  ["accepted", "Accepted manuscripts", "Manuscripts"],
];
const rawGroups = new Map(groupMetadata.map(([id]) => [id, []]));
let activeGroup;
for (const line of publicationSection.split("\n")) {
  if (line.startsWith("### ")) {
    const heading = line.slice(4).trim();
    activeGroup = heading === "Published Abstracts" ? "abstracts"
      : groupMetadata.find(([, , title]) => title === heading)?.[0];
    if (!activeGroup) throw new Error(`Unknown CV publication category: ${heading}`);
    continue;
  }
  if (!/^\d+\. /.test(line)) continue;
  if (!activeGroup) throw new Error("Missing CV publication category.");
  let citation = line.replace(/^\d+\. /, "").replaceAll("**", "").trim();
  // The CV places a manuscript's status after its URL. Only publish accepted work.
  if (activeGroup === "accepted") {
    if (!citation.endsWith(" [Accepted]")) throw new Error("Check manuscript status before publishing.");
    citation = citation.slice(0, -" [Accepted]".length);
  }
  const sourceHref = citation.match(/\s+(https?:\/\/\S+)$/)?.[1] ?? "";
  if (sourceHref) citation = citation.slice(0, -sourceHref.length).trim();
  // Conference dates may include a month and day range, e.g. (2018, July 11–14).
  const year = citation.match(/\((\d{4})(?:, [^)]+)?\)/)?.[1];
  if (!year) throw new Error(`Missing publication year: ${citation}`);
  rawGroups.get(activeGroup).push({ year, citation, sourceHref });
}

const pubmedMatches = [
  ["Comparison of Right Bundle Branch Block Diagnostic Criteria", "43200194"],
  ["Off-Ice Associations With Skating Performance", "43117886"],
  ["Citrulline Malate Ingestion Enhances Muscular Performance", "43070796"],
  ["Multi-omic cardiac adaptation to exercise training", "43134289"],
  ["Normative Values for QRS Duration in Athletes", "42988237"],
  ["A nonexercise equation to predict VO2 peak in chronic heart failure", "42863622"],
  ["Relationships Between Isometric Shoulder Strength", "42580351"],
  ["Design and rationale of the My Heart Counts", "42395096"],
  ["Longitudinal Changes in Countermovement Jump", "42155075"],
  ["Validity and Reliability of an AI-Based Jump Height App", "41875017"],
  ["Profiling Fireball Extreme Challenge", "41609441"],
  ["Race- and Sex-Associated Electrocardiographic Repolarization", "41351976"],
  ["Sex-specific electrocardiographic criteria", "40358569"],
  ["Endurance Training Enhances Sex-Specific", "40859825"],
  ["Resisted Sprint Training Improves Overground Sprint", "40837520"],
  ["Cardiopulmonary Recovery After Maximal Exercise", "40565934"],
  ["Manual resistance training and resistance training elicit", "40325759"],
  ["effects of eccentric cycling on vascular reactivity", "40177355"],
  ["Proposed enhanced recommendations", "40081638"],
  ["Effects of Different Stretching Modalities", "39446677"],
  ["Comparative kinematic analysis", "39320031"],
  ["Effects of Different Eccentric Cycling Intensities", "39302246"],
  ["outlier percentiles from norms", "39278304"],
  ["Measuring Vertical Jump Height With Artificial Intelligence", "38953840"],
  ["Carotid Arterial Compliance", "38893027"],
  ["Impact of an 8-Week Resisted Sprint", "38620058"],
  ["Digitized Electrocardiography Measurements", "38407231"],
  ["Should ECG criteria for Low QRS voltage", "38342392"],
  ["Assisted Six-Minute Cycling Test", "38137651"],
  ["Effects of manual resistance versus weight resistance", "37949578"],
  ["Commercial Smart Watches and Heart Rate Monitors", "36862131"],
  ["A Comparison of Morphological, Jump, and Sprint", "38288257"],
  ["Near Infrared Spectroscopy is not a Surrogate", "36582307"],
  ["Differences in Blood Flow Patterns and Endothelial", "35620608"],
  ["Association and Predictive Ability of Jump Performance", "34818989"],
  ["Effects of Augmented Eccentric Load Bench Press", "34027918"],
  ["Common Vertical Jump and Reactive Strength Index", "33629975"],
  ["Physical fitness in older adults", "33714507"],
  ["Sprint Training on a Treadmill vs. Overground", "30741862"],
  ["effect of different stretching protocols", "31933341"],
  ["Blood Biochemical Responses to Acute Exercise", "41835387"],
  ["Integrative Multi-omics Analysis of the Human Skeletal Muscle", "41867825"],
  ["Molecular Transducers of Physical Activity Consortium (MoTrPAC): Initial Insights", "41867848"],
  ["Multi-Omic, Multi-Tissue Responses to Acute Exercise", "42164870"],
];

const directSourceOverrides = [
  [
    "Advancing Strength and Conditioning Practices",
    "https://doi.org/10.1519/SSC.0000000000000922",
  ],
  [
    "Countermovement jump performance in Malaysian",
    "https://doi.org/10.18002/rama.v20i2.2514",
  ],
  [
    "Changes in vertical jump performance and body composition",
    "https://doi.org/10.14198/jhse.2023.181.18",
  ],
  [
    "Association Between the Modified Functional Movement Screen",
    "https://doi.org/10.1097/TGR.0000000000000306",
  ],
  [
    "Heart rate percentage as a method",
    "https://doi.org/10.7752/jpes.2021.05363",
  ],
  [
    "Association and predictive ability of vertical countermovement",
    "https://doi.org/10.7752/jpes.2020.s3280",
  ],
  [
    "Biomechanical Characteristics of the Carotid Artery",
    "https://doi.org/10.1249/01.mss.0000980164.85238.7a",
  ],
  [
    "The Effects of Overground and Treadmill Sprint Training on Body Composition",
    "https://doi.org/10.1519/JSC.0000000000002990",
  ],
  [
    "Effects of Treadmill and Overground Sprint Training Modes",
    "https://doi.org/10.1519/JSC.0000000000001586",
  ],
];

function resolvedSource(publication, groupKey) {
  const pubmed =
    groupKey === "abstracts"
      ? undefined
      : pubmedMatches.find(([needle]) =>
          publication.citation.toLowerCase().includes(needle.toLowerCase()),
        );

  if (pubmed) {
    return {
      href: `https://pubmed.ncbi.nlm.nih.gov/${pubmed[1]}/`,
      label: "PubMed",
    };
  }

  const override = directSourceOverrides.find(([needle]) =>
    publication.citation.toLowerCase().includes(needle.toLowerCase()),
  );
  const href = publication.sourceHref || override?.[1];

  if (href) {
    return {
      href,
      label: href.includes("doi.org") ? "DOI" : "Repository",
    };
  }

  const title = publication.citation.match(/\(\d{4}, [^)]+\)\. (.+?) \[(?:Poster|Conference) presentation\]/)?.[1];
  return {
    href: `https://scholar.google.com/scholar?q=${encodeURIComponent(title ?? publication.citation)}`,
    label: "Google Scholar",
  };
}

// Preserve existing citation anchors when a CV revision changes order or pagination.
// The current CV alone determines membership, citation text and publication status.
const previous = new URL("../app/publications-data.ts", import.meta.url);
const ids = new Map();
if (existsSync(previous)) {
  const json = readFileSync(previous, "utf8").split("export const publicationGroups = ")[1].split(" as const;")[0];
  for (const group of JSON.parse(json)) {
    for (const item of group.items) {
      ids.set(item.href, item.id);
      ids.set(item.citation, item.id);
    }
  }
}

const seen = new Set();
const publicationGroups = groupMetadata.map(([id, label]) => {
  const items = rawGroups.get(id).map(publication => {
    const { year, citation } = publication;
    const source = resolvedSource(publication, id);
    const key = ids.get(source.href) ?? ids.get(citation) ??
      `${id}-${createHash("sha256").update(source.href).digest("hex").slice(0, 12)}`;
    if (seen.has(key)) throw new Error(`Duplicate publication: ${citation}`);
    seen.add(key);
    return { id: key, year, citation, ...source };
  });
  items.sort((a, b) => b.year.localeCompare(a.year));
  return { id, label, initiallyOpen: id === "peer-reviewed" || id === "preprints", items };
}).filter(group => group.items.length);

const banner = `// Generated from the English academic CV with curated source links.\n// Refresh with: node scripts/generate-publications-data.mjs <cv-markdown> app/publications-data.ts\n\n`;
const output = `${banner}export const publicationGroups = ${JSON.stringify(publicationGroups, null, 2)} as const;\n\nexport const totalPublicationCount = publicationGroups.reduce(\n  (total, group) => total + group.items.length,\n  0,\n);\n`;

writeFileSync(outputPath, output);

console.log(
  `Generated ${publicationGroups.reduce((sum, group) => sum + group.items.length, 0)} publication records.`,
);
