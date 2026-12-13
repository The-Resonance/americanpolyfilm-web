import { Plus } from "lucide-react";

export type QA = { q: string; a: React.ReactNode };

/**
 * Questions as native disclosure rows, so they work without JavaScript. Each
 * row: the number in Plex Mono, the question in Telegraf, and a square toggle
 * that turns electric blue when open. The first one starts open.
 */
export function QuestionList({ items, defaultOpen = 0 }: { items: QA[]; defaultOpen?: number | null }) {
  return (
    <div className="border-b border-border">
      {items.map((item, i) => (
        <details key={item.q} className="group border-t border-border" open={i === defaultOpen}>
          <summary className="grid cursor-pointer list-none grid-cols-[2.25rem_1fr_auto] items-start gap-x-3 py-6 md:grid-cols-[3.5rem_1fr_auto] md:py-7 [&::-webkit-details-marker]:hidden">
            <span className="num pt-1.5 font-mono text-[0.75rem] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-[clamp(1.125rem,1rem+0.5vw,1.5rem)] leading-[1.3] tracking-[-0.01em] transition-colors group-hover:text-primary">{item.q}</span>
            <span aria-hidden className="grid size-9 place-items-center text-ink shadow-[inset_0_0_0_1px_var(--border)] transition-colors group-open:bg-brand group-open:text-white group-open:shadow-none">
              <Plus className="size-4 transition-transform duration-200 group-open:rotate-45" strokeWidth={1.5} />
            </span>
          </summary>
          <div className="grid grid-cols-[2.25rem_1fr] gap-x-3 pb-8 md:grid-cols-[3.5rem_1fr]">
            <span />
            <div className="measure pr-12 text-[1.0625rem] leading-[1.65] text-muted-foreground">{item.a}</div>
          </div>
        </details>
      ))}
    </div>
  );
}
