/*
 * One small animated drawing per layer of a laminate, each acting out its line
 * of copy. Flat isometric line art on the dark iso panel, one blue accent.
 * Motion is CSS only and stops for reduced motion.
 */

const stroke = { stroke: "var(--iso-line)", strokeWidth: 1, vectorEffect: "non-scaling-stroke" as const };

/* An isometric sheet: a rhombus top with a thin front edge. */
function Sheet({ y = 0, fill = "var(--iso-top)", edge = "var(--iso-left)", line = "var(--iso-line)", w = 120, d = 70, t = 6, x = 120 }: { y?: number; fill?: string; edge?: string; line?: string; w?: number; d?: number; t?: number; x?: number }) {
  const top = `${x},${y} ${x + w / 2},${y + d / 2 - 4} ${x},${y + d - 8} ${x - w / 2},${y + d / 2 - 4}`;
  const left = `${x - w / 2},${y + d / 2 - 4} ${x},${y + d - 8} ${x},${y + d - 8 + t} ${x - w / 2},${y + d / 2 - 4 + t}`;
  const right = `${x},${y + d - 8} ${x + w / 2},${y + d / 2 - 4} ${x + w / 2},${y + d / 2 - 4 + t} ${x},${y + d - 8 + t}`;
  return (
    <g>
      <polygon points={left} fill={edge} stroke={line} strokeWidth={1} vectorEffect="non-scaling-stroke" />
      <polygon points={right} fill={edge} stroke={line} strokeWidth={1} vectorEffect="non-scaling-stroke" />
      <polygon points={top} fill={fill} stroke={line} strokeWidth={1} vectorEffect="non-scaling-stroke" />
    </g>
  );
}

/* 01 Face fabric: "What your customer sees and touches." A woven sheet, a fingertip pressing it, rings spreading from the touch. */
export function FaceFabricScene() {
  const weave = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg viewBox="44 22 152 114" className="h-auto w-full" aria-hidden>
      <Sheet y={55} t={7} />
      <g clipPath="url(#ff-clip)">
        {weave.map((i) => (
          <line key={`a${i}`} x1={60 + i * 15} y1={86 - i * 0} x2={120 + i * 15} y2={86 + 32} {...stroke} stroke="var(--iso-faint)" transform={`translate(${-i * 7.5} ${-i * 4})`} />
        ))}
        {weave.map((i) => (
          <line key={`b${i}`} x1={120 - i * 15} y1={55 + 0} x2={180 - i * 15} y2={86} {...stroke} stroke="var(--iso-faint)" transform={`translate(${-i * 0} ${i * 8})`} />
        ))}
      </g>
      <clipPath id="ff-clip">
        <polygon points="120,55 180,86 120,117 60,86" />
      </clipPath>
      <g className="ls-touch">
        <ellipse cx="120" cy="86" rx="10" ry="5.5" fill="none" {...stroke} stroke="var(--iso-accent)" />
        <ellipse className="ls-ring" cx="120" cy="86" rx="10" ry="5.5" fill="none" {...stroke} stroke="var(--iso-accent)" />
        <ellipse className="ls-ring ls-ring-2" cx="120" cy="86" rx="10" ry="5.5" fill="none" {...stroke} stroke="var(--iso-accent)" />
      </g>
      <g className="ls-finger">
        <path d="M120 85 L114.5 71 L118.6 72.2 L115.8 64.4 L119.6 63 L122.4 70.8 L126.4 69.8 Z" fill="var(--iso-top)" stroke="var(--iso-text)" strokeWidth={1} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/* 02 APi film: "The layer that does the work: it seals, stretches and holds." A blue film held in two clamps that pull apart and it stretches, then holds. */
export function FilmScene() {
  return (
    <svg viewBox="40 40 160 120" className="h-auto w-full" aria-hidden>
      <g className="ls-stretch">
        <polygon points="70,91.5 170,91.5 170,98.5 70,98.5" fill="color-mix(in oklab, var(--iso-accent) 30%, transparent)" stroke="var(--iso-accent)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <line x1="70" y1="95" x2="170" y2="95" stroke="var(--iso-accent)" strokeWidth={1} strokeDasharray="2 4" vectorEffect="non-scaling-stroke" />
      </g>
      <g className="ls-clamp-l">
        <path d="M58 80 H80 V88 H66 V102 H80 V110 H58 Z" fill="var(--iso-left)" stroke="var(--iso-line)" strokeWidth={1} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        <line x1="62" y1="84" x2="62" y2="106" stroke="var(--iso-faint)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
      </g>
      <g className="ls-clamp-r">
        <path d="M182 80 H160 V88 H174 V102 H160 V110 H182 Z" fill="var(--iso-left)" stroke="var(--iso-line)" strokeWidth={1} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        <line x1="178" y1="84" x2="178" y2="106" stroke="var(--iso-faint)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
      </g>
      <g className="ls-arrows" stroke="var(--iso-muted)" strokeWidth={1} fill="none">
        <path d="M98 128 H142 M98 128 l5 -3 M98 128 l5 3 M142 128 l-5 -3 M142 128 l-5 3" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

/* 03 Backer: "Bonded on your line, by heat or adhesive." The fabric and film come down onto the backer as a heated roller passes over them. */
export function BackerScene() {
  return (
    <svg viewBox="20 2 200 150" className="h-auto w-full" aria-hidden>
      <Sheet y={70} t={8} />
      <g className="ls-drop">
        <Sheet y={58} t={2} fill="color-mix(in oklab, var(--iso-accent) 26%, var(--iso-bg))" line="var(--iso-accent)" edge="color-mix(in oklab, var(--iso-accent) 40%, var(--iso-bg))" />
      </g>
      <g className="ls-roller">
        <ellipse cx="92" cy="62" rx="9" ry="13" fill="var(--iso-right)" {...stroke} />
        <line x1="92" y1="49" x2="140" y2="25" {...stroke} />
        <line x1="92" y1="75" x2="140" y2="51" {...stroke} />
        <ellipse cx="140" cy="38" rx="9" ry="13" fill="var(--iso-top)" {...stroke} />
        <g className="ls-heat" stroke="var(--iso-accent)" strokeWidth={1} fill="none">
          <path d="M108 30 q3 -5 0 -10 q-3 -5 0 -10" vectorEffect="non-scaling-stroke" />
          <path d="M118 25 q3 -5 0 -10 q-3 -5 0 -10" vectorEffect="non-scaling-stroke" />
          <path d="M128 20 q3 -5 0 -10 q-3 -5 0 -10" vectorEffect="non-scaling-stroke" />
        </g>
      </g>
    </svg>
  );
}
