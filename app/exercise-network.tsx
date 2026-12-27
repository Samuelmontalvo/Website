import type { CSSProperties } from "react";
import type { Locale } from "./page";
import layout from "./network-layout.json";

// A background illustration of the research: genes, proteins and metabolites, linked to each other and to
// clinical measures. It shows no study data. Positions come from scripts/generate-network-layout.mjs.
type Kind = "gene" | "protein" | "metabolite" | "clinical";
type Node = { x: number; y: number; size: number; kind: Kind; cluster: number; id?: string };
type Link = { a: Node; b: Node; type: string };

const nodes = layout.nodes.map(([x, y, size, kind, cluster, id]) => ({ x, y, size, kind, cluster, id }) as Node);
const links = layout.links.map(([a, b, type]) => ({ a: nodes[a as number], b: nodes[b as number], type }) as Link);
const molecules = nodes.filter(node => node.kind !== "clinical");
const measures = nodes.filter(node => node.kind === "clinical");
const radius = [0, 1.8, 2.9, 4.8, 7.4, 11];

// The first node of each cluster is its hub. The drawing spreads outward from the first hub.
const hubs = molecules.filter((node, i) => node.cluster !== molecules[i - 1]?.cluster);
const spread = ({ x, y }: Node) => ({ "--spread": (Math.hypot(x - hubs[0].x, y - hubs[0].y) / 1000).toFixed(2) }) as CSSProperties;

// These clusters and this measure sit close to the text, so they only show over a certain screen width.
const roomNeeded: Record<string, number> = { 0: 1000, 4: 1200, 8: 1200, 9: 1200, strength: 1200 };
const over = (...items: Node[]) => {
  const width = Math.max(...items.map(({ cluster, id }) => roomNeeded[id ?? cluster] ?? 0));
  return width ? ` over-${width}` : "";
};

const labels: Record<string, { en: string; es: string; x: number; y: number; anchor?: "middle" | "end" }> = {
  vo2: { en: "VO₂peak", es: "VO₂ pico", x: 17, y: 4 },
  strength: { en: "Strength", es: "Fuerza", x: 14, y: 4 },
  pressure: { en: "Blood pressure", es: "Presión arterial", x: -14, y: 4, anchor: "end" },
  ecg: { en: "ECG", es: "ECG", x: 0, y: -15, anchor: "middle" },
};

const key: { kind: Kind; en: string; es: string }[] = [
  { kind: "gene", en: "Genes", es: "Genes" },
  { kind: "protein", en: "Proteins", es: "Proteínas" },
  { kind: "metabolite", en: "Metabolites", es: "Metabolitos" },
  { kind: "clinical", en: "Clinical measures", es: "Medidas clínicas" },
];

const description = {
  en: "Illustration of a network that links genes, proteins and metabolites to clinical measures: VO₂peak, strength, blood pressure and ECG.",
  es: "Ilustración de una red que vincula genes, proteínas y metabolitos con medidas clínicas: VO₂ pico, fuerza, presión arterial y ECG.",
};

const line = ({ a, b }: Link) => `M${b.x} ${b.y}L${a.x} ${a.y}`;
const curve = ({ a, b }: Link) =>
  `M${a.x} ${a.y}Q${Math.round((a.x + b.x) / 2 + (a.y - b.y) * .16)} ${Math.round((a.y + b.y) / 2 + (b.x - a.x) * .16)} ${b.x} ${b.y}`;

// One path for all items that share a class name.
function paths<T>(items: T[], name: (item: T) => string, draw: (item: T) => string) {
  const shapes = new Map<string, string>();
  for (const item of items) shapes.set(name(item), (shapes.get(name(item)) ?? "") + draw(item));
  return [...shapes].map(([className, d]) => <path key={className} className={className} d={d} />);
}

export function ExerciseNetwork({ locale }: { locale: Locale }) {
  return (
    <div className="network" role="img" aria-label={description[locale]}>
      <svg viewBox="-1000 -400 2000 800" aria-hidden="true">
        <g className="network-bridges">
          {paths(links.filter(link => link.type === "bridge"), ({ a, b }) => `bridge ${a.kind}${over(a, b)}`, curve)}
        </g>
        {hubs.map(hub => {
          const members = molecules.filter(node => node.cluster === hub.cluster);
          return (
            <g key={hub.cluster} className={`network-cluster${over(hub)}`} style={{ ...spread(hub), transformOrigin: `${hub.x}px ${hub.y}px` }}>
              {paths(
                links.filter(link => link.type === "cluster" && link.a.cluster === hub.cluster),
                ({ a, b }) => `${Math.min(a.size, b.size) > 1 ? "strong" : "weak"} ${(a.size > b.size ? a : b).kind}`,
                line,
              )}
              {paths(members.filter(node => node.size < 3), ({ size, kind }) => `dots-${size} ${kind}`, ({ x, y }) => `M${x} ${y}h0`)}
              {members.filter(node => node.size > 2).map(({ x, y, size, kind }) => (
                <circle key={`${x} ${y}`} className={kind} cx={x} cy={y} r={radius[size]} />
              ))}
            </g>
          );
        })}
        {measures.map(measure => {
          const { x, y, size, id } = measure;
          const label = id && labels[id];
          const path = links.filter(link => link.a === measure).map(line).join("");
          return (
            <g key={`${x} ${y}`} className={`network-measure clinical${over(measure)}`} style={spread(measure)}>
              <path className="measure" d={path} />
              <path className="signal" d={path} />
              <circle cx={x} cy={y} r={radius[size]} />
              {label && <text x={x + label.x} y={y + label.y} textAnchor={label.anchor}>{label[locale]}</text>}
            </g>
          );
        })}
      </svg>
      <p className="network-key">
        {key.map(({ kind, ...name }) => <span key={kind} className={kind}>{name[locale]}</span>)}
      </p>
    </div>
  );
}
