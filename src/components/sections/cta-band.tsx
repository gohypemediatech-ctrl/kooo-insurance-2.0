"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/ui-store";
import { CtaLink } from "@/components/ui/cta-link";
import { SplitReveal } from "@/components/motion/split-reveal";
import { cn } from "@/lib/utils";

type CtaBandProps = {
  title: string;
  text: string;
  label?: string;
  /** Where the button goes; defaults to the contact page. */
  href?: string;
  image?: string;
  /** Optional panel (e.g. a short form) shown on a white card beside the text. */
  aside?: React.ReactNode;
};

// Framed navy call to action that grows to full width as it scrolls in.
export function CtaBand({ title, text, label = "Let’s Talk Insurance", href = "/contact", image = "/images/photos/pexels-327540.jpg", aside }: CtaBandProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const frame = el.querySelector("[data-cta-frame]");
    const img = el.querySelector("[data-cta-img]");

    const ctx = gsap.context(() => {
      if (frame) {
        gsap.fromTo(
          frame,
          { scale: 0.94 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 20%", scrub: 0.8 } },
        );
      }
      if (img) {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } },
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative z-10 bg-cloud px-3 py-12 sm:px-5 sm:py-16 md:px-6 md:py-24">
      <div
        data-cta-frame
        className="on-dark relative mx-auto max-w-[96rem] overflow-hidden rounded-2xl bg-navy shadow-[0_28px_70px_-32px_rgba(6,20,46,0.55)] will-change-transform md:rounded-3xl"
      >
        <div data-cta-img className="absolute -inset-y-[12%] inset-x-0">
          <Image src={image} alt="" fill sizes="100vw" className="object-cover opacity-45" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-navy/95 via-navy/85 to-navy/55" />

        <div
          className={cn(
            "relative mx-auto px-6 py-10 sm:px-10 sm:py-12 md:px-12 md:py-14",
            aside
              ? "grid items-center gap-10 lg:grid-cols-[0.95fr_minmax(0,38rem)] lg:gap-12 xl:gap-16"
              : "flex min-h-[26rem] flex-col items-start justify-center md:min-h-[30rem]",
          )}
        >
          <div className={cn(aside ? "max-w-2xl" : "max-w-3xl")}>
            <SplitReveal
              as="h2"
              className="text-[clamp(2rem,3.6vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-balance text-white"
            >
              {title}
            </SplitReveal>
            <SplitReveal className="mt-5 max-w-[54ch] text-base leading-relaxed text-white/80 sm:text-lg">
              {text}
            </SplitReveal>
            <CtaLink href={href} variant="mint" className="mt-8">
              {label}
            </CtaLink>
          </div>

          {aside && (
            <div className="relative rounded-2xl bg-white p-5 text-navy shadow-[0_24px_60px_-24px_rgba(6,20,46,0.6)] [--heading-color:var(--color-navy)] sm:p-7">
              {aside}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
