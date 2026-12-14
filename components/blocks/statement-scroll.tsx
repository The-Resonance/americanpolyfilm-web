"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const lead = "You've got a product, a spec (or half of one) and a short list of suppliers. The real question is which one will make your film, in your quantity, and still pick up the phone.";
const close = "We will.";

/**
 * The statement scroll, after ON.energy: an electric blue panel that opens
 * from an inset card to the full width as it arrives, then holds while the
 * sentence lights up word by word with the scroll. Phones get the same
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
      <span key={`${w}-${i}`} data-word className={dim ? "text-white/55" : undefined}>
        {w}{" "}
      </span>
    ));

  return (
    <section ref={root} aria-label="Why APi" className="bg-white">
      <div data-panel className="bg-brand text-white">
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
