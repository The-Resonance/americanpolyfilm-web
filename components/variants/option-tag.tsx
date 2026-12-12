/**
 * Review marker for the comparison options on the home page. It names the
 * option and the real site it is adapted from, so Israel can compare and
 * pick. Removed once an option is chosen.
 */
export function OptionTag({ option, of, after }: { option: string; of: string; after: string }) {
  return (
    <div className="border-y border-ink bg-ink text-white">
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5 font-mono text-[0.75rem] uppercase tracking-[0.06em]">
        <span>
          Option {option} · {of}
        </span>
        <span className="text-white/60">After {after} (A1 gallery)</span>
      </div>
    </div>
  );
}
