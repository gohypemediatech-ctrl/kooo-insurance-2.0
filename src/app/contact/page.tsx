import type { Metadata } from "next";
import { contact, contactPage } from "@/content/site";
import { PageTitle } from "@/components/sections/page-title";
import { ImageBand } from "@/components/sections/image-band";
import { Accordion } from "@/components/sections/accordion";
import { Reveal } from "@/components/motion/reveal";
import { SplitReveal } from "@/components/motion/split-reveal";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `${contactPage.title} Call ${contact.phone} or email ${contact.email}.`,
};

const details = [
  { label: "Phone", value: contact.phone, href: contact.phoneHref },
  { label: "General enquiries", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Claims", value: contact.claimsEmail, href: `mailto:${contact.claimsEmail}` },
  { label: "Referral partners", value: contact.partnersEmail, href: `mailto:${contact.partnersEmail}` },
  { label: "Address", value: contact.address },
  { label: "Facebook", value: "Kooo Insurance", href: contact.facebook },
  { label: "Instagram", value: "@koooinsurance", href: contact.instagram },
];

export default function ContactPage() {
  return (
    <>
      <PageTitle
        words={["Let’s", "Talk"]}
        intro={`${contactPage.title} ${contactPage.subtitle}`}
        image="/images/photos/contact-hero.jpg"
        tags={["Business and personal", "Australia-wide"]}
      />

      <section className="relative z-10 px-6 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">
        <div className="mx-auto grid max-w-[90rem] items-start gap-10 border-t border-navy/15 pt-10 lg:grid-cols-2 lg:gap-14">
          <Reveal stagger={0.1} className="space-y-4 lg:sticky lg:top-[16svh]">
            <a href={`mailto:${contact.email}`} className="group flex items-center gap-3.5 font-heading text-[clamp(1.35rem,2.4vw,2.2rem)] text-navy">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-navy/40" />
              <span className="break-all border-b border-transparent transition-colors group-hover:border-navy">{contact.email}</span>
            </a>
            <a href={contact.phoneHref} className="group flex items-center gap-3.5 font-heading text-[clamp(1.35rem,2.4vw,2.2rem)] text-navy">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-navy/40" />
              <span className="border-b border-transparent transition-colors group-hover:border-navy">{contact.phone}</span>
            </a>
          </Reveal>

          <Reveal>
            <div className="flex items-center justify-between pb-4">
              <h2 className="font-sans text-lg font-semibold">Contact details</h2>
              <span className="inline-flex items-center gap-2 text-sm text-navy/70 sm:text-base">
                <span aria-hidden className="size-2 rounded-full bg-navy" /> Australia-wide
              </span>
            </div>
            <dl className="border-t border-navy/15">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-navy/15 px-3 py-3.5 text-base transition-colors duration-200 hover:bg-navy hover:text-white md:text-lg [&:hover_a]:text-white"
                >
                  <dt className="font-medium">{d.label}</dt>
                  <dd className="text-right">
                    {d.href ? (
                      <a href={d.href} target={d.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="break-all text-navy transition-colors duration-200">
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 px-6 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto grid max-w-[90rem] items-start gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <div className="lg:sticky lg:top-[16svh]">
            <SplitReveal as="h2" className="text-[clamp(1.85rem,3.6vw,3.5rem)] leading-[1.08]">
              {contactPage.formTitle}
            </SplitReveal>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground sm:text-lg">{contactPage.subtitle}</p>
          </div>
          <Reveal className="relative rounded-2xl bg-white p-6 md:p-10">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 px-6 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto grid max-w-[90rem] items-start gap-10 border-t border-navy/15 pt-10 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <div className="lg:sticky lg:top-[16svh]">
            <SplitReveal as="h2" className="text-[clamp(1.85rem,3.6vw,3.5rem)] leading-[1.08]">
              Service areas
            </SplitReveal>
            <SplitReveal className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">{contactPage.serviceAreasIntro}</SplitReveal>
          </div>
          <Accordion items={contactPage.serviceAreas} />
        </div>
      </section>

      <ImageBand image="/images/photos/contact-cta.jpg" title={contactPage.closing} />
    </>
  );
}
