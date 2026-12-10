import type { TocEntry } from '@/lib/mdx';

export interface TocProps {
  readonly items: readonly TocEntry[];
  readonly id?: string;
}

/** Plain anchor list. Used in the right sidebar (wide screens) and as a collapsible box in the article. */
export function TocList({ items }: TocProps) {
  return (
    <ol className="m-0 list-none space-y-1 p-0 text-sm">
      {items.map((item) => (
        <li key={item.id} className={item.depth === 3 ? 'pl-3' : ''}>
          <a
            href={`#${item.id}`}
            className="block rounded px-1 py-0.5 text-muted-foreground no-underline hover:bg-accent hover:text-foreground"
          >
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function TocSidebar({ items }: TocProps) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="On this page" className="hidden w-60 shrink-0 xl:block" data-pagefind-ignore="all">
      <div className="border-l pl-4">
        <p className="mt-0 mb-2 text-sm font-semibold">On this page</p>
        <TocList items={items.filter((item) => item.depth === 2)} />
      </div>
    </nav>
  );
}

export function TocInline({ items }: TocProps) {
  if (items.length === 0) return null;
  return (
    <details className="not-prose my-6 rounded-lg border bg-card p-4" data-pagefind-ignore="all">
      <summary className="cursor-pointer text-sm font-semibold">Contents</summary>
      <div className="mt-3">
        <TocList items={items} />
      </div>
    </details>
  );
}
