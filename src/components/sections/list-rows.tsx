"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/ui-store";
import { ArrowBox } from "@/components/ui/arrow-box";
import { cn } from "@/lib/utils";

type Row = { title: string; description: string; href?: string; image?: string };

// Scannable service-detail cards: inline thumbnail (when provided) + number badge + title
// on the left, description and arrow on the right. No floating overlays blocking text.
export function ListRows({ items }: { items: Row[] }) {
  const ref = useRef<HTMLDivElement>(null);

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
    <div ref={ref} className="relative">
      <ul className="space-y-3">
        {items.map((item, i) => {
          const body = (
            <>
              <div className="relative flex items-center gap-3.5 md:gap-4">
                {item.image ? (
                  <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-navy/5 sm:h-16 sm:w-24 md:h-[4.5rem] md:w-28">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 112px, 96px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </span>
                ) : (
                  <span className="inline-flex h-8 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/[0.06] font-button text-xs font-semibold tabular-nums text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <div className="min-w-0">
                  {item.image && (
                    <span className="mb-1 block font-button text-[11px] font-semibold uppercase tracking-[0.14em] tabular-nums text-navy/45">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  )}
                  <h3 className="font-heading text-lg leading-snug text-navy sm:text-xl md:text-[1.4rem]">{item.title}</h3>
                </div>
              </div>
              <div className="relative flex items-center justify-between gap-5 pl-0">
                <p className="max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:text-base">{item.description}</p>
                {item.href && <ArrowBox className="hidden shrink-0 md:inline-flex" />}
              </div>
            </>
          );
          const rowClass = cn(
            "group relative grid gap-3 rounded-2xl border border-navy/10 bg-white px-4 py-4 outline-none transition-[border-color,box-shadow,background-color] duration-300 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:items-center md:gap-8 md:px-6 md:py-5",
            item.href
              ? "hover:border-navy/30 hover:shadow-[0_14px_34px_-22px_rgba(10,31,68,0.3)] focus-visible:border-navy focus-visible:ring-2 focus-visible:ring-navy/20"
              : "hover:border-navy/20 hover:shadow-[0_12px_28px_-24px_rgba(10,31,68,0.22)]",
          );
          return (
            <li key={item.title} data-row>
              {item.href ? (
                <Link href={item.href} className={rowClass}>
                  {body}
                </Link>
              ) : (
                <div className={rowClass}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
