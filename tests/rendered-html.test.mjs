import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(pathname, "https://www.samuelmontalvo.com"), {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the finished research profile", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Samuel Montalvo, PhD \| Exercise Biology<\/title>/i,
  );
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<h1>Samuel Montalvo<span>, PhD<\/span><\/h1>/);
  assert.match(html, /<div class="hero-kicker">Exercise biology<\/div>/);
  assert.match(html, /<p>Exercise biology · Clinical exercise physiology/);
  assert.match(html, /Why do people respond differently to exercise/);
  assert.match(html, /MoTrPAC/);
  assert.match(html, /Sports performance/);
  assert.match(html, /Cardiopulmonary exercise testing/);
  assert.match(html, /Sports cardiology/);
  assert.match(html, /Vascular physiology/);
  assert.match(html, /Digital health/);
  assert.match(html, /Stanford Baseball/);
  assert.match(html, /carotid blood flow and shear stress/);
  assert.match(html, /Loan Repayment Program award \(LRP-REACH\)/);
  assert.match(html, /Cataloging MoTrPAC and Metabolomics Workbench Data/);
  assert.match(html, /From Molecules to Movement, Henan Polytechnic University/);
  assert.match(html, /2020 Stanford PRISM cohort/);
  assert.doesNotMatch(html, /Molecular Elite Athlete/);
  assert.match(html, /Pablo Tadeo Ríos Gallardo/);
  assert.match(html, /Senior Editor, Journal of Strength and Conditioning Research/);
  assert.match(html, /Journal of Taiji Science/);
  assert.match(html, /eprints\.uanl\.mx\/31086/);
  assert.match(html, /Our critical review of sleep and muscle hypertrophy/);
  assert.match(html, /reference values for QRS duration by age and sex/);
  assert.match(html, /peak oxygen uptake in 5,176 patients with heart failure/);
  assert.equal((html.match(/<time dateTime="2026-09-14">Sep 14<\/time>/gi) ?? []).length, 2);
  assert.match(html, /second MoTrPAC conference abstract/);
  assert.match(html, /Stanford Bioinformatics Center/);
  assert.match(html, /Code and reproducible workflows/);
  assert.match(html, /github\.com\/Samuelmontalvo\/metabotyping-agentic-workbench/);
  assert.match(html, /github\.com\/Samuelmontalvo\/VT_Web_Autodetection/);
  assert.match(html, /github\.com\/Samuelmontalvo\/Open_S-C_pasco/);
  assert.doesNotMatch(html, /github\.com\/Samuelmontalvo\/ECG_lvh/);
  assert.match(html, /Metabo-Diet/);
  assert.match(html, /Vertical Jump Atlas/);
  assert.match(html, /Request atlas access/);
  assert.match(html, /tools\/vertical-jump-atlas\.jpg/);
  assert.match(html, /tools\/metabo-diet-harmonization\.jpg/);
  assert.match(html, /tools\/flightlab-evidence-review\.jpg/);
  assert.match(
    html,
    /mailto:smontal@stanford\.edu\?subject=Vertical%20Jump%20Atlas/,
  );
  assert.match(html, /FlightLab EDU/);
  assert.match(html, /Exercise Science Practice Lab/);
  assert.match(html, /flightlab-edu\.netlify\.app/);
  assert.match(html, /exercise-science-exam-prep\.netlify\.app/);
  assert.match(html, /mailto:smontal@stanford\.edu/);
  assert.match(html, /55 peer-reviewed articles/);
  assert.match(html, /Selected papers/);
  assert.match(html, /Sex-Specific Electrocardiographic Criteria for Left Ventricular Hypertrophy/);
  assert.match(html, /9,254 athletes/);
  assert.equal((html.match(/class="selected-paper-card"/g) ?? []).length, 6);
  const figures = [...html.matchAll(/<figure\b[^>]*>([\s\S]*?)<\/figure>/g)];
  assert.ok(figures.length > 0, "Research and tool figures should remain available");
  for (const [, figure] of figures) {
    assert.match(figure, /<figcaption>/, "Every figure should retain its caption or credit");
  }
  for (const doi of ["10.64898/2026.02.27.702183", "10.1016/j.hrthm.2025.03.162", "10.3390/jcm14124190",
    "10.1519/JSC.0000000000005468", "10.3389/fphys.2022.857816", "10.1016/j.ajpc.2026.101565"]) {
    assert.ok(html.includes(`href="https://doi.org/${doi}"`), doi);
  }
  assert.match(html, /10\.1249\/01\.mss\.0001263628\.46584\.b4/);
  assert.match(html, /10\.1249\/01\.mss\.0001260292\.05388\.29/);
  assert.match(html, /Frontiers in Physiology accepted our manuscript/);
  assert.doesNotMatch(html, /<details[^>]+open/);
  assert.match(html, /pubmed\.ncbi\.nlm\.nih\.gov\/42580351/);
  assert.match(html, /Myocardial biology and bioinformatics/);
  assert.match(html, /samuel-montalvo-cv\.pdf\?v=20261225/);
  assert.match(html, /researchgate\.net\/profile\/Samuel-Montalvo/);
  assert.match(html, /linkedin\.com\/in\/samuel-montalvo-ph-d-a4872282/);
  assert.match(html, /profiles\.stanford\.edu\/samuel-montalvo-hernandez/);
  assert.match(html, /scholar\.google\.com\/citations\?user=whonnOUAAAAJ/);
  assert.match(html, /href="\/es"[^>]+aria-label="ES · View site in Spanish"/);
  assert.doesNotMatch(html, /One person\. Many signals\. One connected picture\./);
  assert.doesNotMatch(html, /Research you can use\./);
  assert.doesNotMatch(html, /MetaboDiet|JumpLab|OpenCPET/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
  assert.doesNotMatch(html, /github\.com\/Samuelmontalvo\/stanford-cpet-app/i);
  assert.doesNotMatch(html, /drive\.google\.com\/file\/d\/1TJOMkD6/);
  assert.doesNotMatch(html, /drsamuelmontalvo@gmail\.com/);
  assert.doesNotMatch(html, /July 10|10 de julio/);
  assert.doesNotMatch(html, /Stanford CPET App/);
  assert.doesNotMatch(
    html,
    /The question behind my work|class="translation-section"|class="translation-step/,
  );
  assert.doesNotMatch(html, /release 0\.6|51 PubMed records|74 reference estimates|3,000 questions|82%/);
  assert.doesNotMatch(html, /\/Users\/|file:\/\//);
  assert.match(html, /property="og:locale" content="en_US"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /name="twitter:image"/);
});

test("serves a complete Spanish translation with an English switch", async () => {
  const response = await render("/es");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(
    html,
    /<title>Samuel Montalvo, PhD \| Biología del ejercicio<\/title>/i,
  );
  assert.match(html, /<html lang="es">/);
  assert.match(html, /<main lang="es">/);
  assert.match(html, /<h1>Samuel Montalvo<span>, PhD<\/span><\/h1>/);
  assert.match(html, /<div class="hero-kicker">Biología del ejercicio<\/div>/);
  assert.match(html, /<p>Biología del ejercicio · Fisiología clínica del ejercicio/);
  assert.match(html, /Por qué respondemos de forma distinta al ejercicio/);
  assert.match(html, /Rendimiento deportivo/);
  assert.match(html, /prueba cardiopulmonar de ejercicio/);
  assert.match(html, /Cardiología deportiva/);
  assert.match(html, /Fisiología vascular/);
  assert.match(html, /Salud digital/);
  assert.match(html, /Software para investigación y docencia/);
  assert.match(html, /55 artículos revisados por pares/);
  assert.match(html, /Frontiers in Physiology aceptó nuestro manuscrito/);
  assert.match(html, /Trabajos seleccionados/);
  assert.match(html, /Rendimiento deportivo · Seguimiento de deportistas/);
  assert.match(html, /Formación académica/);
  assert.match(html, /samuel-montalvo-cv-es\.pdf\?v=20261225/);
  assert.match(html, /reembolso de préstamos de los NIH\/NHLBI \(LRP-REACH\)/);
  assert.match(html, /Cataloging MoTrPAC and Metabolomics Workbench Data/);
  assert.match(html, /Editor sénior, Journal of Strength and Conditioning Research/);
  assert.match(html, /Nuestra revisión crítica sobre el sueño y la hipertrofia muscular/);
  assert.match(html, /duración del QRS según la edad y el sexo/);
  assert.match(html, /5176 pacientes con insuficiencia cardiaca/);
  assert.equal((html.match(/<time dateTime="2026-09-14">14 sep\.<\/time>/gi) ?? []).length, 2);
  assert.match(html, /otro resumen de congreso de MoTrPAC/);
  assert.match(html, /Stanford Bioinformatics Center/);
  assert.match(html, /Código y flujos de trabajo reproducibles/);
  assert.match(html, /href="\/"[^>]+aria-label="EN · Ver sitio en inglés"/);
  assert.match(html, /pubmed\.ncbi\.nlm\.nih\.gov\/42580351/);
  assert.match(html, /rel="alternate" hrefLang="es" href="https:\/\/www\.samuelmontalvo\.com\/es"/i);
  assert.match(html, /hrefLang="x-default"/i);
  assert.match(html, /medicina personalizada del ejercicio/);
  assert.match(html, /property="og:locale" content="es_US"/);
  assert.match(html, /property="og:image"/);
  assert.match(html, /property="og:type" content="website"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /name="twitter:image"/);
  assert.doesNotMatch(html, /\/Users\/|file:\/\//);
});

test("section links and IDs are valid on every page", async () => {
  for (const pathname of ["/", "/es", "/publications", "/es/publications"]) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    const uniqueIds = new Set(ids);
    assert.equal(uniqueIds.size, ids.length, `${pathname}: element IDs must be unique`);
    for (const [, target] of html.matchAll(/\bhref="#([^"]+)"/g)) {
      assert.ok(uniqueIds.has(target), `${pathname}: #${target} must resolve to a section`);
    }
    assert.doesNotMatch(html, /rm-network|map-panel/);
    assert.match(html, /<html lang="(en|es)">/);
    const person = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(person["@type"], "Person");
    assert.ok(person.sameAs.includes("https://orcid.org/0000-0003-3104-3428"));
    // Every page ends with the profile icons. PubMed is a search, so it is not listed as a profile.
    const profiles = [...html.split("<footer")[1].matchAll(/<a href="(https[^"]+)"[^>]*><span class="footer-icon"><svg[\s\S]*?<\/svg><\/span>([^<]+)<\/a>/g)];
    assert.deepEqual(profiles.map(match => match[2]), ["Google Scholar", "PubMed", "ORCID", "Stanford", "GitHub", "LinkedIn", "ResearchGate"], pathname);
    assert.deepEqual(person.sameAs, profiles.filter(match => match[2] !== "PubMed").map(match => match[1].replaceAll("&amp;", "&")));
    assert.ok((html.split("<footer")[0] + html.split("<footer")[1]).match(/<a [^>]*profiles\.stanford\.edu/g).length <= 2);
  }
});

test("publications pages list every record with author roles", async () => {
  for (const [path, canonical, first, last] of [
    ["/publications", "https://www.samuelmontalvo.com/publications", "First author", "Last author"],
    ["/es/publications", "https://www.samuelmontalvo.com/es/publications", "Primer autor", "Último autor"],
  ]) {
    const html = await (await render(path)).text();
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
    assert.equal((html.match(/class="publication-row"/g) ?? []).length, 140);
    assert.equal((html.match(/class="publication-source"/g) ?? []).length, 139);
    const articles = html.split('class="publication-group"')[1];
    assert.equal((articles.match(/class="publication-row"/g) ?? []).length, 55);
    assert.equal(articles.split(`<span class="role-label">${first}</span>`).length - 1, 14);
    assert.equal(articles.split(`<span class="role-label">${last}</span>`).length - 1, 14);
    // The accepted manuscript's DOI is not registered yet.
    assert.doesNotMatch(html, /href="https:\/\/doi\.org\/10\.3389\/fphys\.2026\.2032151"/);
    assert.match(html, /In press|En prensa/);
    assert.match(html, /role="search"/);
  }
});

test("serves robots.txt and a sitemap covering every page", async () => {
  const robots = await render("/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Sitemap: https:\/\/www\.samuelmontalvo\.com\/sitemap\.xml/);
  const sitemap = await render("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  const xml = await sitemap.text();
  for (const path of ["/", "/es", "/publications", "/es/publications"]) {
    assert.ok(xml.includes(`<loc>https://www.samuelmontalvo.com${path}</loc>`), path);
  }
});

test("both languages link directly to the selected papers and full CV", async () => {
  for (const path of ["/", "/es"]) {
    const html = (await (await render(path)).text()).split("</main>")[0];
    const nav = html.match(/<div class="nav-links">([\s\S]+?)<\/div>/)[1];
    const links = [...nav.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(links, ["projects", "publications", "tools", "about", "contact"]);
    const order = links.map(anchor => html.indexOf(`id="${anchor}"`));
    assert.ok(order.every((pos, i) => pos >= 0 && (!i || pos > order[i - 1])));
    // The background network is labeled in the page's language and is drawn without client code.
    const [, drawing, key] = html.match(/<div class="network" role="img" aria-label="[^"]+">(<svg[\s\S]*?<\/svg>)<p class="network-key">([\s\S]*?)<\/p><\/div>/);
    for (const name of path === "/es"
      ? ["VO₂ pico", "Fuerza", "Presión arterial", "ECG"]
      : ["VO₂peak", "Strength", "Blood pressure", "ECG"]) {
      assert.ok(drawing.includes(`>${name}</text>`), name);
    }
    assert.deepEqual([...key.matchAll(/<span class="(\w+)">([^<]+)<\/span>/g)].map(match => match.slice(1)), path === "/es"
      ? [["gene", "Genes"], ["protein", "Proteínas"], ["metabolite", "Metabolitos"], ["clinical", "Medidas clínicas"]]
      : [["gene", "Genes"], ["protein", "Proteins"], ["metabolite", "Metabolites"], ["clinical", "Clinical measures"]]);
    assert.doesNotMatch(drawing, /NaN|undefined/);
    assert.doesNotMatch(html, /<canvas/);
    assert.doesNotMatch(html, /role="search"|publication-(?:filters|row|group)|#complete-publication-record/);
    const heading = html.match(/<header class="selected-papers-heading">([\s\S]*?)<\/header>/)[1];
    assert.ok(heading.includes(path === "/es" ? 'href="/es/publications"' : 'href="/publications"'));
    assert.match(heading, /First author on 14 and last author on 14|Primer autor en 14 y último autor en 14/);
    const cv = path === "/es" ? "samuel-montalvo-cv-es.pdf" : "samuel-montalvo-cv.pdf";
    assert.ok(heading.includes(`href="/${cv}?v=20261225b" download`));
    assert.match(heading, path === "/es"
      ? /55 artículos revisados por pares, 7 prepublicaciones y 77 resúmenes y actas de congresos/
      : /55 peer-reviewed articles, 7 preprints, and 77 conference abstracts and proceedings/);
    assert.doesNotMatch(heading, /accepted manuscript|manuscrito aceptado/i);
    assert.doesNotMatch(html, /href="https:\/\/doi\.org\/10\.3389\/fphys\.2026\.2032151"/);
    assert.match(html, /class="update-status">(In press|En prensa)</);
    assert.equal((html.match(/class="selected-paper-card"/g) ?? []).length, 6);
    assert.match(html, /CPSS,\*D · CSCS,\*D/);
    const topics = [...html.matchAll(/<article class="project-card">[\s\S]*?href="#([^"]+)"/g)];
    assert.equal(new Set(topics.map(match => match[1])).size, 6);
    for (const [, target] of topics) {
      assert.ok(html.includes(`class="selected-paper-card" id="${target}"`), target);
    }
    assert.match(html, /Preprint \(no peer review\)|Prepublicación sin revisión por pares/);
    assert.match(html, /Trial protocol|Protocolo de ensayo clínico/);
    assert.match(html, /median of 90 seconds|mediana de 90 segundos/);
    assert.match(html, /ρ = 0[.,]46/);
    assert.match(html, /99th percentile|percentil 99/);
    assert.equal((html.match(/class="result-chart"/g) ?? []).length, 3);
    assert.match(html, /No results yet|Aún no hay resultados/);
    assert.match(html, /<th scope="row">Sokolow–Lyon<\/th><td>&gt;6[.,]8 mV<\/td><td>&gt;4[.,]7 mV/);
    assert.match(html, /<td>&gt;2[.,]3 mV<\/td><td>&gt;1[.,]9 mV/);
    assert.equal((html.match(/class="software-row"/g) ?? []).length, 4);
  }
});

test("ships site-specific metadata and accessible assets", async () => {
  const [layout, page, spanishPage, publicationData, styles] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/es/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/publications-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /metadataBase/);
  assert.match(layout, /\/og\.jpg/);
  assert.match(layout, /summary_large_image/);
  assert.match(layout, /languages:/);
  assert.doesNotMatch(layout, /next\/font/);
  assert.match(page, /className="skip-link"/);
  assert.match(page, /Portrait of Samuel Montalvo/);
  assert.match(page, /<Navigation locale=/);
  assert.doesNotMatch(page, /atlas-grid|ring-one|jump-person/);
  assert.match(spanishPage, /PortfolioPage locale="es"/);
  const groups = JSON.parse(publicationData.split("export const publicationGroups = ")[1].split(" as const;")[0]);
  const records = groups.flatMap(group => group.items);
  assert.deepEqual(groups.map(group => group.items.length), [55, 7, 77, 1]);
  assert.equal(new Set(records.map(item => item.citation)).size, 140);
  const archive = records.map(item => item.href);
  assert.equal(new Set(archive).size, 140);
  assert.equal(records.filter(item => item.label === "PubMed").length, 44);
  const nsca = records.filter(item => item.year >= "2018" && item.citation.includes("(NSCA) National Conference"));
  assert.equal(nsca.length, 34);
  for (const { year, citation } of nsca) assert.ok(citation.includes(`(${year}, `));
  assert.match(groups.find(group => group.id === "accepted").items[0].citation, /Neuromuscular diseases share/);
  for (const source of [
    "40859825", "43117886", "43070796", "43134289", "circ.154.suppl_1.18057", "circ.154.suppl_1.19079",
    "43200194", "10.1177/01937235261513604", "10.2196/preprints.102176", "10.3389/fphys.2026.2032151",
    "10.57612/JS24.JTS.03.03", "10.1016/j.jacc.2026.02.3048",
  ]) {
    assert.ok(archive.some(url => url.includes(source)), source);
  }
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
  assert.match(styles, /--cardinal:\s*#8c1515/i);
  assert.match(styles, /:focus-visible/);
  assert.doesNotMatch(styles, /\.translation-section|\.translation-steps/);

  await access(new URL("../public/og.jpg", import.meta.url));
  await access(new URL("../public/samuel-montalvo-800.jpg", import.meta.url));
  await access(new URL("../public/tools/vertical-jump-atlas.jpg", import.meta.url));
  await access(new URL("../public/tools/metabo-diet-harmonization.jpg", import.meta.url));
  await access(new URL("../public/tools/practice-lab.jpg", import.meta.url));
  await access(new URL("../public/tools/flightlab-evidence-review.jpg", import.meta.url));
  await access(new URL("../public/samuel-montalvo-480.jpg", import.meta.url));
  await access(new URL("../public/samuel-montalvo-cv.pdf", import.meta.url));
  await access(new URL("../public/samuel-montalvo-cv-es.pdf", import.meta.url));
  await assert.rejects(
    access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)),
  );
});
