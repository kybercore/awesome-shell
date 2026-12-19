// Refreshes stars / archived / last_push in data/entries.json via the GitHub
// GraphQL API (batched, 50 repos per request). Star badges in README.md are
// live shields.io badges; these stored values only drive sorting.
// Token: GITHUB_TOKEN env var, falling back to `gh auth token`.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const path = join(root, "data", "entries.json");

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

function token(): string {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  const r = spawnSync("gh", ["auth", "token"], { encoding: "utf8" });
  const t = (r.stdout || "").trim();
  if (!t) throw new Error("No GitHub token: set GITHUB_TOKEN or run `gh auth login`.");
  return t;
}

async function graphql(query: string, tk: string): Promise<any> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${tk}`,
      "Content-Type": "application/json",
      Accept: "application/vnd.github+json",
    },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) throw new Error(`GitHub GraphQL ${res.status}: ${await res.text()}`);
  return (await res.json()) as any;
}

async function main(): Promise<void> {
  const entries: Entry[] = JSON.parse(readFileSync(path, "utf8"));
  const repos = entries.filter((e) => e.repo);
  const tk = token();
  let updated = 0;
  for (let start = 0; start < repos.length; start += 50) {
    const chunk = repos.slice(start, start + 50);
    const parts = chunk.map((e, i) => {
      const [owner, name] = e.repo!.split("/");
      const esc = (s: string) => s.replace(/"/g, "");
      return `r${i}: repository(owner:"${esc(owner)}",name:"${esc(name)}"){nameWithOwner url stargazerCount isArchived pushedAt}`;
    });
    const data = await graphql(`query{${parts.join(" ")}}`, tk);
    chunk.forEach((e, i) => {
      const r = data?.data?.[`r${i}`];
      if (!r) {
        console.warn(`not found, keeping old values: ${e.repo}`);
        return;
      }
      e.stars = r.stargazerCount;
      e.archived = r.isArchived;
      e.last_push = (r.pushedAt || "").slice(0, 10) || null;
      // Follow renames/transfers for canonical GitHub URLs.
      if (r.nameWithOwner && r.nameWithOwner.toLowerCase() !== e.repo!.toLowerCase()) {
        e.repo = r.nameWithOwner;
        if (e.url.startsWith("https://github.com/")) e.url = r.url;
      }
      updated++;
    });
  }
  writeFileSync(path, JSON.stringify(entries, null, 2) + "\n", "utf8");
  console.log(`Refreshed ${updated}/${repos.length} repositories in data/entries.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
