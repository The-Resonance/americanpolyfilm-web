import { Plus } from "lucide-react";

export type QA = { q: string; a: React.ReactNode };

/** Questions as native disclosure rows, so they work without JavaScript. */
export function QuestionList({ items, defaultOpen = 0 }: { items: QA[]; defaultOpen?: number | null }) {
  return (
    <div className="border-b border-border">
      {items.map((item, i) => (
        <details key={item.q} className="group border-t border-border" open={i === defaultOpen}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[length:var(--fs-lead)] font-medium leading-snug transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <Plus aria-hidden className="mt-1 size-5 shrink-0 transition-transform duration-200 group-open:rotate-45" strokeWidth={1.5} />
          </summary>
          <div className="measure pb-8 pr-10 text-[1.0625rem] leading-[1.65] text-muted-foreground">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
