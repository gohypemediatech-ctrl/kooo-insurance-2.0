"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/ui-store";
import { cn } from "@/lib/utils";

type ParallaxImageProps = {
  src: string;
  alt?: string;
  sizes: string;
  className?: string;
  /** How far the photo drifts inside its frame while scrolling, in percent. */
  strength?: number;
  /** Navy wash over the photo, for text laid on top. */
  shade?: boolean;
  children?: React.ReactNode;
};

/**
 * Photo that sits cleanly in frame (always visible) and drifts smoothly inside
 * its frame as the page scrolls (parallax). Children are laid over the photo.
 */
export function ParallaxImage({ src, alt = "", sizes, className, strength = 10, shade, children }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const move = el.querySelector("[data-px-move]");
    if (!move) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        move,
        { yPercent: -strength },
        { yPercent: strength, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } },
      );
    }, el);

    return () => ctx.revert();
  }, [strength]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-navy", className)}>
      <div data-px-move className="absolute -inset-y-[14%] inset-x-0 will-change-transform">
        <div data-px-zoom className="absolute inset-0 will-change-transform">
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        </div>
      </div>
      {shade && <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-navy/10" />}
      {children}
    </div>
  );
}
