"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/* One index that steps through n items, shared by a word and its picture so they change together. */
export function useCycle(n: number, ms = 2600) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => window.clearInterval(t);
  }, [n, ms, reduce]);
  return [i, setI] as const;
}
