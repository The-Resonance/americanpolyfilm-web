"use client";

import { useId, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

const MM_PER_MIL = 0.0254;
const PRESETS = [1, 5, 10, 20, 40];

function fmt(n: number, digits: number) {
  if (!Number.isFinite(n)) return "";
  return String(Number(n.toFixed(digits)));
}

/**
 * Mil to millimeter converter in one compact card: two big numbers you can
 * type into, a few common gauges to tap, and the film drawn to scale against
 * the 40 mil ceiling, thickening as you drag.
 */
export function MilConverter() {
  const id = useId();
  const [mil, setMil] = useState(10);
  const [milText, setMilText] = useState("10");
  const [mmText, setMmText] = useState(fmt(10 * MM_PER_MIL, 3));

  const fromMil = (v: string) => {
    setMilText(v);
    const n = parseFloat(v);
    if (!Number.isNaN(n)) {
      setMil(n);
      setMmText(fmt(n * MM_PER_MIL, 3));
    } else setMmText("");
  };
  const fromMm = (v: string) => {
    setMmText(v);
    const n = parseFloat(v);
    if (!Number.isNaN(n)) {
      const m = n / MM_PER_MIL;
      setMil(m);
      setMilText(fmt(m, 2));
    } else setMilText("");
  };

  const outOfRange = mil < 1 || mil > 40;
  const pct = Math.min(Math.max(mil, 0), 40) / 40;

  return (
    <div className="border border-border bg-background p-5 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="label text-muted-foreground">Gauge converter</p>
        <div className="flex gap-1.5" role="group" aria-label="Common gauges">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => fromMil(String(p))}
              className={cn(
                "num h-8 min-w-10 border px-2 font-mono text-[0.75rem] transition-colors",
                Math.abs(mil - p) < 0.01 ? "border-ink bg-ink text-white" : "border-border text-muted-foreground hover:border-ink hover:text-ink",
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-end gap-3 md:mt-8 md:gap-6">
        <Field id={`${id}-mil`} label="Mil" unit="mil" value={milText} onChange={fromMil} />
        <span aria-hidden className="pb-3 font-mono text-muted-foreground">=</span>
        <Field id={`${id}-mm`} label="Millimeters" unit="mm" value={mmText} onChange={fromMm} />
      </div>

      {/* The film to scale: the dashed box is 40 mil, the fill is this gauge */}
      <div className="mt-6 md:mt-8">
        <div className="relative h-14 border border-dashed border-border bg-card md:h-16" aria-hidden>
          <div
            className="absolute inset-x-0 bottom-0 h-full origin-bottom bg-ink transition-transform duration-300 ease-out"
            style={{ transform: `scaleY(${Math.max(pct, 0.03)})` }}
          />
          <span className="label absolute right-2 top-1.5 text-muted-foreground">40 mil</span>
        </div>
        <Slider
          className="mt-4"
          aria-label="Gauge in mil"
          min={1}
          max={40}
          step={0.5}
          value={[Math.min(Math.max(mil, 1), 40)]}
          onValueChange={([v]) => fromMil(String(v))}
        />
      </div>

      <p className="mt-4 text-[0.875rem] text-muted-foreground" aria-live="polite">
        {outOfRange
          ? "That is outside the 1 to 40 mil we run. Tell us what the film has to do and we'll say what's possible."
          : `${fmt(mil, 2)} mil is ${fmt(mil * 25.4, 1)} microns. 1 mil is 0.0254 mm.`}
      </p>
    </div>
  );
}

function Field({ id, label, unit, value, onChange }: { id: string; label: string; unit: string; value: string; onChange: (v: string) => void }) {
  return (
    <label htmlFor={id} className="flex min-w-0 flex-col gap-1">
      <span className="sr-only">{label}</span>
      <span className="flex items-baseline gap-2 border-b border-ink pb-1 focus-within:border-primary">
        <input
          id={id}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ""))}
          className="num w-full min-w-0 bg-transparent font-mono text-[clamp(1.75rem,1.4rem+1.6vw,2.75rem)] leading-none focus:outline-none"
        />
        <span className="font-mono text-[0.875rem] text-muted-foreground">{unit}</span>
      </span>
    </label>
  );
}
