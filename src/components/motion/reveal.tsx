"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/ui-store";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Animate each direct child in sequence instead of the wrapper as one block. */
  stagger?: number;
  y?: number;
  delay?: number;
};

// Fades content gently into place when it enters view; never leaves elements hidden at opacity 0.
export function Reveal({ children, className, stagger, y = 24, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    // Skip if already in view or hidden inside an offscreen Activity/Suspense shell.
    if (rect.height === 0 || rect.top < window.innerHeight * 0.96) return;

    const targets = stagger ? Array.from(el.children) : [el];
    if (!targets.length) return;

    let played = false;
    const ctx = gsap.context(() => {}, el);

    const io = new IntersectionObserver(
      (entries) => {
        if (played || !entries.some((entry) => entry.isIntersecting)) return;
        played = true;
        io.disconnect();
        ctx.add(() => {
          gsap.fromTo(
            targets,
            { y, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              delay,
              ease: "power3.out",
              stagger,
              clearProps: "transform,opacity",
            },
          );
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.01 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, [stagger, y, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
