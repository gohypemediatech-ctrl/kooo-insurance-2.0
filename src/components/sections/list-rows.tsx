"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { gsap, EASE_OUT } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/ui-store";
import { ArrowBox } from "@/components/ui/arrow-box";
import { cn } from "@/lib/utils";

type Row = { title: string; description: string; href?: string; image?: string };

/**
 * Renders two clean layouts depending on the content:
 * - Linked/illustrated items (e.g. categories, industry cover options): a single crisp
 *   white editorial list card with uniform left thumbnails/icon tiles and dividers.
 * - Pure informational items (e.g. activities & risks): a scannable 2–3 column card grid.
 */
export function ListRows({ items }: { items: Row[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const hasRichRows = items.some((i) => i.image || i.href);
  const hasImages = items.some((i) => i.image);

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
              { y: 14, opacity: 0.25 },
              { y: 0, opacity: 1, duration: 0.5, ease: EASE_OUT, clearProps: "transform,opacity" },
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

  // Informational grids (e.g. Common activities and risks): 2-3 column cards for effortless scanning.
  if (!hasRichRows) {
    return (
      <div ref={ref} className="relative">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li
              key={item.title}
              data-row
              className="flex flex-col justify-between gap-3 rounded-2xl border border-navy/10 bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-navy/25 hover:shadow-[0_12px_28px_-20px_rgba(10,31,68,0.22)] md:p-6"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-9 shrink-0 items-center justify-center rounded-full bg-navy/[0.06] font-button text-xs font-semibold tabular-nums text-navy">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-xl leading-snug text-navy">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink/75 sm:text-base">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // Linked/illustrated lists: unified white list card with uniform left slot so mixed rows align.
  return (
    <div ref={ref} className="relative">
      <ul className="divide-y divide-navy/10 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_12px_32px_-24px_rgba(10,31,68,0.18)]">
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
                ) : hasImages ? (
                  <span className="flex h-14 w-20 shrink-0 items-center justify-center rounded-xl bg-navy/[0.04] text-navy/45 sm:h-16 sm:w-24 md:h-[4.5rem] md:w-28">
                    <ShieldCheck className="size-6" strokeWidth={1.6} aria-hidden />
                  </span>
                ) : (
                  <span className="inline-flex h-8 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/[0.06] font-button text-xs font-semibold tabular-nums text-navy">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <div className="min-w-0">
                  {hasImages && (
                    <span className="mb-0.5 block font-button text-[11px] font-semibold uppercase tracking-[0.14em] tabular-nums text-navy/45">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  )}
                  <h3 className="font-heading text-lg leading-snug text-navy sm:text-xl md:text-[1.35rem]">{item.title}</h3>
                </div>
              </div>
              <div className="relative flex items-center justify-between gap-5">
                <p className="max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:text-base">{item.description}</p>
                {item.href && <ArrowBox className="hidden shrink-0 md:inline-flex" />}
              </div>
            </>
          );
          const rowClass = cn(
            "group relative grid gap-3 px-4 py-4 outline-none transition-colors duration-200 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:items-center md:gap-8 md:px-6 md:py-5",
            item.href && "hover:bg-navy/[0.025] focus-visible:bg-navy/[0.04]",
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
