"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HomeV2Reveal({
  children,
  delay = 0,
  className,
  y = 24,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [inViewportOnMount, setInViewportOnMount] = useState(false);
  const inView = useInView(ref, {
    once: true,
    margin: "-80px 0px 0px 0px",
    amount: 0.01,
  });

  useLayoutEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const { top, bottom } = el.getBoundingClientRect();
    if (top < window.innerHeight && bottom > 0) {
      setInViewportOnMount(true);
    }
  }, [reduce]);

  const visible = reduce || inView || inViewportOnMount;

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={reduce || visible ? false : { opacity: 0, y }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}