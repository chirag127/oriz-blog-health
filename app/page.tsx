import { JsonLd } from '@chirag127/seo';
import { Listing } from '@/components/blog/Listing';
import { getAllPosts } from '@/lib/posts';
import { homeJsonLd, pageMetadata } from '@/lib/seo';
import { hubHref, SITE_TAGLINE } from '@/lib/site';
import { CATEGORIES, categoryPath } from '@/lib/taxonomy';

export const metadata = pageMetadata({
  title: 'Health, fitness and wellbeing guides for India',
  description: SITE_TAGLINE,
  path: '/',
});

export default function HomePage() {
  const posts = getAllPosts();
  const counts = new Map<string, number>();
  for (const post of posts) counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Listing
        title="Health, fitness and wellbeing"
        description={`${SITE_TAGLINE} Every guide cites primary sources and shows when it was last checked.`}
        base="/"
        page={1}
        posts={posts}
        crumbs={[
          { name: 'Blog', href: 'https://oriz.in/blog/' },
          { name: 'Health', href: hubHref('/') },
        ]}
      >
        <section aria-label="Topics" className="mb-8">
          <h2 className="mt-0 mb-3 text-lg font-semibold">Topics</h2>
          <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category) => (
              <li key={category.slug} className="m-0">
                <a
                  href={hubHref(categoryPath(category.slug))}
                  className="flex h-full flex-col rounded-lg border p-3 text-sm no-underline transition-colors hover:bg-accent"
                >
                  <span className="font-semibold">{category.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {counts.get(category.slug) ?? 0} guides
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <h2 className="mt-0 mb-3 text-lg font-semibold">Latest guides</h2>
      </Listing>
    </>
  );
}
