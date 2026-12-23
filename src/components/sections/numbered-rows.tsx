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
