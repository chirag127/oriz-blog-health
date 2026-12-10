import { themeInitScript } from '@chirag127/layout';
import { buildMetadata } from '@chirag127/seo';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Consent } from '@/components/shell/Consent';
import { HubShell } from '@/components/shell/HubShell';
import { buildHubNav } from '@/lib/nav';
import { getAllPosts } from '@/lib/posts';
import { SEO_SITE } from '@/lib/seo';
import { hubHref, PRIVACY_URL } from '@/lib/site';
import { CATEGORIES, categoryPath } from '@/lib/taxonomy';
import './globals.css';

export const metadata: Metadata = buildMetadata({ site: SEO_SITE });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const nav = buildHubNav(getAllPosts());
  const year = new Date().getFullYear();
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: tiny theme init script from oriz-kit prevents a flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-svh antialiased">
        <HubShell
          nav={nav}
          footer={{
            brandName: 'Oriz Health',
            tagline:
              'Sourced, plain-language health guides for India. General information, not medical advice.',
            columns: [
              {
                title: 'Health topics',
                items: CATEGORIES.slice(0, 4).map((c) => ({
                  title: c.title,
                  href: hubHref(categoryPath(c.slug)),
                })),
              },
              {
                title: 'More topics',
                items: CATEGORIES.slice(4).map((c) => ({
                  title: c.title,
                  href: hubHref(categoryPath(c.slug)),
                })),
              },
              {
                title: 'Oriz',
                items: [
                  { title: 'All blog hubs', href: 'https://oriz.in/blog/' },
                  { title: 'Privacy policy', href: PRIVACY_URL },
                  { title: 'Source code (MIT)', href: 'https://github.com/chirag127/oriz-blog-health' },
                ],
              },
            ],
            bottom: `© ${year} Oriz by Chirag Singhal. In a crisis in India, call 112 or Tele-MANAS 14416.`,
          }}
        >
          {children}
        </HubShell>
        <Consent />
      </body>
    </html>
  );
}
