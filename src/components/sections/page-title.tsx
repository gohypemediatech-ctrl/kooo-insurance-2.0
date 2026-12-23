"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, scrambleIn } from "@/lib/gsap";
import { prefersReducedMotion, useUi } from "@/lib/ui-store";
import { SplitReveal } from "@/components/motion/split-reveal";
import { SpinBadge } from "@/components/motion/spin-badge";
import { cn } from "@/lib/utils";

type PageTitleProps = {
  /** Two halves: the first ends up on the left edge, the second on the right. */
  words: [string, string];
  intro?: string;
  /** Full heading text for search engines and screen readers, when it differs from the two halves. */
  heading?: string;
  /** Banner photo shown under the title. It wipes in after the title, then widens and drifts as you scroll. */
  image?: string;
  /** Short labels laid over the banner's lower edge. */
  tags?: string[];
};

// Font size scales fluidly with title length so both halves stay on one line on mobile and laptop.
function sizeFor(length: number) {
  if (length <= 14) return "text-[clamp(1.85rem,8.2vw,7.5rem)]";
  if (length <= 20) return "text-[clamp(1.5rem,6.8vw,6.25rem)]";
  if (length <= 26) return "text-[clamp(1.25rem,5.4vw,5.25rem)]";
  return "text-[clamp(1.1rem,4.6vw,4.5rem)]";
}

/**
 * Inner-page title: the words rise and decode from dots together as a normal
 * left-aligned heading. With an image, a banner then wipes up beneath it and
 * opens to full width on scroll.
 */
export function PageTitle({ words, intro, heading, image, tags }: PageTitleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const ready = useUi((s) => s.ready);

  const w0 = words[0];
  const w1 = words[1];

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (image) {
        const frame = el.querySelector("[data-hero-frame]");
        const move = el.querySelector("[data-hero-move]");
        if (frame) {
          gsap.fromTo(frame, { scale: 0.94 }, { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top 75%", end: "top 10%", scrub: 0.8 } });
        }
        if (move && frame) {
          gsap.fromTo(move, { yPercent: -8 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.8 } });
        }
      }
    }, el);

    return () => ctx.revert();
  }, [image]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !ready || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const inners = Array.from(el.querySelectorAll<HTMLElement>("[data-part-inner]"));
      inners.forEach((inner) => (inner.style.width = `${inner.offsetWidth}px`)); // steady while decoding

      const tl = gsap.timeline({ delay: 0.05 });
      [w0, w1].forEach((word, i) => {
        const inner = inners[i];
        if (inner) {
          tl.fromTo(inner, { yPercent: 105 }, { yPercent: 0, duration: 0.7, ease: "power4.out" }, i * 0.2).add(scrambleIn(inner, word, 0.8), i * 0.2);
        }
      });
      tl.call(() => gsap.set(inners, { clearProps: "width" }));

      if (image) {
        const clip = el.querySelector("[data-hero-clip]");
        const zoom = el.querySelector("[data-hero-zoom]");
        const badge = el.querySelector("[data-hero-badge]");
        const tagEls = el.querySelectorAll("[data-hero-tag]");
        if (clip) tl.fromTo(clip, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath" }, 0.35);
        if (zoom) tl.fromTo(zoom, { scale: 1.3 }, { scale: 1, duration: 1.9, ease: "expo.out" }, 0.5);
        if (badge) tl.fromTo(badge, { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 1.1, ease: "back.out(1.6)" }, 1.1);
        if (tagEls.length) tl.fromTo(tagEls, { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" }, 1.2);
      }
    }, el);

    return () => ctx.revert();
  }, [ready, image, w0, w1]);

  const part = (i: number) => (
    <span data-part className="block shrink-0">
      <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
        {/* React does not manage this text node; the scramble effect rewrites it. */}
        <span data-part-inner className="inline-block whitespace-nowrap" dangerouslySetInnerHTML={{ __html: words[i] }} />
      </span>
    </span>
  );

  return (
    <div ref={ref}>
      <section
        className={cn(
          "relative mx-auto flex max-w-[90rem] flex-col justify-between px-6 pt-36 md:px-8 md:pt-40",
          image ? "gap-5 pb-8 md:gap-7 md:pb-10" : "min-h-[64svh] gap-10 pb-12",
        )}
      >
        <h1 className={cn("flex flex-nowrap items-baseline gap-x-[0.26em] whitespace-nowrap font-heading leading-[1.02] text-navy", sizeFor(words.join(" ").length))}>
          <span className="sr-only">{heading ?? words.join(" ")}</span>
          <span aria-hidden className="contents">
            {part(0)}
            {part(1)}
          </span>
        </h1>
        <div className="flex items-end justify-between gap-8">
          {intro && (
            <SplitReveal trigger="ready" delay={0.9} className="max-w-4xl flex-1 text-base leading-relaxed text-ink/80 sm:text-lg md:text-xl">
              {intro}
            </SplitReveal>
          )}
          <span aria-hidden className="ml-auto hidden size-2 shrink-0 rounded-full bg-navy/40 sm:block" />
        </div>
      </section>

      {image && (
        <section className="relative z-10 mx-auto max-w-[96rem] px-3 sm:px-5 md:px-6">
          <div data-hero-frame className="relative origin-top will-change-transform">
            <div data-hero-clip className="relative h-[46svh] min-h-[260px] overflow-hidden rounded-2xl bg-navy md:h-[72svh] md:rounded-3xl">
              <div data-hero-move className="absolute -inset-y-[12%] inset-x-0 will-change-transform">
                <div data-hero-zoom className="absolute inset-0 will-change-transform">
                  <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
                </div>
              </div>
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/15 to-transparent" />
              {tags && tags.length > 0 && (
                <ul className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-4 sm:p-5 md:p-8">
                  {tags.map((tag) => (
                    <li key={tag} className="overflow-hidden">
                      <span data-hero-tag className="inline-block rounded-full bg-white/15 px-3.5 py-1.5 font-button text-xs text-white ring-1 ring-white/30 backdrop-blur-md sm:px-4 sm:text-sm md:text-base">
                        {tag}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div data-hero-badge className="absolute right-4 top-4 z-10 md:-top-18 md:right-10">
              <SpinBadge className="size-22 md:size-36" />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
