"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll choreography for the home page, driven by data attributes so the
 * markup stays plain:
 *   data-bg="#hex"     section background the page fades to while it is in view
 *   data-fx="lines"    children [data-line] rise out of a mask on load
 *   data-fx="words"    words brighten one by one as the block scrolls through
 *   data-fx="parallax" image drifts against the scroll inside its frame
 *   data-fx="wipe"     revealed left to right as it enters
 * Without JavaScript, or with reduced motion, every section keeps its own
 * background and nothing moves.
 */
export function ScrollFX({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. The page changes color as you scroll from one section to the next
        const sections = gsap.utils.toArray<HTMLElement>("[data-bg]", el);
        if (sections.length) {
          gsap.set(el, { backgroundColor: sections[0].dataset.bg });
          gsap.set(sections, { backgroundColor: "transparent" });
          sections.forEach((s) => {
            ScrollTrigger.create({
              trigger: s,
              start: "top 60%",
              end: "bottom 60%",
              onToggle: (self) => {
                if (self.isActive) gsap.to(el, { backgroundColor: s.dataset.bg, duration: 0.7, ease: "power2.out", overwrite: "auto" });
              },
            });
          });
        }

        // 2. Masked line reveal for the hero headline
        gsap.utils.toArray<HTMLElement>("[data-fx='lines']", el).forEach((block) => {
          gsap.from(block.querySelectorAll("[data-line]"), {
            yPercent: 110,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.09,
            delay: 0.15,
          });
        });

        // 3. Word by word brightening, scrubbed to the scroll
        const restore: Array<[HTMLElement, string]> = [];
        gsap.utils.toArray<HTMLElement>("[data-fx='words']", el).forEach((block) => {
          restore.push([block, block.innerHTML]);
          const words = (block.textContent ?? "").split(/\s+/).filter(Boolean);
          block.innerHTML = words.map((w) => `<span class="inline-block" data-word>${w}</span>`).join(" ");
          gsap.fromTo(
            block.querySelectorAll("[data-word]"),
            { opacity: 0.18 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.12,
              scrollTrigger: { trigger: block, start: "top 80%", end: "bottom 45%", scrub: true },
            },
          );
        });

        // 4. Parallax inside a fixed frame
        gsap.utils.toArray<HTMLElement>("[data-fx='parallax']", el).forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -7, scale: 1.14 },
            {
              yPercent: 7,
              scale: 1.14,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement ?? img, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        // 5. Left to right wipe as it enters
        gsap.utils.toArray<HTMLElement>("[data-fx='wipe']", el).forEach((node, i) => {
          gsap.fromTo(
            node,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.2,
              ease: "expo.inOut",
              delay: (i % 3) * 0.06,
              scrollTrigger: { trigger: node, start: "top 85%", once: true },
            },
          );
        });

        return () => restore.forEach(([b, html]) => (b.innerHTML = html));
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      {children}
    </div>
  );
}
