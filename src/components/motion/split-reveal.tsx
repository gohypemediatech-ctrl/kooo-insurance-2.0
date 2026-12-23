"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText, EASE_OUT } from "@/lib/gsap";
import { prefersReducedMotion, useUi } from "@/lib/ui-store";

type Tag = "p" | "h1" | "h2" | "h3" | "span" | "div";

type SplitRevealProps = {
  children: React.ReactNode;
  as?: Tag;
  id?: string;
  className?: string;
  /** "scroll" waits for the text to enter the viewport; "ready" plays when the page is uncovered. */
  trigger?: "scroll" | "ready";
  delay?: number;
  stagger?: number;
};

// Text that rises into view line by line from behind a mask.
export function SplitReveal({
  children,
  as: Tag = "p",
  id,
  className,
  trigger = "scroll",
  delay = 0,
  stagger = 0.09,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const ready = useUi((s) => s.ready);

  useEffect(() => {
    const el = ref.current;
    if (!el || (trigger === "ready" && !ready) || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    if (rect.height === 0) return;

    let split: SplitText | undefined;
    let io: IntersectionObserver | undefined;
    const ctx = gsap.context(() => {}, el);

    const animate = () => {
      ctx.add(() => {
        split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 100,
              duration: 0.9,
              delay,
              stagger,
              ease: EASE_OUT,
            }),
        });
      });
    };

    if (trigger === "ready" || rect.top < window.innerHeight * 0.95) {
      animate();
    } else {
      let played = false;
      io = new IntersectionObserver(
        (entries) => {
          if (played || !entries.some((entry) => entry.isIntersecting)) return;
          played = true;
          io?.disconnect();
          animate();
        },
        { rootMargin: "0px 0px -4% 0px", threshold: 0.01 },
      );
      io.observe(el);
    }

    return () => {
      io?.disconnect();
      split?.revert();
      ctx.revert();
    };
  }, [ready, trigger, delay, stagger]);

  return (
    // Hidden until the reveal starts so lines never flash in place first.
    <Tag
      ref={ref as React.Ref<never>}
      id={id}
      className={className}
      style={trigger === "ready" && !ready ? { visibility: "hidden" } : undefined}
    >
      {children}
    </Tag>
  );
}
