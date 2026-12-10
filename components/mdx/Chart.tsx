// Chart for posts. The data table is in the static HTML (readable without JS and by search engines);
// the recharts drawing loads only when the chart scrolls near the viewport.
import { ChartCanvas } from './ChartCanvas';

export interface ChartDatum {
  readonly label: string;
  readonly value: number;
}

export interface ChartProps {
  readonly type?: 'bar';
  readonly title: string;
  readonly unit?: string;
  readonly data: readonly ChartDatum[];
  readonly x?: string;
  readonly y?: string;
  readonly source?: string;
}

export function Chart({ type = 'bar', title, unit = '', data, source }: ChartProps) {
  if (type !== 'bar') throw new Error(`Chart: unsupported type "${type}"`);
  if (!Array.isArray(data) || data.length === 0) throw new Error(`Chart "${title}": data is empty`);
  const rows = data.map((d) => ({ label: String(d.label), value: Number(d.value) }));
  return (
    <figure className="not-prose my-8 rounded-lg border bg-card p-4 text-card-foreground">
      <figcaption className="mb-3 text-sm font-semibold">{title}</figcaption>
      <ChartCanvas data={rows} unit={unit} label={title} />
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground">Show the numbers</summary>
        <table className="mt-2 w-full border-collapse text-left">
          <thead>
            <tr className="border-b">
              <th className="py-1 pr-4 font-medium">Item</th>
              <th className="py-1 font-medium">Value{unit ? ` (${unit})` : ''}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b last:border-0">
                <td className="py-1 pr-4">{row.label}</td>
                <td className="py-1 tabular-nums">{row.value.toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      {source ? <p className="mt-2 mb-0 text-xs text-muted-foreground">Source: {source}</p> : null}
    </figure>
  );
}
