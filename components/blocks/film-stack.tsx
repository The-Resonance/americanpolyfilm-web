"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ApiMark } from "@/components/site/logo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const layers = [
  { key: "face", label: "Face fabric", line: "What your customer sees and touches." },
  { key: "film", label: "APi TPU film, 1 to 40 mil", line: "The layer that does the work: it seals, stretches and holds." },
  { key: "back", label: "Backer", line: "Bonded on your line, by heat or adhesive." },
] as const;

/**
 * The film nobody sees, explained the way GORE-TEX explains its membrane: an
 * exploded stack. Three isometric planes sit together, then separate as the
 * section scrolls, and each layer gets its label. CSS 3D plus GSAP, no WebGL.
 * With reduced motion the stack is shown already apart, nothing moves.
 */
export function FilmStack() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const build = (pinned: boolean) => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: pinned
            ? { trigger: root.current, start: "top top", end: "+=140%", scrub: 0.6, pin: q("[data-pin]")[0] }
            : { trigger: q("[data-stage]")[0], start: "top 85%", end: "bottom 35%", scrub: 0.6 },
        });
        tl.fromTo(q("[data-layer=face]"), { z: 0 }, { z: 150 }, 0)
          .fromTo(q("[data-layer=back]"), { z: 0 }, { z: -150 }, 0)
          .fromTo(q("[data-tag]"), { opacity: 0.25, x: -8 }, { opacity: 1, x: 0, stagger: 0.12, duration: 0.4 }, 0.35)
          .fromTo(q("[data-drop]"), { opacity: 0 }, { opacity: 1, stagger: 0.02, duration: 0.2 }, 0.1);
      };
      // Desktop pins the stage; phones scrub in place, since the section is taller than the screen
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => build(true));
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => build(false));
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="stack-heading" className="on-ink relative overflow-x-clip bg-ink text-white">
      <div data-pin className="shell grid min-h-[100svh] content-center gap-12 py-24 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-8 lg:gap-y-12">
          <h2 id="stack-heading" className="display lg:col-span-5 lg:row-start-1 lg:self-end text-balance text-[length:var(--fs-h2)] leading-[1.04]">
            The layer nobody sees. <span className="text-white/45">It does the job the fabric can&apos;t.</span>
          </h2>
        {/* The stack */}
        <div data-stage className="relative max-lg:overflow-hidden lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1" aria-hidden>
          <div className="mx-auto aspect-square w-full max-w-[640px] [perspective:1800px]">
            <div className="relative h-full w-full [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-36deg)_scale(0.86)]">
              {/* Backer: dark knit */}
              <div
                data-layer="back"
                className="absolute inset-[14%] [transform:translateZ(-150px)] motion-safe:[transform:translateZ(0)] bg-[#0b1c33] shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 7px), repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 7px)",
                }}
              />
              {/* The film: translucent, with the mark printed small in a corner */}
              <div
                data-layer="film"
                className="absolute inset-[14%] overflow-hidden shadow-[0_0_0_1px_rgba(220,236,246,0.55),0_0_60px_rgba(99,196,244,0.25)]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(220,236,246,0.42) 0%, rgba(99,196,244,0.28) 38%, rgba(0,119,255,0.22) 70%, rgba(220,236,246,0.36) 100%)",
                }}
              >
                <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.45)_45%,transparent_58%)]" />
                <ApiMark className="absolute bottom-[8%] left-[8%] w-[18%] text-white/70" />
              </div>
              {/* Face fabric: light weave with beading water */}
              <div
                data-layer="face"
                className="absolute inset-[14%] [transform:translateZ(150px)] motion-safe:[transform:translateZ(0)] bg-[#c9d6e2] shadow-[0_0_0_1px_rgba(255,255,255,0.35)]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, rgba(2,14,29,0.07) 0 2px, transparent 2px 6px), repeating-linear-gradient(-45deg, rgba(2,14,29,0.07) 0 2px, transparent 2px 6px)",
                }}
              >
                {[
                  [18, 22, 7], [34, 58, 5], [52, 30, 8], [66, 64, 6], [78, 24, 4], [24, 78, 6], [58, 82, 5], [84, 46, 7], [42, 44, 4],
                ].map(([x, y, s], i) => (
                  <span
                    key={i}
                    data-drop
                    className="absolute rounded-full"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      width: `${s}%`,
                      height: `${s}%`,
                      background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.95), rgba(220,236,246,0.5) 35%, rgba(99,196,244,0.35) 70%, rgba(2,14,29,0.25))",
                      boxShadow: "2px 3px 4px rgba(2,14,29,0.25)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <ol className="border-t border-white/15 lg:col-span-5 lg:row-start-2 lg:self-start">
            {layers.map((l, i) => (
              <li key={l.key} data-tag className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-white/15 py-5">
                <span className="num pt-1 font-mono text-[0.75rem] text-white/45">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className={`block text-[length:var(--fs-lead)] leading-snug ${l.key === "film" ? "text-film" : "text-white"}`}>{l.label}</span>
                  <span className="mt-1 block leading-[1.55] text-white/65">{l.line}</span>
                </span>
              </li>
            ))}
          </ol>
      </div>
    </section>
  );
}
