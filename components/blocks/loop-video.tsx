"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * A short, muted plant loop that autoplays with no on screen control. It
 * stops while off screen; reduced motion shows the poster only.
 */
export function LoopVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduce) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <div className={cn("relative overflow-hidden bg-ink", className)}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline autoPlay={!reduce} preload="metadata" aria-label={label} className="absolute inset-0 size-full object-cover" />
    </div>
  );
}
