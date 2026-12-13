"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Full bleed background loop that always moves. It tries the muted inline
 * video first. If the browser refuses to play it (iPhone in Low Power Mode,
 * data saver, any autoplay block), it swaps in an animated WebP of the same
 * clip, which browsers keep animating. No controls are ever shown.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string; controlClassName?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [fallback, setFallback] = useState(false);
  const anim = src.replace(/\.mp4$/, ".webp");

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    let swapped = false;
    const swap = () => {
      if (!swapped) {
        swapped = true;
        setFallback(true);
      }
    };
    let check = 0;
    const play = () => {
      v.play().catch(swap);
      // Only judge a video that is on screen: one that is still paused
      // 1.5 s after we asked it to play was blocked by the browser.
      window.clearTimeout(check);
      check = window.setTimeout(() => v.paused && swap(), 1500);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) play();
      else {
        window.clearTimeout(check);
        v.pause();
      }
    });
    io.observe(v);
    return () => {
      io.disconnect();
      window.clearTimeout(check);
    };
  }, []);

  if (fallback) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={anim} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />;
  }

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
