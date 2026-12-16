import { cn } from "@/lib/utils";

/**
 * A real table for real comparisons. One column can be highlighted, used for
 * the American Polyfilm column on comparison pages.
 */
export function DataTable({
  head,
  rows,
  highlight,
  caption,
  className,
}: {
  head: string[];
  rows: React.ReactNode[][];
  highlight?: number;
  caption?: string;
  className?: string;
}) {
  return (
    <>
      {/* Phones: one block per row, each value under its column name */}
      <div className={cn("md:hidden", className)}>
        {caption ? <p className="sr-only">{caption}</p> : null}
        {rows.map((r, ri) => (
          <div key={ri} className="border-t border-foreground py-6 first:border-t-foreground last:border-b">
            <div className="text-[length:var(--fs-lead)]">{r[0]}</div>
            <dl className="mt-4 grid gap-3">
              {r.slice(1).map((cell, ci) => {
                const col = ci + 1;
                return (
                  <div key={ci} className={cn("grid gap-1", col === highlight && "bg-accent p-3")}>
                    <dt className="label text-muted-foreground">{head[col]}</dt>
                    <dd className={cn("leading-[1.5]", col === highlight ? "font-medium text-foreground" : "text-muted-foreground")}>{cell}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        ))}
      </div>
    <div className={cn("hidden md:block", className)}>
      <table className="w-full border-collapse text-left">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr>
            {head.map((h, i) => (
              <th
                key={h || i}
                scope="col"
                className={cn(
                  "label border-b border-foreground px-4 pb-4 pt-5 align-bottom font-medium first:pl-0",
                  i === highlight ? "bg-ink text-ink-foreground first:pl-4" : "text-muted-foreground",
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="group">
              {r.map((cell, ci) =>
                ci === 0 ? (
                  <th key={ci} scope="row" className="border-b border-border py-5 pr-6 align-top">
                    {cell}
                  </th>
                ) : (
                  <td
                    key={ci}
                    className={cn(
                      "border-b border-border px-4 py-5 align-top leading-[1.55]",
                      ci === highlight ? "bg-accent font-medium text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}
