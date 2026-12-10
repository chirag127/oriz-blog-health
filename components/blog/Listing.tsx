import { JsonLd } from '@chirag127/seo';
import { PageAds } from '@/components/ads/PageAds';
import { Breadcrumbs, type Crumb } from '@/components/blog/Breadcrumbs';
import { Pager } from '@/components/blog/Pager';
import { PostList } from '@/components/blog/PostList';
import { PAGE_SIZE, pageCount, pageItems } from '@/lib/pagination';
import type { Post } from '@/lib/posts';
import { breadcrumbsJsonLd } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';

export interface ListingProps {
  readonly title: string;
  readonly description: string;
  /** Listing path inside the hub, for example `/mental-health/`. */
  readonly base: string;
  readonly page: number;
  readonly posts: readonly Post[];
  readonly crumbs: readonly Crumb[];
  readonly showCategory?: boolean;
  readonly children?: React.ReactNode;
}

/** A paginated post listing (home, category or subcategory). Ads only if no listed post is sensitive. */
export function Listing({
  title,
  description,
  base,
  page,
  posts,
  crumbs,
  showCategory,
  children,
}: ListingProps) {
  const pages = pageCount(posts.length, PAGE_SIZE);
  const shown = pageItems(posts, page, PAGE_SIZE);
  const heading = page > 1 ? `${title} (page ${page})` : title;
  return (
    <div className="mx-auto w-full max-w-4xl">
      <JsonLd
        data={breadcrumbsJsonLd(
          crumbs.map((c) => ({
            name: c.name,
            url: absoluteUrl(c.href.replace(/^\/blog\/health/, '') || '/'),
          })),
        )}
      />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-4 mb-2 text-3xl font-bold tracking-tight">{heading}</h1>
      <p className="mt-0 mb-6 text-muted-foreground">{description}</p>
      {children}
      <PostList posts={shown} showCategory={showCategory} />
      <Pager base={base} page={page} pages={pages} />
      <PageAds sensitive={shown.some((post) => post.sensitive)} />
    </div>
  );
}
