"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * An accordion row that opens softly: the panel grows to its height and the
 * content fades up a few pixels behind it, then closes the same way, faster.
 * The trigger is a real button with aria-expanded, and reduced motion gets
 * an instant toggle.
 */
export function Disclosure({
  summary,
  children,
  defaultOpen = false,
  className,
  buttonClassName,
  open: openProp,
  onOpenChange,
}: {
  summary: (open: boolean) => React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  buttonClassName?: string;
  /** Pass open and onOpenChange to control it from a parent, so only one row is open at a time. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [inner, setInner] = useState(defaultOpen);
  const open = openProp ?? inner;
  const toggle = () => {
    if (onOpenChange) onOpenChange(!open);
    else setInner((o) => !o);
  };
  const reduce = useReducedMotion();
  const id = useId();
  return (
    <div className={className} data-open={open}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={toggle} className={buttonClassName}>
        {summary(open)}
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={id}
            key="panel"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1, transition: { height: { duration: 0.42, ease }, opacity: { duration: 0.3, delay: 0.06 } } }}
            exit={reduce ? { height: 0, opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0, transition: { height: { duration: 0.3, ease }, opacity: { duration: 0.15 } } }}
            className="overflow-hidden"
          >
            <motion.div initial={reduce ? false : { y: 8 }} animate={{ y: 0, transition: { duration: 0.42, ease } }}>
              {children}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
