"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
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

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const range = { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: 0.8 };
        // The panel grows into its frame and its content settles as the footer scrolls in.
        gsap.fromTo("[data-footer-panel]", { scale: 0.93 }, { scale: 1, ease: "none", scrollTrigger: range });
        gsap.fromTo("[data-footer-inner]", { yPercent: -14 }, { yPercent: 0, ease: "none", scrollTrigger: range });
      });
    },
    { scope: ref },
  );

  return (
    <footer ref={ref} className="bg-cloud p-2 sm:p-3 md:p-4">
      <div
        data-footer-panel
        className="origin-bottom bg-[linear-gradient(115deg,#0a1f44_0%,#ffffff_55%,#eeeeee_100%)] p-2 will-change-transform md:p-2.5"
      >
        <div className="overflow-hidden bg-navy text-white">
          <div data-footer-inner className="px-5 pb-20 pt-8 will-change-transform md:px-10 md:pb-6 md:pt-10">
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.1fr_1fr_1fr_1.1fr] lg:gap-10">
              <div className="col-span-2 lg:col-span-1">
                <KoooLogo className="w-32 text-white md:w-44" />
                <p className="mt-4 max-w-60 font-heading text-xl leading-snug text-kooo-mint md:mt-5 md:text-2xl">{tagline}</p>
              </div>

              <nav aria-label="Footer">
                <ul className="space-y-2">
                  {pages.map((p) => (
                    <li key={p.label}>
                      {p.href ? (
                        <Link href={p.href} className="group inline-block text-[15px] text-kooo-mint md:text-[17px]">
                          <RollText text={p.label} />
                        </Link>
                      ) : (
                        <span className="text-[15px] text-kooo-mint/75 md:text-[17px]">
                          {p.label} <span className="ml-1 text-xs text-white/70">Coming soon</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <p className="mb-2.5 text-sm text-white/70 md:mb-3 md:text-base">Insurance solutions</p>
                <ul className="space-y-2">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/${c.slug}`}
                        className="block text-[15px] leading-snug text-white/75 transition-colors hover:text-white md:text-[17px]"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-white/15 pt-6 text-sm lg:col-span-1 lg:grid-cols-1 lg:gap-y-5 lg:border-t-0 lg:pt-0 lg:text-[17px]">
                <div>
                  <p className="mb-1 text-white/70">Get in touch</p>
                  <a href={contact.phoneHref} className="group block w-fit text-kooo-mint">
                    <RollText text={contact.phone} stagger={10} />
                  </a>
                  <a href={`mailto:${contact.email}`} className="block break-all text-kooo-mint hover:underline">
                    {contact.email}
                  </a>
                </div>
                <div>
                  <p className="mb-1 text-white/70">Claims</p>
                  <a href={`mailto:${contact.claimsEmail}`} className="block break-all text-kooo-mint hover:underline">
                    {contact.claimsEmail}
                  </a>
                  <p className="mt-3 text-white/70">Referral partners</p>
                  <a href={`mailto:${contact.partnersEmail}`} className="block break-all text-kooo-mint hover:underline">
                    {contact.partnersEmail}
                  </a>
                </div>
                <div>
                  <p className="mb-1 text-white/70">Office based at</p>
                  <p className="text-white/90">{contact.address}</p>
                </div>
                <div className="flex items-end gap-3 lg:items-start">
                  <a
                    href={contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex size-10 items-center justify-center rounded-full bg-white text-[#1877F2] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1877F2] hover:text-white hover:shadow-[0_8px_20px_-8px_rgba(24,119,242,0.8)]"
                  >
                    <FacebookIcon className="size-[22px]" />
                  </a>
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex size-10 items-center justify-center rounded-full bg-white text-[#E4405F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-gradient-to-tr hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af] hover:text-white hover:shadow-[0_8px_20px_-8px_rgba(221,42,123,0.75)]"
                  >
                    <InstagramIcon className="size-[22px]" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-white/15 pt-8">
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="text-base text-white/70">Industries</p>
                <Link
                  href="/industries"
                  className="text-sm text-white/70 underline underline-offset-4 transition-colors hover:text-white"
                >
                  View all ({industries.length})
                </Link>
              </div>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
                {industries.map((industry) => (
                  <li key={industry.slug}>
                    <Link
                      href={industryHref(industry.slug)}
                      className="text-sm text-white/75 transition-colors hover:text-white md:text-[15px]"
                    >
                      {industry.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs uppercase tracking-wider text-white/80 md:text-[13px] lg:flex-row lg:items-center lg:justify-between">
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {legal.documents.map((doc) => (
                  <li key={doc.href}>
                    <a href={doc.href} target="_blank" rel="noopener noreferrer" className="hover:text-kooo-mint">
                      {doc.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p>All Rights Reserved | Kooo Insurance</p>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/65 md:text-[13px]">{legal.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
