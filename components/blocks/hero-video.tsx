"use client";

import { useEffect, useRef } from "react";

/**
 * Full bleed background loop that always autoplays: muted, inline, looping,
 * with no on screen control. React does not write the muted attribute into
 * the server HTML, and iOS Safari refuses to autoplay without it, so it is
 * set by hand before play() is called. The loop pauses only while off screen.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string; controlClassName?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    const play = () => v.play().catch(() => {});
    play();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden
    />
  );
}
