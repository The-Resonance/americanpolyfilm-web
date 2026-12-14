"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

/* A framed picture that crossfades when its source changes. */
export function SwapImage({ src, alt, className, sizes = "50vw" }: { src: string; alt: string; className?: string; sizes?: string }) {
  return (
    <span className={cn("relative block overflow-hidden bg-ink", className)}>
      <AnimatePresence initial={false}>
        <motion.span key={src} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
          <Image data-keep-img src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
