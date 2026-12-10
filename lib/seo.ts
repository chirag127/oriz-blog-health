// SEO config and helpers wrapping @chirag127/seo.
import {
  articleJsonLd,
  type BreadcrumbItem,
  breadcrumbListJsonLd,
  buildMetadata,
  faqPageJsonLd,
  type JsonLdObject,
  type SiteConfig,
  webSiteJsonLd,
} from '@chirag127/seo';
import type { Metadata } from 'next';
import { extractFaq } from './faq';
import type { Post } from './posts';
import { AUTHOR_URL, absoluteUrl, PUBLISHER, SITE_NAME, SITE_TAGLINE, SITE_URL } from './site';

export const SEO_SITE: SiteConfig = {
  name: SITE_NAME,
  url: SITE_URL,
  tagline: SITE_TAGLINE,
  description: SITE_TAGLINE,
  locale: 'en_IN',
  defaultOgImage: 'og-default.png',
  logoPath: 'favicon.svg',
  icons: {
    icon: [{ url: `${SITE_URL}favicon.svg`, type: 'image/svg+xml' }],
  },
  manifest: false,
};

export function pageMetadata(input: {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly type?: 'website' | 'article';
  readonly noindex?: boolean;
  readonly publishedTime?: string;
  readonly modifiedTime?: string;
  readonly authors?: readonly string[];
  readonly keywords?: readonly string[];
}): Metadata {
  return buildMetadata({
    site: SEO_SITE,
    page: {
      title: input.title,
      description: input.description,
      path: absoluteUrl(input.path),
      type: input.type,
      noindex: input.noindex,
      publishedTime: input.publishedTime,
      modifiedTime: input.modifiedTime,
      authors: input.authors,
      keywords: input.keywords,
    },
  });
}

export function homeJsonLd(): JsonLdObject {
  return webSiteJsonLd({
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_TAGLINE,
    inLanguage: 'en-IN',
  });
}

export function breadcrumbsJsonLd(items: readonly BreadcrumbItem[]): JsonLdObject {
  return breadcrumbListJsonLd(items, SITE_URL);
}

export function postJsonLd(post: Post, crumbs: readonly BreadcrumbItem[]): JsonLdObject[] {
  const url = absoluteUrl(`/${post.slug}/`);
  const nodes: JsonLdObject[] = [
    articleJsonLd({
      headline: post.title,
      description: post.description,
      url,
      datePublished: post.published,
      dateModified: post.updated,
      authorName: post.author,
      authorUrl: AUTHOR_URL,
      publisherName: PUBLISHER,
      image: `${SITE_URL}og-default.png`,
    }),
    breadcrumbsJsonLd(crumbs),
  ];
  const faq = extractFaq(post.body);
  if (faq.length > 0) {
    nodes.push(faqPageJsonLd(faq));
  }
  return nodes;
}
