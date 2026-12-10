import { formatDate } from '@/components/mdx/NotAdvice';
import type { Post } from '@/lib/posts';
import { hubHref } from '@/lib/site';
import { findCategory, findSubcategory } from '@/lib/taxonomy';

export interface PostListProps {
  readonly posts: readonly Post[];
  readonly showCategory?: boolean;
}

export function PostList({ posts, showCategory = true }: PostListProps) {
  if (posts.length === 0) {
    return <p className="text-muted-foreground">No guides here yet. New posts are added every week.</p>;
  }
  return (
    <ul className="grid list-none gap-4 p-0 sm:grid-cols-2">
      {posts.map((post) => {
        const category = findCategory(post.category);
        const sub = findSubcategory(post.category, post.subcategory);
        return (
          <li key={post.slug} className="m-0">
            <a
              href={hubHref(`/${post.slug}/`)}
              className="flex h-full flex-col gap-2 rounded-lg border bg-card p-4 text-card-foreground no-underline transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                {post.type === 'pillar' ? (
                  <span className="rounded-full border px-2 py-0.5 font-medium text-foreground">
                    Full guide
                  </span>
                ) : null}
                {showCategory && sub ? (
                  <span>{sub.title}</span>
                ) : category ? (
                  <span>{category.title}</span>
                ) : null}
              </span>
              <span className="text-base font-semibold leading-snug">{post.title}</span>
              <span className="line-clamp-3 text-sm text-muted-foreground">{post.description}</span>
              <span className="mt-auto text-xs text-muted-foreground">
                Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time> ·{' '}
                {post.readingMinutes} min read
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
