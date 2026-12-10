'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { BarRow } from './ChartRecharts';

const BarChartLazy = lazy(() => import('./ChartRecharts'));

export interface ChartCanvasProps {
  readonly data: readonly BarRow[];
  readonly unit: string;
  readonly label: string;
}

/** Reserves the chart height, then loads recharts only when the chart is near the viewport. */
export function ChartCanvas({ data, unit, label }: ChartCanvasProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || near) return;
    if (typeof IntersectionObserver !== 'function') {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [near]);

  const height = Math.max(200, data.length * 44 + 40);
  return (
    <div ref={ref} role="img" aria-label={`Bar chart: ${label}`} style={{ height }} className="w-full">
      {near ? (
        <Suspense fallback={null}>
          <BarChartLazy data={data} unit={unit} />
        </Suspense>
      ) : null}
    </div>
  );
}
