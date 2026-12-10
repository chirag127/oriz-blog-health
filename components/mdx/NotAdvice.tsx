// "General information, not advice" box shown at the top of every YMYL post. Server component, no JS.
export interface NotAdviceProps {
  readonly kind?: 'medical' | 'medical-legal';
  readonly author?: string;
  readonly lastChecked?: string;
}

const TEXT: Record<NonNullable<NotAdviceProps['kind']>, string> = {
  medical:
    'This page is general information, not medical advice. It does not replace a doctor who knows your health history. Rules, schemes and prices change, so check the linked official sources.',
  'medical-legal':
    'This page is general information, not medical or legal advice. It does not replace a doctor or a lawyer. Laws and rules change, so check the linked official sources.',
};

export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function NotAdvice({ kind = 'medical', author, lastChecked }: NotAdviceProps) {
  return (
    <aside
      aria-label="Not medical advice"
      data-pagefind-ignore="all"
      className="not-prose my-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100"
    >
      <p className="m-0 font-semibold">General information, not advice</p>
      <p className="mt-1 mb-0">{TEXT[kind]}</p>
      {(author || lastChecked) && (
        <p className="mt-2 mb-0 text-xs opacity-90">
          {author ? `Written by ${author}. ` : ''}
          {lastChecked ? (
            <>
              Last checked: <time dateTime={lastChecked}>{formatDate(lastChecked)}</time>.
            </>
          ) : null}
        </p>
      )}
    </aside>
  );
}
