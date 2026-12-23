import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contact } from "@/content/site";
import { getIndustry, getProduct, industries, industryHref, productHref } from "@/content/catalogue";
import { PageTitle } from "@/components/sections/page-title";
import { ListRows } from "@/components/sections/list-rows";
import { ImageBand } from "@/components/sections/image-band";
import { CtaBand } from "@/components/sections/cta-band";
import { ChecklistPanel, PageFaqs, RelatedCards, SectionIntro, TileList, type RelatedCard } from "@/components/detail/detail-sections";
import { Breadcrumbs } from "@/components/detail/breadcrumbs";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/detail/json-ld";
import { QuoteAside } from "@/components/detail/quote-aside";
import { pagePhotos } from "@/content/images";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const industry = getIndustry((await params).slug);
  if (!industry) return {};
  const title = `${industry.name} Insurance`;
  return {
    title,
    description: industry.metaDescription,
    alternates: { canonical: industryHref(industry.slug) },
    openGraph: { title: `${title} | Kooo Insurance`, description: industry.metaDescription, images: [industry.image] },
  };
}

export default function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  return (
    <Suspense fallback={null}>
      <IndustryContent params={params} />
    </Suspense>
  );
}

async function IndustryContent({ params }: { params: PageProps<"/industries/[slug]">["params"] }) {
  const industry = getIndustry((await params).slug);
  if (!industry) notFound();

  const crumbs = [
    { label: "Industries", href: "/industries" },
    { label: industry.name, href: industryHref(industry.slug) },
  ];

  const transportOptionImages = [
    "/images/photos/transport-opt-1.jpg",
    "/images/photos/transport-opt-2.jpg",
    "/images/photos/transport-opt-3.jpg",
    "/images/photos/transport-opt-4.jpg",
    "/images/photos/transport-opt-5.jpg",
    "/images/photos/transport-opt-6.jpg",
    "/images/photos/transport-opt-7.jpg",
    "/images/photos/transport-opt-8.jpg",
  ];
  const tradesOptionImages = [
    "/images/photos/trades-opt-1.jpg",
    "/images/photos/trades-opt-2.jpg",
    "/images/photos/trades-opt-3.jpg",
    "/images/photos/trades-opt-4.jpg",
    "/images/photos/trades-opt-5.jpg",
    "/images/photos/trades-opt-6.jpg",
    "/images/photos/trades-opt-7.jpg",
    "/images/photos/trades-opt-8.jpg",
  ];
  const professionalOptionImages = [
    "/images/photos/professional-opt-1.jpg",
    "/images/photos/professional-opt-2.jpg",
    "/images/photos/professional-opt-3.jpg",
    "/images/photos/professional-opt-4.jpg",
    "/images/photos/professional-opt-5.jpg",
    "/images/photos/professional-opt-6.jpg",
    "/images/photos/professional-opt-7.jpg",
  ];
  const foodHospitalityOptionImages = [
    "/images/photos/food-hospitality-opt-1.jpg",
    "/images/photos/food-hospitality-opt-2.jpg",
    "/images/photos/food-hospitality-opt-3.jpg",
    "/images/photos/food-hospitality-opt-4.jpg",
    "/images/photos/food-hospitality-opt-5.jpg",
    "/images/photos/food-hospitality-opt-6.jpg",
    "/images/photos/food-hospitality-opt-7.jpg",
  ];
  const groceryRetailOptionImages = [
    "/images/photos/grocery-retail-opt-1.jpg",
    "/images/photos/grocery-retail-opt-2.jpg",
    "/images/photos/grocery-retail-opt-3.jpg",
    "/images/photos/grocery-retail-opt-4.jpg",
    "/images/photos/grocery-retail-opt-5.jpg",
    "/images/photos/grocery-retail-opt-6.jpg",
    "/images/photos/grocery-retail-opt-7.jpg",
    "/images/photos/grocery-retail-opt-8.jpg",
  ];
  const fuelAutomotiveOptionImages = [
    "/images/photos/fuel-automotive-opt-1.jpg",
    "/images/photos/fuel-automotive-opt-2.jpg",
    "/images/photos/fuel-automotive-opt-3.jpg",
    "/images/photos/fuel-automotive-opt-4.jpg",
    "/images/photos/fuel-automotive-opt-5.jpg",
    "/images/photos/fuel-automotive-opt-6.jpg",
    "/images/photos/fuel-automotive-opt-7.jpg",
    "/images/photos/fuel-automotive-opt-8.jpg",
  ];
  const educationOptionImages = [
    "/images/photos/education-opt-1.jpg",
    "/images/photos/education-opt-2.jpg",
    "/images/photos/education-opt-3.jpg",
    "/images/photos/education-opt-4.jpg",
    "/images/photos/education-opt-5.jpg",
    "/images/photos/education-opt-6.jpg",
    "/images/photos/education-opt-7.jpg",
    "/images/photos/education-opt-8.jpg",
  ];
  const healthCareOptionImages = [
    "/images/photos/health-care-opt-1.jpg",
    "/images/photos/health-care-opt-2.jpg",
    "/images/photos/health-care-opt-3.jpg",
    "/images/photos/health-care-opt-4.jpg",
    "/images/photos/health-care-opt-5.jpg",
    "/images/photos/health-care-opt-6.jpg",
    "/images/photos/health-care-opt-7.jpg",
    "/images/photos/health-care-opt-8.jpg",
  ];
  const worshipCommunityOptionImages = [
    "/images/photos/worship-community-opt-1.jpg",
    "/images/photos/worship-community-opt-2.jpg",
    "/images/photos/worship-community-opt-3.jpg",
    "/images/photos/worship-community-opt-4.jpg",
    "/images/photos/worship-community-opt-5.jpg",
    "/images/photos/worship-community-opt-6.jpg",
    "/images/photos/worship-community-opt-7.jpg",
  ];
  const accommodationOptionImages = [
    "/images/photos/accommodation-opt-1.jpg",
    "/images/photos/accommodation-opt-2.jpg",
    "/images/photos/accommodation-opt-3.jpg",
    "/images/photos/accommodation-opt-4.jpg",
    "/images/photos/accommodation-opt-5.jpg",
    "/images/photos/accommodation-opt-6.jpg",
    "/images/photos/accommodation-opt-7.jpg",
  ];
  const caravanTourismOptionImages = [
    "/images/photos/caravan-tourism-opt-1.jpg",
    "/images/photos/caravan-tourism-opt-2.jpg",
    "/images/photos/caravan-tourism-opt-3.jpg",
    "/images/photos/caravan-tourism-opt-4.jpg",
    "/images/photos/caravan-tourism-opt-5.jpg",
    "/images/photos/caravan-tourism-opt-6.jpg",
    "/images/photos/caravan-tourism-opt-7.jpg",
  ];
  const beautyOptionImages = [
    "/images/photos/beauty-opt-1.jpg",
    "/images/photos/beauty-opt-2.jpg",
    "/images/photos/beauty-opt-3.jpg",
    "/images/photos/beauty-opt-4.jpg",
    "/images/photos/beauty-opt-5.jpg",
    "/images/photos/beauty-opt-6.jpg",
    "/images/photos/beauty-opt-7.jpg",
  ];
  const fitnessOptionImages = [
    "/images/photos/fitness-opt-1.jpg",
    "/images/photos/fitness-opt-2.jpg",
    "/images/photos/fitness-opt-3.jpg",
    "/images/photos/fitness-opt-4.jpg",
    "/images/photos/fitness-opt-5.jpg",
    "/images/photos/fitness-opt-6.jpg",
    "/images/photos/fitness-opt-7.jpg",
  ];
  const insuranceRows = industry.insurance.map((item, i) => ({
    title: item.title,
    description: item.text,
    href: item.product ? productHref(item.product) : undefined,
    image:
      industry.slug === "transport-and-logistics" && transportOptionImages[i]
        ? transportOptionImages[i]
        : industry.slug === "trades-and-construction" && tradesOptionImages[i]
          ? tradesOptionImages[i]
          : industry.slug === "professional-services" && professionalOptionImages[i]
            ? professionalOptionImages[i]
            : industry.slug === "food-and-hospitality" && foodHospitalityOptionImages[i]
              ? foodHospitalityOptionImages[i]
              : industry.slug === "grocery-and-retail" && groceryRetailOptionImages[i]
                ? groceryRetailOptionImages[i]
                : industry.slug === "fuel-and-automotive" && fuelAutomotiveOptionImages[i]
                  ? fuelAutomotiveOptionImages[i]
                  : industry.slug === "education" && educationOptionImages[i]
                    ? educationOptionImages[i]
                    : industry.slug === "health-and-care" && healthCareOptionImages[i]
                      ? healthCareOptionImages[i]
                      : industry.slug === "places-of-worship-and-community" && worshipCommunityOptionImages[i]
                        ? worshipCommunityOptionImages[i]
                        : industry.slug === "accommodation" && accommodationOptionImages[i]
                          ? accommodationOptionImages[i]
                          : industry.slug === "caravan-parks-and-tourism" && caravanTourismOptionImages[i]
                            ? caravanTourismOptionImages[i]
                            : industry.slug === "beauty-and-personal-services" && beautyOptionImages[i]
                              ? beautyOptionImages[i]
                              : industry.slug === "fitness-and-recreation" && fitnessOptionImages[i]
                                ? fitnessOptionImages[i]
                                : item.product
                                  ? getProduct(item.product)?.image
                                  : undefined,
  }));
  const [whoImg, panelImg, helpImg, faqImg] = pagePhotos(industry.slug, 4, [industry.image]);

  const productCards: RelatedCard[] = [...new Set(industry.insurance.flatMap((i) => (i.product ? [i.product] : [])))]
    .slice(0, 4)
    .flatMap((slug) => {
      const p = getProduct(slug);
      const optIdx = industry.insurance.findIndex((i) => i.product === slug);
      const image =
        industry.slug === "transport-and-logistics" && transportOptionImages[optIdx]
          ? transportOptionImages[optIdx]
          : industry.slug === "trades-and-construction" && tradesOptionImages[optIdx]
            ? tradesOptionImages[optIdx]
            : industry.slug === "professional-services" && professionalOptionImages[optIdx]
              ? professionalOptionImages[optIdx]
              : industry.slug === "food-and-hospitality" && foodHospitalityOptionImages[optIdx]
                ? foodHospitalityOptionImages[optIdx]
                : industry.slug === "grocery-and-retail" && groceryRetailOptionImages[optIdx]
                  ? groceryRetailOptionImages[optIdx]
                  : industry.slug === "fuel-and-automotive" && fuelAutomotiveOptionImages[optIdx]
                    ? fuelAutomotiveOptionImages[optIdx]
                    : industry.slug === "education" && educationOptionImages[optIdx]
                      ? educationOptionImages[optIdx]
                      : industry.slug === "health-and-care" && healthCareOptionImages[optIdx]
                        ? healthCareOptionImages[optIdx]
                        : industry.slug === "places-of-worship-and-community" && worshipCommunityOptionImages[optIdx]
                          ? worshipCommunityOptionImages[optIdx]
                          : industry.slug === "accommodation" && accommodationOptionImages[optIdx]
                            ? accommodationOptionImages[optIdx]
                            : industry.slug === "caravan-parks-and-tourism" && caravanTourismOptionImages[optIdx]
                              ? caravanTourismOptionImages[optIdx]
                              : industry.slug === "beauty-and-personal-services" && beautyOptionImages[optIdx]
                                ? beautyOptionImages[optIdx]
                                : industry.slug === "fitness-and-recreation" && fitnessOptionImages[optIdx]
                                  ? fitnessOptionImages[optIdx]
                                  : p?.image;
      return p && image ? [{ title: p.name, text: p.summary, href: productHref(p.slug), image, tag: "Insurance" }] : [];
    });
  const industryCards: RelatedCard[] = industry.relatedIndustries.flatMap((slug) => {
    const i = getIndustry(slug);
    return i ? [{ title: i.name, text: i.summary, href: industryHref(i.slug), image: i.image, tag: "Industry" }] : [];
  });

  return (
    <>
      <JsonLd data={[breadcrumbLd(crumbs), ...(industry.faqs.length ? [faqLd(industry.faqs)] : [])]} />
      <Breadcrumbs items={crumbs} />
      <PageTitle
        words={industry.titleWords}
        heading={`${industry.name} Insurance`}
        intro={industry.intro}
        image={
          industry.slug === "trades-and-construction"
            ? "/images/photos/trades-hero.jpg"
            : industry.slug === "professional-services"
              ? "/images/photos/professional-hero.jpg"
              : industry.slug === "food-and-hospitality"
                ? "/images/photos/food-hospitality-hero.jpg"
                : industry.slug === "grocery-and-retail"
                  ? "/images/photos/grocery-retail-hero.jpg"
                  : industry.slug === "education"
                    ? "/images/photos/education-training-hero.jpg"
                    : industry.slug === "health-and-care"
                      ? "/images/photos/health-care-hero.jpg"
                      : industry.slug === "places-of-worship-and-community"
                        ? "/images/photos/worship-community-hero.jpg"
                        : industry.image
        }
        tags={["Industry insurance", "Australia-wide", "General advice and broking"]}
      />

      <TileList
        title="Who this page is for"
        text="Businesses and organisations we work with in this industry include:"
        items={industry.audiences}
        image={
          industry.slug === "transport-and-logistics"
            ? "/images/photos/transport-who-main.jpg"
            : industry.slug === "trades-and-construction"
              ? "/images/photos/trades-who-main.jpg"
              : industry.slug === "professional-services"
                ? "/images/photos/professional-who-main.jpg"
                : industry.slug === "food-and-hospitality"
                  ? "/images/photos/food-hospitality-who-main.jpg"
                  : industry.slug === "grocery-and-retail"
                    ? "/images/photos/grocery-retail-who-main.jpg"
                    : industry.slug === "fuel-and-automotive"
                      ? "/images/photos/fuel-automotive-who-main.jpg"
                      : industry.slug === "education"
                        ? "/images/photos/education-training-who-main.jpg"
                        : industry.slug === "health-and-care"
                          ? "/images/photos/health-care-who-main.jpg"
                          : industry.slug === "places-of-worship-and-community"
                            ? "/images/photos/worship-community-who-main.jpg"
                            : industry.slug === "caravan-parks-and-tourism"
                              ? "/images/photos/caravan-tourism-who-main.jpg"
                              : industry.slug === "accommodation"
                                ? "/images/photos/accommodation-who-main.jpg"
                                : industry.slug === "beauty-and-personal-services"
                                  ? "/images/photos/beauty-who-main.jpg"
                                  : industry.slug === "fitness-and-recreation"
                                    ? "/images/photos/fitness-who-main.jpg"
                                    : whoImg
        }
        itemImages={
          industry.slug === "transport-and-logistics"
            ? [
              "/images/photos/transport-who-1.jpg",
              "/images/photos/transport-who-2.jpg",
              "/images/photos/transport-who-3.jpg",
              "/images/photos/transport-who-4.jpg",
              "/images/photos/transport-who-5.jpg",
            ]
            : industry.slug === "trades-and-construction"
              ? [
                "/images/photos/trades-who-1.jpg",
                "/images/photos/trades-who-2.jpg",
                "/images/photos/trades-who-3.jpg",
                "/images/photos/trades-who-4.jpg",
                "/images/photos/trades-who-5.jpg",
                "/images/photos/trades-who-6.jpg",
              ]
              : industry.slug === "professional-services"
                ? [
                  "/images/photos/professional-who-1.jpg",
                  "/images/photos/professional-who-2.jpg",
                  "/images/photos/professional-who-3.jpg",
                  "/images/photos/professional-who-4.jpg",
                  "/images/photos/professional-who-5.jpg",
                ]
                : industry.slug === "food-and-hospitality"
                  ? [
                    "/images/photos/food-hospitality-who-1.jpg",
                    "/images/photos/food-hospitality-who-2.jpg",
                    "/images/photos/food-hospitality-who-3.jpg",
                    "/images/photos/food-hospitality-who-4.jpg",
                    "/images/photos/food-hospitality-who-5.jpg",
                    "/images/photos/food-hospitality-who-6.jpg",
                  ]
                  : industry.slug === "grocery-and-retail"
                    ? [
                      "/images/photos/grocery-retail-who-1.jpg",
                      "/images/photos/grocery-retail-who-2.jpg",
                      "/images/photos/grocery-retail-who-3.jpg",
                      "/images/photos/grocery-retail-who-4.jpg",
                      "/images/photos/grocery-retail-who-5.jpg",
                    ]
                    : industry.slug === "fuel-and-automotive"
                      ? [
                        "/images/photos/fuel-automotive-who-1.jpg",
                        "/images/photos/fuel-automotive-who-2.jpg",
                        "/images/photos/fuel-automotive-who-3.jpg",
                        "/images/photos/fuel-automotive-who-4.jpg",
                        "/images/photos/fuel-automotive-who-5.jpg",
                        "/images/photos/fuel-automotive-who-6.jpg",
                      ]
                      : industry.slug === "education"
                        ? [
                          "/images/photos/education-training-who-1.jpg",
                          "/images/photos/education-training-who-2.jpg",
                          "/images/photos/education-training-who-3.jpg",
                          "/images/photos/education-training-who-4.jpg",
                        ]
                        : industry.slug === "health-and-care"
                          ? [
                            "/images/photos/health-care-who-1.jpg",
                            "/images/photos/health-care-who-2.jpg",
                            "/images/photos/health-care-who-3.jpg",
                            "/images/photos/health-care-who-4.jpg",
                            "/images/photos/health-care-who-5.jpg",
                          ]
                          : industry.slug === "places-of-worship-and-community"
                            ? [
                              "/images/photos/worship-community-who-1.jpg",
                              "/images/photos/worship-community-who-2.jpg",
                              "/images/photos/worship-community-who-3.jpg",
                              "/images/photos/worship-community-who-4.jpg",
                              "/images/photos/worship-community-who-5.jpg",
                              "/images/photos/worship-community-who-6.jpg",
                              "/images/photos/worship-community-who-7.jpg",
                            ]
                            : industry.slug === "caravan-parks-and-tourism"
                              ? [
                                "/images/photos/caravan-tourism-who-1.jpg",
                                "/images/photos/caravan-tourism-who-2.jpg",
                                "/images/photos/caravan-tourism-who-3.jpg",
                                "/images/photos/caravan-tourism-who-4.jpg",
                              ]
                              : industry.slug === "accommodation"
                                ? [
                                  "/images/photos/accommodation-who-1.jpg",
                                  "/images/photos/accommodation-who-2.jpg",
                                  "/images/photos/accommodation-who-3.jpg",
                                  "/images/photos/accommodation-who-4.jpg",
                                  "/images/photos/accommodation-who-5.jpg",
                                ]
                                : industry.slug === "beauty-and-personal-services"
                                  ? [
                                    "/images/photos/beauty-who-1.jpg",
                                    "/images/photos/beauty-who-2.jpg",
                                    "/images/photos/beauty-who-3.jpg",
                                    "/images/photos/beauty-who-4.jpg",
                                  ]
                                  : industry.slug === "fitness-and-recreation"
                                    ? [
                                      "/images/photos/fitness-who-1.jpg",
                                      "/images/photos/fitness-who-2.jpg",
                                      "/images/photos/fitness-who-3.jpg",
                                      "/images/photos/fitness-who-4.jpg",
                                    ]
                                    : undefined
        }
        itemDetails={
          industry.slug === "transport-and-logistics"
            ? [
              "Single-truck operators protecting their prime mover, trailer, income downtime, and public liability on Australian roads.",
              "Multi-vehicle transport companies managing commercial motor fleets, driver cover, and streamlined single-policy renewals.",
              "Parcel, express, and last-mile delivery operators covered for vans, goods in transit, and third-party liability.",
              "Freight forwarders and supply-chain operators safeguarding cargo, warehousing, and contractual transit risks.",
              "Regional and interstate carriers protected against cargo loss, vehicle damage, and loading-bay incidents.",
            ]
            : industry.slug === "trades-and-construction"
              ? [
                "Licensed electricians and sparkies covered for public liability, tools, test equipment, and commercial utes.",
                "Plumbers, gasfitters, and drainers protected against accidental property damage, faulty workmanship, and tool theft.",
                "Carpenters, joiners, and cabinetmakers insuring workshops, portable power tools, and on-site liability.",
                "Residential and commercial builders managing contract works, builders warranty, plant, and subcontractor risks.",
                "Scaffolders, roofers, and height-access specialists covered for structural assembly, fall risks, and public liability.",
                "Project managers and site supervisors protecting multi-trade builds, compliance, and principal-controlled contracts.",
              ]
              : industry.slug === "professional-services"
                ? [
                  "Management, business, and strategy consultants covered for professional indemnity, advice errors, and client claims.",
                  "Engineers, architects, and project designers protected for design liability, site inspections, and contract requirements.",
                  "Accountants, bookkeepers, and financial advisers safeguarding client records, tax advice, and statutory compliance.",
                  "IT consultants, software developers, and tech agencies covered for cyber risks, data breaches, and service delivery.",
                  "Legal, marketing, HR, and specialist advisory firms protected against client disputes, office risks, and liability.",
                ]
                : industry.slug === "grocery-and-retail"
                  ? [
                    "Independent grocers and fresh food stores protecting stock, refrigeration, shopfronts, and customer liability.",
                    "Supermarkets managing high foot traffic, cold-chain spoilage, glass breakage, and multi-aisle property risks.",
                    "Convenience stores and corner shops covered for extended trading hours, theft, cash, and everyday liability.",
                    "Specialty retail shops safeguarding fit-outs, display stock, point-of-sale equipment, and product liability.",
                    "Shopping centres and retail landlords insuring shared buildings, common areas, and public liability.",
                  ]
                  : industry.slug === "fuel-and-automotive"
                    ? [
                      "Service stations and fuel forecourts protecting pumps, canopies, convenience stock, and environmental risks.",
                      "Independent mechanics covered for vehicles in care, faulty workmanship, tools, and workshop liability.",
                      "Automotive repair and service workshops insuring hoists, diagnostic gear, customer vehicles, and premises.",
                      "New and used car dealerships safeguarding showroom stock, test drives, transit, and statutory liability.",
                      "Automatic and hand car washes covered for equipment breakdown, water damage, and customer vehicle claims.",
                      "Car detailing and paint-protection specialists protected against surface damage, chemicals, and liability.",
                    ]
                    : industry.slug === "health-and-care"
                      ? [
                        "Residential and home aged care providers protecting care staff, facilities, medical malpractice, and liability.",
                        "Registered and unregistered NDIS providers covered for participant support, professional indemnity, and public liability.",
                        "Disability support and community care services safeguarding in-home care, transport, and staff safety.",
                        "Physiotherapists, occupational therapists, and allied health clinics insuring treatment liability and practice equipment.",
                        "Medical practices and clinics protected for clinical malpractice, patient records, cyber risks, and premises.",
                      ]
                      : industry.slug === "places-of-worship-and-community"
                        ? [
                          "Churches protecting heritage buildings, contents, sound equipment, congregations, and volunteer activities.",
                          "Mosques safeguarding prayer halls, community spaces, visitor liability, and property assets.",
                          "Temples insuring sacred spaces, cultural items, festivals, and public gatherings.",
                          "Religious organisations covered for multi-site operations, officeholders, pastoral care, and liability.",
                          "Community groups protecting shared halls, local events, equipment, and member activities.",
                          "Charities safeguarding fundraising events, volunteers, donated goods, and governance responsibilities.",
                          "Not for profit organisations covered for board liability, volunteer injury, premises, and community programs.",
                        ]
                        : industry.slug === "accommodation"
                          ? [
                            "Hotels protecting multi-storey buildings, guest rooms, dining venues, pools, and 24/7 public liability.",
                            "Motels safeguarding roadside units, car parks, signage, guest contents, and business interruption.",
                            "Serviced apartments covered for short-stay furnishings, common areas, water damage, and guest claims.",
                            "Guesthouses and boutique stays insuring heritage properties, gardens, breakfast service, and host liability.",
                            "Other accommodation businesses, including eco-retreats and lodges, protected for property and guest risks.",
                          ]
                          : industry.slug === "caravan-parks-and-tourism"
                            ? [
                              "Caravan parks protecting powered sites, amenities blocks, kiosks, guest vehicles, and public liability.",
                              "Holiday parks safeguarding cabins, pools, playgrounds, seasonal income, and storm or bushfire risks.",
                              "Camping grounds covered for unpowered sites, camp kitchens, bushfire exposure, and visitor injury claims.",
                              "Tourism operators insuring guided tours, hire equipment, passenger transport, and activity liability.",
                            ]
                            : industry.slug === "beauty-and-personal-services"
                              ? [
                                "Hairdressers and stylists covered for treatment liability, colour reactions, salon fit-outs, and client slips.",
                                "Barbershops protecting grooming services, clippers and tools, shopfront glass, and public liability.",
                                "Beauty salons and skin clinics insuring facials, waxing, nail services, laser treatments, and products.",
                                "Other personal service businesses, including spas and wellness studios, protected for treatment and premises risks.",
                              ]
                              : industry.slug === "fitness-and-recreation"
                                ? [
                                  "Gyms and health clubs protecting weights, cardio equipment, 24/7 access facilities, and member liability.",
                                  "Pilates, yoga, and boutique fitness studios covered for instruction liability, equipment, and premises.",
                                  "Personal trainers and coaches safeguarding outdoor bootcamps, programming advice, and client injury claims.",
                                  "Sporting organisations and clubs insuring participants, volunteers, clubhouses, and match-day events.",
                                ]
                                : undefined
        }
      />


      <section className="relative z-10 px-6 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto max-w-[90rem]">
          <SectionIntro title="Activities and risks" text="Everyday activities in this industry and the risks that can come with them." className="mb-8 md:mb-10" />
          <ListRows items={industry.risks.map((r) => ({ title: r.title, description: r.text }))} />
        </div>
      </section>

      <ImageBand
        image={
          industry.slug === "transport-and-logistics"
            ? "/images/photos/transport-how-kooo-helps.jpg"
            : industry.slug === "trades-and-construction"
              ? "/images/photos/trades-how-kooo-helps.jpg"
              : industry.slug === "professional-services"
                ? "/images/photos/professional-how-kooo-helps.jpg"
                : industry.slug === "food-and-hospitality"
                  ? "/images/photos/food-hospitality-how-kooo-helps.jpg"
                  : industry.slug === "grocery-and-retail"
                    ? "/images/photos/grocery-retail-how-kooo-helps.jpg"
                    : industry.slug === "fuel-and-automotive"
                      ? "/images/photos/fuel-automotive-how-kooo-helps.jpg"
                      : industry.slug === "education"
                        ? "/images/photos/education-training-how-kooo-helps.jpg"
                        : industry.slug === "health-and-care"
                          ? "/images/photos/health-care-how-kooo-helps.jpg"
                          : industry.slug === "places-of-worship-and-community"
                            ? "/images/photos/worship-community-how-kooo-helps.jpg"
                            : industry.slug === "caravan-parks-and-tourism"
                              ? "/images/photos/caravan-tourism-how-kooo-helps.jpg"
                              : industry.slug === "accommodation"
                                ? "/images/photos/accommodation-how-kooo-helps.jpg"
                                : industry.slug === "beauty-and-personal-services"
                                  ? "/images/photos/beauty-how-kooo-helps.jpg"
                                  : industry.slug === "fitness-and-recreation"
                                    ? "/images/photos/fitness-how-kooo-helps.jpg"
                                    : helpImg
        }
        title="How Kooo helps"
        text={industry.howWeHelp}
        link={{ label: "Claims support", href: "/claims" }}
      />

      <section className="relative z-10 px-6 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[90rem]">
          <SectionIntro
            title="Insurance options"
            text="Cover commonly considered in this industry. Select an option to read more about the insurance itself."
            className="mb-8 md:mb-10"
          />
          <ListRows items={insuranceRows} />
        </div>
      </section>

      <ChecklistPanel
        image={panelImg}
        columns={[
          { title: "Things to consider", items: industry.considerations },
          { title: "Information for a quote", intro: "It helps to have these ready. If you don’t have everything, contact us anyway.", items: industry.quoteInfo },
        ]}
      />

      <PageFaqs
        items={industry.faqs}
        image={
          industry.slug === "transport-and-logistics"
            ? "/images/photos/transport-faqs.jpg"
            : industry.slug === "trades-and-construction"
              ? "/images/photos/trades-faqs.jpg"
              : industry.slug === "professional-services"
                ? "/images/photos/professional-faq.jpg"
                : industry.slug === "food-and-hospitality"
                  ? "/images/photos/food-hospitality-faq.jpg"
                  : industry.slug === "grocery-and-retail"
                    ? "/images/photos/grocery-retail-faq.jpg"
                    : industry.slug === "fuel-and-automotive"
                      ? "/images/photos/fuel-automotive-faq.jpg"
                      : industry.slug === "education"
                        ? "/images/photos/education-faq.jpg"
                        : industry.slug === "health-and-care"
                          ? "/images/photos/health-care-faq.jpg"
                          : industry.slug === "places-of-worship-and-community"
                            ? "/images/photos/worship-community-faq.jpg"
                            : industry.slug === "accommodation"
                              ? "/images/photos/accommodation-faq.jpg"
                              : industry.slug === "caravan-parks-and-tourism"
                                ? "/images/photos/caravan-tourism-faq.jpg"
                                : industry.slug === "beauty-and-personal-services"
                                  ? "/images/photos/beauty-faq.jpg"
                                  : industry.slug === "fitness-and-recreation"
                                    ? "/images/photos/fitness-faq.jpg"
                                    : faqImg
        }
      />

      <RelatedCards title="Insurance for this industry" cards={productCards} />
      <RelatedCards title="Related industries" cards={industryCards} />

      <CtaBand
        title={`Talk to us about ${industry.name.toLowerCase()} insurance`}
        text="Tell us about your business and what you’d like to insure. We’ll talk through the options available. Information on this page is general in nature and doesn’t take your objectives, financial situation or needs into account."
        label={`Call ${contact.phone}`}
        href={contact.phoneHref}
        aside={<QuoteAside insuranceType={`${industry.name} insurance`} />}
      />
    </>
  );
}
