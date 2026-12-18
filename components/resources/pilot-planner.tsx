"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { pages } from "@/lib/site";
import { cn } from "@/lib/utils";

const DENSITY = 1.2; // g per cm³, a typical figure for TPU. The grade's TDS has the exact one.
const CM3_PER_IN3 = 16.387;
const G_PER_LB = 453.592;
const RUN_LB = 1500;

const fmt = (n: number, d = 0) => (Number.isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d }) : "0");

/**
 * The pilot run planner. Parts, the film each part uses, gauge and scrap in;
 * square yards, pounds and linear yards out, set against where a production
 * run starts. Every assumption is printed next to the result.
 */
export function PilotPlanner() {
  const id = useId();
  const [v, setV] = useState({ parts: "500", length: "8", widthPart: "6", mil: "2", roll: "54", scrap: "15" });
  const n = (k: keyof typeof v) => Math.max(0, parseFloat(v[k]) || 0);

  const areaPerPart = n("length") * n("widthPart"); // in²
  const area = areaPerPart * n("parts") * (1 + n("scrap") / 100); // in²
  const sqyd = area / 1296;
  const lb = (area * (n("mil") / 1000) * CM3_PER_IN3 * DENSITY) / G_PER_LB;
  const linYd = n("roll") > 0 ? area / n("roll") / 36 : 0;
  const share = Math.min(1, lb / RUN_LB);
  const below = lb < RUN_LB;

  const field = (k: keyof typeof v, label: string, unit: string, hint?: string) => (
    <div className="grid gap-2">
      <label htmlFor={`${id}-${k}`} className="font-medium">
        {label}
      </label>
      <div className="flex items-center bg-background shadow-[inset_0_0_0_1px_var(--input)] transition-shadow focus-within:shadow-[inset_0_0_0_1.5px_var(--brand)]">
        <input
          id={`${id}-${k}`}
          inputMode="decimal"
          value={v[k]}
          onChange={(e) => setV((s) => ({ ...s, [k]: e.target.value.replace(/[^0-9.]/g, "") }))}
          className="num h-12 w-full min-w-0 bg-transparent px-4 text-[1.0625rem] outline-none"
          aria-describedby={hint ? `${id}-${k}-hint` : undefined}
        />
        <span className="pr-4 text-muted-foreground">{unit}</span>
      </div>
      {hint ? (
        <p id={`${id}-${k}-hint`} className="text-[0.875rem] text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );

  return (
    <div className="grid overflow-hidden lg:grid-cols-12">
      <form className="grid content-start gap-6 bg-card p-6 shadow-[inset_0_0_0_1px_var(--border)] sm:grid-cols-2 sm:p-10 lg:col-span-7" onSubmit={(e) => e.preventDefault()}>
        <div className="sm:col-span-2">{field("parts", "Parts in the pilot", "parts")}</div>
        {field("length", "Film per part, length", "in", "Measure the piece of film each part uses, not the finished part.")}
        {field("widthPart", "Film per part, width", "in")}
        {field("mil", "Thickness", "mil", "1 to 40 mil.")}
        {field("roll", "Roll width", "in", "Up to about 100 in.")}
        <div className="sm:col-span-2">{field("scrap", "Scrap and setup allowance", "%", "Film lost to cutting and setup. 10 to 20% is a common first guess.")}</div>
      </form>

      <div className="bg-card p-6 shadow-[inset_0_0_0_1px_var(--border)] sm:p-10 lg:col-span-5" aria-live="polite">
        <p className="text-muted-foreground">Your pilot needs about</p>
        <p className="display num mt-2 text-[length:var(--fs-h1)] leading-none">
          {fmt(lb, lb < 10 ? 1 : 0)}
          <span className="ml-2 text-[0.45em] text-muted-foreground">lb</span>
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6">
          <div>
            <dt className="text-[0.875rem] text-muted-foreground">Area</dt>
            <dd className="num mt-1 text-[length:var(--fs-lead)]">{fmt(sqyd, 1)} sq yd</dd>
          </div>
          <div>
            <dt className="text-[0.875rem] text-muted-foreground">Roll length</dt>
            <dd className="num mt-1 text-[length:var(--fs-lead)]">{fmt(linYd, 0)} yd</dd>
          </div>
        </dl>

        <div className="mt-10">
          <div className="flex items-baseline justify-between text-[0.875rem] text-muted-foreground">
            <span>Compared with a production run</span>
            <span className="num">{fmt(RUN_LB)} lb</span>
          </div>
          <div className="relative mt-3 h-2" aria-hidden>
            <span className="absolute inset-y-0 left-0 bg-foreground transition-[width] duration-500 ease-out" style={{ width: `${Math.max(1.5, share * 100)}%` }} />
            <span className="absolute inset-y-0 left-0 right-0 border-b border-border" />
          </div>
        </div>

        <p className={cn("mt-8 leading-[1.6]", below ? "text-foreground" : "text-muted-foreground")}>
          {below
            ? "That's less than a production run. Start with samples, or size one run to cover the pilot and the builds after it."
            : "That's a production run. Send the numbers with your spec and we'll quote it."}
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-medium">
          <Link href={below ? pages.sizeFirst.href : pages.spec.href} className="link-underline">
            {below ? "Size your first order" : "Start your project"}
          </Link>
        </div>
        <p className="mt-10 text-[0.875rem] leading-[1.5] text-muted-foreground">
          Assumes a typical TPU density of about {DENSITY} g/cm³. Your grade&apos;s TDS has the exact figure, and your quote states the real minimum.
        </p>
      </div>
    </div>
  );
}
