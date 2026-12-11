# Oriz Health: agent instructions

Static blog hub for `oriz.in/blog/health/` (Health, fitness and wellbeing for India). YMYL hub: every post cites primary sources, shows a not-advice box and a last-checked date, and turns ads off when `sensitive: true`.

Read `okf/index.md` first for content rules, layout and commands.

## Location

- This repo (`chirag127/oriz-blog-health`) is a Git submodule of the blog umbrella `chirag127/oriz-guides`, at `hubs/oriz-blog-health/`.
- `chirag127/oriz-guides` is itself the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site, with `apps/` = `oriz-apps`, `guides/` = `oriz-guides`, `kit/` = `oriz-kit`).
- Shared blog assets (the `/blog/` index page, `/blog/rss.xml`, redirect list builder, cross-hub checks, taxonomy and blog rules, new-hub template) live in `oriz-guides`, not here.
- The hub builds on its own: it uses no relative paths outside this folder. Kit packages come from the tarballs in `vendor/`.

## Stack

- Next.js 16.5.1 static export (`output: 'export'`, `trailingSlash: true`, `basePath: '/blog/health'`).
- Build-time MDX compilation (`@mdx-js/mdx` + `fumadocs-core` heading/TOC/GFM plugins + local remark plugins for Mermaid, glossary popovers, hub links and `<NotAdvice>` metadata).
- Shared shell and packages vendored in `vendor/` from `oriz-kit`: `@chirag127/layout`, `@chirag127/seo`, `@chirag127/consent`, `@chirag127/ads`.
- Lazy `recharts` bar charts and lazy `mermaid` diagrams (loaded only near the viewport).
- Pagefind search indexed into `out/pagefind/`.
- Assets-only Cloudflare Worker (`wrangler.jsonc`, `assets.base_path: "/blog/health"`, `not_found_handling: "404-page"`, `run_worker_first: false`, file count limit < 19,000).

## Commands

| Job | Command |
| --- | --- |
| Type-check | `pnpm typecheck` |
| Lint and format | `pnpm lint` / `pnpm format` |
| Unit tests | `pnpm test` |
| Build, Pagefind and file-count check | `pnpm build` |
| JS budget (300 KB gzip/page) | `pnpm check:budget` |
| Local preview | `pnpm preview` |
| Deploy | `pnpm deploy` |
