"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/ui-store";
import { SplitReveal } from "@/components/motion/split-reveal";
import { RotatingLink } from "@/components/sections/rotating-link";
import { RollText } from "@/components/motion/roll-text";

type ImageBandProps = {
  image: string;
  title?: string;
  text?: string;
  link?: { label: string; href: string };
  rotating?: { prefix: string; items: { label: string; href: string }[] };
};

// Full-bleed photograph that zooms out as it scrolls through, with copy over its lower edge.
export function ImageBand({ image, title, text, link, rotating }: ImageBandProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const img = el.querySelector("[data-band-img]");
    if (!img) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.3, yPercent: -6 },
        { scale: 1, yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="on-dark relative z-10 min-h-[26rem] overflow-hidden bg-navy sm:min-h-[30rem] md:h-[62svh] md:min-h-[32rem]">
      <div data-band-img className="absolute inset-0 will-change-transform">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/55 to-navy/20" />
      {/* Extra shade behind the mid-height rotating line so it reads over bright photos. */}
      {rotating && <div className="absolute inset-0 bg-navy/45" />}

      {rotating && (
        <div className="absolute inset-x-6 top-1/2 mx-auto max-w-[90rem] -translate-y-1/2 md:inset-x-8">
          <RotatingLink prefix={rotating.prefix} items={rotating.items} />
        </div>
      )}

      {(title || text || link) && (
        <div className="relative mx-auto flex min-h-[26rem] max-w-[90rem] flex-col justify-end gap-6 px-6 py-10 sm:min-h-[30rem] md:h-full md:flex-row md:items-end md:justify-between md:px-8 md:py-14">
          <div>
            {title && (
              <SplitReveal as="h2" className="max-w-3xl text-[clamp(1.85rem,3.6vw,3.25rem)] leading-[1.08]">
                {title}
              </SplitReveal>
            )}
            {text && <SplitReveal className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{text}</SplitReveal>}
          </div>
          {link && (
            <Link
              href={link.href}
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-button text-sm font-medium text-navy transition-colors hover:bg-cloud sm:text-base"
            >
              <RollText text={link.label} />
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
