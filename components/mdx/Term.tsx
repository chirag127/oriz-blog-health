import type { ReactNode } from 'react';

export interface TermProps {
  readonly id: string;
  readonly title: string;
  readonly definition: string;
  readonly children?: ReactNode;
}

/**
 * Glossary popover added at build time by remarkGlossary. It uses the native HTML popover attribute, so it
 * needs no JavaScript. Each term is wrapped once per page, so the id is unique on the page.
 */
export function Term({ id, title, definition, children }: TermProps) {
  const popoverId = `term-${id}`;
  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        className="cursor-help border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] text-inherit underline decoration-dotted underline-offset-4 hover:decoration-solid"
      >
        {children}
      </button>
      <span
        id={popoverId}
        popover="auto"
        role="note"
        data-pagefind-ignore="all"
        className="m-auto max-w-sm rounded-lg border bg-popover p-4 text-sm text-popover-foreground shadow-lg"
      >
        <strong className="block">{title}</strong>
        <span className="mt-1 block">{definition}</span>
      </span>
    </>
  );
}
