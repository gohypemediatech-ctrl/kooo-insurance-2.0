import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { SplitReveal } from "@/components/motion/split-reveal";
import { Reveal } from "@/components/motion/reveal";
import { ImageReveal } from "@/components/motion/image-reveal";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { ArrowBox } from "@/components/ui/arrow-box";
import { Accordion } from "@/components/sections/accordion";
import { cn } from "@/lib/utils";

// Building blocks shared by the product, industry and support pages.
// Built for clear visual hierarchy, full-contrast readable typography, and comfortable mobile sizing.

/** Two-column heading row: clear title on the left, supporting text on the right. */
export function SectionIntro({ title, text, className }: { title: string; text?: string; className?: string }) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-[1fr_1.1fr] md:items-end md:gap-8", className)}>
      <SplitReveal as="h2" className="text-[clamp(1.85rem,3.6vw,3.25rem)] leading-[1.08]">
        {title}
      </SplitReveal>
      {text && <SplitReveal className="text-base leading-relaxed text-muted-foreground sm:text-lg">{text}</SplitReveal>}
    </div>
  );
}

/** Uppercase section label beside clear overview prose, with an optional parallax photo. */
export function Statement({ label, text, image }: { label: string; text: string; image?: string }) {
  return (
    <section className="relative z-10 px-6 py-14 md:px-8 md:py-22">
      <div
        className={cn(
          "mx-auto grid max-w-[90rem] gap-8 border-t border-navy/15 pt-10",
          image ? "items-center lg:grid-cols-[1.45fr_1fr] lg:gap-14" : "lg:grid-cols-[1fr_2.3fr]",
        )}
      >
        {image ? (
          <>
            <div>
              <h2 className="mb-3 font-button text-xs font-semibold uppercase tracking-[0.2em] text-navy/60 md:mb-4">
                {label}
              </h2>
              <SplitReveal className="max-w-2xl font-body text-base font-normal leading-relaxed text-ink/85 sm:text-lg md:text-xl">
                {text}
              </SplitReveal>
            </div>
            <ParallaxImage src={image} sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[16/10] rounded-2xl lg:aspect-[4/3]" />
          </>
        ) : (
          <>
            <h2 className="font-button text-xs font-semibold uppercase tracking-[0.2em] text-navy/60">{label}</h2>
            <SplitReveal className="max-w-3xl font-body text-base font-normal leading-relaxed text-ink/85 sm:text-lg md:text-xl">
              {text}
            </SplitReveal>
          </>
        )}
      </div>
    </section>
  );
}

/** Clear numbered cards with always-visible descriptions; with an image, a pinned photo sits beside them. */
export function TileList({
  title,
  text,
  items,
  image,
  itemImages,
  itemDetails,
}: {
  title: string;
  text?: string;
  items: string[];
  image?: string;
  itemImages?: string[];
  itemDetails?: string[];
}) {
  const tiles = (
    <Reveal stagger={0.05} className={cn("grid gap-4 sm:grid-cols-2", !image && "lg:grid-cols-3")}>
      {items.map((item, i) => {
        const cardImg = itemImages?.[i];
        const cardDetail = itemDetails?.[i];
        return (
          <div
            key={item}
            className={cn(
              "group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border p-5 transition-[border-color,box-shadow] duration-300 md:p-6",
              cardImg
                ? "min-h-56 border-navy/15 bg-navy text-white shadow-sm hover:shadow-lg md:min-h-64"
                : "min-h-36 border-navy/10 bg-white text-navy hover:border-navy/25 hover:shadow-[0_12px_28px_-20px_rgba(10,31,68,0.25)]",
            )}
          >
            {cardImg && (
              <>
                <Image
                  src={cardImg}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/70 to-navy/25" />
              </>
            )}

            <div className="relative flex items-center justify-between">
              <span
                className={cn(
                  "inline-flex rounded-full px-2.5 py-0.5 font-button text-xs font-semibold tabular-nums",
                  cardImg ? "bg-white/90 text-navy" : "bg-navy/[0.06] text-navy",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="relative mt-auto space-y-2">
              <h3 className={cn("font-heading text-xl leading-snug md:text-[1.4rem]", cardImg ? "text-white" : "text-navy")}>
                {item}
              </h3>
              {cardDetail && (
                <p className={cn("text-sm leading-relaxed sm:text-[15px]", cardImg ? "text-white/90" : "text-ink/75")}>
                  {cardDetail}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </Reveal>
  );

  return (
    <section className="relative z-10 px-6 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">
      <div className="mx-auto max-w-[90rem]">
        <SectionIntro title={title} text={text} className="mb-8 md:mb-10" />
        {image ? (
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.45fr] lg:gap-10">
            <div className="lg:sticky lg:top-[14svh] lg:self-start">
              <ParallaxImage src={image} sizes="(min-width: 1024px) 36vw, 100vw" className="aspect-[16/10] rounded-2xl lg:aspect-[4/5]" />
            </div>
            {tiles}
          </div>
        ) : (
          tiles
        )}
      </div>
    </section>
  );
}

/** Navy panel with two clear checklist cards side by side; an optional photo drifts behind it. */
export function ChecklistPanel({ columns, image }: { columns: { title: string; intro?: string; items: string[] }[]; image?: string }) {
  return (
    <section className="on-dark relative z-10 overflow-hidden bg-navy px-6 py-16 md:px-8 md:py-24">
      {image && (
        <div aria-hidden className="absolute inset-0 opacity-20 mix-blend-luminosity">
          <ParallaxImage src={image} sizes="100vw" strength={14} className="size-full" />
        </div>
      )}
      {image && <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-navy via-navy/85 to-navy" />}
      <div className="relative mx-auto grid max-w-[90rem] gap-6 lg:grid-cols-2 lg:gap-8">
        {columns.map((col) => (
          <div key={col.title} className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8">
            <SplitReveal as="h2" className="text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.1] text-white">
              {col.title}
            </SplitReveal>
            {col.intro && <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/80 sm:text-base">{col.intro}</p>}
            <Reveal stagger={0.05} y={18} className="mt-6 divide-y divide-white/12 border-t border-white/15">
              {col.items.map((item) => (
                <div key={item} className="flex items-start gap-3.5 py-3.5 text-[15px] leading-relaxed text-white/90 sm:text-base">
                  <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white text-navy">
                    <Check className="size-3.5" strokeWidth={2.75} />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Page-specific questions in the outlined accordion, beside a pinned heading and photo. */
export function PageFaqs({
  title = "Common questions",
  text,
  items,
  image,
}: {
  title?: string;
  text?: string;
  items: { question: string; answer: string }[];
  image?: string;
}) {
  if (!items.length) return null;
  return (
    <section className="relative z-10 px-6 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-[90rem] items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <div className="lg:sticky lg:top-[14svh]">
          <SplitReveal as="h2" className="text-[clamp(1.85rem,3.6vw,3.25rem)] leading-[1.08]">
            {title}
          </SplitReveal>
          {text && <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground sm:text-lg">{text}</p>}
          <Link href="/faqs" className="mt-4 inline-block border-b border-navy/40 pb-0.5 font-button text-sm text-navy transition-colors hover:border-navy sm:text-base">
            More questions in our FAQs
          </Link>
          {image && <ParallaxImage src={image} sizes="(min-width: 1024px) 36vw, 100vw" className="mt-6 hidden aspect-[16/9] rounded-2xl lg:block" />}
        </div>
        <div className="lg:pt-1">
          <Accordion items={items.map((f) => ({ title: f.question, content: f.answer }))} defaultOpen={0} />
        </div>
      </div>
    </section>
  );
}

export type RelatedCard = { title: string; text: string; href: string; image: string; tag?: string };

/** Photo cards linking to related products or industries. */
export function RelatedCards({ title, text, cards }: { title: string; text?: string; cards: RelatedCard[] }) {
  if (!cards.length) return null;
  return (
    <section className="relative z-10 px-6 pb-16 md:px-8 md:pb-24">
      <div className="mx-auto max-w-[90rem]">
        <SectionIntro title={title} text={text} />
        <Reveal stagger={0.07} className="mt-8 grid gap-6 sm:grid-cols-2 md:mt-10 lg:grid-cols-4">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition-[border-color,box-shadow] duration-300 hover:border-navy/25 hover:shadow-[0_14px_34px_-22px_rgba(10,31,68,0.28)]"
            >
              <div className="relative overflow-hidden">
                <ImageReveal src={card.image} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" />
              </div>
              <div className="flex flex-1 items-start justify-between gap-3 p-5">
                <div>
                  {card.tag && (
                    <p className="mb-1.5 font-button text-xs font-medium uppercase tracking-[0.16em] text-navy/55">
                      {card.tag}
                    </p>
                  )}
                  <h3 className="text-xl leading-snug text-navy">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">{card.text}</p>
                </div>
                <ArrowBox className="mt-0.5 shrink-0" />
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Large photo cards with clearly readable title and summary; used on the Industries hub page.
 */
export function PhotoCardGrid({ cards }: { cards: RelatedCard[] }) {
  return (
    <Reveal stagger={0.05} className="mx-auto grid max-w-[90rem] grid-flow-dense gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, i) => (
        <Link
          key={card.href}
          href={card.href}
          className={cn(
            "group relative isolate block overflow-hidden rounded-2xl bg-navy",
            i % 5 === 0 ? "aspect-[4/3] sm:row-span-2 sm:aspect-auto sm:min-h-[26rem]" : "aspect-[4/3]",
          )}
        >
          <Image
            src={card.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/95 via-navy/55 to-navy/15" />
          <div className="flex h-full flex-col justify-between p-5 text-white md:p-7">
            <span className="self-start rounded-full bg-white/90 px-3 py-1 font-button text-xs font-semibold tabular-nums text-navy">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-2xl leading-tight text-white md:text-[1.75rem]">{card.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/85 sm:text-[15px]">
                {card.text}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 font-button text-sm font-medium text-white">
                Explore <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </Reveal>
  );
}
