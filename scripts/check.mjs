// SPDX-License-Identifier: AGPL-3.0-or-later
// Checks the data of the map: names that exist, no circles, a quarter for everything unfinished.
//   node scripts/check.mjs            the data alone
//   node scripts/check.mjs --urls     prints every address the page links to, one per line
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("..", import.meta.url);
const files = ["js/model.js", "data/kernoid.js", "data/projects.js", "data/framework.js", "data/foundation.js", "data/cloud.js", "data/roadmap.js"];
const STACK = vm.runInNewContext(`${files.map((f) => readFileSync(new URL(f, root), "utf8")).join("\n")}\nSTACK`);
const app = readFileSync(new URL("js/app.js", root), "utf8");
const table = (name) => vm.runInNewContext(`(${app.match(new RegExp(`const ${name} = (\\{.*?\\});`))[1]})`);
const KPR = table("KPR"), FIPS = table("FIPS"), PENDING = table("PENDING"), KINDS = table("KINDS");
const { bricks, projects, road } = STACK;
const errors = [];
const need = (ok, text) => { if (!ok) errors.push(text); };
const urls = new Set();

for (const b of bricks.values()) {
  need(b.name && b.text, `${b.id}: no name or text`);
  need(KINDS[b.kind], `${b.id}: unknown kind ${b.kind}`);
  for (const u of b.uses) need(bricks.has(u), `${b.id}: uses ${u}, which does not exist`);
  need([undefined, "partial", "planned"].includes(b.state), `${b.id}: unknown state ${b.state}`);
  if (b.state) need(road.done[b.id], `${b.id}: ${b.state}, but no quarter in the roadmap`);
  for (const p of Object.keys(b.have || {})) need(bricks.get(p)?.kind === "project", `${b.id}: have.${p} is no project`);
  for (const n of b.kpr || []) { need(KPR[n], `${b.id}: KPR ${n} unknown`); if (!PENDING.kpr.includes(n)) urls.add(`https://github.com/kernoid/kernoid/blob/main/kpr/${String(n).padStart(4, "0")}-${KPR[n]}.md`); }
  for (const s of b.specs || []) {
    if (Array.isArray(s)) urls.add(s[1]);
    else if (/^RFC \d+$/.test(s)) urls.add(`https://www.rfc-editor.org/rfc/rfc${s.slice(4)}`);
    else if (s.startsWith("FIPS ")) { need(FIPS[s.slice(5)], `${b.id}: ${s} has no address`); urls.add(`https://csrc.nist.gov/pubs/fips/${FIPS[s.slice(5)]}`); }
    else { need(s.startsWith("draft-"), `${b.id}: spec ${s} not understood`); urls.add(`https://datatracker.ietf.org/doc/${s}/`); }
  }
  for (const c of b.crates || []) if (!PENDING.crates.includes(c)) urls.add(`https://crates.io/crates/${c}`);
  for (const l of b.links || []) urls.add(l[1]);
  if (b.kind === "project") { urls.add(b.url); urls.add(b.repo); }
}
for (const [id, [q]] of Object.entries(road.done)) {
  need(bricks.get(id)?.state, `roadmap: ${id} is not an unfinished brick`);
  need(STACK.index(q) > 0, `roadmap: ${id} has no later quarter (${q})`);
}
for (const [who, what, q] of road.moves) need(bricks.get(who)?.kind === "project" && bricks.has(what) && STACK.index(q) > 0, `roadmap: move ${who} ${what} ${q}`);
const needs = STACK.cloudAreas.flatMap((a) => a.needs);
for (const n of needs) {
  for (const id of n.by) need(bricks.has(id), `cloud: ${n.need}: ${id} does not exist`);
  need(["built", "partial", "planned", "open", "own", "none"].includes(n.state), `cloud: ${n.need}: ${n.state}`);
  for (const [name, url] of n.with || []) { need(name && url.startsWith("https://"), `cloud: ${n.need}: ${name}`); urls.add(url); }
  need(n.state !== "open" || n.with?.length, `cloud: ${n.need}: open, but names no software`);
  need(["partial", "planned"].includes(n.state) === !!road.cloud[n.need], `cloud: ${n.need}: ${n.state}, quarter ${road.cloud[n.need]}`);
}
for (const k of Object.keys(road.cloud)) need(needs.some((n) => n.need === k), `roadmap: no need called ${k}`);

const colour = new Map();
const walk = (id, path) => {
  if (colour.get(id) === 2 || !bricks.has(id)) return;
  if (colour.get(id) === 1) { errors.push(`circle: ${[...path.slice(path.indexOf(id)), id].join(" → ")}`); return; }
  colour.set(id, 1);
  for (const u of STACK.parts(id, road.quarters.length - 1)) walk(u, [...path, id]);
  colour.set(id, 2);
};
if (!errors.length) for (const id of bricks.keys()) walk(id, []);

if (process.argv.includes("--urls")) console.log([...urls].sort().join("\n"));
else if (process.argv.includes("--rfc")) for (const b of bricks.values()) for (const s of b.specs || []) typeof s === "string" && s.startsWith("RFC") && console.log(`${s.slice(4)}\t${b.name}`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
if (process.argv.length < 3) {
  const lonely = [...bricks.values()].filter((b) => b.kind !== "project" && !STACK.users(b.id, 5).length).map((b) => b.id);
  console.log(`ok: ${bricks.size - projects.length} bricks, ${projects.length} projects, ${needs.length} needs, ${urls.size} addresses`);
  if (lonely.length) console.log(`nothing is built on: ${lonely.join(", ")}`);
}
