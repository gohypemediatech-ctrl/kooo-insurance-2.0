"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/ui-store";
import { cn } from "@/lib/utils";

type ImageRevealProps = {
  src: string;
  alt?: string;
  sizes: string;
  className?: string;
};

// Photo that settles gently from a slight zoom when entering view; zooms a touch on group hover.
export function ImageReveal({ src, alt = "", sizes, className }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const img = el.querySelector("img");
    if (!img) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) return;

    let played = false;
    const ctx = gsap.context(() => {
      gsap.set(img, { scale: 1.15 });
    }, el);

    const io = new IntersectionObserver(
      (entries) => {
        if (played || !entries.some((entry) => entry.isIntersecting)) return;
        played = true;
        io.disconnect();
        ctx.add(() => {
          gsap.to(img, { scale: 1, duration: 1.2, ease: "expo.out", clearProps: "transform" });
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.01 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-navy/10", className)}>
      <div className="absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}
