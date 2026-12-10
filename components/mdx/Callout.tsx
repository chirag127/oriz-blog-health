import type { ReactNode } from 'react';

export interface CalloutProps {
  readonly type?: 'info' | 'tip' | 'warning';
  readonly title?: string;
  readonly children?: ReactNode;
}

const STYLE: Record<NonNullable<CalloutProps['type']>, { readonly box: string; readonly label: string }> = {
  info: {
    box: 'border-sky-300 bg-sky-50 text-sky-950 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-50',
    label: 'Note',
  },
  tip: {
    box: 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-50',
    label: 'Tip',
  },
  warning: {
    box: 'border-amber-400 bg-amber-50 text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-50',
    label: 'Warning',
  },
};

export function Callout({ type = 'info', title, children }: CalloutProps) {
  const style = STYLE[type];
  return (
    <aside
      aria-label={title ?? style.label}
      className={`my-6 rounded-lg border p-4 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 ${style.box}`}
    >
      <p className="mt-0 mb-2 font-semibold">{title ?? style.label}</p>
      {children}
    </aside>
  );
}
