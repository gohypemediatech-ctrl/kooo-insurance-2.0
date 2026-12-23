"use client";

import { useEffect, useRef } from "react";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/ui-store";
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

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const rows = Array.from(el.querySelectorAll<HTMLElement>("[data-row]"));
    if (!rows.length) return;

    const ctx = gsap.context(() => {}, el);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          io.unobserve(target);
          ctx.add(() => {
            gsap.fromTo(
              target,
              { y: 16, opacity: 0.2 },
              { y: 0, opacity: 1, duration: 0.55, ease: EASE_OUT, clearProps: "transform,opacity" },
            );
          });
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.01 },
    );

    rows.forEach((row) => {
      const rect = row.getBoundingClientRect();
      if (rect.height > 0 && rect.top >= window.innerHeight * 0.92) {
        io.observe(row);
      }
    });

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, [items]);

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

        <ol className="divide-y divide-navy/10 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_12px_32px_-24px_rgba(10,31,68,0.18)]">
          {items.map((item, i) => (
            <li
              key={item.title ?? item.text}
              data-row
              className="group relative p-5 transition-colors duration-200 hover:bg-navy/[0.02] md:px-7 md:py-6"
            >
              {item.title ? (
                <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2.5 sm:gap-x-5 sm:gap-y-1.5">
                  <span className="inline-flex h-8 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/[0.06] font-button text-xs font-semibold tabular-nums text-navy">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-xl leading-snug text-navy md:text-[1.35rem]">
                    {item.title}
                  </h3>
                  <p className="col-span-2 text-[15px] leading-relaxed text-ink/75 sm:col-span-1 sm:col-start-2 sm:text-base">
                    {item.text}
                  </p>
                </div>
              ) : (
                <div className="flex items-start gap-3.5 sm:gap-5">
                  <span className="inline-flex h-8 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/[0.06] font-button text-xs font-semibold tabular-nums text-navy">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="self-center text-base leading-relaxed text-ink/85 sm:text-lg">
                    {item.text}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
