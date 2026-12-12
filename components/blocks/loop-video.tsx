"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * A short, muted plant loop. Respects reduced motion (shows the poster only)
 * and always offers a pause control, since motion that can't be stopped fails WCAG 2.2.2.
 */
export function LoopVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduce) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => undefined);
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <div className={cn("relative overflow-hidden bg-ink", className)}>
      <video ref={ref} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} className="absolute inset-0 size-full object-cover" />
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-4 right-4 inline-flex h-10 items-center gap-2 bg-ink/80 px-3 text-[0.8125rem] font-medium text-ink-foreground backdrop-blur transition-colors hover:bg-ink"
        aria-label={playing ? "Pause video" : "Play video"}
      >
        {playing ? <Pause aria-hidden className="size-3.5" /> : <Play aria-hidden className="size-3.5" />}
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
