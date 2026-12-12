"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A short plant loop that always autoplays: muted, inline, looping, with no
 * on screen control. The muted attribute is set by hand because iOS Safari
 * refuses to autoplay without it. The loop pauses only while off screen.
 */
export function LoopVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    const play = () => v.play().catch(() => undefined);
    play();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : v.pause()), { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className={cn("relative overflow-hidden bg-ink", className)}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline autoPlay preload="auto" aria-label={label} className="absolute inset-0 size-full object-cover" />
    </div>
  );
}
