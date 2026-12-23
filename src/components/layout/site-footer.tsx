"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/ui-store";
import { categories, contact, legal, tagline } from "@/content/site";
import { industries, industryHref } from "@/content/catalogue";
import { KoooLogo } from "@/components/brand/kooo-logo";
import { RollText } from "@/components/motion/roll-text";
import { FacebookIcon, InstagramIcon } from "@/components/ui/social-icons";

const pages = [
  { label: "Insurance", href: "/insurancesolutions" },
  { label: "Industries", href: "/industries" },
  { label: "Claims", href: "/claims" },
  { label: "About Kooo", href: "/about" },
  { label: "Referral Partners", href: "/referral-partners" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const panel = el.querySelector("[data-footer-panel]");
    const inner = el.querySelector("[data-footer-inner]");

    const ctx = gsap.context(() => {
      const range = { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.8 };
      if (panel) gsap.fromTo(panel, { scale: 0.93 }, { scale: 1, ease: "none", scrollTrigger: range });
      if (inner) gsap.fromTo(inner, { yPercent: -14 }, { yPercent: 0, ease: "none", scrollTrigger: range });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} className="bg-cloud p-2 sm:p-3 md:p-4">
      <div
        data-footer-panel
        className="origin-bottom bg-[linear-gradient(115deg,#0a1f44_0%,#ffffff_55%,#eeeeee_100%)] p-2 will-change-transform md:p-2.5"
      >
        <div className="overflow-hidden bg-navy text-white">
          <div data-footer-inner className="px-5 pb-6 pt-6 will-change-transform md:px-10 md:pb-6 md:pt-8">
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-[1.05fr_0.85fr_1fr_1.2fr] lg:gap-8">
              <div className="col-span-2 lg:col-span-1">
                <KoooLogo className="w-28 text-white md:w-36" />
                <p className="mt-3 max-w-52 font-heading text-lg leading-snug text-kooo-mint md:text-xl">{tagline}</p>
                <div className="mt-4 hidden gap-2.5 lg:flex">
                  <a
                    href={contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex size-9 items-center justify-center rounded-full bg-white text-[#1877F2] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1877F2] hover:text-white hover:shadow-[0_8px_20px_-8px_rgba(24,119,242,0.8)]"
                  >
                    <FacebookIcon className="size-[20px]" />
                  </a>
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex size-9 items-center justify-center rounded-full bg-white text-[#E4405F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-gradient-to-tr hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af] hover:text-white hover:shadow-[0_8px_20px_-8px_rgba(221,42,123,0.75)]"
                  >
                    <InstagramIcon className="size-[20px]" />
                  </a>
                </div>
              </div>

              <nav aria-label="Footer">
                <p className="mb-2 font-semibold text-xs uppercase tracking-[0.16em] text-white">Pages</p>
                <ul className="space-y-1.5">
                  {pages.map((p) => (
                    <li key={p.label}>
                      {p.href ? (
                        <Link href={p.href} className="group inline-block text-sm text-kooo-mint md:text-[15px]">
                          <RollText text={p.label} />
                        </Link>
                      ) : (
                        <span className="text-sm text-kooo-mint/75 md:text-[15px]">
                          {p.label} <span className="ml-1 text-xs text-white/70">Coming soon</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <p className="mb-2 font-semibold text-xs uppercase tracking-[0.16em] text-white">Insurance solutions</p>
                <ul className="space-y-1.5">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/${c.slug}`}
                        className="block text-sm leading-snug text-white/75 transition-colors hover:text-white md:text-[15px]"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-white/15 pt-5 text-sm lg:col-span-1 lg:grid-cols-1 lg:gap-y-2.5 lg:border-t-0 lg:pt-0">
                <div>
                  <p className="mb-1 font-semibold text-xs uppercase tracking-[0.16em] text-white">Get in touch</p>
                  <a href={contact.phoneHref} className="group block w-fit text-kooo-mint">
                    <RollText text={contact.phone} stagger={10} />
                  </a>
                  <a href={`mailto:${contact.email}`} className="block break-all text-kooo-mint hover:underline">
                    {contact.email}
                  </a>
                </div>
                <div>
                  <p className="mb-1 font-semibold text-xs uppercase tracking-[0.16em] text-white">Claims</p>
                  <a href={`mailto:${contact.claimsEmail}`} className="block break-all text-kooo-mint hover:underline">
                    {contact.claimsEmail}
                  </a>
                </div>
                <div>
                  <p className="mb-1 font-semibold text-xs uppercase tracking-[0.16em] text-white">Referral partners</p>
                  <a href={`mailto:${contact.partnersEmail}`} className="block break-all text-kooo-mint hover:underline">
                    {contact.partnersEmail}
                  </a>
                </div>
                <div>
                  <p className="mb-1 font-semibold text-xs uppercase tracking-[0.16em] text-white">Office based at</p>
                  <p className="text-white/90">{contact.address}</p>
                </div>
                <div className="col-span-2 flex items-center gap-2.5 pt-1 lg:hidden">
                  <a
                    href={contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex size-9 items-center justify-center rounded-full bg-white text-[#1877F2] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1877F2] hover:text-white hover:shadow-[0_8px_20px_-8px_rgba(24,119,242,0.8)]"
                  >
                    <FacebookIcon className="size-[20px]" />
                  </a>
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex size-9 items-center justify-center rounded-full bg-white text-[#E4405F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-gradient-to-tr hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af] hover:text-white hover:shadow-[0_8px_20px_-8px_rgba(221,42,123,0.75)]"
                  >
                    <InstagramIcon className="size-[20px]" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/15 pt-5">
              <div className="mb-2.5 flex items-center justify-between gap-4">
                <p className="font-semibold text-xs uppercase tracking-[0.16em] text-white">Industries</p>
                <Link
                  href="/industries"
                  className="text-xs text-white/70 underline underline-offset-4 transition-colors hover:text-white"
                >
                  View all ({industries.length})
                </Link>
              </div>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 sm:grid-cols-3 lg:grid-cols-4">
                {industries.map((industry) => (
                  <li key={industry.slug}>
                    <Link
                      href={industryHref(industry.slug)}
                      className="text-[13px] leading-snug text-white/75 transition-colors hover:text-white md:text-sm"
                    >
                      {industry.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-4 text-[11px] uppercase tracking-wider text-white/75 md:text-xs lg:flex-row lg:items-center lg:justify-between">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-5">
                {legal.documents.map((doc) => (
                  <li key={doc.href} className="last:col-span-2 sm:last:col-span-1">
                    <a href={doc.href} target="_blank" rel="noopener noreferrer" className="hover:text-kooo-mint">
                      {doc.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="border-t border-white/10 pt-3 text-white/80 lg:border-t-0 lg:pt-0">All Rights Reserved | Kooo Insurance</p>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-white/60 md:text-xs">{legal.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
