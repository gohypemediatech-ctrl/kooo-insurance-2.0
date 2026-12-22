"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP, EASE_OUT } from "@/lib/gsap";
import { ArrowBox } from "@/components/ui/arrow-box";
import { cn } from "@/lib/utils";

type Row = { title: string; description: string; href?: string; image?: string };

// Scannable service-detail cards: numbered badge + title on the left, description on the right.
// Rows with photos show a preview that follows the cursor on desktop, and a rounded thumbnail on mobile.
export function ListRows({ items }: { items: Row[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const hasImages = items.some((i) => i.image);

  useGSAP(
    () => {
      if (preview.current) gsap.set(preview.current, { xPercent: -50, yPercent: -50, scale: 0.6 });
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, i) => {
          gsap.from(row, {
            y: 20,
            opacity: 0,
            duration: 0.65,
            delay: Math.min(i * 0.04, 0.2),
            ease: EASE_OUT,
            scrollTrigger: { trigger: row, start: "top 92%", once: true },
          });
        });
      });
    },
    { scope: ref },
  );

  // The preview eases towards the cursor rather than snapping to it.
  const move = (e: React.PointerEvent) => {
    if (!hasImages || e.pointerType !== "mouse" || !preview.current || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    gsap.to(preview.current, { x: e.clientX - box.left, y: e.clientY - box.top, duration: 0.6, ease: "power3.out", overwrite: "auto" });
  };
  const show = (i: number | null) => {
    setActive(i);
    if (!preview.current) return;
    gsap.to(preview.current, { scale: i === null ? 0.6 : 1, opacity: i === null ? 0 : 1, duration: 0.5, ease: "power3.out" });
  };

  return (
    <div ref={ref} className="relative" onPointerMove={move} onPointerLeave={() => show(null)}>
      <ul className="space-y-3">
        {items.map((item, i) => {
          const body = (
            <>
              <div className="relative flex items-center gap-3.5 md:items-start">
                <span className="inline-flex h-8 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/[0.06] font-button text-xs font-semibold tabular-nums text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white md:mt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-xl leading-snug text-navy md:text-[1.45rem]">{item.title}</h3>
                {item.image && (
                  <span className="relative ml-auto size-14 shrink-0 overflow-hidden rounded-xl md:hidden">
                    <Image src={item.image} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                )}
              </div>
              <div className="relative flex items-center justify-between gap-5 pl-[3.35rem] md:pl-0">
                <p className="max-w-2xl text-[15px] leading-relaxed text-ink/75 md:text-base">{item.description}</p>
                {item.href && <ArrowBox className="hidden shrink-0 md:inline-flex" />}
              </div>
            </>
          );
          const rowClass = cn(
            "group relative grid gap-2.5 rounded-2xl border border-navy/10 bg-white px-5 py-5 outline-none transition-[border-color,box-shadow,background-color] duration-300 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.35fr)] md:items-center md:gap-8 md:px-7 md:py-6",
            item.href
              ? "hover:border-navy/30 hover:shadow-[0_14px_34px_-22px_rgba(10,31,68,0.3)] focus-visible:border-navy focus-visible:ring-2 focus-visible:ring-navy/20"
              : "hover:border-navy/20 hover:shadow-[0_12px_28px_-24px_rgba(10,31,68,0.22)]",
          );
          return (
            <li key={item.title} data-row onPointerEnter={(e) => e.pointerType === "mouse" && hasImages && show(item.image ? i : null)}>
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

      {hasImages && (
        <div
          ref={preview}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-20 hidden h-56 w-76 overflow-hidden rounded-2xl opacity-0 shadow-2xl md:block"
        >
          {items.map((item, i) =>
            item.image ? (
              <Image
                key={item.title}
                src={item.image}
                alt=""
                fill
                sizes="304px"
                className={cn("object-cover transition-[opacity,scale] duration-500", active === i ? "scale-100 opacity-100" : "scale-110 opacity-0")}
              />
            ) : null,
          )}
        </div>
      )}
    </div>
  );
}
