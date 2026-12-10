'use client';

import { useEffect, useId, useRef, useState } from 'react';

export interface MermaidProps {
  readonly chart: string;
}

/**
 * Diagram from a ```mermaid fence (turned into <Mermaid chart="..."> at build time by remarkMermaid).
 * The source text is in the static HTML. mermaid itself loads only when the diagram is near the viewport.
 */
export function Mermaid({ chart }: MermaidProps) {
  const ref = useRef<HTMLDivElement>(null);
  const svgRef = useRef<HTMLDivElement>(null);
  const rawId = useId();
  const id = `mmd-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let cancelled = false;

    const render = async (): Promise<void> => {
      try {
        const { default: mermaid } = await import('mermaid');
        const dark = document.documentElement.classList.contains('dark');
        mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: dark ? 'dark' : 'default' });
        const result = await mermaid.render(id, chart);
        if (!cancelled) setSvg(result.svg);
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    if (typeof IntersectionObserver !== 'function') {
      void render();
      return () => {
        cancelled = true;
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void render();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [chart, id]);

  // mermaid renders with securityLevel "strict" and the source is our own build-time MDX, so the SVG is safe.
  useEffect(() => {
    if (svg && svgRef.current) svgRef.current.innerHTML = svg;
  }, [svg]);

  return (
    <div ref={ref} className="not-prose my-8 overflow-x-auto rounded-lg border bg-card p-4">
      {svg ? (
        <div ref={svgRef} role="img" aria-label="Diagram" className="flex justify-center" />
      ) : (
        <pre className="m-0 whitespace-pre-wrap text-xs text-muted-foreground">
          {failed ? `Diagram could not be drawn. Source:\n${chart}` : chart}
        </pre>
      )}
    </div>
  );
}
