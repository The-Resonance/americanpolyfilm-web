"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ApiLockup } from "@/components/site/logo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const lead = "The real question is which supplier will make your film, in your quantity, and still pick up the phone.";
const close = "We will.";

/**
 * The statement scroll, after Digital Metal and ON.energy: a navy panel over a
 * field of fine dots, the APi lockup at full width, then the sentence lights
 * up word by word with the scroll while the panel holds. Phones get the same
 * reveal without the hold. With reduced motion everything is simply shown.
 */
export function StatementScroll() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const panel = el.querySelector<HTMLElement>("[data-panel]");
      const words = el.querySelectorAll<HTMLElement>("[data-word]");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          panel,
          { clipPath: "inset(6% 4% 0% 4%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } },
        );
        gsap.set(words, { opacity: 0.22 });
      });

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        gsap.to(words, {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "+=120%", pin: true, scrub: 0.6 },
        });
      });

      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 767px)", () => {
        gsap.to(words, {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 70%", scrub: 0.6 },
        });
      });
    },
    { scope: root },
  );

  const toWords = (s: string, dim = false) =>
    s.split(" ").map((w, i) => (
      <span key={`${w}-${i}`} data-word className={dim ? "text-[#63C4F4]" : undefined}>
        {w}{" "}
      </span>
    ));

  return (
    <section ref={root} aria-label="Why APi" className="bg-white">
      <div data-panel className="on-ink relative isolate overflow-hidden bg-ink text-white">
        {/* A field of fine dots, two layers drifting in and out of phase */}
        <div aria-hidden className="dot-field absolute inset-0 -z-10" />
        <div aria-hidden className="dot-field dot-field-b absolute inset-0 -z-10" />
        <div className="shell flex min-h-[100svh] flex-col justify-center gap-14 py-24 md:gap-20">
          <ApiLockup className="w-full max-w-[64rem] text-white" />
          <p className="max-w-[34ch] text-[clamp(1.5rem,1rem+1.8vw,2.75rem)] leading-[1.18] tracking-[-0.02em]">
            {toWords(lead)}
            {toWords(close, true)}
          </p>
        </div>
      </div>
    </section>
  );
}
