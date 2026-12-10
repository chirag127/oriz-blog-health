import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Listing } from '@/components/blog/Listing';
import { PostView } from '@/components/blog/PostView';
import { pagePath } from '@/lib/pagination';
import { getAllPosts } from '@/lib/posts';
import { allHubStaticParams, resolveHubRoute } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { hubHref } from '@/lib/site';
import { categoryPath, subcategoryPath } from '@/lib/taxonomy';

export const dynamicParams = false;

export function generateStaticParams() {
  return allHubStaticParams();
}

interface Props {
  readonly params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = resolveHubRoute(slug);
  if (!route) return {};
  if (route.kind === 'post') {
    const { post } = route;
    return pageMetadata({
      title: post.title,
      description: post.description,
      path: `/${post.slug}/`,
      type: 'article',
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [post.author],
      keywords: post.tags,
    });
  }
  const suffix = route.page > 1 ? ` (page ${route.page})` : '';
  if (route.kind === 'home-page') {
    return pageMetadata({
      title: `Latest health guides${suffix}`,
      description: 'All health guides, newest first.',
      path: pagePath('/', route.page),
    });
  }
  if (route.kind === 'category') {
    const base = categoryPath(route.category.slug);
    return pageMetadata({
      title: `${route.category.title}${suffix}`,
      description: route.category.description,
      path: pagePath(base, route.page),
    });
  }
  const base = subcategoryPath(route.category.slug, route.subcategory.slug);
  return pageMetadata({
    title: `${route.subcategory.title}${suffix}`,
    description: `Guides on ${route.subcategory.title.toLowerCase()} in ${route.category.title.toLowerCase()}.`,
    path: pagePath(base, route.page),
  });
}

export default async function HubPage({ params }: Props) {
  const { slug } = await params;
  const route = resolveHubRoute(slug);
  if (!route) notFound();
  if (route.kind === 'post') return <PostView post={route.post} />;

  const all = getAllPosts();
  const home = { name: 'Health', href: hubHref('/') };
  if (route.kind === 'home-page') {
    return (
      <Listing
        title="Latest health guides"
        description="All health guides, newest first."
        base="/"
        page={route.page}
        posts={all}
        crumbs={[home, { name: `Page ${route.page}`, href: hubHref(pagePath('/', route.page)) }]}
      />
    );
  }
  if (route.kind === 'category') {
    const { category } = route;
    const base = categoryPath(category.slug);
    return (
      <Listing
        title={category.title}
        description={category.description}
        base={base}
        page={route.page}
        posts={all.filter((post) => post.category === category.slug)}
        crumbs={[home, { name: category.title, href: hubHref(base) }]}
      >
        <ul className="mb-6 flex list-none flex-wrap gap-2 p-0" aria-label="Subcategories">
          {category.subcategories.map((sub) => (
            <li key={sub.slug} className="m-0">
              <a
                href={hubHref(subcategoryPath(category.slug, sub.slug))}
                className="inline-block rounded-full border px-3 py-1 text-sm no-underline hover:bg-accent"
              >
                {sub.title}
              </a>
            </li>
          ))}
        </ul>
      </Listing>
    );
  }
  const { category, subcategory } = route;
  const base = subcategoryPath(category.slug, subcategory.slug);
  return (
    <Listing
      title={subcategory.title}
      description={`Guides on ${subcategory.title.toLowerCase()}, part of ${category.title.toLowerCase()}.`}
      base={base}
      page={route.page}
      showCategory={false}
      posts={all.filter((post) => post.category === category.slug && post.subcategory === subcategory.slug)}
      crumbs={[
        home,
        { name: category.title, href: hubHref(categoryPath(category.slug)) },
        { name: subcategory.title, href: hubHref(base) },
      ]}
    />
  );
}
