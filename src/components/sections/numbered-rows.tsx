"use client";

import { useRef } from "react";
import { gsap, useGSAP, EASE_OUT } from "@/lib/gsap";
import { SplitReveal } from "@/components/motion/split-reveal";

type NumberedRowsProps = {
  title: string;
  intro?: string;
  items: { title?: string; text: string }[];
};

/**
 * Readable numbered option cards beside a sticky heading column.
 * Designed so every item stays at full contrast and is easy to scan.
 */
export function NumberedRows({ title, intro, items }: NumberedRowsProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, i) => {
          gsap.from(row, {
            y: 22,
            opacity: 0,
            duration: 0.7,
            delay: Math.min(i * 0.05, 0.25),
            ease: EASE_OUT,
            scrollTrigger: { trigger: row, start: "top 92%", once: true },
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative z-10 bg-cloud px-6 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-[90rem] gap-10 lg:grid-cols-[0.85fr_1.45fr] lg:gap-14">
        <div className="lg:sticky lg:top-[16svh] lg:self-start">
          <SplitReveal as="h2" className="text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.06]">
            {title}
          </SplitReveal>
          {intro && (
            <SplitReveal className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
              {intro}
            </SplitReveal>
          )}
        </div>

        <ol className="space-y-3.5">
          {items.map((item, i) => (
            <li
              key={item.title ?? item.text}
              data-row
              className="group relative flex flex-col gap-3 rounded-2xl border border-navy/10 bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-navy/25 hover:shadow-[0_14px_34px_-22px_rgba(10,31,68,0.28)] sm:flex-row sm:items-start sm:gap-5 md:p-6"
            >
              <span className="inline-flex h-9 w-11 shrink-0 items-center justify-center rounded-xl bg-navy/[0.06] font-button text-sm font-semibold tabular-nums text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.title ? (
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-xl leading-snug text-navy md:text-[1.4rem]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75 md:text-base">
                    {item.text}
                  </p>
                </div>
              ) : (
                <p className="self-center text-base leading-relaxed text-ink/85 md:text-lg">
                  {item.text}
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
