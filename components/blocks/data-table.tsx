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
    <div className={cn("-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0", className)}>
      <table className="w-full min-w-[640px] border-collapse text-left">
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
                  <th key={ci} scope="row" className="border-b border-border py-5 pr-6 align-top font-semibold">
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
  );
}
