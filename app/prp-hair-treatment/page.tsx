"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import prpData from "@/app/data/prp-hair-treatment.json";
import GetInTouchSection from "../about/GetInTouchSection";
import Footer from "../components/Footer";

interface BenefitCardItem {
  title: string;
  description: string;
}

interface ProcedureStepItem {
  step: string;
  description: string;
}

interface ResultStageItem {
  title: string;
  bullets: string[];
}

interface FaqItem {
  question: string;
  answer: string;
}

interface PrpPageData {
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
  introSection: {
    heading: string;
    paragraphs: string[];
  };
  whatIsSection: {
    heading: string;
    paragraphs: string[];
    steps: string[];
    closingParagraphs: string[];
  };
  whyBestSection: {
    heading: string;
    intro: string;
    items: BenefitCardItem[];
    closing: string;
  };
  candidateSection: {
    heading: string;
    lead: string;
    intro: string;
    bullets: string[];
    closing: string;
  };
  procedureSection: {
    heading: string;
    intro: string;
    steps: ProcedureStepItem[];
    closing: string;
  };
  resultsSection: {
    heading: string;
    intro: string;
    stages: ResultStageItem[];
    closingLines: string[];
  };
  costSection: {
    heading: string;
    intro: string;
    priceIntro: string;
    priceRanges: string[];
    priceDependsIntro: string;
    priceDependsBullets: string[];
    closing: string;
  };
  costFactorsSection: {
    heading: string;
    intro: string;
    factors: BenefitCardItem[];
    closing: string;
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
    image: string;
    imageAlt: string;
    defaultOpenIndex: number;
    items: FaqItem[];
  };
  consultationCtaSection: {
    heading: string;
    paragraphs: string[];
    ctaText: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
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

const data = prpData as PrpPageData;


export default function PrpHairTreatmentPage() {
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
    <main className="w-full bg-[#F8F5EF] text-[#263C32] sans-serif]">
      {/* Full-Bleed Overlay Banner (/image/ganja.jpg) */}
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] sm:min-h-[430px] lg:min-h-[550px]">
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
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6B65C]">
                {data.hero.eyebrow}
              </p>
            </div>

            <h1 className="mt-2.5 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[44px]">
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

           {/* PRP Complete Guide Section */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-8xl px-6 text-black sm:px-8">
          {/* What Is PRP */}
          <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            What Is PRP (Platelet-Rich Plasma) Treatment?
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            Platelet-Rich Plasma (PRP) therapy is a regenerative medical and
            aesthetic procedure derived from a small sample of the patient&apos;s
            own blood. Human blood consists of red blood cells, white blood
            cells, plasma, and platelets. While platelets are widely known for
            clotting blood, they also store high concentrations of bioactive
            proteins and healing growth factors.
          </p>
          <p className="mt-3 text-sm leading-[1.8] text-black">
            By spinning a blood sample in a medical-grade centrifuge,
            practitioners isolate and concentrate these platelets—typically
            achieving 3 to 5 times the baseline platelet concentration—suspended
            in nutrient-rich plasma. When re-introduced into targeted areas of
            the scalp or skin, this golden serum triggers localized cellular
            regeneration, improved blood supply, and collagen synthesis.
          </p>

          {/* Key Bioactive Growth Factors */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Key Bioactive Growth Factors Inside PRP
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>PDGF (Platelet-Derived Growth Factor):</strong> Stimulates cell replication, hair follicle dermal papilla growth, and new blood vessel formation.</li>
            <li><strong>VEGF (Vascular Endothelial Growth Factor):</strong> Enhances microcirculation and oxygen delivery to weakened hair roots and aging skin tissue.</li>
            <li><strong>TGF-β (Transforming Growth Factor-Beta):</strong> Regulates collagen and elastin matrix remodeling for firmer, thicker skin.</li>
            <li><strong>EGF (Epidermal Growth Factor):</strong> Accelerates surface skin renewal, smoothing fine lines, dullness, and uneven texture.</li>
            <li><strong>IGF-1 (Insulin-Like Growth Factor-1):</strong> Supports healthy hair shaft thickness and extends the active growth (anagen) phase of hair follicles.</li>
          </ul>

          {/* Major Applications Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Major Applications of PRP Treatment
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Treatment Area</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Target Concerns Addressed</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Clinical Benefits &amp; Expected Outcome</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  [
                    "PRP Hair Restoration (Scalp Therapy)",
                    "Androgenetic alopecia (male & female pattern thinning), excessive hair shedding, post-stress hair fall, and weak transplant grafts.",
                    "Reduces active hair fall, thickens miniaturized hair strands, increases scalp density, and supports hair transplant recovery.",
                  ],
                  [
                    "PRP Facial Rejuvenation (Vampire Facial / Skin PRP)",
                    "Dull skin tone, fine lines, enlarged pores, sun damage, and early loss of facial elasticity.",
                    "Boosts natural collagen and elastin, refines skin texture, restores healthy luminosity, and improves overall firmness.",
                  ],
                  [
                    "PRP for Acne Scars (Often paired with Microneedling)",
                    "Atrophic rolling scars, boxcar scars, and uneven post-acne skin texture.",
                    "Accelerates wound healing inside micro-channels and fills depressed scar tissue with fresh collagen.",
                  ],
                  [
                    "Under-Eye PRP (Tear Trough & Dark Circles)",
                    "Thin, crepey under-eye skin, hollowness, fine crow's feet, and vascular dark circles.",
                    "Thickens fragile under-eye dermis naturally without the puffiness or Tyndall risk sometimes seen with fillers.",
                  ],
                ].map(([area, concerns, benefits], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{area}</td>
                    <td className="px-3 py-2.5">{concerns}</td>
                    <td className="px-3 py-2.5">{benefits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Step-by-Step PRP Procedure */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Step-by-Step PRP Procedure Walkthrough
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-[1.8] text-black">
            <li><strong>Clinical Consultation &amp; Scalp/Skin Mapping:</strong> A dermatologist or trichologist examines your hair follicle density or skin concerns, reviews medical history, and outlines a customized session schedule.</li>
            <li><strong>Simple Blood Draw:</strong> A small volume of blood (typically 10 mL to 20 mL, similar to a routine lab test) is drawn cleanly from your arm into specialized sterile PRP tubes.</li>
            <li><strong>Precision Centrifugation:</strong> The collection tubes are placed in a calibrated medical centrifuge and spun at controlled speeds for 8 to 15 minutes to separate red blood cells from platelet-rich plasma.</li>
            <li><strong>Area Cleansing &amp; Topical Numbing:</strong> The scalp or face is cleansed with antiseptic, and a topical anesthetic cream is applied for 20 to 30 minutes to ensure maximum comfort.</li>
            <li><strong>Targeted Micro-Injections or Microneedling:</strong> The concentrated PRP is carefully injected into thinning scalp zones using ultra-fine needles or applied across facial skin with medical microneedling.</li>
            <li><strong>Soothing Finish:</strong> The area is gently cleaned, and patients receive clear post-care instructions before returning home the same day.</li>
          </ol>
          <p className="mt-3 text-sm leading-[1.8] text-black">
            <strong>100% Natural &amp; Biocompatible:</strong> Because PRP is prepared exclusively from your own blood, there is virtually zero risk of allergic reaction, rejection, or foreign-body granulomas.
          </p>

          {/* PRP vs Others Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            PRP vs. Other Hair &amp; Skin Treatments
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Comparison Factor</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">PRP Therapy</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">GFC (Growth Factor Concentrate)</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Topical Medications / Serums</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  [
                    "Source",
                    "Autologous (patient's own blood)",
                    "Autologous acellular growth factor extract",
                    "Synthetic or botanical topical formulas",
                  ],
                  [
                    "Delivery Depth",
                    "Direct intradermal / follicular delivery",
                    "Direct intradermal delivery",
                    "Surface epidermal absorption",
                  ],
                  [
                    "Sessions Required",
                    "4 to 6 sessions spaced 4 weeks apart",
                    "3 to 4 sessions spaced 4 weeks apart",
                    "Daily continuous home application",
                  ],
                  [
                    "Downtime",
                    "Minimal (mild redness/tenderness for 24 hrs)",
                    "Minimal (less than 24 hrs)",
                    "None",
                  ],
                ].map(([factor, prp, gfc, topical], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{factor}</td>
                    <td className="px-3 py-2.5">{prp}</td>
                    <td className="px-3 py-2.5">{gfc}</td>
                    <td className="px-3 py-2.5">{topical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Candidates & Contraindications */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Ideal Candidates &amp; Contraindications
          </h2>

          <h3 className="mt-4 text-xl font-bold text-[#00583F]">
            Who Benefits Most from PRP?
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li>Men and women experiencing early-to-moderate hair thinning where active follicles are still present.</li>
            <li>Patients seeking natural skin rejuvenation, acne scar improvement, or under-eye strengthening without synthetic fillers.</li>
            <li>Individuals undergoing hair transplantation who want faster graft healing and stronger regrowth.</li>
          </ul>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">
            Who Should Avoid PRP Treatment?
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li>Patients with active scalp or facial infections, open wounds, or severe uncontrolled autoimmune skin disorders.</li>
            <li>Individuals with low platelet counts (thrombocytopenia), bleeding or clotting disorders, or active blood cancers.</li>
            <li>Pregnant or breastfeeding women, or individuals taking systemic blood-thinning medications that cannot be safely paused.</li>
            <li>Completely bald areas with long-standing scarred or absent hair follicles (where surgical hair transplant is more appropriate).</li>
          </ul>

          {/* Pre & Post Care */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Pre-Treatment &amp; Post-Treatment Care Guidelines
          </h2>

          <h3 className="mt-4 text-xl font-bold text-[#00583F]">
            Before Your PRP Session
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Hydrate Well:</strong> Drink plenty of water for 24 to 48 hours prior to your appointment to make blood collection smooth and optimize plasma yield.</li>
            <li><strong>Avoid Anti-Inflammatory Medications:</strong> Unless prescribed by a physician, avoid NSAIDs (ibuprofen, aspirin, naproxen) for 3 to 5 days before treatment, as they can blunt platelet activation.</li>
            <li><strong>Clean Hair &amp; Skin:</strong> Wash your hair on the morning of scalp PRP without applying styling gels, oils, or hair fibers.</li>
          </ul>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">
            After Your PRP Session
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Wait Before Washing:</strong> Avoid washing your hair or applying harsh cleansers to the face for at least 12 to 24 hours after treatment.</li>
            <li><strong>Skip Heat &amp; Heavy Sweating:</strong> Avoid intense workouts, saunas, steam rooms, and swimming pools for 24 to 48 hours.</li>
            <li><strong>Sun Protection:</strong> For facial PRP, apply a gentle broad-spectrum SPF 50 sunscreen starting the next morning and avoid direct midday sun for 3 days.</li>
            <li><strong>Avoid Harsh Actives:</strong> Pause retinoids, exfoliating acids, and chemical hair dyes for 3 to 5 days post-procedure.</li>
          </ul>

        </div>
      </section>

          {/* Frequently Asked Questions Section (/image/ganja1.webp) */}
      <section
        aria-labelledby="prp-faq-heading"
        className="w-full  bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: FAQ Accordion (7 Q) */}
          <div className="lg:col-span-6">
           

            <h2
              id="prp-faq-heading"
              className="mt-2 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold text-[#00583F] sm:text-4xl"
            >
              {data.faqSection.heading}
            </h2>

            <div className="mt-6 space-y-3">
              {data.faqSection.items.slice(0, 7).map((faq, index) => {
                const isOpen = openFaqIndex === index;

                return (
                  <div
                    key={faq.question}
                    className={`rounded-xl border transition-colors ${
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

          {/* Right: Bigger Image (lg:col-span-6, taller aspect) */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden p-3 shadow-md">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={data.faqSection.image}
                  alt={data.faqSection.imageAlt}
                  className="block h-full w-full scale-105 select-none object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

           {/* Book a Consultation CTA Section */}
      <section className="w-full  bg-[#D6B65C] py-12 sm:py-16">
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Image */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden shadow-xs">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={data.consultationCtaSection.image}
                  alt={data.consultationCtaSection.imageAlt}
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Copy + CTA */}
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl lg:text-[36px]">
              Book a Consultation for PRP Treatment
            </h2>

            <div className="space-y-3 text-sm leading-[1.8] text-[#263C32]">
              <p>
                Hair fall does not fix itself. The earlier you act, the better
                your results.
              </p>
              <p>
                If you are searching for the best PRP treatment, schedule a
                consultation at La Medix Clinic, Meera Bagh, Paschim Vihar,
                Delhi-87. A proper scalp evaluation, honest guidance, and a
                customized plan can make all the difference.
              </p>
              <p>
                Visit the clinic at Meera Bagh, Paschim Vihar, Delhi-87, and
                take the first step toward stronger, healthier hair.
              </p>
              <p>
                Your hair deserves medical precision, not guesswork.
              </p>
            </div>

            <div className="pt-2">
              <a
                href="#schedule-appointment"
                className="inline-flex items-center gap-2.5 rounded-md border border-[#D6B65C] bg-[#00583F] px-6 py-3 text-xs font-bold tracking-wider text-white transition hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
              >
                <span>MAKE AN APPOINTMENT</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <GetInTouchSection />
      <Footer/>

  
    </main>
  );
}
