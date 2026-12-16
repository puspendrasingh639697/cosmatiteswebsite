"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import threadLiftData from "@/app/data/thread-lift-treatment.json";
import Footer from "../components/Footer";
import GetInTouchSection from "../about/GetInTouchSection";

interface StepItem {
  step: string;
  description: string;
}

interface FeatureCardItem {
  title: string;
  description: string;
}

interface ComparisonColumnItem {
  title: string;
  bullets: string[];
}

interface ResultStageItem {
  title: string;
  bullets: string[];
}

interface FaqItem {
  question: string;
  answer: string;
}

interface ThreadLiftPageData {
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
  };
  howItWorksSection: {
    heading: string;
    intro: string;
    steps: StepItem[];
    closing: string;
  };
  benefitsSection: {
    heading: string;
    intro: string;
    items: FeatureCardItem[];
    closing: string;
  };
  areasSection: {
    heading: string;
    intro: string;
    areas: FeatureCardItem[];
    closing: string;
  };
  candidateSection: {
    heading: string;
    lead: string;
    intro: string;
    bullets: string[];
    closing: string;
  };
  comparisonSection: {
    heading: string;
    intro: string;
    columns: ComparisonColumnItem[];
    closing: string;
  };
  whyChooseSection: {
    heading: string;
    intro: string;
    items: FeatureCardItem[];
    closing: string;
  };
  resultsSection: {
    heading: string;
    intro: string;
    stages: ResultStageItem[];
    recoveryNote: string;
  };
  costSection: {
    heading: string;
    intro: string;
    bullets: string[];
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

const data = threadLiftData as ThreadLiftPageData;


export default function ThreadLiftTreatmentPage() {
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
    <main className="w-full bg-[#F8F5EF] text-[#263C32] ">
      {/* Full-Bleed Overlay Banner (/lip/threadlift.png) */}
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
      {/* Thread Lift Complete Guide Section */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-6 text-black sm:px-8">
          {/* Eyebrow */}
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00583F]">
            Minimally Invasive Facial Contouring &amp; Lifting
          </p>

          <h2 className="mt-2 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Best Thread Lift Treatment — Instant Non-Surgical Lift &amp; Collagen Support
          </h2>

          <p className="mt-2 text-sm font-semibold text-[#00583F]">
            Complete Website Service Guide: PDO, PLLA &amp; PCL Biodegradable Threads for Mid-Face Elevation, Jawline Sculpting, Fox Eye Lift &amp; Neck Tightening
          </p>

          <p className="mt-4 text-sm leading-[1.8] text-black">
            Achieve a visibly lifted, firmer, and more sculpted facial profile in
            under an hour without scalpels, surgical scars, or weeks of recovery.
            Thread Lift Treatment uses sterile, medical-grade dissolvable sutures
            placed delicately beneath the skin to reposition sagging facial
            tissue immediately while stimulating a long-lasting scaffold of
            natural collagen and elastin.
          </p>

          {/* What Is a Thread Lift */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            What Is a Thread Lift Treatment?
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            A Thread Lift (often referred to as a &ldquo;lunchtime facelift&rdquo;) is a minimally invasive cosmetic procedure designed to counteract gravity-induced skin laxity in the brows, cheeks, jawline, and neck. Using ultra-fine blunt-tip cannulas or needles, an experienced aesthetic physician inserts biocompatible, absorbable surgical sutures into the subdermal plane.
          </p>
          <p className="mt-3 text-sm leading-[1.8] text-black">
            Unlike traditional facelift surgery—which requires incisions and excision of excess skin—a thread lift delivers a dual-action rejuvenation mechanism:
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Immediate Mechanical Elevation:</strong> Microscopic barbs, cogs, or cones along the thread gently anchor into lax subcutaneous tissue, allowing the practitioner to lift and suspend drooping contours upward immediately.</li>
            <li><strong>Biological Collagen Neogenesis:</strong> As the body safely absorbs the suture material over 6 to 18 months, fibroblasts surround each thread with a dense, supportive matrix of fresh Type I and Type III collagen, sustaining skin firmness long after the threads dissolve.</li>
          </ul>

          {/* PDO vs PLLA vs PCL Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Types of Thread Materials: PDO vs. PLLA vs. PCL
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            Modern aesthetic medicine utilizes three primary FDA-cleared biodegradable polymers—each long trusted in cardiovascular and reconstructive surgery—tailored to different skin thicknesses and longevity goals.
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Thread Polymer</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Absorption &amp; Longevity</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Key Characteristics</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Best Clinical Applications</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["PDO (Polydioxanone)", "Dissolves in 6–8 months; results last 12–15 months.", "Flexible, well-tolerated, strong initial tensile grip, predictable healing.", "First-time thread lift patients, jawline sculpting, cheek lift, under-eye tightening."],
                ].map(([polymer, longevity, chars, apps], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{polymer}</td>
                    <td className="px-3 py-2.5">{longevity}</td>
                    <td className="px-3 py-2.5">{chars}</td>
                    <td className="px-3 py-2.5">{apps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Thread Designs */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Thread Designs &amp; Structural Profiles
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Cog / Barbed Threads (Molded or Laser-Cut):</strong> Feature tiny bidirectional or multidirectional hooks that grip sagging tissue firmly to provide genuine anti-gravity lifting of heavy cheeks, jowls, and brows.</li>
            <li><strong>Mono (Smooth) Threads:</strong> Hair-thin, smooth sutures placed in a mesh or cross-hatch grid beneath thin skin to tighten crepey texture, soften fine lines, and improve skin elasticity without pulling.</li>
            <li><strong>Screw / Tornado Threads:</strong> Single or braided threads intertwined around the insertion needle to create gentle localized volume and collagen density in sunken areas such as nasolabial folds or marionette lines.</li>
            <li><strong>Cone Threads (Silhouette-Style):</strong> Bidirectional absorbable cones suspended along a PLLA suture that anchor smoothly into deeper facial fat pads for strong mid-face repositioning.</li>
          </ul>

          {/* Treatment Areas Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Popular Treatment Areas &amp; Aesthetic Benefits
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Target Zone</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Concern Addressed</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Visible Outcome</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["Mid-Face & Cheek Lift", "Flattened cheeks and descending malar fat pads deepening smile lines.", "Elevates cheekbones and softens heavy nasolabial folds naturally."],
                  ["Jawline & Jowl Contouring", "Early jowls, blurred mandibular border, and lower-face heaviness.", "Pulls lax lower tissue upward to restore a crisp, youthful V-line contour."],
                  ["Brow & Fox Eye Lift", "Drooping outer brow tails and hooded upper eyelid appearance.", "Subtly lifts and elongates the outer brow arch for an open, refreshed gaze."],
                  ["Double Chin & Neck Lift", "Loose submental skin under the chin and horizontal neck creases.", "Firms the under-chin angle and tightens crepey neck skin."],
                ].map(([zone, concern, outcome], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{zone}</td>
                    <td className="px-3 py-2.5">{concern}</td>
                    <td className="px-3 py-2.5">{outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
            <strong>Natural Lift Without Added Bulk:</strong> Unlike dermal fillers—which lift by adding volume—barbed lifting threads physically reposition descended tissue back to its youthful vector without widening the face.
          </p>

          {/* Thread Lift vs Surgical vs Fillers Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Thread Lift vs. Surgical Facelift vs. Dermal Fillers
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Feature</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Thread Lift</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Surgical Facelift</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Dermal Fillers</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["Primary Action", "Mechanical tissue suspension + collagen stimulation", "Deep SMAS dissection & excess skin removal", "Volume replacement & structural contouring"],
                  ["Anesthesia", "Local anesthetic injection at entry points", "General anesthesia or IV sedation", "Topical numbing cream + lidocaine in gel"],
                  ["Procedure Time", "30 to 45 minutes", "2 to 4 hours", "20 to 40 minutes"],
                  ["Recovery Downtime", "2 to 5 days mild tightness/swelling", "2 to 3 weeks surgical recovery", "1 to 3 days mild swelling"],
                  ["Longevity", "12 to 24+ months (by thread type)", "8 to 12+ years", "9 to 18 months"],
                ].map(([feature, thread, surgical, fillers], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{feature}</td>
                    <td className="px-3 py-2.5">{thread}</td>
                    <td className="px-3 py-2.5">{surgical}</td>
                    <td className="px-3 py-2.5">{fillers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Step-by-Step */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Step-by-Step Procedure &amp; Recovery Timeline
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-[1.8] text-black">
            <li><strong>Vector Mapping &amp; Consultation:</strong> Your specialist evaluates skin thickness, degree of tissue descent, and facial symmetry, drawing precise upward lifting vectors on clean skin.</li>
            <li><strong>Antiseptic Prep &amp; Local Anesthesia:</strong> The skin is thoroughly sanitized, and tiny pinpricks of local anesthetic are placed at entry points so the thread insertion feels comfortable and pressure-only.</li>
            <li><strong>Cannula Thread Placement:</strong> Fine blunt-tip cannulas guide the threads smoothly along the marked subdermal plane. Once positioned, the cannula is withdrawn, leaving the thread anchored beneath the skin.</li>
            <li><strong>Tension Adjustment &amp; Trimming:</strong> The practitioner gently engages the cogs to achieve symmetric elevation and trims external thread ends flush beneath the skin surface—requiring zero stitches.</li>
            <li><strong>Healing &amp; Collagen Maturation:</strong> Immediate lifting is visible right away; mild tightness, puckering, or swelling settles over 5 to 10 days, while peak collagen firming develops between 8 and 12 weeks.</li>
          </ol>

          {/* Pre & Post Care */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Pre-Treatment &amp; Post-Treatment Aftercare Rules
          </h2>

          <h3 className="mt-4 text-xl font-bold text-[#00583F]">Before Your Appointment</h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li>Avoid alcohol, aspirin, ibuprofen, naproxen, fish oil, Vitamin E, and ginkgo biloba for 3 to 5 days beforehand (unless medically prescribed) to minimize bruising.</li>
            <li>Reschedule if you have active acne cysts, cold sores, dental infections, or skin inflammation in the treatment zone.</li>
          </ul>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">Aftercare Instructions (Crucial for Thread Stability)</h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Sleep Elevated on Your Back:</strong> Sleep with your head propped on two pillows for 5 to 7 nights and avoid sleeping on your side or stomach so pressure does not dislodge newly anchored threads.</li>
            <li><strong>Limit Wide Facial Movements:</strong> Avoid wide yawning, big laughter, chewing tough/crunchy foods, and dental appointments for 2 weeks.</li>
            <li><strong>No Facial Massages or Rubbing:</strong> Wash your face with gentle upward strokes and avoid facials, Gua Sha, RF devices, or vigorous scrubbing for 3 to 4 weeks.</li>
            <li><strong>Skip Strenuous Exercise &amp; Heat:</strong> Avoid heavy gym workouts, running, saunas, and steam rooms for 7 to 10 days.</li>
          </ul>

         
        </div>
      </section>

      {/* Frequently Asked Questions Section (/lip/threadlift1.webp) */}
      <section
        aria-labelledby="thread-lift-faq-heading"
        className="w-full  bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
           

            <h2
              id="thread-lift-faq-heading"
              className="mt-2 text-3xl font-bold text-[#00583F] sm:text-4xl"
            >
              {data.faqSection.heading}
            </h2>

            <div className="mt-6 space-y-3">
              {data.faqSection.items.map((faq, index) => {
                const isOpen = openFaqIndex === index;

                return (
                  <div
                    key={faq.question}
                    className={`rounded-xm border transition-colors ${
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

          <div className="lg:col-span-5">
            <div className="overflow-hidden  p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={data.faqSection.image}
                  alt={data.faqSection.imageAlt}
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

            {/* Book Your Consultation Today CTA Section */}
      <section className="w-full  bg-[#D6B65C] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Image */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden  shadow-xs">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={data.consultationCtaSection.image}
                  alt={data.consultationCtaSection.imageAlt}
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Copy + La Medix Contact */}
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl lg:text-[36px]">
              Book Your Consultation Today
            </h2>

            <div className="space-y-3 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
              <p>
                Book your consultation today for advanced thread lift treatment
                at La Medix Clinic and take the first step toward a youthful,
                lifted appearance.
              </p>
              <p>
                This non-surgical facelift helps tighten sagging skin and
                restore natural contours with minimal downtime. At La Medix
                Clinic, your treatment is tailored to deliver safe and
                natural-looking results.
              </p>
              <p>
                Don&apos;t wait — schedule your appointment now and experience
                expert-led thread lift care at La Medix Clinic.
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