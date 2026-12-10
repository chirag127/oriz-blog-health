// Build-time MDX compile for posts. Runs only on the server during `next build` (static export), so no MDX
// compiler ships to the browser. Heading ids and the table of contents come from fumadocs-core's remarkHeading;
// tables from remark-gfm; ```mermaid fences and glossary popovers from lib/remark-plugins.ts.
import { compile, run } from '@mdx-js/mdx';
import { remarkGfm } from 'fumadocs-core/mdx-plugins/remark-gfm';
import { remarkHeading } from 'fumadocs-core/mdx-plugins/remark-heading';
import type { MDXContent } from 'mdx/types';
import * as runtime from 'react/jsx-runtime';
import { VFile } from 'vfile';
import { getAllPosts, type Post } from './posts';
import { remarkHubLinks } from './remark-links';
import { remarkGlossary, remarkMermaid, remarkNotAdviceMeta } from './remark-plugins';

/** Health slugs linked from posts that have no post yet. Filled during the build, read by tests. */
export const missingLinks = new Set<string>();

export interface TocEntry {
  readonly id: string;
  readonly title: string;
  readonly depth: number;
}

export interface CompiledPost {
  readonly Content: MDXContent;
  readonly toc: readonly TocEntry[];
}

const cache = new Map<string, Promise<CompiledPost>>();

function tocTitle(title: unknown): string {
  if (typeof title === 'string') return title;
  if (typeof title === 'number') return String(title);
  if (Array.isArray(title)) return title.map(tocTitle).join('');
  if (title && typeof title === 'object' && 'props' in title) {
    const props = (title as { props?: { children?: unknown } }).props;
    return tocTitle(props?.children);
  }
  return '';
}

async function compilePost(post: Post): Promise<CompiledPost> {
  const file = new VFile({ value: post.body, path: post.file });
  const compiled = await compile(file, {
    outputFormat: 'function-body',
    development: false,
    remarkPlugins: [
      remarkGfm,
      [remarkHubLinks, { slugs: new Set(getAllPosts().map((p) => p.slug)), missing: missingLinks }],
      remarkMermaid,
      [remarkNotAdviceMeta, { author: post.author, lastChecked: post.lastChecked }],
      remarkGlossary,
      [remarkHeading, { generateToc: true }],
    ],
  }).catch((error: unknown) => {
    throw new Error(
      `MDX compile failed for ${post.file}: ${error instanceof Error ? error.message : String(error)}`,
    );
  });
  const mod = await run(String(compiled), { ...runtime, baseUrl: import.meta.url });
  const toc = (compiled.data.toc ?? [])
    .filter((item) => item.depth >= 2 && item.depth <= 3)
    .map((item) => ({ id: item.url.replace(/^#/, ''), title: tocTitle(item.title), depth: item.depth }));
  return { Content: mod.default, toc };
}

export function compilePostCached(post: Post): Promise<CompiledPost> {
  let pending = cache.get(post.slug);
  if (!pending) {
    pending = compilePost(post);
    cache.set(post.slug, pending);
  }
  return pending;
}
