"use client";

import { useId, useState } from "react";

const G_PER_LB = 453.592;
// TPU film runs roughly 1.1 to 1.25 g/cm³ depending on grade. 1.2 is a planning midpoint.
const DENSITY = 1.2;

function yardsFor(lb: number, widthIn: number, mil: number) {
  const grams = lb * G_PER_LB;
  const widthCm = widthIn * 2.54;
  const thickCm = mil * 0.00254;
  const lengthCm = grams / (DENSITY * widthCm * thickCm);
  return lengthCm / 91.44;
}

/** Rough linear yards for a run, so a weight minimum can be set against a build. */
export function RunLength() {
  const id = useId();
  const [lb, setLb] = useState("1500");
  const [width, setWidth] = useState("54");
  const [mil, setMil] = useState("3");
  const n = [lb, width, mil].map((v) => parseFloat(v));
  const valid = n.every((v) => Number.isFinite(v) && v > 0);
  const yards = valid ? yardsFor(n[0], n[1], n[2]) : null;
  const sqyd = valid && yards ? yards * (n[1] / 36) : null;

  return (
    <div className="grid gap-px border border-border bg-border lg:grid-cols-12">
      <div className="bg-card p-8 md:p-12 lg:col-span-7">
        <p className="label text-muted-foreground">What a run covers at your thickness</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            { k: "Run weight", u: "lb", v: lb, set: setLb },
            { k: "Width", u: "in", v: width, set: setWidth },
            { k: "Thickness", u: "mil", v: mil, set: setMil },
          ].map((f) => (
            <label key={f.k} htmlFor={`${id}-${f.k}`} className="flex flex-col gap-2">
              <span className="text-[0.875rem] font-medium">{f.k}</span>
              <span className="relative">
                <input
                  id={`${id}-${f.k}`}
                  inputMode="decimal"
                  value={f.v}
                  onChange={(e) => f.set(e.target.value.replace(/[^0-9.]/g, ""))}
                  className="num h-12 w-full border border-input bg-background px-4 pr-12 font-mono text-lg focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-[0.875rem] text-muted-foreground">{f.u}</span>
              </span>
            </label>
          ))}
        </div>
        <p className="mt-8 text-[0.875rem] leading-[1.6] text-muted-foreground">
          A planning estimate, using a typical TPU density of about 1.2 g/cm³. Grades vary, so your quote states the minimum in yards for your exact spec.
        </p>
      </div>
      <div className="flex flex-col justify-between gap-10 bg-card p-8 md:p-12 lg:col-span-5" aria-live="polite">
        <p className="label text-muted-foreground">Roughly</p>
        {yards && sqyd ? (
          <div>
            <p className="num display text-[length:var(--fs-h1)]">{Math.round(yards).toLocaleString("en-US")}</p>
            <p className="mt-2 font-mono text-primary">linear yards</p>
            <p className="num mt-8 text-muted-foreground">About {Math.round(sqyd).toLocaleString("en-US")} square yards of film</p>
          </div>
        ) : (
          <p className="text-muted-foreground">Enter a weight, width and thickness above zero to see the estimate.</p>
        )}
      </div>
    </div>
  );
}
