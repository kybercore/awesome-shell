// Renders README.md from data/entries.json + data/sections.json.
// Run: bun run scripts/build.ts
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

type Entry = {
  name: string;
  url: string;
  description: string;
  section: string;
  repo: string | null;
  stars: number | null;
  archived: boolean;
  last_push: string | null;
  source: string[];
};
type Section = { id: string; title: string; intro: string };
type Group = {
  id: string;
  title: string;
  intro: string;
  sections: Section[];
  // groups without subsections render their entries under `section`.
  section?: string;
};
// Sections denylisted by awesome-lint: rendered, but kept out of the Contents.
const TOC_EXCLUDED = new Set(["Related Lists"]);

const HEADER = [
  "   █████╗  ██╗    ██╗ ███████╗ ███████╗  ██████╗  ███╗   ███╗ ███████╗",
  "  ██╔══██╗ ██║    ██║ ██╔════╝ ██╔════╝ ██╔═══██╗ ████╗ ████║ ██╔════╝",
  "  ███████║ ██║ █╗ ██║ █████╗   ███████╗ ██║   ██║ ██╔████╔██║ █████╗",
  "  ██╔══██║ ██║███╗██║ ██╔══╝   ╚════██║ ██║   ██║ ██║╚██╔╝██║ ██╔══╝",
  "  ██║  ██║ ╚███╔███╔╝ ███████╗ ███████║ ╚██████╔╝ ██║ ╚═╝ ██║ ███████╗",
  "  ╚═╝  ╚═╝  ╚══╝╚══╝  ╚══════╝ ╚══════╝  ╚═════╝  ╚═╝     ╚═╝ ╚══════╝",
  "                            ███████╗ ██╗  ██╗ ███████╗ ██╗      ██╗",
  "                            ██╔════╝ ██║  ██║ ██╔════╝ ██║      ██║",
  "                            ███████╗ ███████║ █████╗   ██║      ██║",
  "                            ╚════██║ ██║  ██║ ██╔══╝   ██║      ██║",
  "                            ███████║ ██║  ██║ ███████╗ ███████╗ ███████╗",
  "                            ╚══════╝ ╚═╝  ╚═╝ ╚══════╝ ╚══════╝ ╚══════╝",
  "  ~/awesome-shell$ █",
].join("\n");

function slugify(title: string, seen: Map<string, number>): string {
  const base = title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  const n = seen.get(base) || 0;
  seen.set(base, n + 1);
  return n === 0 ? base : `${base}-${n}`;
}

function sortEntries(list: Entry[]): Entry[] {
  return [...list].sort((a, b) => {
    const aGh = !!a.repo;
    const bGh = !!b.repo;
    if (aGh !== bGh) return aGh ? -1 : 1;
    if (aGh && bGh) {
      const d = (b.stars || 0) - (a.stars || 0);
      if (d !== 0) return d;
    }
    return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
  });
}

function renderEntry(e: Entry): string {
  let line = `- [${e.name}](${e.url}) - ${e.description}`;
  if (e.archived) line += " 🗄️";
  // awesome-lint's no-ci-badge rule flags any badge URL containing "travis"/"circleci"
  // (e.g. the traviscross/mtr owner), so those entries render without a badge.
  if (e.repo && !/travis|circleci/i.test(e.repo)) {
    line += ` [![stars](https://img.shields.io/github/stars/${e.repo}?style=flat-square&label=%E2%98%85)](https://github.com/${e.repo}/stargazers)`;
  }
  return line;
}

function validate(entries: Entry[], groups: Group[]): void {
  const sectionIds = new Set<string>();
  for (const g of groups) {
    if (g.sections.length) g.sections.forEach((s) => sectionIds.add(s.id));
    else if (g.section) sectionIds.add(g.section);
  }
  const seenUrl = new Map<string, string>();
  const errors: string[] = [];
  for (const e of entries) {
    if (!sectionIds.has(e.section)) errors.push(`${e.name}: unknown section "${e.section}"`);
    const norm = e.url.toLowerCase().replace(/^https?:\/\//, "").replace(/\/$/, "");
    if (seenUrl.has(norm)) errors.push(`${e.name}: duplicate URL ${e.url} (also ${seenUrl.get(norm)})`);
    seenUrl.set(norm, e.name);
    if (!/[.!?…]$/.test(e.description.trim())) errors.push(`${e.name}: description must end with punctuation`);
    if (/^[a-z]/.test(e.description)) errors.push(`${e.name}: description must start with valid casing`);
    if (e.description.toLowerCase().startsWith(e.name.toLowerCase())) errors.push(`${e.name}: description repeats the item name`);
    if (/^http:\/\//.test(e.url)) errors.push(`${e.name}: use https:// instead of http://`);
  }
  for (const id of sectionIds) {
    if (!entries.some((e) => e.section === id)) errors.push(`section "${id}" has no entries`);
  }
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exit(1);
  }
}

function main(): void {
  const entries: Entry[] = JSON.parse(readFileSync(join(root, "data", "entries.json"), "utf8"));
  const data = JSON.parse(readFileSync(join(root, "data", "sections.json"), "utf8"));
  const groups: Group[] = data.groups.map((g: any) => ({
    ...g,
    section: g.sections && g.sections.length === 0 ? g.id : g.section,
  }));
  validate(entries, groups);

  const bySection = new Map<string, Entry[]>();
  for (const e of entries) {
    if (!bySection.has(e.section)) bySection.set(e.section, []);
    bySection.get(e.section).push(e);
  }

  // Reserve slugs for title + Contents so duplicate-heading suffixes match GitHub.
  const seen = new Map<string, number>();
  slugify("Awesome Shell", seen);
  slugify("Contents", seen);

  const out: string[] = [];
  out.push("```text");
  out.push(HEADER);
  out.push("```");
  out.push("");
  out.push("# Awesome Shell [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)");
  out.push("");
  out.push('<p align="center">Shells, prompts, plugins, and the tools that make the terminal feel like home.</p>');
  out.push("");
  out.push("A hand-picked collection of command-line shells and the ecosystem around them: frameworks, plugins, prompts, everyday tools, scripting libraries, and ways to learn the shell. Entries with a star badge link to GitHub stargazers, and counts are refreshed weekly. 🗄️ marks archived projects that are still worth knowing. Within each section, entries are sorted by stars, with non-GitHub resources last.");
  out.push("");
  out.push("## Contents");
  out.push("");
  for (const g of groups) {
    if (TOC_EXCLUDED.has(g.title)) continue;
    out.push(`- [${g.title}](#${slugify(g.title, seen)})`);
    for (const s of g.sections) {
      out.push(`  - [${s.title}](#${slugify(s.title, seen)})`);
    }
  }
  out.push("");
  for (const g of groups) {
    out.push(`## ${g.title}`);
    out.push("");
    out.push(`*${g.intro}*`);
    out.push("");
    if (g.sections.length === 0) {
      for (const e of sortEntries(bySection.get(g.section!) || [])) out.push(renderEntry(e));
      out.push("");
    } else {
      for (const s of g.sections) {
        out.push(`### ${s.title}`);
        out.push("");
        out.push(`*${s.intro}*`);
        out.push("");
        for (const e of sortEntries(bySection.get(s.id) || [])) out.push(renderEntry(e));
        out.push("");
      }
    }
    out.push('<a href="#contents">↑ Back to contents</a>');
    out.push("");
  }
  out.push("Generated from `data/entries.json` by `scripts/build.ts`. Do not edit this file by hand; edit the data and rebuild. See `contributing.md` for the entry format.");
  out.push("");
  writeFileSync(join(root, "README.md"), out.join("\n"), "utf8");
  console.log(`README.md written: ${entries.length} entries`);
}

main();
