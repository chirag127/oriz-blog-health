import { hubHref } from '@/lib/site';

export const metadata = { title: 'Page not found | Oriz Health', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl py-12">
      <h1 className="mt-0 text-3xl font-bold">Page not found</h1>
      <p className="text-muted-foreground">This health guide does not exist or has moved.</p>
      <p>
        <a className="underline" href={hubHref('/')}>
          Go to all health guides
        </a>
      </p>
    </div>
  );
}
