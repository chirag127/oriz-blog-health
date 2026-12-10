'use client';

// Client wrapper around the oriz-kit shell: global oriz.in sections and the settings gear in the header,
// this hub's categories in the left sidebar, Pagefind search. Links are plain <a> tags, so every page is a
// full load and the ads state of one page (for example a sensitive page with ads off) never carries over.
import { SiteShell as KitShell, type SiteFooterProps, type SiteNav } from '@chirag127/layout';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { BASE_PATH } from '@/lib/site';

interface HubShellProps {
  readonly nav: SiteNav;
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly children: ReactNode;
}

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-sm font-bold text-primary-foreground"
    aria-hidden="true"
  >
    +
  </span>
);

/** Pagefind result URLs are relative to out/, so add the base path before navigating. */
function navigate(url: string): void {
  const target = url.startsWith(`${BASE_PATH}/`) || /^https?:/.test(url) ? url : `${BASE_PATH}${url}`;
  window.location.assign(target);
}

export function HubShell({ nav, footer, children }: HubShellProps) {
  // usePathname() leaves out basePath; the nav hrefs include it.
  const pathname = `${BASE_PATH}${usePathname() ?? '/'}`;
  return (
    <KitShell
      brand={{ name: 'Oriz Health', href: `${BASE_PATH}/`, icon: BRAND_ICON }}
      nav={nav}
      currentPath={pathname}
      footer={footer}
      contentWidth="full"
      search={{
        bundlePath: `${BASE_PATH}/pagefind/`,
        placeholder: 'Search health guides...',
        label: 'Search health guides',
        onNavigate: navigate,
      }}
    >
      {children}
    </KitShell>
  );
}
