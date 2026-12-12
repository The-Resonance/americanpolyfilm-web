import { cn } from "@/lib/utils";

export type TicketRow = { label: string; value: string };

/**
 * What the buyer sent, handed back as a spec card in the Figma brand style:
 * Plex Mono labels, a reference number, and short rules between values.
 */
export function SpecTicket({ reference, rows, className }: { reference: string; rows: TicketRow[]; className?: string }) {
  const [first, ...rest] = rows;
  return (
    <div className={cn("bg-white p-7 text-ink md:p-9", className)}>
      <div className="flex items-baseline justify-between gap-6 border-b border-border pb-5 font-mono text-[0.75rem] uppercase tracking-[0.04em]">
        <span className="text-[#0066dd]">Project received</span>
        <span className="num text-muted-foreground">{reference}</span>
      </div>
      {first ? (
        <div className="mt-6">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.04em] text-muted-foreground">{first.label}</p>
          <p className="display mt-2 text-[length:var(--step-2)]">{first.value}</p>
        </div>
      ) : null}
      <dl className="mt-7 grid grid-cols-2 gap-6 font-mono sm:grid-cols-4 sm:gap-0">
        {rest.map((r) => (
          <div key={r.label} className="sm:border-l-[3px] sm:border-ink sm:px-5 sm:first:border-l-0 sm:first:pl-0">
            <dt className="text-[0.6875rem] uppercase tracking-[0.04em] text-muted-foreground">{r.label}</dt>
            <dd className="num mt-1.5 text-[1.0625rem] uppercase">{r.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 font-mono text-[0.6875rem] uppercase tracking-[0.04em] text-muted-foreground">American Polyfilm, Branford, CT</p>
    </div>
  );
}
