# Samuel Montalvo — Exercise Biology

Source for [samuelmontalvo.com](https://www.samuelmontalvo.com/), Samuel
Montalvo's bilingual research profile and tools portfolio.

Both English and Spanish pages lead with the research areas, publications and
software, followed by biography, education, service and contact information.
Each research topic links to a selected paper, which states its design, main
result, author role and DOI. Charts are redrawn from values reported in each
paper; keep the source note in step when editing them. The searchable list of
all records is at `/publications` and `/es/publications`.

A network behind the introduction links genes, proteins and metabolites to
clinical measures. Color shows the type of data and size shows how many links a
node has. It is an illustration: the links are generated and contain no study
or participant data. To change it, edit and run
`scripts/generate-network-layout.mjs`, which keeps nodes away from the text,
portrait and color key. The motion uses CSS only, ends within 4.5 seconds and
is skipped when a visitor prefers reduced motion.

Every page ends with icons for the profiles listed in `app/site-footer.tsx`.
The PubMed link is a search by full name or ORCID, because surname and initials
also return other authors.

## Publication record

The December 25, 2026 English and Spanish CVs in `Academic_Sam/academic_cv/final`
and the source data contain 140 records. These include 55 peer-reviewed articles,
7 preprints, 77 conference abstracts and proceedings, and 1 accepted manuscript.
Multiple records can describe the same study. The 34 individually cited NSCA
abstracts from 2018–2022 are part of the 77. The CV's broader NSCA authorship
summary includes 40 more from 2023–2026 without individual references.

To refresh the counts, use the final English Markdown CV. The generator
preserves citation anchors, uses curated article links, and stops for
unrecognized categories or manuscript statuses. Replace both PDFs in
`public/` and update the PDF query strings and test expectations.

```bash
node scripts/generate-publications-data.mjs path/to/samuel-montalvo-academic-cv-en.md app/publications-data.ts
```

Both homepages show the category totals and six selected papers. The full list
is on the publications pages and in the CV PDFs. Author roles are read from the
citation order. An accepted manuscript shows "In press" without a DOI link,
because the DOI may not resolve before publication. In the homepage updates,
replace its `status` with `href` and `action` once the DOI works.

## Run locally

Requires Node.js **22.13.0 or newer** and npm.

```bash
git clone https://github.com/Samuelmontalvo/Website.git
cd Website
npm ci
npm run dev
```

Use the local URL printed by the development server. The English page is at `/`
and the Spanish page is at `/es`.

```bash
npm run build  # Build the production application
npm test       # Build, then test both languages, metadata, and required assets
npm run start  # Serve an existing production build locally
```

The existing public pages do not require application secrets or a database.

## Source layout

| Location | Purpose |
| --- | --- |
| `app/page.tsx`, `app/es/page.tsx` | English profile and Spanish entry point |
| `app/exercise-network.tsx`, `app/network-layout.json` | Background network and its generated positions, with motion settings in `app/globals.css` |
| `app/site-footer.tsx`, `app/profile-icons.tsx` | Profile links and icons on every page |
| `app/project-areas.tsx` | Research areas and study links |
| `app/selected-papers.tsx` | Selected papers and visual summaries |
| `app/publications-data.ts` | Source records for the publication list and totals |
| `app/globals.css`, `app/layout.tsx` | Styling, page layout, and metadata |
| `app/result-chart.tsx` | Result charts, built as accessible tables |
| `app/publications-page.tsx`, `app/publication-browser.tsx` | Searchable publication list |
| `app/publication-stats.ts` | Author roles and counts |
| `app/structured-data.tsx`, `app/robots.ts`, `app/sitemap.ts` | Search engine metadata |
| `app/navigation.tsx`, `app/mobile-menu.tsx` | Section tracking, language switch and mobile menu |
| `public/` | Portraits, project images, and bilingual CV PDFs |
| `tests/rendered-html.test.mjs` | Server-rendered page and asset checks |
| `scripts/generate-network-layout.mjs` | Generates the background network's positions |
| `scripts/generate-publications-data.mjs` | Optional publication-data generation from a separately supplied CV Markdown file |
| `worker/`, `build/`, `vite.config.ts` | Vinext/Vite and Cloudflare Workers integration |
| `.openai/hosting.json` | Existing Sites project identity and optional storage bindings |

The stack uses React, TypeScript, Vinext, Vite, and Cloudflare Workers.

The generated publication data and final CV PDFs are included. The separate
academic-CV authoring project is not required to build or run this website.

## Hosting and repository history

The production site is hosted by **Sites** at
[www.samuelmontalvo.com](https://www.samuelmontalvo.com/). This GitHub repository
stores its source and history. Pushing here does not, by itself, publish a new
Sites version or change the domain.

The current site was imported on **October 20, 2026**, from saved **Sites
Version 10**, source commit
`3c053b77081006dbf8e5b9e12a112e227fa5b67d`. All 11 source commits leading to that
version are preserved alongside the original GitHub history. Later commits
include the October academic update and the current design refresh.

The former Hugo/blogdown site remains available at tag
[`legacy-hugo-2026-10-20`](https://github.com/Samuelmontalvo/Website/tree/legacy-hugo-2026-10-20),
pointing to commit `108b2a909cef2d3e0225d169d08df093199edb24`. The default branch
remains `master`.

Dependencies, generated build output, runtime state, and environment files are
excluded by `.gitignore`. The lockfile is committed for reproducible installs.
Source links for the redrawn charts are retained in the site. Inclusion in this
repository does not grant additional rights to third-party material.
