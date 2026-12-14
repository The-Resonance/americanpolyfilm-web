/* A mono line that runs sideways forever, two copies end to end so the loop never shows a seam. */
export function Ticker({ items }: { items: string[] }) {
  const row = (
    <span className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-8">
          <span aria-hidden className="text-primary">✦</span>
          {t}
        </span>
      ))}
    </span>
  );
  return (
    <div className="overflow-hidden border-t border-white/10 bg-ink py-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-white/75">
      <div className="flex w-max animate-[marquee_40s_linear_infinite] motion-reduce:animate-none">
        {row}
        <span aria-hidden className="flex">{row}</span>
      </div>
    </div>
  );
}
