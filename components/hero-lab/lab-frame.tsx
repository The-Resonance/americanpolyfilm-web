/* The label above each option: number, name and the reasoning, kept off the hero itself. */
export function LabFrame({ n, name, refs, why, children }: { n: string; name: string; refs: string; why: string; children: React.ReactNode }) {
  return (
    <section id={`h${n}`} className="border-t-[6px] border-ink">
      <div className="shell flex flex-col gap-2 py-5 md:flex-row md:items-baseline md:justify-between md:gap-8">
        <p className="display text-[1.375rem] tracking-[-0.015em]">
          <span className="num mr-3 text-primary">{n}</span>
          {name}
        </p>
        <p className="max-w-[60ch] text-[0.875rem] leading-[1.5] text-muted-foreground">
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink">After {refs}.</span> {why}
        </p>
      </div>
      <div className="border-t border-border">{children}</div>
    </section>
  );
}
