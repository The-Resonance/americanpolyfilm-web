"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const lead = "You've got a product, a spec (or half of one) and a short list of suppliers. The real question is which one will make your film, in your quantity, and still pick up the phone.";
const close = "We will.";

/**
 * The statement card, after ON.energy: the hero above it holds still while
 * this electric blue card, inset a few pixels from the edges, slides up over
 * it, and the sentence lights up word by word as the card rises. Same on
 * phones and desktop. With reduced motion everything is simply shown.
 */
export function StatementScroll() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const words = el.querySelectorAll<HTMLElement>("[data-word]");
      const mm = gsap.matchMedia();
      // The card scrolls up over the held hero; the sentence lights up word by word as it rises.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(words, { opacity: 0.22 });
        gsap.to(words, {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 75%", end: "top 5%", scrub: 0.5 },
        });
      });
    },
    { scope: root },
  );

  const toWords = (s: string, dim = false) =>
    s.split(" ").map((w, i) => (
      <span key={`${w}-${i}`} data-word className={dim ? "text-white/55" : undefined}>
        {w}{" "}
      </span>
    ));

  return (
    <section ref={root} aria-label="Why APi" className="relative z-10 px-2 md:px-3">
      <div className="bg-brand text-white">
        <div className="shell flex min-h-[100svh] items-center py-24">
          <p className="display max-w-[22ch] text-[clamp(2.125rem,1.1rem+3.6vw,5rem)] leading-[1.06] tracking-[-0.025em]">
            {toWords(lead)}
            {toWords(close, true)}
          </p>
        </div>
      </div>
    </section>
  );
}
