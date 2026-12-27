// Computes the hero background network once and writes app/network-layout.json.
// Run with: node scripts/generate-network-layout.mjs
//
// The network is an illustration. Clusters grow like biological networks, where new nodes tend to join
// well-connected ones, so a few become hubs. No study data is used.
import { writeFile } from "node:fs/promises";

// Units are pixels at full size, measured from the center of the hero. The text column is on the left, and the
// portrait on the right has the color key below it. Nodes stay out of all three.
const portrait = { x: 335, y: 0, radius: 194 };
const text = [
  { left: -592, right: 98, top: -242, bottom: -104 },
  { left: -592, right: 8, top: -104, bottom: 122 },
  { left: -592, right: -146, top: 122, bottom: 242 },
  { left: 150, right: 590, top: 244, bottom: 300 },
];

const clusters = [
  { x: 40, y: 212, width: 130, height: 74, count: 30, hub: "gene" },
  { x: 205, y: -236, width: 120, height: 48, count: 24, hub: "protein" },
  { x: 628, y: -150, width: 96, height: 104, count: 32, hub: "metabolite" },
  { x: 640, y: 176, width: 96, height: 84, count: 30, hub: "gene" },
  { x: 92, y: 6, width: 62, height: 84, count: 11, hub: "protein" },
  { x: 880, y: 20, width: 96, height: 170, count: 32, hub: "protein" },
  { x: -700, y: -150, width: 92, height: 110, count: 24, hub: "gene" },
  { x: -690, y: 170, width: 92, height: 110, count: 24, hub: "metabolite" },
  { x: -330, y: 290, width: 190, height: 18, count: 15, hub: "protein" },
  { x: -220, y: -286, width: 210, height: 18, count: 15, hub: "metabolite" },
];

// Clinical measures sit between the clusters and link to molecules in the nearest ones. Links avoid their labels.
const labels = [
  { left: 562, right: 632, top: -26, bottom: 8 },
  { left: 310, right: 420, top: 200, bottom: 228 },
  { left: 72, right: 134, top: 90, bottom: 118 },
];
const clinical = [
  { id: "vo2", x: 548, y: -8, size: 5 },
  { id: "pressure", x: 432, y: 214, size: 4 },
  { id: "strength", x: 60, y: 104, size: 4 },
  { id: "ecg", x: 372, y: -222, size: 4 },
  { x: -618, y: 14, size: 3 },
  { x: 756, y: 118, size: 3 },
  { x: 742, y: -30, size: 3 },
];

const radius = size => [0, 1.8, 2.9, 4.8, 7.4, 11][size];

let seed = 20261227;
const random = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (items, weight) => {
  let target = random() * items.reduce((sum, item) => sum + weight(item), 0);
  return items.find(item => (target -= weight(item)) <= 0) ?? items.at(-1);
};
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const inside = ({ x, y }, { left, right, top, bottom }) => x > left && x < right && y > top && y < bottom;
const clearPath = (a, b) => Array.from({ length: 41 }, (_, i) => ({ x: a.x + ((b.x - a.x) * i) / 40, y: a.y + ((b.y - a.y) * i) / 40 }))
  .every(point => distance(point, portrait) > portrait.radius - 12 && ![...text, ...labels].some(box => inside(point, box)));

const nodes = [];
const links = [];
const linked = (a, b) => links.some(link => (link.a === a && link.b === b) || (link.a === b && link.b === a));
const join = (a, b, type) => {
  if (a === b || linked(a, b)) return;
  links.push({ a, b, type });
  a.degree++;
  b.degree++;
};

clusters.forEach((cluster, index) => {
  const members = [];
  for (let i = 0; i < cluster.count; i++) {
    const angle = random() * Math.PI * 2;
    const spread = i ? Math.sqrt(random()) : 0;
    const node = {
      x: cluster.x + Math.cos(angle) * cluster.width * spread,
      y: cluster.y + Math.sin(angle) * cluster.height * spread,
      kind: i ? pick(["gene", "protein", "metabolite"], kind => ({ gene: 5, protein: 4, metabolite: 3 })[kind]) : cluster.hub,
      degree: 0,
      cluster: index,
    };
    nodes.push(node);
    const joins = i && random() < .42 ? 2 : 1;
    for (let j = 0; j < joins && members.length; j++) join(node, pick(members, member => member.degree ** 1.15 + .3), "cluster");
    members.push(node);
  }
});
for (const node of nodes) node.size = node.degree > 8 ? 5 : node.degree > 5 ? 4 : node.degree > 3 ? 3 : node.degree > 1 ? 2 : 1;
for (const item of clinical) nodes.push({ ...item, kind: "clinical", degree: 0, fixed: true });

// Settle the positions: links pull, nodes push apart, clusters hold together, and the text and portrait stay clear.
for (let step = 0; step < 900; step++) {
  const heat = 1 - step / 900;
  for (const node of nodes) node.move = { x: 0, y: 0 };
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    const a = nodes[i], b = nodes[j], apart = distance(a, b) || .1;
    const gap = radius(a.size) + radius(b.size) + 9;
    if (apart > 95) continue;
    const push = 34 / apart + Math.max(0, gap - apart) * .5;
    const x = ((a.x - b.x) / apart) * push, y = ((a.y - b.y) / apart) * push;
    a.move.x += x; a.move.y += y; b.move.x -= x; b.move.y -= y;
  }
  for (const { a, b } of links) {
    const apart = distance(a, b) || .1;
    const pull = (apart - (20 + 2.4 * (radius(a.size) + radius(b.size)))) * .06;
    const x = ((b.x - a.x) / apart) * pull, y = ((b.y - a.y) / apart) * pull;
    a.move.x += x; a.move.y += y; b.move.x -= x; b.move.y -= y;
  }
  for (const node of nodes) {
    if (node.fixed) continue;
    const { x, y, width, height } = clusters[node.cluster];
    node.move.x += (x - node.x) * (1.6 / width);
    node.move.y += (y - node.y) * (1.6 / height);
    const limit = 2 + 9 * heat, length = Math.hypot(node.move.x, node.move.y) || 1;
    node.x += (node.move.x / length) * Math.min(length, limit);
    node.y += (node.move.y / length) * Math.min(length, limit);
    const clear = radius(node.size) + 4, away = distance(node, portrait);
    if (away < portrait.radius + clear) {
      node.x = portrait.x + ((node.x - portrait.x) / away) * (portrait.radius + clear);
      node.y = portrait.y + ((node.y - portrait.y) / away) * (portrait.radius + clear);
    }
    for (const box of text) {
      const sides = [node.x - (box.left - clear), box.right + clear - node.x, node.y - (box.top - clear), box.bottom + clear - node.y];
      if (Math.min(...sides) <= 0) continue;
      const nearest = sides.indexOf(Math.min(...sides));
      if (nearest === 0) node.x = box.left - clear;
      else if (nearest === 1) node.x = box.right + clear;
      else if (nearest === 2) node.y = box.top - clear;
      else node.y = box.bottom + clear;
    }
  }
}

// Clinical measures link to nearby molecules, and neighboring clusters link to each other.
for (const measure of nodes.filter(node => node.kind === "clinical")) {
  nodes.filter(node => node.kind !== "clinical" && node.size > 1 && distance(node, measure) < 190 && clearPath(measure, node))
    .sort((a, b) => distance(a, measure) - distance(b, measure))
    .filter((_, i) => i % 2 === 0)
    .slice(0, measure.size + 1)
    .forEach(node => join(measure, node, "clinical"));
}
for (const [from, to] of [[0, 4], [4, 1], [1, 2], [2, 3], [0, 3], [2, 5], [3, 5], [6, 7], [7, 8], [8, 0], [6, 9], [9, 1]]) {
  const pairs = nodes.filter(a => a.cluster === from && a.size > 1).flatMap(a => nodes.filter(b => b.cluster === to && b.size > 1).map(b => [a, b]));
  pairs.sort((p, q) => distance(...p) - distance(...q));
  for (const [a, b] of [pairs[0], pairs[Math.floor(pairs.length * .12)]]) join(a, b, "bridge");
}

const index = new Map(nodes.map((node, i) => [node, i]));
const rows = items => `[\n${items.map(item => `    ${JSON.stringify(item)}`).join(",\n")}\n  ]`;
await writeFile(new URL("../app/network-layout.json", import.meta.url), `{
  "nodes": ${rows(nodes.map(({ x, y, size, kind, cluster = -1, id }) => [Math.round(x), Math.round(y), size, kind, cluster, ...(id ? [id] : [])]))},
  "links": ${rows(links.map(({ a, b, type }) => [index.get(a), index.get(b), type]))}
}
`);
console.log(`${nodes.length} nodes, ${links.length} links`);
