// Builds the left sidebar nav for @chirag127/layout from the health hub taxonomy.
import type { NavGroup, SiteNav } from '@chirag127/layout';
import type { Post } from './posts';
import { hubHref } from './site';
import { CATEGORIES, categoryPath, subcategoryPath } from './taxonomy';

export function buildHubNav(posts: readonly Post[]): SiteNav {
  const byCategory = new Map<string, number>();
  const bySubcategory = new Map<string, number>();

  for (const post of posts) {
    byCategory.set(post.category, (byCategory.get(post.category) ?? 0) + 1);
    const key = `${post.category}/${post.subcategory}`;
    bySubcategory.set(key, (bySubcategory.get(key) ?? 0) + 1);
  }

  const groups: NavGroup[] = CATEGORIES.map((category) => {
    const count = byCategory.get(category.slug) ?? 0;
    return {
      title: category.title,
      defaultOpen: count > 0,
      hub: {
        title: `All ${category.title.toLowerCase()}`,
        href: hubHref(categoryPath(category.slug)),
        badge: count > 0 ? String(count) : undefined,
      },
      items: category.subcategories.map((sub) => {
        const subCount = bySubcategory.get(`${category.slug}/${sub.slug}`) ?? 0;
        return {
          title: sub.title,
          href: hubHref(subcategoryPath(category.slug, sub.slug)),
          badge: subCount > 0 ? String(subCount) : undefined,
        };
      }),
    };
  });

  return {
    label: 'Health hub',
    items: [{ title: 'Health hub home', href: hubHref('/') }],
    groups,
    bottomItems: [
      { title: 'All blog hubs', href: 'https://oriz.in/blog/' },
      { title: 'Oriz home', href: 'https://oriz.in/' },
    ],
  };
}
