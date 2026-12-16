"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import chinFillerData from "@/app/data/chin-filler-treatment.json";
import GetInTouchSection from "../about/GetInTouchSection";
import Footer from "../components/Footer";

interface FaqItem {
  question: string;
  answer: string;
}

interface ChinFillerPageData {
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

const data = chinFillerData as ChinFillerPageData;

export default function ChinFillerTreatmentPage() {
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
    <main className="w-full bg-[#F8F5EF] text-[#263C32] font-[family-name:var(--font-jakarta),sans-serif]">
      {/* Hero Banner */}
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
             
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6B65C]">
                {data.hero.eyebrow}
              </p>
            </div>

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

      {/* Main Content + Sidebar */}
      <section
        id="chin-filler-overview"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-14"
      >
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-start gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Content — Only Complete Guide + Tables + Contact */}
          <div className="space-y-10 lg:col-span-7">
           

            {/* Complete Guide + Tables */}
            <article className="space-y-4  pt-8">
              <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                The Complete Guide to Best Chin Filler Treatments
              </h2>

              <h3 className="text-xl font-bold text-[#00583F] sm:text-2xl">
                 What Is Chin Filler Treatment?
              </h3>
              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                Chin filler treatment, also known as non-surgical chin augmentation or liquid mentoplasty, is a minimally invasive cosmetic procedure that uses injectable dermal fillers to enhance the shape, projection, length, and symmetry of the chin. By placing high-density structural gel along the chin bone (mandibular symphysis) and surrounding soft tissue, an experienced injector can create balanced facial proportions without incisions, general anesthesia, or surgical downtime.
              </p>
              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                The chin serves as the structural anchor of the lower third of the face. Even subtle improvements in chin projection can refine the side profile, elongate a round or short face, soften a deep chin crease (labiomental fold), and create a sharper transition between the jawline and the neck.
              </p>

              <h3 className="text-xl font-bold text-[#00583F] sm:text-2xl">
                Ideal Candidates &amp; Key Aesthetic Benefits
              </h3>
              <ul className="space-y-2">
                {[
                  "Weak or Recessed Chin (Retrognathia): Adds forward projection so the lower face aligns harmoniously with the nose and lips in side profile.",
                  "Short Lower Face or Round Facial Shape: Gently elongates the vertical height of the chin to create a slimmer, more oval or V-shaped contour.",
                  "Chin Asymmetry or Cleft Softening: Balances uneven chin contours or softens a prominent chin dimple or deep horizontal crease below the lower lip.",
                  "Pre-Jowl Hollows & Jawline Definition: Fills depressions on either side of the chin to create a continuous, crisp jawline contour.",
                  "Age-Related Bone & Volume Loss: Restores structural support lost as the jawbone naturally resorbs and chin fat pads thin over time.",
                  "Trial Before Surgery: Allows patients considering a permanent silicone chin implant to preview enhanced chin proportions reversibly.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5  px-3.5 py-2 text-xs font-medium text-black sm:text-sm"
                  >
                    
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-xl font-bold text-[#00583F] sm:text-2xl">
               Best Types of Dermal Fillers Used for the Chin
              </h3>
              <p className="text-xs leading-[1.8] text-black  sm:text-sm">
                Because the chin requires firm structural support rather than soft surface plumping, injectors select high-viscosity, high-cohesivity (high G-prime) fillers that hold their shape against strong mentalis muscle movement.
              </p>

              {/* Filler Types Table */}
              <div className="overflow-x-auto rounded-sm border border-[#E8DCD0]">
                <table className="w-full border-collapse text-left text-[16px] sm:text-[14px]">
                  <thead className="bg-[#00583F] text-white">
                    <tr>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Filler Category</th>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Key Characteristics</th>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Typical Longevity</th>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Reversibility &amp; Best Use</th>
                    </tr>
                  </thead>
                  <tbody className="text-black">
                    {[
                      [
                        "High-Density Hyaluronic Acid (HA) (e.g., Juvéderm Volux / Voluma, Restylane Lyft / Defyne)",
                        "Firm, cohesive gel that mimics bone structure while integrating smoothly into deep tissue.",
                        "12 to 24 months",
                        "Fully reversible with hyaluronidase; gold standard for first-time patients.",
                      ],
                      [
                        "Calcium Hydroxylapatite (CaHA) (e.g., Radiesse)",
                        "Thick, white calcium-based microsphere gel that provides crisp projection and stimulates collagen.",
                        "12 to 18 months",
                        "Not enzymatically reversible; ideal for sharp, angular jawline and chin definition.",
                      ],
                      [
                        "Poly-L-Lactic Acid (PLLA) (e.g., Sculptra)",
                        "Biostimulatory injectable that gradually triggers your body's own collagen over several sessions.",
                        "Up to 24+ months",
                        "Not reversible; suited for gradual volume and skin thickening rather than sharp projection.",
                      ],
                    ].map(([cat, ch, lon, rev], i) => (
                      <tr
                        key={i}
                        className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50"
                      >
                        <td className="px-3 py-2.5 font-semibold text-[#00583F]">{cat}</td>
                        <td className="px-3 py-2.5">{ch}</td>
                        <td className="px-3 py-2.5">{lon}</td>
                        <td className="px-3 py-2.5">{rev}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-bold text-[#00583F] sm:text-2xl">
                Chin Filler vs. Surgical Chin Implant
              </h3>

              {/* Chin Filler vs Implant Table */}
              <div className="overflow-x-auto rounded-sm border border-[#E8DCD0]">
                <table className="w-full border-collapse text-left text-[11px] sm:text-[14px]">
                  <thead className="bg-[#00583F] text-white">
                    <tr>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Comparison Factor</th>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Dermal Chin Filler</th>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Surgical Chin Implant</th>
                    </tr>
                  </thead>
                  <tbody className="text-black">
                    {[
                      [
                        "Procedure & Anesthesia",
                        "15–30 minute in-clinic injections using topical numbing cream and lidocaine inside the filler.",
                        "60–90 minute outpatient surgery under local sedation or general anesthesia with incision.",
                      ],
                      [
                        "Downtime & Recovery",
                        "Minimal; mild swelling or tenderness for 2–4 days; normal daily activities resumed immediately.",
                        "1–2 weeks of noticeable swelling, bruising, dietary precautions, and restricted exercise.",
                      ],
                      [
                        "Customizability",
                        "Highly customizable in small increments; can be adjusted, topped up, or dissolved (HA fillers).",
                        "Fixed implant size and shape; revision or removal requires a second surgical procedure.",
                      ],
                      [
                        "Longevity",
                        "Temporary (12 to 24 months depending on filler type and individual metabolism).",
                        "Permanent structural enhancement unless surgically removed or replaced.",
                      ],
                    ].map(([factor, filler, implant], i) => (
                      <tr
                        key={i}
                        className="border-b border-[#E8DCD0] last:border-b-0"
                      >
                        <td className="px-3 py-2.5 font-semibold text-[#00583F]">{factor}</td>
                        <td className="px-3 py-2.5">{filler}</td>
                        <td className="px-3 py-2.5">{implant}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
             

              <h3 className="text-xl font-bold text-[#00583F] sm:text-2xl">
                Step-by-Step Procedure &amp; Recovery Timeline
              </h3>
              <ol className="list-decimal space-y-2 pl-5 text-xs leading-[1.8] text-black sm:text-[14px]">
                <li>
                  <strong>Facial Assessment &amp; Mapping:</strong> Your injector evaluates your front and side profile, dental occlusion, lip posture, and jawline balance, marking precise injection points on clean skin.
                </li>
                <li>
                  <strong>Cleansing &amp; Numbing:</strong> The lower face is sanitized with medical antiseptic, and a topical anesthetic cream is applied for 15–20 minutes for comfort.
                </li>
                <li>
                  <strong>Precision Injection:</strong> Using either a fine needle for deep periosteal placement on the bone or a blunt-tip microcannula for smooth sculpting, the injector deposits small aliquots of filler and molds the contour.
                </li>
                <li>
                  <strong>Immediate Result &amp; Settling:</strong> Shape improvement is visible immediately, though mild swelling makes the chin look slightly fuller during the first 48–72 hours. Full integration and final settled results appear at 2 weeks.
                </li>
              </ol>

              <h3 className="text-xl font-bold text-[#00583F] sm:text-2xl">
                Pre-Treatment &amp; Aftercare Guidelines
              </h3>
              <h4 className="text-sm font-bold text-[#00583F]">Before Your Appointment</h4>
              <ul className="space-y-2">
                {[
                  "Avoid alcohol, aspirin, ibuprofen, naproxen, fish oil, Vitamin E, and high-dose garlic supplements for 3–5 days beforehand (unless medically prescribed) to minimize bruising.",
                  "Reschedule your appointment if you have active cold sores, acne breakouts, dental infections, or recent dental procedures within two weeks.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5  px-3.5 py-2 text-xs font-medium text-black sm:text-sm"
                  >
                    
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h4 className="text-sm font-bold text-[#00583F]">Aftercare Instructions (First 24–48 Hours)</h4>
              <ul className="space-y-2">
                {[
                  "Apply a clean, wrapped cold compress gently for 10 minutes at a time during the first few hours to reduce swelling.",
                  "Avoid pressing, massaging, or resting your chin heavily on your hands or tight helmet straps for 48 hours so the filler stays in exact position.",
                  "Skip strenuous workouts, saunas, steam rooms, hot yoga, and alcohol for 24–48 hours to prevent excess swelling.",
                  "Keep the area clean and avoid applying heavy makeup directly over injection entry points for at least 12 hours.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5  px-3.5 py-2 text-xs font-medium text-black sm:text-sm"
                  >
                    
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-xl font-bold text-[#00583F] sm:text-2xl">
                Risks, Safety &amp; Choosing a Qualified Injector
              </h3>
              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                Common temporary side effects include mild swelling, tenderness, firmness, and small bruises that resolve within a few days. Rare but serious complications include infection, asymmetry, delayed inflammatory nodules, or vascular occlusion (accidental blockage of a blood vessel). Seek immediate medical evaluation if you experience severe escalating pain, blanching (white or grayish skin discoloration), or mottled skin after injections.
              </p>
              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                To ensure safe, natural-looking results, always choose a board-certified dermatologist, plastic surgeon, or medically licensed facial aesthetic specialist who uses FDA-approved fillers and maintains hyaluronidase on site for emergency reversal.
              </p>
            </article>
          </div>

          {/* Right Sidebar: Form + Contact (UNCHANGED) */}
          <aside
            id="schedule-appointment"
            className="scroll-mt-24 space-y-6 lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="rounded-sm border border-[#D6B65C] bg-[#F8F5EF] p-6 shadow-sm sm:p-7">
              <h2 className="text-center text-2xl font-bold text-[#00583F] sm:text-[28px]">
                {data.appointmentSidebar.formTitle}
              </h2>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    aria-label={data.appointmentSidebar.namePlaceholder}
                    placeholder={data.appointmentSidebar.namePlaceholder}
                    value={name}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    aria-label={data.appointmentSidebar.emailPlaceholder}
                    placeholder={data.appointmentSidebar.emailPlaceholder}
                    value={email}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      setEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    aria-label={data.appointmentSidebar.phonePlaceholder}
                    placeholder={data.appointmentSidebar.phonePlaceholder}
                    value={mobile}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      const digitsOnly = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
                      setMobile(digitsOnly);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>
                <div>
                  <textarea
                    rows={4}
                    aria-label={data.appointmentSidebar.messagePlaceholder}
                    placeholder={data.appointmentSidebar.messagePlaceholder}
                    value={message}
                    onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                      setMessage(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full resize-none rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-lg border border-[#D6B65C] bg-[#00583F] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
                >
                  {data.appointmentSidebar.submitLabel}
                </button>

                {submitted && (
                  <p className="rounded-lg border border-[#00583F]/25 bg-white px-3.5 py-2.5 text-center text-xs font-semibold text-[#00583F]">
                    {data.appointmentSidebar.successMessage}
                  </p>
                )}
              </form>
            </div>

          </aside>
        </div>
      </section>

          <section
        aria-labelledby="chin-filler-faq-heading"
        className="w-full py-12 bg-[#D6B65C] sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: FAQ Accordion (6 questions) */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
                Patient Guidance
              </p>
            </div>

            <h2
              id="chin-filler-faq-heading"
              className="mt-2 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold text-[#00583F] sm:text-4xl"
            >
              {data.faqSection.heading}
            </h2>

            <div className="mt-6 space-y-3">
              {data.faqSection.items.slice(0, 6).map((faq, index) => {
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

          {/* Right: Image */}
          <div className="lg:col-span-5 mt-15">
            <div className="overflow-hidden  border border-[#00583F] bg-white p-2.5 shadow-sm">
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
          {/* Left Image */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden   shadow-xs">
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
          

            <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl lg:text-[36px]">
              Book Your Chin Filler Consultation Today
            </h2>

            <div className="space-y-3 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
              <p>
                If you’ve been thinking about enhancing your chin projection or
                lower face definition, this is probably the right moment to
                explore your options.
              </p>
              <p>
                At La Medix Clinic, we provide personalized chin filler
                treatment designed around your natural facial structure.
              </p>
              <p>
                Conveniently located at Meera Bagh, Paschim Vihar, Delhi-87,
                our clinic is open 7 days a week to accommodate your schedule.
              </p>
              <p>
                Take the first step toward a more balanced, confident profile.
                Schedule your consultation today at La Medix Clinic, and let’s
                create results that look natural, confident, and unmistakably
                you.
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