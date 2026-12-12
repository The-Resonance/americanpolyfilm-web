"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Full bleed background loop. Muted and inline so it autoplays, with no
 * on screen control. It stops while off screen; reduced motion shows the
 * poster only.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string; controlClassName?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      src={reduce ? undefined : src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={!reduce}
      preload="auto"
      aria-hidden
    />
  );
}
