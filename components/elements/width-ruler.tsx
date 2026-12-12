import { cn } from "@/lib/utils";

const X0 = 20;
const X1 = 980;
const PER_IN = (X1 - X0) / 100;
// R2, the lean: every tick leans at the mark's 10.7 degrees.
const LEAN = Math.tan((10.7 * Math.PI) / 180);

function tick(inch: number) {
  const x = X0 + inch * PER_IN;
  const h = inch % 10 === 0 ? 18 : inch % 5 === 0 ? 12 : 6;
  return `M${x.toFixed(1)} 70l${(h * LEAN).toFixed(2)} -${h}`;
}

const labels = [0, 6, 25, 50, 75, 100];
const mobileHidden = new Set([25, 75]);

/**
 * Element 10, the width ruler. A 100 inch ruler with the range APi runs on its
 * own lines marked in blue, and the narrow end (under 6 in) hatched and handed
 * to the slitting partner. Hover lights each zone.
 */
export function WidthRuler({ tone = "paper", className }: { tone?: "paper" | "blue"; className?: string }) {
  const onBlue = tone === "blue";
  const slitEnd = X0 + 6 * PER_IN;
  return (
    <figure className={cn("group/ruler", className)}>
      <svg viewBox="0 0 1000 100" className="block h-auto w-full overflow-visible" role="img" aria-labelledby="ruler-title">
        <title id="ruler-title">Widths from 6 to 100 inches run on our lines. Under 6 inches is slit by a partner.</title>
        <defs>
          <pattern id="ruler-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <path d="M0 0V6" stroke="currentColor" strokeWidth="1.4" />
          </pattern>
        </defs>
        <g className={cn("transition-opacity duration-300", onBlue ? "text-brand-foreground/70" : "text-muted-foreground")}>
          <rect x={X0} y="22" width={slitEnd - X0} height="26" fill="url(#ruler-hatch)" className="opacity-70 hover:opacity-100" />
        </g>
        <rect
          x={slitEnd}
          y="22"
          width={X1 - slitEnd}
          height="26"
          className={cn("origin-left transition-[fill] duration-300", onBlue ? "fill-brand-foreground hover:fill-white" : "fill-brand hover:fill-[var(--brand-strong)]")}
        />
        <path
          d={Array.from({ length: 101 }, (_, i) => tick(i)).join("")}
          className={onBlue ? "stroke-brand-foreground/80" : "stroke-foreground/70"}
          strokeWidth="1.2"
          fill="none"
        />
        {labels.map((l) => (
          <text
            key={l}
            x={X0 + l * PER_IN + 4}
            y="98"
            textAnchor={l === 100 ? "end" : "start"}
            className={cn("num font-mono text-[34px] md:text-[15px]", onBlue ? "fill-brand-foreground/85" : "fill-muted-foreground", l === 6 && "fill-current", mobileHidden.has(l) && "hidden md:inline")}
          >
            {l === 100 ? "100 in" : l}
          </text>
        ))}
      </svg>
      <figcaption className={cn("mt-5 grid gap-3 text-[0.9375rem] sm:grid-cols-2", onBlue ? "text-brand-foreground/85" : "text-muted-foreground")}>
        <span className="flex items-baseline gap-3">
          <span aria-hidden className={cn("inline-block h-2.5 w-6 shrink-0 translate-y-px", onBlue ? "bg-brand-foreground" : "bg-brand")} />
          6 to 100 in, run on our own lines
        </span>
        <span className="flex items-baseline gap-3">
          <span aria-hidden className="inline-block h-2.5 w-6 shrink-0 translate-y-px bg-[repeating-linear-gradient(45deg,currentColor_0_1.5px,transparent_1.5px_5px)] opacity-70" />
          Under 6 in, slit by a partner
        </span>
      </figcaption>
    </figure>
  );
}
