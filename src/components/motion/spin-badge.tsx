import { useId } from "react";
import { cn } from "@/lib/utils";
import { KoooLogo } from "@/components/brand/kooo-logo";

/**
 * Round badge: the tagline runs around the edge and turns slowly, with the
 * Kooo logo in the middle.
 */
export function SpinBadge({ text = "Protect your tomorrow, today · Kooo Insurance · ", className }: { text?: string; className?: string }) {
  const pathId = useId();
  return (
    <div aria-hidden className={cn("relative grid size-32 place-items-center rounded-full bg-navy text-kooo-mint md:size-40", className)}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full motion-safe:animate-[spin_22s_linear_infinite]">
        <defs>
          <path id={pathId} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current font-button text-[12px] uppercase tracking-[0.18em]">
          <textPath href={`#${pathId}`} textLength="476" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <KoooLogo wordmarkOnly className="relative w-[56%]" title="" />
    </div>
  );
}
