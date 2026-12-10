import { pagePath } from '@/lib/pagination';
import { hubHref } from '@/lib/site';

export interface PagerProps {
  /** Listing path inside the hub, ending with a slash, for example `/mental-health/`. */
  readonly base: string;
  readonly page: number;
  readonly pages: number;
}

export function Pager({ base, page, pages }: PagerProps) {
  if (pages <= 1) return null;
  const link = 'rounded-md border px-3 py-2 text-sm no-underline hover:bg-accent';
  return (
    <nav aria-label="Pages" className="mt-8 flex flex-wrap items-center gap-2">
      {page > 1 ? (
        <a className={link} href={hubHref(pagePath(base, page - 1))} rel="prev">
          Previous
        </a>
      ) : null}
      {Array.from({ length: pages }, (_, index) => index + 1).map((n) => (
        <a
          key={n}
          className={`${link} ${n === page ? 'bg-accent font-semibold' : ''}`}
          href={hubHref(pagePath(base, n))}
          aria-current={n === page ? 'page' : undefined}
        >
          {n}
        </a>
      ))}
      {page < pages ? (
        <a className={link} href={hubHref(pagePath(base, page + 1))} rel="next">
          Next
        </a>
      ) : null}
    </nav>
  );
}
