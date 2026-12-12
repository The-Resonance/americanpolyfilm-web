"use client";

import { Pause, Play } from "lucide-react";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Full bleed background loop. Muted and inline so it autoplays; stops when off
 * screen; reduced motion shows the poster only. A small control lets anyone
 * pause it, since it runs longer than five seconds.
 */
export function HeroVideo({ src, poster, controlClassName = "bottom-5 right-5 md:bottom-8 md:right-8" }: { src: string; poster: string; controlClassName?: string }) {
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
          aria-label={paused ? "Play background video" : "Pause background video"}
          aria-pressed={paused}
          className={`absolute z-10 grid size-8 place-items-center text-white/50 ring-1 ring-white/20 transition-[color,box-shadow] hover:text-white hover:ring-white/50 focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-film ${controlClassName}`}
        >
          {paused ? <Play aria-hidden className="size-3 translate-x-px fill-current" strokeWidth={0} /> : <Pause aria-hidden className="size-3 fill-current" strokeWidth={0} />}
        </button>
      ) : null}
    </>
  );
}
