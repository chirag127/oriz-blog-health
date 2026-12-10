import { toolTarget } from '@/lib/tools';

export interface ToolLinkProps {
  readonly app: string;
  readonly tool: string;
}

/** Link card to an oriz.in app tool. An unknown app fails the build (see lib/tools.ts). */
export function ToolLink({ app, tool }: ToolLinkProps) {
  const target = toolTarget(app, tool);
  return (
    <a
      href={target.href}
      className="not-prose my-6 flex flex-col gap-1 rounded-lg border bg-card p-4 text-card-foreground no-underline transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
    >
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Free tool: {target.appName}
      </span>
      <span className="text-base font-semibold">{target.title}</span>
      <span className="text-sm text-muted-foreground">{target.description}</span>
    </a>
  );
}
