import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const site = "https://www.samuelmontalvo.com";
const tabs = {
  "/": { en: "Home", es: "Inicio" },
  "/research": { en: "Research", es: "Investigación" },
  "/publications": { en: "Publications", es: "Publicaciones" },
  "/software": { en: "Software", es: "Software" },
  "/about": { en: "About", es: "Sobre mí" },
};
const inSpanish = (path) => path === "/" ? "/es" : `/es${path}`;
const allPages = Object.keys(tabs).flatMap((path) => [
  { path, locale: "en", tab: path },
  { path: inSpanish(path), locale: "es", tab: path },
]);
const studies = [
  "motrpac-acute-multi-omics", "athlete-ecg-lvh", "nmd-cpet-recovery",
  "basketball-monitoring", "carotid-shear-stress", "my-heart-counts",
];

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

const rendered = new Map();
async function page(pathname) {
  if (!rendered.has(pathname)) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    rendered.set(pathname, await response.text());
  }
  return rendered.get(pathname);
}

const idsOn = (html) => [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);

test("every page has the tabs, the profile links and the same page in the other language", async () => {
  for (const { path, locale, tab } of allPages) {
    const html = await page(path);
    const other = locale === "en" ? inSpanish(tab) : tab;
    assert.match(html, new RegExp(`<html lang="${locale}">`), path);
    assert.match(html, new RegExp(`<main lang="${locale}" id="top">`), path);
    assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, `${path}: one main heading`);

    const [, menu] = html.match(/<div class="nav-links">([\s\S]+?)<\/div>/);
    const links = [...menu.matchAll(/<a href="([^"]+)"( aria-current="page")?>([^<]+)<\/a>/g)];
    assert.deepEqual(links.map(([, href, , label]) => [href, label]), [
      ...Object.entries(tabs).map(([to, label]) => [locale === "es" ? inSpanish(to) : to, label[locale]]),
      ["#contact", locale === "es" ? "Contacto" : "Contact"],
    ], path);
    assert.deepEqual(links.filter((link) => link[2]).map((link) => link[1]), [path], `${path}: only this tab is current`);
    assert.match(html, new RegExp(`href="${other}"[^>]+aria-label="${locale === "es" ? "EN · Ver sitio en inglés" : "ES · View site in Spanish"}"`), path);
    assert.match(html, /<section class="contact-section" id="contact">[\s\S]+?href="mailto:smontal@stanford\.edu"/);

    const person = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(person["@type"], "Person");
    assert.ok(person.sameAs.includes("https://orcid.org/0000-0003-3104-3428"));
    // Every page ends with the profile icons. PubMed is a search, so it is not listed as a profile.
    const profiles = [...html.split("<footer")[1].matchAll(/<a href="(https[^"]+)"[^>]*><span class="footer-icon"><svg[\s\S]*?<\/svg><\/span>([^<]+)<\/a>/g)];
    assert.deepEqual(profiles.map(match => match[2]), ["Google Scholar", "PubMed", "ORCID", "Stanford", "GitHub", "LinkedIn", "ResearchGate"], path);
    assert.deepEqual(person.sameAs, profiles.filter(match => match[2] !== "PubMed").map(match => match[1].replaceAll("&amp;", "&")));
    assert.ok((html.split("<footer")[0] + html.split("<footer")[1]).match(/<a [^>]*profiles\.stanford\.edu/g).length <= 2);

    assert.doesNotMatch(html, /\/Users\/|file:\/\//);
    assert.doesNotMatch(html, /rm-network|map-panel|<canvas/);
    // Apps that are no longer listed.
    assert.doesNotMatch(html, /flight ?lab|jump[ -]atlas/i);
    // The accepted manuscript's DOI is not registered yet.
    assert.doesNotMatch(html, /href="https:\/\/doi\.org\/10\.3389\/fphys\.2026\.2032151"/);
    // Retired wording. Full citations on the publications page can contain the same dates and numbers.
    if (tab !== "/publications") {
      assert.doesNotMatch(html, /Molecular Elite Athlete|MetaboDiet|JumpLab|OpenCPET|Stanford CPET App/);
      assert.doesNotMatch(html, /One person\. Many signals\. One connected picture\.|Research you can use\./);
      assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
      assert.doesNotMatch(html, /github\.com\/Samuelmontalvo\/(?:stanford-cpet-app|ECG_lvh)/i);
      assert.doesNotMatch(html, /drive\.google\.com\/file\/d\/1TJOMkD6|drsamuelmontalvo@gmail\.com/);
      assert.doesNotMatch(html, /July 10|10 de julio/);
      assert.doesNotMatch(html, /The question behind my work|class="translation-section"|class="translation-step/);
      assert.doesNotMatch(html, /release 0\.6|51 PubMed records|74 reference estimates|3,000 questions|82%/);
    }
  }
});

test("Spanish figures stay on one line", async () => {
  for (const { path } of allPages.filter(({ locale }) => locale === "es")) {
    // Spanish puts a space before "%" and inside thousands, and it has to be a non-breaking one.
    const text = (await page(path)).replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, "\n");
    assert.deepEqual(text.match(/.{0,20}\d %|.{0,20}\b\d{1,3} \d{3}\b/g) ?? [], [], path);
  }
  assert.match(await page("/es"), /De 10\u00a0366 deportistas[^<]+el 84,9\u00a0% de esos casos/);
  assert.match(await page("/es/research"), /15\u00a0000 adultos/);
});

test("a wrong address leads back to the site in the right language", async () => {
  for (const [path, locale, title] of [
    ["/no-such-page", "en", "Page not found"], ["/research/no-such-page", "en", "Page not found"],
    ["/es/no-such-page", "es", "Página no encontrada"], ["/es/research/no-such-page", "es", "Página no encontrada"],
  ]) {
    const response = await render(path);
    assert.equal(response.status, 404, path);
    const html = await response.text();
    assert.match(html, new RegExp(`<html lang="${locale}">`), path);
    assert.deepEqual([...html.matchAll(/<title>([^<]+)<\/title>/g)].map((match) => match[1]), [`${title} | Samuel Montalvo, PhD`], path);
    assert.match(html, new RegExp(`<h1>${title}</h1>`), path);
    assert.match(html, /<meta name="robots" content="noindex"/, path);
    assert.doesNotMatch(html, /rel="(?:canonical|alternate)"/, path);
    const [, links] = html.match(/<nav class="page-links"[^>]*>([\s\S]+?)<\/nav>/);
    assert.deepEqual([...links.matchAll(/<a href="([^"]+)">([^<]+?) ?</g)].map((match) => [match[1], match[2]]),
      Object.entries(tabs).map(([to, label]) => [locale === "es" ? inSpanish(to) : to, label[locale]]), path);
    assert.doesNotMatch(html, /aria-current="page"/, path);
    assert.match(html, new RegExp(`class="language-switch" href="${locale === "es" ? "/" : "/es"}"`), path);
  }
});

test("links between and within pages lead to a real section", async () => {
  for (const { path } of allPages) {
    const html = await page(path);
    const ids = idsOn(html);
    assert.equal(new Set(ids).size, ids.length, `${path}: element IDs must be unique`);
    for (const [, target, anchor] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"#]*)?(?:#([^"]+))?"/g)) {
      if (/\.pdf/.test(target ?? "")) continue;
      const destination = target ? await page(target) : html;
      if (anchor) assert.ok(idsOn(destination).includes(anchor), `${path}: ${target ?? ""}#${anchor} must resolve to a section`);
    }
  }
});

test("each page describes itself to search engines and shared links", async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const { path, locale, tab } of allPages) {
    const html = await page(path);
    const url = site + path;
    const [, title] = html.match(/<title>([^<]+)<\/title>/);
    const [, description] = html.match(/<meta name="description" content="([^"]+)"/);
    titles.add(`${locale} ${title}`);
    descriptions.add(description);
    if (tab !== "/") assert.equal(title, `${tabs[tab][locale]} | Samuel Montalvo, PhD`);
    // The home addresses may be written with or without the final slash.
    const [, canonical] = html.match(/rel="canonical" href="([^"]+)"/);
    assert.equal(canonical.replace(/\/$/, ""), url.replace(/\/$/, ""));
    for (const [language, address] of [["en", tab], ["es", inSpanish(tab)], ["x-default", tab]]) {
      const [, href] = html.match(new RegExp(`rel="alternate" hrefLang="${language}" href="([^"]+)"`, "i"));
      assert.equal(href.replace(/\/$/, ""), (site + address).replace(/\/$/, ""), `${path}: ${language}`);
    }
    const [, shared] = html.match(/property="og:url" content="([^"]+)"/);
    assert.equal(shared.replace(/\/$/, ""), url.replace(/\/$/, ""));
    assert.match(html, new RegExp(`property="og:locale" content="${locale === "es" ? "es_US" : "en_US"}"`));
    assert.match(html, /property="og:type" content="website"/);
    assert.match(html, /property="og:image"/);
    assert.match(html, /name="twitter:card" content="summary_large_image"/);
    assert.match(html, /name="twitter:image"/);
  }
  assert.equal(titles.size, allPages.length);
  assert.equal(descriptions.size, allPages.length);
  assert.match(await page("/"), /<title>Samuel Montalvo, PhD \| Exercise Biology<\/title>/);
  assert.match(await page("/es"), /<title>Samuel Montalvo, PhD \| Biología del ejercicio<\/title>/);
  assert.match(await page("/es"), /medicina personalizada del ejercicio/);
});

test("home page introduces the research areas and the latest updates", async () => {
  const en = await page("/");
  const es = await page("/es");
  for (const html of [en, es]) assert.match(html, /<h1>Samuel Montalvo<span>, PhD<\/span><\/h1>/);
  assert.match(en, /<div class="hero-kicker">Exercise biology<\/div>/);
  assert.match(es, /<div class="hero-kicker">Biología del ejercicio<\/div>/);
  for (const text of [
    "Why do people respond differently to exercise", "MoTrPAC", "Sports performance", "Cardiopulmonary exercise testing",
    "Sports cardiology", "Vascular physiology", "Digital health", "Stanford Baseball", "carotid blood flow and shear stress",
    "Our critical review of sleep and muscle hypertrophy", "reference values for QRS duration by age and sex",
    "peak oxygen uptake in 5,176 patients with heart failure", "second MoTrPAC conference abstract",
    "Frontiers in Physiology accepted our manuscript",
  ]) assert.ok(en.includes(text), text);
  for (const text of [
    "Por qué respondemos de forma distinta al ejercicio", "Rendimiento deportivo", "prueba cardiopulmonar de ejercicio",
    "Cardiología deportiva", "Fisiología vascular", "Salud digital", "Nuestra revisión crítica sobre el sueño y la hipertrofia muscular",
    "duración del QRS según la edad y el sexo", "5176 pacientes con insuficiencia cardiaca", "otro resumen de congreso de MoTrPAC",
    "Frontiers in Physiology aceptó nuestro manuscrito",
  ]) assert.ok(es.includes(text), text);
  assert.equal((en.match(/<time dateTime="2026-09-14">Sep 14<\/time>/gi) ?? []).length, 2);
  assert.equal((es.match(/<time dateTime="2026-09-14">14 sep\.<\/time>/gi) ?? []).length, 2);

  for (const [path, html] of [["/", en], ["/es", es]]) {
    const research = path === "/es" ? "/es/research" : "/research";
    assert.match(html, /10\.1249\/01\.mss\.0001263628\.46584\.b4/);
    assert.match(html, /10\.1249\/01\.mss\.0001260292\.05388\.29/);
    assert.match(html, /pubmed\.ncbi\.nlm\.nih\.gov\/42580351/);
    assert.match(html, /class="update-status">(In press|En prensa)</);
    assert.doesNotMatch(html, /<details[^>]+open/);
    assert.ok(html.includes(`<a class="button button-primary" href="${research}">`));
    const areas = [...html.matchAll(/<article class="project-card">[\s\S]*?<a href="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual([...areas].sort(), studies.map(study => `${research}#${study}`).sort());
    // Papers, software, biography and service have their own pages.
    assert.doesNotMatch(html, /selected-paper-card|software-row|code-card|about-section|education-row|credentials-grid|role="search"/);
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
  }
});

test("links to the old single page open the page that now has the section", async () => {
  const moved = {
    publications: "publications", "selected-papers": "research", tools: "software", apps: "software#apps", code: "software#code",
    about: "about", education: "about#education", service: "about#service",
    ...Object.fromEntries(studies.map(study => [study, `research#${study}`])),
  };
  for (const [path, root] of [["/", "/"], ["/es", "/es/"]]) {
    const html = await page(path);
    const [, script] = html.match(/<main[^>]*><script>([\s\S]*?)<\/script>/);
    const opened = (hash) => {
      let destination = null;
      new Function("location", script)({ hash, replace: (to) => { destination = to; } });
      return destination;
    };
    for (const [section, to] of Object.entries(moved)) {
      assert.equal(opened(`#${section}`), root + to);
      const [target, anchor] = (root + to).split("#");
      if (anchor) assert.ok(idsOn(await page(target)).includes(anchor), to);
    }
    // These sections are still on the home page, and anything else stays there too.
    for (const hash of ["#projects", "#contact"]) assert.ok(idsOn(html).includes(hash.slice(1)), hash);
    for (const hash of ["", "#top", "#projects", "#contact", "#constructor", "#unknown"]) assert.equal(opened(hash), null, hash);
  }
});

test("research page shows six selected papers with their results", async () => {
  for (const path of ["/research", "/es/research"]) {
    const html = (await page(path)).split("</main>")[0];
    const es = path.startsWith("/es");
    assert.ok(html.includes(es ? "<h1>Investigación</h1>" : "<h1>Research</h1>"));
    assert.deepEqual([...html.matchAll(/class="selected-paper-card" id="([^"]+)"/g)].map(match => match[1]), studies);
    const [, areas] = html.match(/<nav class="page-links"[^>]*>([\s\S]*?)<\/nav>/);
    assert.deepEqual([...areas.matchAll(/href="#([^"]+)"/g)].map(match => match[1]), studies);

    const heading = html.match(/<header class="selected-papers-heading">([\s\S]*?)<\/header>/)[1];
    assert.match(heading, /Selected papers|Trabajos seleccionados/);
    assert.ok(heading.includes(es ? 'href="/es/publications"' : 'href="/publications"'));
    assert.match(heading, /First author on 14 and last author on 14|Primer autor en 14 y último autor en 14/);
    assert.ok(heading.includes(`href="/${es ? "samuel-montalvo-cv-es.pdf" : "samuel-montalvo-cv.pdf"}?v=20261225b" download`));
    assert.match(heading, es
      ? /55 artículos revisados por pares, 7 prepublicaciones y 77 resúmenes y actas de congresos/
      : /55 peer-reviewed articles, 7 preprints, and 77 conference abstracts and proceedings/);
    assert.doesNotMatch(heading, /accepted manuscript|manuscrito aceptado/i);

    const figures = [...html.matchAll(/<figure\b[^>]*>([\s\S]*?)<\/figure>/g)];
    assert.equal(figures.length, 6);
    for (const [, figure] of figures) {
      assert.match(figure, /<figcaption>/, "Every figure should retain its caption or credit");
    }
    for (const doi of ["10.64898/2026.02.27.702183", "10.1016/j.hrthm.2025.03.162", "10.3390/jcm14124190",
      "10.1519/JSC.0000000000005468", "10.3389/fphys.2022.857816", "10.1016/j.ajpc.2026.101565"]) {
      assert.ok(html.includes(`href="https://doi.org/${doi}"`), doi);
    }
    assert.match(html, /Sex-Specific Electrocardiographic Criteria for Left Ventricular Hypertrophy/);
    assert.match(html, /9,254 athletes|9254 deportistas/);
    assert.match(html, /Preprint \(no peer review\)|Prepublicación sin revisión por pares/);
    assert.match(html, /Trial protocol|Protocolo de ensayo clínico/);
    assert.match(html, /Sports performance · Athlete monitoring|Rendimiento deportivo · Seguimiento de deportistas/);
    assert.match(html, /median of 90 seconds|mediana de 90 segundos/);
    assert.match(html, /ρ = 0[.,]46/);
    assert.match(html, /99th percentile|percentil 99/);
    assert.equal((html.match(/class="result-chart"/g) ?? []).length, 3);
    assert.match(html, /No results yet|Aún no hay resultados/);
    assert.match(html, /<th scope="row">Sokolow–Lyon<\/th><td>&gt;6[.,]8 mV<\/td><td>&gt;4[.,]7 mV/);
    assert.match(html, /<td>&gt;2[.,]3 mV<\/td><td>&gt;1[.,]9 mV/);
    assert.doesNotMatch(html, /role="search"|publication-(?:filters|row|group)|#complete-publication-record/);
  }
});

test("publications pages list every record with author roles", async () => {
  for (const [path, canonical, first, last] of [
    ["/publications", "https://www.samuelmontalvo.com/publications", "First author", "Last author"],
    ["/es/publications", "https://www.samuelmontalvo.com/es/publications", "Primer autor", "Último autor"],
  ]) {
    const html = await page(path);
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
    assert.equal((html.match(/class="publication-row"/g) ?? []).length, 140);
    assert.equal((html.match(/class="publication-source"/g) ?? []).length, 139);
    const articles = html.split('class="publication-group"')[1];
    assert.equal((articles.match(/class="publication-row"/g) ?? []).length, 55);
    assert.equal(articles.split(`<span class="role-label">${first}</span>`).length - 1, 14);
    assert.equal(articles.split(`<span class="role-label">${last}</span>`).length - 1, 14);
    assert.match(html, /In press|En prensa/);
    assert.match(html, /role="search"/);
  }
});

test("software page lists the apps and the code", async () => {
  for (const path of ["/software", "/es/software"]) {
    const html = await page(path);
    assert.match(html, /<h1>(?:Software for research and teaching|Software para investigación y docencia)<\/h1>/);
    assert.equal((html.match(/class="software-row"/g) ?? []).length, 2);
    assert.equal((html.match(/class="code-card"/g) ?? []).length, 3);
    assert.match(html, /Code and reproducible workflows|Código y flujos de trabajo reproducibles/);
    for (const text of [
      "Exercise Science Practice Lab", "exercise-science-exam-prep.netlify.app", "tools/practice-lab.jpg",
      "Metabo-Diet", "mailto:smontal@stanford.edu?subject=Metabo-Diet collaboration", "tools/metabo-diet-harmonization.jpg",
      "github.com/Samuelmontalvo/metabotyping-agentic-workbench", "github.com/Samuelmontalvo/VT_Web_Autodetection",
      "github.com/Samuelmontalvo/Open_S-C_pasco",
    ]) assert.ok(html.includes(text), `${path}: ${text}`);
  }
});

test("about page covers biography, training, funding and service", async () => {
  const en = await page("/about");
  const es = await page("/es/about");
  for (const text of [
    "<h1>From El Paso to Stanford</h1>", "I was born in Ciudad Juárez, Chihuahua, Mexico",
    "<p>Exercise biology · Clinical exercise physiology", "Myocardial biology and bioinformatics",
    "Loan Repayment Program award (LRP-REACH)", "From Molecules to Movement, Henan Polytechnic University", "2020 Stanford PRISM cohort",
    "Senior Editor, Journal of Strength and Conditioning Research", "samuel-montalvo-cv.pdf?v=20261225b",
  ]) assert.ok(en.includes(text), text);
  for (const text of [
    "<h1>De El Paso a Stanford</h1>", "Nací en Ciudad Juárez, Chihuahua, México",
    "<p>Biología del ejercicio · Fisiología clínica del ejercicio", "Formación académica",
    "reembolso de préstamos de los NIH/NHLBI (LRP-REACH)", "Editor sénior, Journal of Strength and Conditioning Research",
    "samuel-montalvo-cv-es.pdf?v=20261225b",
  ]) assert.ok(es.includes(text), text);
  for (const html of [en, es]) {
    assert.match(html, /Stanford Bioinformatics Center/);
    assert.match(html, /Cataloging MoTrPAC and Metabolomics Workbench Data/);
    assert.match(html, /Pablo Tadeo Ríos Gallardo/);
    // The university's repository does not open over https.
    assert.match(html, /href="http:\/\/eprints\.uanl\.mx\/31086\/"/);
    assert.doesNotMatch(html, /https:\/\/eprints\.uanl\.mx/);
    assert.match(html, /Journal of Taiji Science/);
    assert.match(html, /CPSS,\*D · CSCS,\*D/);
    assert.equal((html.match(/class="education-row"/g) ?? []).length, 5);
  }
});

test("serves robots.txt and a sitemap covering every page", async () => {
  const robots = await render("/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Sitemap: https:\/\/www\.samuelmontalvo\.com\/sitemap\.xml/);
  const sitemap = await render("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  const xml = await sitemap.text();
  assert.deepEqual([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]), allPages.map(({ path }) => site + path));
});

test("ships site-specific metadata and accessible assets", async () => {
  const [layout, home, shell, publicationData, styles] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page-shell.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/publications-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /metadataBase/);
  assert.match(layout, /\/og\.jpg/);
  assert.match(layout, /summary_large_image/);
  assert.match(layout, /languages:/);
  assert.doesNotMatch(layout, /next\/font/);
  assert.match(shell, /className="skip-link"/);
  assert.match(shell, /<Navigation locale=/);
  assert.match(home, /Portrait of Samuel Montalvo/);
  assert.doesNotMatch(home, /atlas-grid|ring-one|jump-person/);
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
  await access(new URL("../public/tools/metabo-diet-harmonization.jpg", import.meta.url));
  await access(new URL("../public/tools/practice-lab.jpg", import.meta.url));
  await access(new URL("../public/samuel-montalvo-480.jpg", import.meta.url));
  await access(new URL("../public/samuel-montalvo-cv.pdf", import.meta.url));
  await access(new URL("../public/samuel-montalvo-cv-es.pdf", import.meta.url));
  for (const removed of [
    "../app/_sites-preview/SkeletonPreview.tsx",
    "../public/tools/flightlab-evidence-review.jpg",
    "../public/tools/vertical-jump-atlas.jpg",
  ]) await assert.rejects(access(new URL(removed, import.meta.url)), removed);
});
