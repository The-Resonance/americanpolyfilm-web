import { cn } from "@/lib/utils";

// Back to front: matte sits furthest back, clear sits on top, so every sheet's
// edge and label stays readable through the one in front of it.
const sheets = [
  { name: "Matte", fill: "bg-[#e6e9f7] film-matte", ring: "shadow-[inset_0_0_0_1px_rgba(15,18,44,0.10)]", text: "text-ink" },
  { name: "Frost", fill: "bg-white/[0.5] film-frost", ring: "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.75)]", text: "text-ink" },
  { name: "Clear", fill: "bg-white/[0.12]", ring: "shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.8)]", text: "text-white" },
] as const;

/**
 * Element 05, the film stack. Three die cut sheets in the three finishes APi
 * runs, offset by the gap (R4) and cut at the top left corner (R1). Hover fans
 * them out. No backdrop blur: frost and matte read from grain, not the GPU.
 */
export function FilmStack({ className }: { className?: string }) {
  return (
    <div className={cn("group/stack relative aspect-[6/5] w-full", className)} role="img" aria-label="Three film finishes: clear, frost and matte">
      {sheets.map((s, i) => (
        <div
          key={s.name}
          data-sheet
          className={cn("cut-32 absolute transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none", s.fill, s.ring)}
          style={{
            left: `${i * 12}%`,
            top: `${i * 14}%`,
            width: "76%",
            height: "72%",
            ["--fan" as string]: `${(i - 1) * 10}px`,
          }}
        >
          <span className={cn("label absolute right-3 top-2 text-[10px]", s.text, i === 2 && "drop-shadow-[0_1px_1px_rgba(15,18,44,0.6)]")}>{s.name}</span>
        </div>
      ))}
    </div>
  );
}
