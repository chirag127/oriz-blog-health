---
okf_version: "0.3"
title: Oriz health blog knowledge
description: Content layout, frontmatter contract, MDX components and migration state for the health hub (oriz.in/blog/health/).
license: "MIT"
---

# Oriz health blog knowledge

- [Decisions](decisions.md): taxonomy, frontmatter, YMYL and sensitive rules, MDX components the shell must provide, migration choices and what is still pending.
- [Site](site.md): Next.js static export, build-time MDX, ads and consent, Worker hosting, commands and gotchas.

## Layout

- Posts: `content/<category>/<subcategory>/<slug>.mdx`. Post URLs are flat: `/blog/<slug>/`, from frontmatter `slug`.
- Migration ledger: `migration.json` at the repo root. One row per old file, with `status` `migrated`, `merged` or `pending`.
- The site shell (Next.js) lives in `app/`, `components/` and `lib/` (see `site.md`). Content stays under `content/`.
