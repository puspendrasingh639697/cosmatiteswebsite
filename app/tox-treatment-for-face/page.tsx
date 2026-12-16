"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import toxData from "@/app/data/tox-treatment-for-face.json";
import GetInTouchSection from "../about/GetInTouchSection";
import Footer from "../components/Footer";

interface TreatedAreaItem {
  title: string;
  description: string;
}

interface TimelineMilestoneItem {
  window: string;
  detail: string;
}

interface ProcessStepItem {
  step: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface ToxPageData {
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
  benefitsSection: {
    heading: string;
    intro: string;
    bullets: string[];
    closing: string;
  };
  areasSection: {
    heading: string;
    intro: string;
    areas: TreatedAreaItem[];
    closing: string;
  };
  resultsSection: {
    heading: string;
    intro: string;
    timeline: TimelineMilestoneItem[];
    closingParagraphs: string[];
  };
  costSection: {
    heading: string;
    intro: string;
    factorsBullets: string[];
    closingParagraphs: string[];
  };
  whyChooseSection: {
    heading: string;
    intro: string;
    bullets: string[];
    closingParagraphs: string[];
  };
  processSection: {
    heading: string;
    intro: string;
    steps: ProcessStepItem[];
    closing: string;
  };
  candidateSection: {
    heading: string;
    intro: string;
    bullets: string[];
    closingParagraphs: string[];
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

const data = toxData as ToxPageData;


export default function ToxTreatmentForFacePage() {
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
      {/* Full-Bleed Overlay Banner (/gallery/toxtreatment.jpg) */}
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
      {/* Tox Treatment Complete Guide Section */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 text-black sm:px-8">
          {/* What Is Facial Tox Treatment */}
          <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            What Is Facial Tox Treatment?
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            Facial Tox treatment refers to targeted micro-injections of purified
            Botulinum Toxin Type A—a medical neuromodulator protein—into
            specific facial muscles. Every time you squint, frown, raise your
            eyebrows, or clench your jaw, underlying muscles contract and fold
            the overlying skin. Over time, these repeated dynamic movements etch
            permanent creases known as static wrinkles.
          </p>
          <p className="mt-3 text-sm leading-[1.8] text-black">
            By temporarily blocking localized nerve signals (acetylcholine
            release) to hyperactive muscles, Tox allows targeted muscles to rest
            and the overlying skin to smooth out naturally. Modern dosing
            techniques—often called Baby Tox or Micro-Tox—focus on customized
            precision rather than high-dose freezing, leaving your face
            expressive, balanced, and rejuvenated.
          </p>

          {/* Popular Facial Treatment Areas Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Popular Facial Treatment Areas &amp; Aesthetic Benefits
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Treatment Zone</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Targeted Muscle &amp; Concern</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Aesthetic Result &amp; Benefit</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["Forehead Lines (Frontalis)", "Horizontal creases formed when raising the eyebrows.", "Creates a smoother, brighter forehead while maintaining natural brow movement."],
                  ["Glabellar Frown Lines (\"11\" Lines)", "Vertical creases between the eyebrows caused by furrowing or concentrating.", "Softens an angry, stressed, or tired expression for a calmer, approachable look."],
                  ["Crow's Feet (Lateral Canthal Lines)", "Radiating lines around the outer corners of the eyes when smiling or squinting.", "Smooths eye crinkles while keeping your smile warm and genuine."],
                  ["Subtle Brow Lift (Chemical Brow Elevation)", "Downward-pulling muscles around the outer brow tail.", "Gently elevates the brow arch by 1–3 mm to open up heavy upper eyelids."],
                  ["Bunny Lines & Gummy Smile", "Scrunch lines on the nose bridge or excessive upper gum show when smiling.", "Refines nose bridge texture and lowers the upper lip slightly for a balanced smile."],
                ].map(([zone, concern, result], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{zone}</td>
                    <td className="px-3 py-2.5">{concern}</td>
                    <td className="px-3 py-2.5">{result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Second Table — Lower Face / Neck */}
          <div className="mt-6 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Treatment Zone</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Targeted Muscle &amp; Concern</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Aesthetic Result &amp; Benefit</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["Masseter Reduction (Jawline Slimming & TMJ)", "Enlarged jaw clenching muscles causing a square lower face or teeth grinding.", "Slims a wide jawline into a softer V-contour and relieves jaw tension headaches."],
                  ["Chin Dimpling & Lip Flip", "Overactive mentalis muscle (\"pebble chin\") or inward-rolling upper lip.", "Smooths uneven chin texture and subtly rolls the upper lip outward for gentle fullness."],
                  ["Nefertiti Neck Lift (Platysmal Bands)", "Vertical neck cords and downward pull along the jawline.", "Relaxes neck bands and sharpens the jawline-to-neck contour."],
                ].map(([zone, concern, result], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{zone}</td>
                    <td className="px-3 py-2.5">{concern}</td>
                    <td className="px-3 py-2.5">{result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* FDA-Approved Brands */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            FDA-Approved Neuromodulator Brands Overview
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            Several medical-grade Botulinum Toxin Type A formulations are used
            in aesthetic dermatology. All share the same core mechanism while
            offering subtle differences in onset speed and diffusion
            characteristics:
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>OnabotulinumtoxinA (Botox):</strong> The most extensively studied global standard, known for predictable, localized precision across upper-face lines and masseters.</li>
            <li><strong>AbobotulinumtoxinA (Dysport):</strong> Features slightly broader diffusion and rapid onset (often visible within 2–3 days), making it ideal for broader forehead areas.</li>
            <li><strong>IncobotulinumtoxinA (Xeomin):</strong> A purified &ldquo;naked&rdquo; neuromodulator free of complexing proteins, reducing the likelihood of antibody resistance over long-term use.</li>
            <li><strong>PrabotulinumtoxinA (Jeuveau) &amp; DaxibotulinumtoxinA (Daxxify):</strong> Newer aesthetic neuromodulators formulated specifically for glabellar and facial lines, with peptide-stabilized options offering extended duration.</li>
          </ul>

          {/* Tox vs Fillers Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Tox Treatment vs. Dermal Fillers: Understanding the Difference
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Comparison Factor</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Facial Tox (Neuromodulators)</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Dermal Fillers (Hyaluronic Acid)</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["Mechanism of Action", "Relaxes hyperactive muscles that cause dynamic expression wrinkles.", "Adds physical volume and structural lift beneath static folds and hollows."],
                  ["Best Treatment Areas", "Forehead lines, frown lines, crow's feet, bunny lines, masseters, neck bands.", "Cheeks, lips, nasolabial folds, tear troughs, chin projection, jawline."],
                  ["Onset of Results", "Gradual over 3 to 7 days; full peak effect at 14 days.", "Immediate visible volume; settles fully over 2 weeks."],
                  ["Duration", "Typically 3 to 4 months (4 to 6 months for masseters).", "Typically 9 to 18+ months depending on product density."],
                ].map(([factor, tox, filler], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{factor}</td>
                    <td className="px-3 py-2.5">{tox}</td>
                    <td className="px-3 py-2.5">{filler}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
            <strong>Preventative &ldquo;Baby Tox&rdquo; Advantage:</strong> Starting conservative micro-doses in your late 20s or early 30s prevents repetitive muscle folding from etching deep, permanent creases into resting skin—requiring fewer units over time.
          </p>

          {/* Step-by-Step */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Step-by-Step Procedure &amp; Results Timeline
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-[1.8] text-black">
            <li><strong>Dynamic Facial Assessment:</strong> Your practitioner asks you to frown, smile, squint, and raise your brows to map muscle strength, facial symmetry, and optimal injection points.</li>
            <li><strong>Skin Cleansing &amp; Comfort Prep:</strong> Makeup is removed, skin is sanitized with medical antiseptic, and optional ice or numbing cream is applied.</li>
            <li><strong>Micro-Needle Precision Injections:</strong> Using an ultra-fine insulin-grade needle, tiny measured units are placed into targeted muscles over just 10 to 15 minutes.</li>
            <li><strong>Zero-Downtime Departure:</strong> Tiny mosquito-bite-like bumps settle within 15 to 30 minutes, allowing you to return immediately to work or daily errands.</li>
            <li><strong>14-Day Peak Transformation:</strong> Initial muscle softening begins around Day 3 to 5, reaching full smooth results at Day 14, when a quick review ensures ideal symmetry.</li>
          </ol>

          {/* Pre & Post Care */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Pre-Treatment &amp; Post-Treatment Care Guidelines
          </h2>

          <h3 className="mt-4 text-xl font-bold text-[#00583F]">Before Your Appointment</h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li>Avoid alcohol, aspirin, ibuprofen, naproxen, fish oil, and Vitamin E supplements for 3 to 5 days beforehand (unless medically prescribed) to minimize pinpoint bruising.</li>
            <li>Arrive with clean skin free of heavy makeup, and postpone treatment if you have active skin infections or cold sores in the target area.</li>
          </ul>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">Aftercare Rules (First 4 to 24 Hours)</h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Stay Upright for 4 Hours:</strong> Avoid lying flat, bending over excessively, or resting your forehead on massage tables for at least 4 hours post-injection.</li>
            <li><strong>Do Not Rub or Massage:</strong> Avoid touching, pressing, or applying facial devices over treated areas for 24 hours so the product stays strictly in the intended muscle.</li>
            <li><strong>Skip Heavy Exercise &amp; Heat for 24 Hours:</strong> Postpone intense gym workouts, hot yoga, saunas, and steam rooms until the next day.</li>
            <li><strong>Gentle Facial Expressions:</strong> Normal facial expressions are completely fine; avoid tight hats or headbands across the forehead for the first few hours.</li>
          </ul>

          {/* Safety & FAQ */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Safety, Side Effects &amp; Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-[1.8] text-black">
            <p>
              <strong>Are there any side effects?</strong><br />
              When administered by a certified dermatologist or aesthetic physician, facial Tox has a long-established safety record. Temporary minor side effects include pinpoint redness, mild swelling, tiny bruises, or a brief tension headache during the first 24–48 hours. Rare complications such as temporary eyelid or brow heaviness occur primarily from improper placement and resolve naturally as the product wears off.
            </p>
            <p>
              <strong>Will my face look frozen or expressionless?</strong><br />
              No. A frozen appearance only happens when excessive doses are injected indiscriminately. Customized anatomical dosing softens harsh creases while preserving natural eyebrow movement, smiling warmth, and authentic expressions.
            </p>
            <p>
              <strong>Who should avoid Tox treatment?</strong><br />
              Tox treatment is not recommended for individuals who are pregnant or breastfeeding, have known allergies to botulinum toxin ingredients, have active skin infections at the injection site, or suffer from neuromuscular disorders such as myasthenia gravis or Lambert-Eaton syndrome.
            </p>
          </div>

         
        </div>
      </section>

      {/* Frequently Asked Questions Section (/gallery/botox.webp) */}
      <section
        aria-labelledby="tox-faq-heading"
        className="w-full bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
           

            <h2
              id="tox-faq-heading"
              className="mt-2 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold text-[#00583F] sm:text-4xl"
            >
              {data.faqSection.heading}
            </h2>

            <div className="mt-6 space-y-3">
              {data.faqSection.items.map((faq, index) => {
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

          <div className="lg:col-span-5">
            <div className="overflow-hidden  p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden ">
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
          {/* Left: La Medix Clinic Contact */}
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl lg:text-[36px]">
              Book Your Consultation Today
            </h2>

            <div className="space-y-3 text-sm leading-[1.8] text-[#263C32]">
              <p>
                If you&apos;re ready to refresh your appearance with safe, expert
                care, it&apos;s time to visit La Medix Clinic.
              </p>
              <p>
                We are located at Meera Bagh, Paschim Vihar, Delhi-87, offering
                convenient access and a professional clinical environment.
                Whether you&apos;re exploring options or ready to begin treatment,
                our team will guide you honestly and transparently.
              </p>
              <p>
                Choosing the right clinic for Tox treatment makes all the
                difference. Schedule your consultation today and take the first
                step toward smoother, more confident skin.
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

          {/* Right: Image */}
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
        </div>
      </section>
      <GetInTouchSection />
      <Footer/>
      
    </main>
  );
}
