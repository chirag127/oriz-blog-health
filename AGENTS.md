# Oriz Health: agent instructions

Static blog hub for `oriz.in/blog/health/` (Health, fitness and wellbeing for India). YMYL hub: every post cites primary sources, shows a not-advice box and a last-checked date, and turns ads off when `sensitive: true`.

Read `okf/index.md` first for content rules, layout and commands.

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
