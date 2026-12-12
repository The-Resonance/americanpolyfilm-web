"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Full bleed background loop. Muted and inline so it autoplays; stops when off
 * screen; reduced motion shows the poster only. A small control lets anyone
 * pause it, since it runs longer than five seconds.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
      setPaused(false);
    } else {
      userPaused.current = true;
      v.pause();
      setPaused(true);
    }
  };

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src={reduce ? undefined : src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay={!reduce}
        preload="metadata"
        aria-hidden
      />
      {!reduce ? (
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-5 right-5 z-10 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-white/70 transition-colors hover:text-white md:bottom-8 md:right-8"
        >
          {paused ? "Play motion" : "Pause motion"}
        </button>
      ) : null}
    </>
  );
}
