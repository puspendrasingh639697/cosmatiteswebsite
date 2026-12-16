"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import faceliftData from "@/app/data/facelift-surgery.json";
import GetInTouchSection from "../about/GetInTouchSection";
import Footer from "../components/Footer";

interface FaceliftTypeItem {
  number: string;
  title: string;
  description: string;
  points: string[];
}

interface ProcedureStepItem {
  step: string;
  description: string;
}

interface RecoveryMilestoneItem {
  window: string;
  detail: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface FaceliftPageData {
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
    involvesBullets: string[];
    closingParagraphs: string[];
  };
  typesSection: {
    heading: string;
    intro: string;
    items: FaceliftTypeItem[];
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
    bullets: string[];
    paragraphs: string[];
  };
  recoverySection: {
    heading: string;
    intro: string;
    milestones: RecoveryMilestoneItem[];
    closingParagraphs: string[];
  };
  costSection: {
    heading: string;
    intro: string;
    priceRange: string;
    factorsLabel: string;
    factorsBullets: string[];
    closingParagraphs: string[];
  };
  candidateSection: {
    heading: string;
    intro: string;
    bullets: string[];
    closing: string;
  };
  whyChooseSection: {
    heading: string;
    intro: string;
    bullets: string[];
    closingParagraphs: string[];
  };
  risksSection: {
    heading: string;
    intro: string;
    temporaryLabel: string;
    temporaryBullets: string[];
    rareLabel: string;
    rareBullets: string[];
    closingLines: string[];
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

const data = faceliftData as FaceliftPageData;



export default function FaceliftSurgeryPage() {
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
    <main className="w-full bg-white text-black">
      {/* Full-Bleed Overlay Banner (/bestfacelift/bestfacs1.webp) */}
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
           

            <h1 className="mt-2.5  text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[44px]">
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

            {/* Facelift Complete Guide Section — White BG, Black Text */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 text-black sm:px-8">
          {/* Heading */}
          <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            What Is a Facelift Treatment?
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            A facelift treatment (rhytidectomy or non-surgical facial lifting) is a targeted aesthetic procedure designed to reverse visible signs of facial aging—including sagging cheeks, deep nasolabial folds, jowls along the jawline, and loose skin on the neck. Modern facelift techniques focus on lifting and repositioning deeper facial support layers rather than merely stretching the surface skin, ensuring refreshed, natural-looking results without an over-pulled appearance.
          </p>

          {/* Types of Facelift Treatments */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Types of Facelift Treatments
          </h2>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">
            Non-Surgical Facelift (Zero-Downtime Lifting)
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>HIFU (High-Intensity Focused Ultrasound):</strong> Delivers focused ultrasound energy deep into the SMAS layer (4.5 mm) to stimulate new collagen production and tighten sagging tissue over 2–3 months.</li>
            <li><strong>RF Microneedling &amp; Radiofrequency:</strong> Combines controlled thermal energy with micro-channels to tighten loose skin, refine texture, and boost elasticity.</li>
            <li><strong>PDO Thread Lift:</strong> Uses dissolvable medical-grade threads placed beneath the skin to immediately lift drooping cheeks, brows, and jowls while triggering natural collagen support.</li>
            <li><strong>Liquid Facelift (Dermal Fillers &amp; Biostimulators):</strong> Restores lost mid-face volume, sharpens jawline definition, and softens deep folds using hyaluronic acid fillers and collagen stimulators.</li>
          </ul>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">
            Surgical Facelift (Long-Lasting Structural Rejuvenation)
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Deep Plane &amp; SMAS Facelift:</strong> Repositions the underlying facial musculature and fat pads for comprehensive lifting of the mid-face, jowls, and jawline.</li>
            <li><strong>Mini Facelift:</strong> Uses smaller, discreet incisions around the ears to address early jowling and lower-face laxity with a faster recovery window.</li>
            <li><strong>Lower Facelift &amp; Neck Lift:</strong> Targets heavy jawline sagging, double chin fullness, and vertical neck bands for a clean, sculpted profile.</li>
          </ul>

          {/* Comparison Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Non-Surgical vs. Surgical Facelift Comparison
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Feature</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Non-Surgical Facelift</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Surgical Facelift</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["Best For", "Mild-to-moderate skin laxity (Ages 30–55+)", "Moderate-to-severe sagging & deep jowls"],
                  ["Anesthesia", "Topical numbing cream or none", "Local anesthesia with sedation or general"],
                  ["Session Time", "30 to 60 minutes", "2 to 4 hours"],
                  ["Downtime", "Minimal to zero (return to work same/next day)", "1 to 2 weeks of initial recovery"],
                  ["Results Longevity", "12 to 24 months (with maintenance)", "8 to 12+ years"],
                ].map(([feature, nonSurg, surg], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{feature}</td>
                    <td className="px-3 py-2.5">{nonSurg}</td>
                    <td className="px-3 py-2.5">{surg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Key Benefits & Treatment Journey */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Key Benefits &amp; Treatment Journey
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Lifts Sagging Cheeks &amp; Jowls:</strong> Restores youthful mid-face elevation and sharpens the jawline.</li>
            <li><strong>Smooths Deep Wrinkles &amp; Folds:</strong> Softens smile lines (nasolabial folds), marionette lines, and neck creases.</li>
            <li><strong>Boosts Natural Collagen:</strong> Stimulates long-term skin firmness, thickness, and elasticity.</li>
            <li><strong>Customized Approach:</strong> Every treatment plan is personalized to preserve your natural facial expressions.</li>
            <li><strong>Comprehensive Facial Assessment:</strong> Your specialist evaluates skin elasticity, bone structure, volume loss, and aesthetic goals to recommend the most effective option.</li>
            <li><strong>Personalized Treatment Plan:</strong> Receive a clear breakdown of the recommended procedure, expected timeline, pre-care steps, and recovery plan.</li>
            <li><strong>Precision Procedure:</strong> Performed using clinical protocols focused on safety, symmetry, and natural-looking lift.</li>
            <li><strong>Guided Recovery &amp; Follow-Up:</strong> Detailed aftercare instructions and follow-up visits support smooth healing and long-lasting results.</li>
          </ul>

          {/* FAQ */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-[1.8] text-black">
            <p>
              <strong>Which facelift treatment is best?</strong><br />
              For early-to-moderate looseness and minimal downtime, non-surgical options like HIFU, thread lifts, or liquid facelifts are well suited. For significant skin laxity and heavy jowls, a SMAS or mini surgical facelift provides deeper, longer-lasting structural lifting.
            </p>
            <p>
              <strong>How soon will results appear?</strong><br />
              Thread lifts and fillers show immediate contour refinement that settles over two weeks; HIFU and radiofrequency build collagen gradually over 8 to 12 weeks; and surgical facelifts become clearly visible as swelling subsides over two to three weeks, continuing to refine over two to three months.
            </p>
            <p>
              <strong>Personalized Consultation:</strong> A one-on-one evaluation with a qualified dermatologist or facial plastic surgeon helps determine whether a non-surgical lift, surgical facelift, or combination plan best matches your goals.
            </p>
          </div>

          {/* Facial Aging Anatomy */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Facial Aging Anatomy &amp; Why Facelifts Target Deep Layers
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            Youthful facial contours depend on the harmonious interaction of skin elasticity, subcutaneous fat compartments, retaining ligaments, muscle tone (particularly the SMAS and platysma), and underlying bone structure. Over time, intrinsic aging, sun exposure, gravity, and lifestyle factors alter each of these layers in distinct ways.
          </p>
          <p className="mt-3 text-sm leading-[1.8] text-black">
            As collagen and elastin fibers gradually break down, the skin becomes thinner and less resilient. Simultaneously, deeper fat pads—such as those in the malar cheeks and temples—deflate or shift downward, while facial retaining ligaments loosen and bone volume along the jaw and chin subtly recedes. Modern facelift approaches address these underlying structural shifts rather than pulling skin tightly across the surface.
          </p>

          <ul className="mt-4 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Epidermis &amp; Dermis:</strong> Lose collagen, hyaluronic acid, and moisture retention, leading to fine lines, crepiness, and reduced snap-back elasticity.</li>
            <li><strong>Fat Compartments:</strong> Deep cheek and chin fat pads lose fullness or descend toward the lower face, deepening nasolabial folds and forming jowls.</li>
            <li><strong>SMAS &amp; Retaining Ligaments:</strong> Stretching and laxity of the Superficial Muscular Aponeurotic System allow soft tissues to sag along the jawline and neck.</li>
            <li><strong>Platysma Muscle &amp; Neck Bands:</strong> Separation or laxity of the vertical neck muscle bands contributes to banding and loss of a sharp cervicomental angle.</li>
          </ul>

          {/* Targeted Treatment Zones Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Targeted Treatment Zones &amp; Aesthetic Outcomes
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Facial Zone</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Common Age-Related Changes</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">How Facelift Care Helps</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["Upper Face & Brows", "Brow descent, forehead lines, and upper lid heaviness.", "Subtle brow elevation and skin tightening open the upper eye frame naturally."],
                  ["Mid-Face & Cheeks", "Flattened or descending cheek pads and deeper smile lines.", "Repositions or supports cheek volume to restore youthful mid-face lift."],
                  ["Jawline & Jowls", "Blurry jawline contour, pre-jowl hollows, and jowl formation.", "Tightens lower-face support and smooths the jaw border for cleaner definition."],
                  ["Lower Face & Neck", "Marionette lines, submental laxity, and vertical neck bands.", "Firms lower facial and neck tissue to refine the profile and neck angle."],
                ].map(([zone, changes, help], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{zone}</td>
                    <td className="px-3 py-2.5">{changes}</td>
                    <td className="px-3 py-2.5">{help}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Candidacy, Contraindications */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Candidacy, Contraindications &amp; Realistic Expectations
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            The best facelift option depends on your degree of skin laxity, tissue thickness, skin quality, medical history, and tolerance for downtime. Patients with mild-to-moderate laxity often start with non-surgical lifting, while those with moderate-to-severe sagging or excess skin generally see more dramatic, longer-lasting structural change from surgery.
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Good Candidates:</strong> Adults in good general health with realistic expectations who want natural rejuvenation tailored to their facial proportions.</li>
            <li><strong>Medical &amp; Lifestyle Factors:</strong> Active skin infections, uncontrolled medical conditions, impaired wound healing, or ongoing nicotine use can increase risks or compromise tissue recovery.</li>
            <li><strong>Natural Goals:</strong> A well-planned facelift refreshes your appearance and slows visible aging signs; it does not stop future aging or alter your core identity.</li>
          </ul>

          {/* Pre & Post Care */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Pre-Treatment Preparation &amp; Post-Treatment Aftercare
          </h2>
          <h3 className="mt-4 text-xl font-bold text-[#00583F]">
            Preparing for Your Session or Procedure
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li>Follow your provider&apos;s exact instructions regarding blood-thinning medications, supplements, or topical actives prior to treatment.</li>
            <li>Avoid unprotected sun exposure, tanning, and harsh skin irritation on the face and neck leading up to your appointment.</li>
            <li>For surgical procedures, arrange transportation, post-operative home support, and time off work as advised by your surgeon.</li>
          </ul>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">
            Recovery &amp; Aftercare Essentials
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Non-Surgical Care:</strong> Mild redness, swelling, or tenderness typically settles within hours to a few days; follow gentle skincare, avoid excessive heat or saunas initially, and wear daily broad-spectrum sunscreen.</li>
            <li><strong>Surgical Care:</strong> Keep head elevated as instructed, use prescribed medications and cold compresses safely, attend all follow-up visits, and avoid strenuous exercise until cleared.</li>
            <li><strong>Sun &amp; Skin Maintenance:</strong> Daily sunscreen, consistent hydration, and healthy skincare protect both non-surgical and surgical results over time.</li>
          </ul>

          {/* Combination Treatments */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Combination Treatments &amp; Long-Term Maintenance
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            Lifting addresses laxity and structural position, while surface tone, pigment, and fine texture often benefit from complementary treatments. Dermatologists and facial plastic surgeons frequently sequence energy-based tightening, injectables, or resurfacing treatments over time so skin quality matches the lifted contour.
          </p>
          <p className="mt-3 text-sm leading-[1.8] text-black">
            Long-term maintenance combines daily sun protection, medical-grade skincare, healthy sleep and nutrition habits, and periodic touch-ups or maintenance sessions aligned with your treatment plan.
          </p>

          {/* Extended FAQ */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Frequently Asked Questions (Extended Patient Guide)
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-[1.8] text-black">
            <p>
              <strong>How do I choose between a non-surgical and surgical facelift?</strong><br />
              Your choice comes down to the degree of laxity, desired longevity, and recovery window. Non-surgical options suit early-to-moderate looseness with minimal or no downtime, while surgical facelifts address more advanced sagging with longer-lasting structural repositioning.
            </p>
            <p>
              <strong>Will a facelift look natural or overdone?</strong><br />
              Modern techniques prioritize anatomical balance, deep-layer support, and subtle refinement rather than excessive tension. Choosing an experienced, board-certified specialist who respects your natural features is key to a natural outcome.
            </p>
            <p>
              <strong>How long do results last?</strong><br />
              Non-surgical treatments such as HIFU, RF, threads, and fillers typically last from several months to one or two years depending on the modality and individual aging, whereas surgical facelifts generally last many years while aging naturally continues.
            </p>
            <p>
              <strong>What are the potential risks and how are they minimized?</strong><br />
              Temporary swelling, bruising, tightness, or numbness can occur with any procedure, while less common risks include infection, scarring, asymmetry, nerve irritation, or vascular issues depending on the modality. Thorough medical screening, sterile technique, anatomical expertise, and adherence to aftercare help minimize risks.
            </p>
          </div>

       
        </div>
      </section>

     
      <section
        aria-labelledby="facelift-faq-heading"
        className="w-full border-t border-[#E8DCD0] bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: FAQ Accordion (6 Questions) */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
                Patient Guidance
              </p>
            </div>

            <h2
              id="facelift-faq-heading"
              className="mt-2 text-3xl font-bold text-[#00583F] sm:text-4xl"
            >
              {data.faqSection.heading}
            </h2>

            <div className="mt-6 space-y-3">
              {[
                ...data.faqSection.items.slice(0, 2),
                {
                  question: "How do I choose between a non-surgical and surgical facelift?",
                  answer:
                    "Your choice comes down to the degree of laxity, desired longevity, and recovery window. Non-surgical options suit early-to-moderate looseness with minimal or no downtime, while surgical facelifts address more advanced sagging with longer-lasting structural repositioning.",
                },
                {
                  question: "Will a facelift look natural or overdone?",
                  answer:
                    "Modern techniques prioritize anatomical balance, deep-layer support, and subtle refinement rather than excessive tension. Choosing an experienced, board-certified specialist who respects your natural features is key to a natural outcome.",
                },
                {
                  question: "How long do facelift results last?",
                  answer:
                    "Non-surgical treatments such as HIFU, RF, threads, and fillers typically last from several months to one or two years depending on the modality and individual aging, whereas surgical facelifts generally last many years while aging naturally continues.",
                },
                {
                  question: "What are the potential risks and how are they minimized?",
                  answer:
                    "Temporary swelling, bruising, tightness, or numbness can occur with any procedure, while less common risks include infection, scarring, asymmetry, nerve irritation, or vascular issues depending on the modality. Thorough medical screening, sterile technique, anatomical expertise, and adherence to aftercare help minimize risks.",
                },
              ].map((faq, index) => {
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

          {/* Right: Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden  bg-[#F8F5EF]">
                <img
                  src="/image/pagal2.jpg"
                  alt="Facelift treatment consultation and facial rejuvenation"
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
                If loose skin, sagging cheeks, or deep facial folds are
                affecting your confidence, it may be time to consider
                professional evaluation.
              </p>
              <p>
                La Medix Clinic, Meera Bagh, Paschim Vihar, Delhi-87 offers
                comprehensive consultation, personalized treatment planning,
                and safe aesthetic procedures in a modern environment.
              </p>
              <p>
                Schedule your appointment today and take the first step toward
                a naturally rejuvenated appearance with expert-led facelift
                care at La Medix Clinic.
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