// Checks data/chains.json and rewrites the table in README.md from it.
// Usage: node scripts/build.mjs [--check]   (--check fails if README.md is out of date)
import { readFileSync, writeFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("../data/chains.json", import.meta.url), "utf8"));
const errors = [];
const warnings = [];
const statuses = Object.keys(data.statuses);
if (!/^\d{4}-\d{2}-\d{2}$/.test(data.reviewed)) errors.push("reviewed must be YYYY-MM-DD");
const seen = new Set();
for (const c of data.chains) {
  const at = c.name ?? "(unnamed)";
  for (const k of ["name", "ticker", "layer", "status", "summary", "schemes", "sources"]) if (c[k] === undefined) errors.push(`${at}: missing ${k}`);
  if (!statuses.includes(c.status)) errors.push(`${at}: unknown status ${c.status}`);
  if (!["L1", "L2"].includes(c.layer)) errors.push(`${at}: layer must be L1 or L2`);
  if (seen.has(c.name)) errors.push(`${at}: listed twice`);
  seen.add(c.name);
  // a missing plan can't be cited, so "none" entries may have no source
  if (!c.sources?.length && c.status !== "none") errors.push(`${at}: needs at least one source`);
  for (const s of c.sources ?? []) {
    if (!/^https:\/\//.test(s.url)) errors.push(`${at}: source URL must be https: ${s.url}`);
    if (s.date && !/^\d{4}-\d{2}-\d{2}$/.test(s.date)) errors.push(`${at}: source date must be YYYY-MM-DD`);
  }
  if (c.sources?.length && c.sources.every((s) => s.secondary)) warnings.push(`${at}: only secondary sources; say so in the summary`);
}
for (const w of warnings) console.warn(`warning: ${w}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const order = ["live", "testnet", "proposal", "research", "none"];
const rows = [...data.chains]
  .sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || a.name.localeCompare(b.name))
  .map((c) => `| ${c.name} (${c.ticker}) | ${c.layer} | ${data.statuses[c.status].label} | ${c.schemes} | ${c.sources.map((s, i) => `[${i + 1}](${s.url})`).join(" ")} |`);
const counts = order.map((s) => `${data.chains.filter((c) => c.status === s).length} ${data.statuses[s].label.toLowerCase()}`).join(", ");
const table = [
  `${data.chains.length} chains, reviewed ${data.reviewed}: ${counts}.`,
  "",
  "| Chain | Layer | Status | Signature schemes | Sources |",
  "| --- | --- | --- | --- | --- |",
  ...rows,
].join("\n");

const path = new URL("../README.md", import.meta.url);
const readme = readFileSync(path, "utf8");
const next = readme.replace(/<!-- table -->[\s\S]*<!-- \/table -->/, `<!-- table -->\n${table}\n<!-- /table -->`);
if (process.argv.includes("--check")) {
  if (next !== readme) {
    console.error("README.md is out of date: run node scripts/build.mjs");
    process.exit(1);
  }
  console.log(`ok: ${data.chains.length} chains`);
} else {
  writeFileSync(path, next);
  console.log(`README.md updated: ${data.chains.length} chains`);
}
