'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export interface BarRow {
  readonly label: string;
  readonly value: number;
}

/** Horizontal bar chart. Loaded on demand by ChartCanvas, so recharts never ships in the first load. */
export default function ChartRecharts({
  data,
  unit,
}: {
  readonly data: readonly BarRow[];
  readonly unit: string;
}) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={[...data]} layout="vertical" margin={{ top: 4, right: 24, bottom: 4, left: 8 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border)" />
        <XAxis
          type="number"
          tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
          tickFormatter={(value: number) => `${value.toLocaleString('en-IN')}${unit === '%' ? '%' : ''}`}
        />
        <YAxis
          type="category"
          dataKey="label"
          width={150}
          tick={{ fill: 'var(--foreground)', fontSize: 12 }}
        />
        <Tooltip
          cursor={{ fill: 'var(--accent)' }}
          contentStyle={{
            background: 'var(--popover)',
            color: 'var(--popover-foreground)',
            border: '1px solid var(--border)',
            borderRadius: 8,
          }}
          formatter={(value) => [`${Number(value).toLocaleString('en-IN')} ${unit}`.trim(), 'Value']}
        />
        <Bar dataKey="value" fill="var(--primary)" radius={[0, 4, 4, 0]} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  );
}
