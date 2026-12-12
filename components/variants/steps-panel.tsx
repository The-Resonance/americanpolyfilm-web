"use client";

import { useState } from "react";
import Image from "next/image";
import { pages } from "@/lib/site";
import { ActionLink } from "@/components/site/action-link";

const steps = [
  { title: "Start your project", body: "What it goes into, then thickness, width and how much, if you know them. Gaps are fine.", img: "/media/film-sheet.webp" },
  { title: "Get a quote and a sample", body: "The quote states the minimum, the price and the ship date. Test the sample on your own line first.", img: "/media/rolls-tall.webp" },
  { title: "We extrude it to order", body: "On our lines in Branford, with the same people on it from the quote to the last roll.", img: "/media/bubble-top.webp" },
];

/**
 * How it works option B, after Digital Metal: numbered steps on the left,
 * the open one in full white with its line, the others dimmed; one framed
 * picture on the right that changes with the step.
 */
export function StepsPanel() {
  const [open, setOpen] = useState(0);
  return (
    <section className="on-ink bg-ink text-white">
      <div className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 className="display text-[length:var(--fs-h2)] leading-[1.04]">
            Start your project. <span className="text-white/45">Get a quote and a sample.</span>
          </h2>
          <ol className="mt-12">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-white/15 last:border-b">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  onMouseEnter={() => setOpen(i)}
                  aria-expanded={open === i}
                  className="w-full py-6 text-left"
                >
                  <span className="num font-mono text-[0.75rem] text-white/50">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`mt-2 block text-[length:var(--fs-h3)] transition-colors ${open === i ? "text-white" : "text-white/40"}`}>{s.title}</span>
                  <span className={`grid transition-[grid-template-rows] duration-500 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <span className="overflow-hidden">
                      <span className="block max-w-[44ch] pt-2 leading-[1.6] text-white/70">{s.body}</span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <ActionLink href={pages.spec.href} tone="light">
              Start your project
            </ActionLink>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="relative aspect-[4/3] overflow-hidden border border-white/15">
            {steps.map((s, i) => (
              <Image key={s.img} src={s.img} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className={`photo-grade object-cover transition-opacity duration-500 ${open === i ? "opacity-100" : "opacity-0"}`} />
            ))}
            <div aria-hidden className="photo-tint" />
          </div>
        </div>
      </div>
    </section>
  );
}
