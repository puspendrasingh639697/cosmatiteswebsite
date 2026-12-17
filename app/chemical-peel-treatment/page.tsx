"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import chemicalPeelData from "@/app/data/chemical-peel-treatment.json";
import Footer from "../components/Footer";

interface PeelTypeItem {
  title: string;
  description: string;
}

interface PeelBenefitItem {
  title: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface ChemicalPeelPageData {
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    primaryCtaText: string;
    primaryCtaHref: string;
    secondaryCtaText: string;
    secondaryCtaHref: string;
    image: string;
    imageAlt: string;
  };
  revitalizeSection: {
    heading: string;
    subHeading: string;
    description: string;
    typesHeading: string;
    types: PeelTypeItem[];
  };
  benefitsAndCareSection: {
    image: string;
    imageAlt: string;
    benefitsHeading: string;
    benefits: PeelBenefitItem[];
    careHeading: string;
    careBullets: string[];
    ctaText: string;
    ctaHref: string;
  };
  appointmentSidebar: {
    formTitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    messagePlaceholder: string;
    submitLabel: string;
    successMessage: string;
    clinicLabel: string;
    clinicAddress: string;
    clinicHours: string;
    mapTitle: string;
    mapEmbedUrl: string;
    directionsUrl: string;
  };
  faqSection: {
    heading: string;
    defaultOpenIndex: number;
    items: FaqItem[];
  };
  footerSection: {
    brandName: string;
    brandTagline: string;
    addressTitle: string;
    addressLines: string[];
    phoneTitle: string;
    phoneDisplay: string;
    phoneHref: string;
    hoursNote: string;
    emailTitle: string;
    emailDisplay: string;
    emailHref: string;
    copyrightText: string;
  };
}

const data = chemicalPeelData as ChemicalPeelPageData;



export default function ChemicalPeelTreatmentPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(
    data.faqSection.defaultOpenIndex
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || mobile.trim().length < 10) return;
    setSubmitted(true);
  };

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-[#F8F5EF] text-[#263C32]">
      {/* Full-Bleed Overlay Banner (/lip/chemicalpel.png) */}
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] sm:min-h-[430px] lg:min-h-[570px]">
        <img
          src={data.hero.image}
          alt={data.hero.imageAlt}
          className="absolute inset-0 block h-full w-full select-none object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#00583F]/90 via-[#263C32]/75 to-[#263C32]/35"
        />

        <div className="relative z-10 w-full px-6 py-10 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            

            <h1 className="mt-2.5 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[44px]">
              {data.hero.titlePrefix}{" "}
              <span className="text-[#D6B65C]">{data.hero.titleHighlight}</span>
            </h1>

            <p className="mt-3 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm">
              {data.hero.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={data.hero.primaryCtaHref}
                className="inline-flex items-center rounded-md border border-[#D6B65C] bg-[#D6B65C] px-5 py-2.5 text-xs font-bold text-[#263C32] transition hover:bg-[#00583F] hover:text-white sm:text-sm"
              >
                {data.hero.primaryCtaText}
              </a>

              <a
                href={data.hero.secondaryCtaHref}
                className="inline-flex items-center rounded-md border border-white/70 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-2xs transition hover:border-[#D6B65C] hover:bg-[#00583F]/80 sm:text-sm"
              >
                {data.hero.secondaryCtaText}
              </a>
            </div>
          </div>
        </div>
      </section>

            {/* Chemical Peel Complete Guide Section */}
      <section
        id="chemical-peel-overview"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-14"
      >
        <div className="mx-auto max-w-6xl px-6 text-black sm:px-8">
          {/* Eyebrow */}
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00583F]">
            Clinical Dermatology &amp; Skin Resurfacing
          </p>

          <h2 className="mt-2 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Best Chemical Peel Treatment — Renewed Tone, Texture &amp; Clarity
          </h2>

          <p className="mt-2 text-sm font-semibold text-[#00583F]">
            Complete Website Service Guide: Superficial, Medium &amp; Deep Peels for Acne, Hyperpigmentation, Melasma, Fine Lines &amp; Dull Skin
          </p>

          <p className="mt-4 text-sm leading-[1.8] text-black">
            Reveal brighter, smoother, and more even-toned skin through medically
            supervised Chemical Peel Treatment. By applying a precisely
            formulated exfoliating solution to the skin, chemical peels dissolve
            dull surface cells, accelerate healthy epidermal turnover, and
            stimulate dermal renewal to address pigmentation, congestion, uneven
            texture, and early photoaging.
          </p>

          {/* What Is a Chemical Peel */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            What Is a Chemical Peel Treatment?
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            A Chemical Peel is a controlled dermatological skin-resurfacing
            procedure in which a calibrated acid or enzymatic solution is applied
            to clean skin for a carefully monitored duration. The solution
            loosens bonds between dead corneocytes on the surface and, depending
            on its strength and depth, encourages controlled regeneration of
            fresher, healthier skin layers beneath.
          </p>
          <p className="mt-3 text-sm leading-[1.8] text-black">
            Rather than acting as a harsh &ldquo;burn,&rdquo; modern clinical peels are
            selected according to skin type, barrier health, and specific
            concerns—ranging from gentle, zero-downtime glow peels to targeted
            medium-depth resurfacing peels.
          </p>

          {/* Peel Depths Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Peel Depths: Superficial, Medium &amp; Deep
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Peel Depth</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Target Skin Layer</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Primary Concerns Treated</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Recovery &amp; Downtime</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["Superficial Peels", "Outer epidermis (stratum corneum & upper epidermis)", "Dullness, mild acne, clogged pores, uneven tone, rough texture.", "Minimal to none; light flaking for 2–4 days; serial sessions recommended."],
                  ["Medium-Depth Peels", "Full epidermis into upper papillary dermis", "Stubborn hyperpigmentation, melasma (carefully selected), moderate acne marks, fine lines.", "Noticeable redness, darkening, and peeling for 5–7 days; social downtime advised."],
                  ["Deep Peels", "Deep reticular dermis", "Severe photoaging, deep etched wrinkles, pronounced textural irregularities.", "Extended medical recovery, swelling, and strict post-procedure care; higher risk profile."],
                ].map(([depth, layer, concerns, downtime], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{depth}</td>
                    <td className="px-3 py-2.5">{layer}</td>
                    <td className="px-3 py-2.5">{concerns}</td>
                    <td className="px-3 py-2.5">{downtime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Common Ingredients */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Common Chemical Peel Ingredients &amp; How They Work
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Alpha Hydroxy Acids (AHAs — Glycolic, Lactic, Mandelic Acid):</strong> Water-soluble acids that exfoliate surface dead skin cells, improve brightness, and boost hydration (especially lactic and mandelic acids, which are gentler and well suited for sensitive or melanin-rich skin).</li>
            <li><strong>Beta Hydroxy Acid (BHA — Salicylic Acid):</strong> Oil-soluble acid that penetrates sebum-filled pores to clear blackheads, whiteheads, excess oil, and acne-prone congestion while offering calming anti-inflammatory properties.</li>
            <li><strong>Trichloroacetic Acid (TCA):</strong> Versatile resurfacing agent used in tailored concentrations to address stubborn discoloration, sun damage, and uneven skin texture.</li>
            <li><strong>Specialized Pigment-Targeting Blends (e.g., Kojic, Azelaic, Phytic, or Retinoic Blends):</strong> Multi-ingredient clinical formulations designed to regulate excess melanin production and improve blotchy tone safely.</li>
          </ul>

          {/* Skin Concerns Addressed */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Skin Concerns Addressed by Chemical Peels
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Hyperpigmentation &amp; Post-Inflammatory Marks:</strong> Helps fade dark spots left behind after acne breakouts, minor injuries, or sun exposure.</li>
            <li><strong>Melasma &amp; Uneven Complexion:</strong> Supports gradual tone balancing when combined with strict daily sun protection and dermatologist-guided pigment care.</li>
            <li><strong>Acne &amp; Clogged Pores:</strong> Clears follicular debris, reduces surface oiliness, and refines pore appearance.</li>
            <li><strong>Fine Lines, Dullness &amp; Rough Texture:</strong> Encourages fresh cell turnover for smoother, softer, more radiant-looking skin.</li>
            <li><strong>Skin Tone &amp; Melanin Safety:</strong> In melanin-rich skin tones, aggressive or poorly matched peels can trigger post-inflammatory hyperpigmentation (PIH). Proper pre-conditioning, gentle acid selection (such as mandelic, lactic, or low-strength salicylic/blended peels), and diligent sunscreen use are essential.</li>
          </ul>

          {/* Step-by-Step */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Step-by-Step Procedure &amp; Session Experience
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-[1.8] text-black">
            <li><strong>Skin Evaluation &amp; Preparation:</strong> A dermatologist assesses your skin type, sensitivity, active breakouts, and pigment history to choose the right peel formulation and strength.</li>
            <li><strong>Cleansing &amp; Degreasing:</strong> Makeup, sunscreen, and excess surface sebum are thoroughly cleansed so the peel penetrates evenly.</li>
            <li><strong>Peel Application &amp; Monitoring:</strong> The solution is applied in measured layers while your provider monitors skin response, tingling, or warmth—and neutralizes or removes it at the exact right endpoint.</li>
            <li><strong>Soothing &amp; Sun Protection:</strong> Calming recovery care and broad-spectrum sunscreen are applied before you head home.</li>
          </ol>

          {/* Pre & Post Care */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Pre-Treatment &amp; Post-Treatment Care Guidelines
          </h2>

          <h3 className="mt-4 text-xl font-bold text-[#00583F]">Before Your Peel</h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li>Pause strong topical retinoids, exfoliating acids, scrubs, and waxing or threading on the treatment area for 3 to 5 days prior unless instructed otherwise.</li>
            <li>Avoid unprotected sun exposure and tanning, and inform your doctor about any history of cold sores, recent procedures, or oral/topical medications.</li>
          </ul>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">Aftercare Rules</h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Do Not Pick or Peel Flaking Skin:</strong> Let peeling or flaking shed naturally so underlying new skin heals smoothly without dark marks or scarring.</li>
            <li><strong>Prioritize Gentle Hydration &amp; Sunscreen:</strong> Use a mild cleanser, barrier-repair moisturizer, and broad-spectrum SPF 50 daily; avoid harsh actives, saunas, steam, and heavy sweating until skin fully recovers.</li>
          </ul>

        
        </div>
      </section>
           {/* Frequently Asked Questions Accordion (10 Q) */}
      <section
        aria-labelledby="chemical-peel-faq-heading"
        className="w-full  bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden  p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden ">
                <img
                  src="/gallery/gallery1.png"
                  alt="Chemical Peel Treatment at La Medix Clinic"
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right: FAQ Accordion (10 Q) */}
          <div className="lg:col-span-7">
            

            <h2
              id="chemical-peel-faq-heading"
              className="mt-2 text-3xl font-bold text-[#00583F] sm:text-4xl"
            >
              Frequently Asked Questions (Patient FAQ)
            </h2>

            <div className="mt-6 space-y-3">
              {[
                ...data.faqSection.items,
                {
                  question: "How many chemical peel sessions will I need?",
                  answer:
                    "While a single peel can leave skin looking fresher, most concerns like acne congestion, uneven tone, or dark spots respond best to a series of 3 to 6 sessions spaced 2 to 4 weeks apart, depending on peel depth and skin response.",
                },
                {
                  question: "Does a chemical peel hurt?",
                  answer:
                    "Superficial and medium peels commonly cause temporary tingling, stinging, or mild warmth during application that subsides quickly once neutralized or removed.",
                },
                {
                  question: "Who should avoid chemical peels?",
                  answer:
                    "Chemical peels may be postponed or avoided if you have active skin infections, open wounds, severe eczema/dermatitis flares, recent isotretinoin use (as advised by your dermatologist), pregnancy/breastfeeding for certain active ingredients, or a history of poor scar healing.",
                },
              ]
                .slice(0, 10)
                .map((faq, index) => {
                  const isOpen = openFaqIndex === index;

                  return (
                    <div
                      key={faq.question}
                      className={`rounded-sm border transition-colors ${
                        isOpen
                          ? "border-[#D6B65C] bg-white shadow-2xs"
                          : "border-[#E8DCD0] bg-white/80 hover:border-[#D6B65C]/70"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleFaq(index)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="text-xs font-bold text-[#00583F] sm:text-sm">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-lg font-bold leading-none text-[#00583F] select-none"
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#E8DCD0] px-5 pt-3 pb-4">
                          <p className="text-xs leading-[1.75] text-[#263C32] sm:text-sm">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </section>
      <Footer/>
      
    </main>
  );
}


