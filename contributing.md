# Contributing

Thanks for helping make Awesome Shell better. This list is generated from
`data/entries.json`; the README is never edited by hand.

## Entry format

Each entry in `data/entries.json` is one object:

```json
{
  "name": "example",
  "url": "https://github.com/example/example",
  "description": "One or two plain sentences explaining what it does and why it is useful.",
  "section": "tools-productivity",
  "repo": "example/example",
  "stars": 12345,
  "archived": false,
  "last_push": "2026-01-01",
  "source": ["curated"]
}
```

Rules that CI and `awesome-lint` enforce:

- `description` is a single sentence (or two short ones) ending with a
  period. It must not start with the entry name, must start with a capital
  letter, and should stay under roughly 100 characters. No marketing fluff
  ("blazing-fast, game-changing...") and no "A tool that..." openers.
- `url` is the project homepage or, preferably, its canonical GitHub
  repository. Use `https://`, with no trailing slash on repository URLs.
- `repo` is the `owner/name` of the official GitHub repository, or `null`
  for projects that live elsewhere (books, wikis, GNU projects).
- `section` is one of the ids in `data/sections.json`. Pick the section a
  reader would look in first.
- `source` records provenance: `"alebcay"`, `"uhub"`, `"codeberg"`, or
  `"curated"` for entries added directly.

## Quality criteria

An entry is a good fit when all of these hold:

- It is at least 6 months old.
- It is maintained: no archived or deprecated projects (genuinely iconic
  exceptions are marked `archived: true` and rendered with a 🗄️ marker),
  and no long-dead repositories.
- It is shell-relevant: a shell, a shell plugin/framework/prompt, a tool
  primarily used from the shell, shell scripting tooling, or a learning
  resource about the shell. Desktop (Wayland) shells belong in the
  "Desktop Shells (Wayland)" group, not with command-line shells.
- It is not a duplicate of an existing idea already covered better by
  another entry in the same section.

## Adding an entry

1. Add the object to `data/entries.json` in alphabetical order by name
   within its section group (the build re-sorts by stars, but keeping the
   file tidy helps reviews).
2. If the project is on GitHub, run `bun run scripts/refresh-stars.ts` to
   fill in live `stars`, `archived`, and `last_push` values (uses
   `GITHUB_TOKEN` or your `gh auth` login), or fill them in from the
   repository page.
3. Regenerate the README:

   ```sh
   bun run scripts/build.ts
   ```

4. Check the diff, then run `bunx awesome-lint` locally if you can
   (in CI this runs with `npx awesome-lint`). Open a pull request using
   the pull request template.

Never edit `README.md` directly: CI fails when the committed README does
not match a fresh build. Star counts are refreshed weekly by automation;
do not hand-edit them in pull requests unless you just ran the refresh
script.
