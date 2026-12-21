"use client";

import { useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ImageReveal } from "@/components/motion/image-reveal";
import { CtaLink } from "@/components/ui/cta-link";
import { cn } from "@/lib/utils";

type WhyChooseProps = {
  title: string;
  /** Accent closing words of the heading. */
  accent?: string;
  intro?: string;
  items: { title: string; text: string; image: string }[];
  /** Closing summary and call-to-action details. */
  feature: { title: string; text: string };
};

const labels = ["Personal Care", "Plain English", "Local Advice", "Broad Panel"];

// Phones: a swipeable row with the next card peeking in. From 640px: grid.
const slide = "w-[82%] shrink-0 snap-start sm:w-auto";
const photoSizes =
  "(min-width: 1504px) 340px, (min-width: 1024px) calc((100vw - 8rem) / 4), (min-width: 640px) calc((100vw - 5rem) / 2), 82vw";

/**
 * Slim 4-card editorial band inspired by a structured partner-card layout:
 * split header, 4 vertical photo cards with one highlighted in Kooo navy,
 * and a compact promise pill strip with the CTA button.
 */
export function WhyChoose({ title, accent, intro, items, feature }: WhyChooseProps) {
  const [active, setActive] = useState(1);

  return (
    <section aria-labelledby="why-choose-heading" className="relative z-10 overflow-x-clip bg-cream px-5 py-12 sm:px-6 md:px-8 md:py-20">
      <div className="mx-auto max-w-[90rem]">
        {/* Editorial split header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-2xl">
            <h2
              id="why-choose-heading"
              className="text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.03] tracking-[-0.02em] text-navy"
            >
              {title}
              {accent ? (
                <>
                  {" "}
                  <span>{accent}</span>
                </>
              ) : null}
            </h2>
          </div>

          <p className="max-w-[38ch] text-sm leading-relaxed text-muted-foreground md:pb-1 md:text-base">
            {intro ?? feature.text}
          </p>
        </div>

        {/* 4-card horizontal row */}
        <div
          className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 items-stretch gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-11 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, index) => {
            const isActive = index === active;
            const label = labels[index] ?? `Reason ${index + 1}`;
            const num = String(index + 1).padStart(2, "0");

            return (
              <div key={item.title} className={cn("relative flex flex-col self-stretch", slide)}>
                <article
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setActive(index);
                  }}
                  onClick={() => setActive(index)}
                  className={cn(
                    "group relative flex flex-1 cursor-pointer flex-col overflow-hidden border transition-[background-color,border-color,box-shadow] duration-300 ease-out",
                    isActive
                      ? "on-dark border-navy bg-navy text-white shadow-[0_20px_48px_-24px_rgba(10,31,68,0.55)]"
                      : "border-navy/10 bg-white text-ink hover:border-navy/25 hover:shadow-[0_14px_32px_-24px_rgba(10,31,68,0.28)]",
                  )}
                >
                {/* Top photo with corner badge */}
                <div className="relative shrink-0 overflow-hidden">
                  <ImageReveal src={item.image} sizes={photoSizes} className="aspect-[4/3] w-full" />
                  <span
                    className={cn(
                      "absolute top-3 left-3 rounded-full px-2.5 py-1 font-button text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums backdrop-blur-sm transition-colors duration-300",
                      isActive ? "bg-white text-navy" : "bg-white/90 text-navy",
                    )}
                  >
                    {num}
                  </span>

                  {/* Circular emblem on the highlighted card */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full border border-white/80 bg-navy/90 text-white shadow-sm backdrop-blur-sm transition-[opacity,transform] duration-300",
                      isActive ? "scale-100 opacity-100" : "scale-75 opacity-0",
                    )}
                  >
                    <ShieldCheck className="size-4" strokeWidth={1.75} />
                  </span>
                </div>

                {/* Card body */}
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p
                    className={cn(
                      "font-button text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
                      isActive ? "text-white/70" : "text-navy/55",
                    )}
                  >
                    {label}
                  </p>
                  <h3
                    className={cn(
                      "mt-1.5 text-[clamp(1.25rem,1.6vw,1.5rem)] leading-snug transition-colors duration-300",
                      isActive ? "text-white" : "text-navy",
                    )}
                  >
                    {item.title}
                  </h3>

                  <div
                    aria-hidden
                    className={cn(
                      "my-4 h-px w-full transition-colors duration-300",
                      isActive ? "bg-white/15" : "bg-navy/10",
                    )}
                  />

                  <p
                    className={cn(
                      "text-sm leading-relaxed transition-colors duration-300",
                      isActive ? "text-white/85" : "text-muted-foreground",
                    )}
                  >
                    {item.text}
                  </p>
                </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Compact bottom row: swipe hint + CTA on mobile, CTA right-aligned on desktop */}
        <div className="mt-6 flex items-center justify-between gap-4 sm:mt-10 sm:justify-end sm:pt-2">
          <p aria-hidden className="flex items-center gap-2 font-button text-sm text-navy/60 sm:hidden">
            Swipe to see more <ArrowRight className="size-4" />
          </p>
          <CtaLink href="/contact" className="h-11 w-fit shrink-0 px-6 text-sm">
            Let&apos;s Talk
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
