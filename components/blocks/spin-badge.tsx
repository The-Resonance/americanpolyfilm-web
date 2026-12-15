import { ApiMark } from "@/components/site/logo";
import { cn } from "@/lib/utils";

/**
 * Pete's spinning badge from the design study's hero (John asked to keep it):
 * the APi mark in a thin ring, with "Made in Branford USA" turning slowly
 * around it. It sits on white, never over footage. Stops for reduced motion.
 */
export function SpinBadge({ className }: { className?: string }) {
  const ring = "Made in Branford USA · Made in Branford USA · ";
  return (
    <div className={cn("relative grid size-28 place-items-center text-ink", className)}>
      <svg viewBox="0 0 120 120" aria-hidden className="absolute inset-0 size-full animate-[spin_22s_linear_infinite] motion-reduce:animate-none">
        <defs>
          <path id="spin-badge-ring" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
        </defs>
        <circle cx="60" cy="60" r="59" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
        <text className="fill-current font-mono uppercase" fontSize="8.6" letterSpacing="1.4">
          <textPath href="#spin-badge-ring" textLength="292" lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
      <ApiMark className="w-10" title="Made in Branford USA" />
    </div>
  );
}
