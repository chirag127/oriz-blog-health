import { JsonLd } from '@chirag127/seo';
import type { MDXComponents } from 'mdx/types';
import { PageAds } from '@/components/ads/PageAds';
import { Breadcrumbs } from '@/components/blog/Breadcrumbs';
import { PostList } from '@/components/blog/PostList';
import { TocInline, TocSidebar } from '@/components/blog/Toc';
import { Callout } from '@/components/mdx/Callout';
import { Chart } from '@/components/mdx/Chart';
import { CrisisBox } from '@/components/mdx/CrisisBox';
import { Mermaid } from '@/components/mdx/Mermaid';
import { formatDate, NotAdvice } from '@/components/mdx/NotAdvice';
import { Term } from '@/components/mdx/Term';
import { ToolLink } from '@/components/mdx/ToolLink';
import { compilePostCached } from '@/lib/mdx';
import { getAllPosts, type Post } from '@/lib/posts';
import { relatedPosts } from '@/lib/related';
import { postJsonLd } from '@/lib/seo';
import { AUTHOR_URL, absoluteUrl, hubHref } from '@/lib/site';
import { categoryPath, findCategory, findSubcategory, subcategoryPath } from '@/lib/taxonomy';

// author and lastChecked are added to every <NotAdvice> at compile time (remarkNotAdviceMeta in lib/mdx.ts).
const components = {
  NotAdvice,
  CrisisBox,
  Callout,
  ToolLink,
  Chart,
  Mermaid,
  Term,
} as unknown as MDXComponents;

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export async function PostView({ post }: { readonly post: Post }) {
  const { Content, toc } = await compilePostCached(post);
  const category = findCategory(post.category);
  const sub = findSubcategory(post.category, post.subcategory);
  if (!category || !sub) throw new Error(`${post.file}: unknown category`);
  const crumbs = [
    { name: 'Health', href: hubHref('/') },
    { name: category.title, href: hubHref(categoryPath(category.slug)) },
    { name: sub.title, href: hubHref(subcategoryPath(category.slug, sub.slug)) },
    { name: post.title, href: hubHref(`/${post.slug}/`) },
  ];
  const related = relatedPosts(post, getAllPosts(), 4);

  return (
    <div className="mx-auto flex w-full max-w-6xl gap-10">
      <article className="min-w-0 flex-1" data-pagefind-body="">
        <JsonLd
          data={postJsonLd(
            post,
            crumbs.map((c) => ({ name: c.name, url: absoluteUrl(c.href.replace(/^\/blog\/health/, '')) })),
          )}
        />
        <Breadcrumbs items={crumbs} />
        <header className="mt-4">
          <h1 className="mt-0 mb-3 text-3xl font-bold leading-tight tracking-tight">{post.title}</h1>
          <p className="mt-0 mb-3 text-lg text-muted-foreground">{post.description}</p>
          <p className="m-0 text-sm text-muted-foreground" data-pagefind-ignore="all">
            By{' '}
            <a href={AUTHOR_URL} className="underline">
              {post.author}
            </a>{' '}
            · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time> · Last checked{' '}
            <time dateTime={post.lastChecked}>{formatDate(post.lastChecked)}</time> · {post.readingMinutes}{' '}
            min read
          </p>
        </header>

        <section
          aria-label="Summary"
          className="my-6 rounded-lg border bg-muted/50 p-4 text-sm leading-relaxed"
          data-pagefind-weight="2"
        >
          <p className="mt-0 mb-1 font-semibold">TL;DR</p>
          <p className="m-0">{post.tldr}</p>
        </section>

        <TocInline items={toc} />

        <div className="prose prose-neutral max-w-none dark:prose-invert prose-a:underline-offset-2">
          <Content components={components} />
        </div>

        <section aria-labelledby="sources-heading" className="mt-10 border-t pt-6" data-pagefind-ignore="all">
          <h2 id="sources-heading" className="mt-0 mb-3 text-xl font-semibold">
            Sources
          </h2>
          <ol className="m-0 space-y-1 pl-5 text-sm">
            {post.sources.map((source) => (
              <li key={source}>
                <a href={source} rel="noopener" className="break-all underline">
                  {hostOf(source)}
                </a>
              </li>
            ))}
          </ol>
        </section>

        {related.length > 0 ? (
          <section aria-labelledby="related-heading" className="mt-10" data-pagefind-ignore="all">
            <h2 id="related-heading" className="mt-0 mb-4 text-xl font-semibold">
              Related guides
            </h2>
            <PostList posts={related} />
          </section>
        ) : null}

        <PageAds sensitive={post.sensitive} />
      </article>
      <TocSidebar items={toc} />
    </div>
  );
}
