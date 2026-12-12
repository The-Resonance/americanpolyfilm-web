import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";

/** One large sentence, given room. Used sparingly, at most once per page. */
export function Statement({ children, by, className }: { children: React.ReactNode; by?: string; className?: string }) {
  return (
    <Reveal className={className}>
      <p className="display max-w-[22ch] text-[length:var(--step-5)] leading-[1.08]">{children}</p>
      {by ? <p className="label mt-8 opacity-80">{by}</p> : null}
    </Reveal>
  );
}
