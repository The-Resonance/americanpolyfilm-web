import { markPaths } from "@/components/site/logo";
import { cn } from "@/lib/utils";

/**
 * The round seal from the Figma homepage: "Since 1998, Branford, Connecticut"
 * set on a circle around the APi mark. It turns slowly; reduced motion stops it.
 */
export function Seal({ className }: { className?: string }) {
  const text = "SINCE 1998 · BRANFORD · CONNECTICUT · ";
  return (
    <div className={cn("relative aspect-square", className)} role="img" aria-label="American Polyfilm, since 1998, Branford, Connecticut">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full motion-safe:animate-[spin_28s_linear_infinite]" aria-hidden>
        <defs>
          <path id="seal-ring" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <text className="fill-current font-mono text-[15.5px] tracking-[0.18em]">
          <textPath href="#seal-ring" startOffset="0" textLength="476">
            {text}
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="100" cy="100" r="54" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <g transform="translate(64 86) scale(0.29)">
          {markPaths.map((d) => (
            <path key={d} d={d} fill="currentColor" />
          ))}
        </g>
      </svg>
    </div>
  );
}
