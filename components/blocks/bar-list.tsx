import { cn } from "@/lib/utils";

/** A list marked with the two slanted bars from the APi mark. */
export function BarList({
  items,
  columns = 1,
  className,
  markClass = "text-primary",
}: {
  items: React.ReactNode[];
  columns?: 1 | 2;
  className?: string;
  markClass?: string;
}) {
  return (
    <ul className={cn("grid gap-x-12", columns === 2 ? "md:grid-cols-2" : "", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 border-t border-current/15 py-4 text-[1.0625rem] leading-[1.55] last:border-b">
          <span aria-hidden className={cn("bars mt-1.5 shrink-0", markClass)}>
            <i />
            <i />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
