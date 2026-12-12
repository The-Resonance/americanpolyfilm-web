"use client";

import { useId, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const MM_PER_MIL = 0.0254;

function fmt(n: number, digits: number) {
  if (!Number.isFinite(n)) return "";
  return String(Number(n.toFixed(digits)));
}

/**
 * Mil to millimeter converter, with a cross section that thickens as the gauge
 * goes up, drawn to scale against the 40 mil ceiling.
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
    <div className="grid gap-px bg-border lg:grid-cols-12">
      <div className="bg-card p-8 md:p-12 lg:col-span-7">
        <p className="label text-muted-foreground">Gauge converter</p>
        <div className="mt-8 grid items-end gap-4 sm:grid-cols-[1fr_auto_1fr]">
          <Field id={`${id}-mil`} label="Mil" value={milText} onChange={fromMil} />
          <ArrowLeftRight aria-hidden className="mb-5 hidden size-5 text-muted-foreground sm:block" strokeWidth={1.5} />
          <Field id={`${id}-mm`} label="Millimeters" value={mmText} onChange={fromMm} />
        </div>
        <div className="mt-10">
          <Slider
            aria-label="Gauge in mil"
            min={1}
            max={40}
            step={0.5}
            value={[Math.min(Math.max(mil, 1), 40)]}
            onValueChange={([v]) => fromMil(String(v))}
          />
          <div className="num mt-3 flex justify-between font-mono text-[0.8125rem] text-muted-foreground">
            <span>1 mil</span>
            <span>40 mil</span>
          </div>
        </div>
        <p className="mt-8 text-[0.9375rem] text-muted-foreground" aria-live="polite">
          {outOfRange
            ? "That is outside the 1 to 40 mil we run. Tell us what the film has to do and we'll say what's possible."
            : `1 mil is 0.0254 mm, or 25.4 microns. ${fmt(mil, 2)} mil is ${fmt(mil * 25.4, 1)} microns.`}
        </p>
      </div>
      <div className="on-ink relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-ink p-8 text-ink-foreground md:p-12 lg:col-span-5">
        <p className="label text-ink-muted">Cross section, to scale</p>
        <div className="relative mt-10 h-40">
          <div className="absolute inset-x-0 bottom-0 h-full border-b border-dashed border-ink-line" />
          <div
            className="absolute inset-x-0 bottom-0 origin-bottom bg-film/90 transition-transform duration-300 ease-out"
            style={{ height: "100%", transform: `scaleY(${Math.max(pct, 0.012)})` }}
          />
          <span className="label absolute -top-6 right-0 text-ink-muted">40 mil</span>
        </div>
        <p className="num display mt-6 text-[length:var(--step-4)]">
          {fmt(mil, 2) || "0"}
          <span className="ml-2 font-mono text-base text-primary">mil</span>
        </p>
      </div>
    </div>
  );
}

function Field({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <span className="text-[0.875rem] font-medium">{label}</span>
      <input
        id={id}
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ""))}
        className="num h-14 w-full border border-input bg-background px-4 font-mono text-xl transition-colors focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      />
    </label>
  );
}
