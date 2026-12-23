"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { categories, type Category } from "@/content/site";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

const word: Variants = {
  hidden: { y: "110%", rotate: 4 },
  show: { y: "0%", rotate: 0, transition: { duration: 1.1, ease: EASE } },
};

type RevealWordsProps = {
  text: string;
  as?: "h2" | "h3";
  id?: string;
  className?: string;
  /** Words shown in brand green. */
  accent?: string[];
  delay?: number;
};

/** Each word rises out of its own mask with a slight tilt, one after another. */
function RevealWords({ text, as = "h2", id, className, accent = [], delay = 0 }: RevealWordsProps) {
  const Tag = as === "h2" ? motion.h2 : motion.h3;
  return (
    <Tag
      id={id}
      aria-label={text}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
    >
      {text.split(" ").map((w, i, all) => (
        <span
          key={i}
          aria-hidden
          className="-mt-[0.1em] -mr-[0.12em] -mb-[0.26em] inline-block overflow-hidden pt-[0.1em] pr-[0.12em] pb-[0.26em] align-top"
        >
          <motion.span
            variants={word}
            className={cn(
              "inline-block origin-top-left will-change-transform motion-reduce:!transform-none",
              accent.includes(w) && "text-kooo-green-dark",
            )}
          >
            {w}
            {i < all.length - 1 && " "}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

function CategoryCard({ category: c, index }: { category: Category; index: number }) {
  return (
    <article className="solutions-horizontal:w-[min(80vw,clamp(17rem,max(30vw,50svh),36rem))] solutions-horizontal:shrink-0">
      <Link href={`/${c.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kooo-green">
        <div className="relative aspect-[4/3] overflow-hidden bg-navy solutions-horizontal:aspect-auto solutions-horizontal:h-[min(56svh,calc(100svh-var(--solutions-reserve)))]">
          {/* Wider than the frame so it can drift sideways while the track moves. */}
          <div data-card-img className="absolute inset-x-0 inset-y-0 solutions-horizontal:-inset-x-[12%]">
            <Image
              src={c.image}
              alt=""
              fill
              loading={index < 2 ? "eager" : undefined}
              sizes="(min-height: 600px) and (prefers-reduced-motion: no-preference) clamp(22rem, 40vw, 44rem), (min-width: 1280px) calc((100vw - 8rem) / 3), (min-width: 768px) calc((100vw - 6rem) / 2), calc(100vw - 3rem)"
              className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
          </div>
          <span className="absolute top-5 left-5 font-button text-[clamp(2.25rem,4vw,4rem)] leading-none font-medium tracking-tighter text-white mix-blend-difference">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            aria-hidden
            className="absolute right-5 bottom-5 flex size-11 items-center justify-center bg-white text-navy transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
          >
            ↗
          </span>
        </div>
        {/* Same height on every card in the sideways track, so the photos all line up at the top. */}
        <div className="solutions-horizontal:h-[11.5rem]">
          <RevealWords as="h3" text={c.name} className="mt-6 text-2xl leading-tight text-navy lg:text-[1.75rem]" />
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/70 md:text-base solutions-horizontal:line-clamp-3">{c.summary}</p>
        </div>
      </Link>
    </article>
  );
}

// Keep the pinning query in sync with the solutions-horizontal variant in globals.css.
const horizontalLayout = "(min-height: 600px) and (prefers-reduced-motion: no-preference)";

export function SolutionsGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia(section);
    mm.add(horizontalLayout, () => {
      const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to(track, { x: () => -distance(), ease: "none" }, 0);
      if (progressRef.current) tl.fromTo(progressRef.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);

      Array.from(section.querySelectorAll<HTMLElement>("[data-card-img]")).forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -10 },
          {
            xPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              containerAnimation: tl,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-solutions-title"
      className="relative z-10 bg-cloud [--solutions-pb:4.5rem] [--solutions-reserve:25rem] max-md:[--solutions-pb:7.5rem] max-md:[--solutions-reserve:28rem] solutions-horizontal:h-svh solutions-horizontal:overflow-hidden"
    >
      <div
        ref={trackRef}
        className="grid gap-x-8 gap-y-10 px-6 py-16 md:grid-cols-2 md:px-8 xl:grid-cols-3 solutions-horizontal:flex solutions-horizontal:h-full solutions-horizontal:w-max solutions-horizontal:items-center solutions-horizontal:gap-x-[clamp(1.25rem,2.5vw,2rem)] solutions-horizontal:px-[clamp(1.5rem,4vw,3rem)] solutions-horizontal:pt-[6.5rem] solutions-horizontal:pb-[var(--solutions-pb)]"
      >
        <div className="col-span-full solutions-horizontal:w-[clamp(16rem,28vw,30rem)] solutions-horizontal:shrink-0">
          <RevealWords
            id="home-solutions-title"
            text="Insurance categories"
            accent={["categories"]}
            className="max-w-[14ch] text-[clamp(2.2rem,4vw,4rem)] leading-[1.05] text-navy"
          />
          <p className="mt-8 max-w-sm text-base leading-relaxed text-ink/70">
            Six areas of cover for businesses, trades and families across Australia.
          </p>
          <Link
            href="/insurancesolutions"
            className="mt-8 inline-block border-b border-navy/40 pb-0.5 font-button text-sm text-navy transition-colors hover:border-navy"
          >
            All insurance solutions →
          </Link>
        </div>

        {categories.map((c, i) => (
          <CategoryCard key={c.slug} category={c} index={i} />
        ))}
      </div>

      {/* On phones the line sits above the fixed Call / Quote bar. */}
      <div className="absolute inset-x-[clamp(1.5rem,4vw,3rem)] bottom-[calc(var(--solutions-pb)-2rem)] hidden h-px bg-navy/15 solutions-horizontal:block">
        <div ref={progressRef} className="h-full origin-left scale-x-0 bg-[#124570]" />
      </div>
    </section>
  );
}
