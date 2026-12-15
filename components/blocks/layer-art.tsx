"use client";

import { useEffect, useRef } from "react";

/*
 * One layer illustration: the still drawing, and its short animated loop on top
 * once it can play (muted, inline, no controls, so it runs on iPhone). If the
 * loop can't play the still stays. Illustrations, so they stay in the wireframes.
 */
export function LayerArt({ name, alt, still }: { name: string; alt: string; still?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.setAttribute("muted", "");
    v.play().catch(() => {});
  }, []);
  const base = `/illustrations/layers/${name}`;
  return (
    <span className="relative block aspect-[4/3] w-full overflow-hidden bg-[#0b0c0f]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-keep-img src={`${base}.webp`} alt={alt} className="absolute inset-0 size-full object-cover" />
      {still ? null : (
      <video
        ref={ref}
        data-keep-img
        src={`${base}.mp4`}
        poster={`${base}.webp`}
        className="absolute inset-0 size-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
      )}
    </span>
  );
}
