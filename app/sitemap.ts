import { buildSitemap } from '@chirag127/seo';
import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';
import { CATEGORIES, categoryPath, subcategoryPath } from '@/lib/taxonomy';

export const dynamic = 'force-static';

// Served at oriz.in/blog/health/sitemap.xml. robots.txt lives at the oriz.in root (not this Worker).
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const pages = [
    { path: '', changeFrequency: 'daily' as const, priority: 1 },
    ...CATEGORIES.flatMap((category) => [
      { path: categoryPath(category.slug).slice(1), changeFrequency: 'weekly' as const, priority: 0.7 },
      ...category.subcategories.map((sub) => ({
        path: subcategoryPath(category.slug, sub.slug).slice(1),
        changeFrequency: 'weekly' as const,
        priority: 0.5,
      })),
    ]),
    ...posts.map((post) => ({
      path: `${post.slug}/`,
      lastModified: post.updated,
      changeFrequency: 'monthly' as const,
      priority: post.type === 'pillar' ? 0.9 : 0.8,
    })),
  ];
  return buildSitemap(pages, { baseUrl: SITE_URL });
}
