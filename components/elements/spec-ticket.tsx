import { cn } from "@/lib/utils";

export type TicketRow = { label: string; value: string };

/**
 * Element 17, the spec ticket. What the buyer sent, handed back with a
 * reference number and a perforated stub. Hover lifts the stub along the
 * perforation. Cut top left (R1), rules on the gap (R4).
 */
export function SpecTicket({ reference, rows, className }: { reference: string; rows: TicketRow[]; className?: string }) {
  const stub = reference.slice(-2);
  return (
    <div className={cn("group/ticket grid grid-cols-[1fr_auto] text-ink", className)}>
      <div className="cut-32 bg-card p-7 shadow-[0_1px_0_rgba(15,18,44,0.04),0_24px_48px_-28px_rgba(1,53,239,0.45)] md:p-9">
        <div className="flex items-baseline justify-between gap-6">
          <p className="label text-primary">Spec received</p>
          <p className="num font-mono text-[0.875rem] text-muted-foreground">{reference}</p>
        </div>
        <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {rows.map((r, i) => (
            <div key={r.label} className={cn(i === 0 && "sm:col-span-2")}>
              <dt className="label text-muted-foreground">{r.label}</dt>
              <dd className={cn("mt-1.5", i === 0 ? "display text-[length:var(--step-2)]" : "num text-[1.0625rem]")}>{r.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-[0.8125rem] text-muted-foreground">American Polyfilm, Branford, Connecticut</p>
      </div>
      <div
        className="relative flex w-20 flex-col items-center justify-between bg-brand py-7 text-brand-foreground transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/ticket:-translate-y-2 md:w-24"
        style={{
          WebkitMaskImage: "radial-gradient(circle at 0 6px, transparent 2.5px, #000 3px)",
          WebkitMaskSize: "100% 12px",
          maskImage: "radial-gradient(circle at 0 6px, transparent 2.5px, #000 3px)",
          maskSize: "100% 12px",
        }}
      >
        <span className="label text-brand-foreground/80">Ref</span>
        <span className="display num text-[length:var(--step-5)]">{stub}</span>
      </div>
    </div>
  );
}
