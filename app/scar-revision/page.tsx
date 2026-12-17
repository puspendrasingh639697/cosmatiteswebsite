"use client";

import React, { useState } from "react";
import GetInTouchSection from "../about/GetInTouchSection";
import Footer from "../components/Footer";

export default function ScarRevisionPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-white text-black">
      {/* Hero Banner */}
      <section className="relative flex min-h-[420px] w-full items-center overflow-hidden sm:min-h-[480px] lg:min-h-[540px]">
        <img
          src="/hairimage/modi1.png"
          alt="Scar Revision Treatment at La Medix Clinic"
          className="absolute inset-0 block h-full w-full select-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00583F]/90 via-[#00583F]/60 to-transparent"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
          <div className="max-w-2xl space-y-5">
           
            <h1 className="text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[46px]">
              Best Scar Revision Treatment — Smooth, Blend &amp; Restore Skin
            </h1>
            <p className="max-w-xl text-sm leading-[1.8] text-white/90 sm:text-base">
              Experience expert-led scar revision at La Medix Clinic for
              smoother, more even skin tone and restored confidence with
              personalized care.
            </p>
           
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#schedule-appointment"
                className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#D6B65C] px-5 py-2.5 text-xs font-bold text-[#263C32] transition hover:bg-[#00583F] hover:text-white sm:text-sm"
              >
                Book Appointment
              </a>
            
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-6xl space-y-8 px-6 sm:px-8 text-sm leading-[1.8] text-black">
          {/* Intro */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00583F]">
              Reconstructive Plastic Surgery &amp; Aesthetic Dermatology
            </p>
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
              Best Scar Revision Treatment — Smooth, Blend &amp; Restore Skin
            </h2>
            <p className="text-sm font-semibold text-[#00583F]">
              Complete Website Service Guide: Surgical &amp; Non-Surgical Scar Revision for Acne Scars, Surgical Marks, Trauma Scars, Keloids, Hypertrophic Scars &amp; Burn Contractures
            </p>
            <p>
              Scars are a natural part of the skin&apos;s healing process after
              surgery, injury, burns, or severe acne. However, raised, widened,
              depressed, darkened, or tight scars can affect both
              self-confidence and physical mobility. Modern Scar Revision
              Treatment combines advanced surgical precision, laser resurfacing,
              and targeted injectables to soften, flatten, and blend scars
              seamlessly with surrounding healthy skin.
            </p>
          </div>

          {/* What Is Scar Revision */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              1. What Is Scar Revision Treatment?
            </h3>
            <p>
              Scar Revision refers to a tailored spectrum of medical and
              surgical procedures designed to improve the texture, color,
              height, and flexibility of an existing scar. While no treatment
              can erase a deep dermal scar with 100% invisibility, clinical
              scar revision makes noticeable scars dramatically less
              conspicuous—flattening raised tissue, lifting sunken depressions,
              fading discoloration, and releasing tight bands that restrict
              movement.
            </p>
          </div>

          {/* Types of Scars Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              2. Types of Scars &amp; Best Treatment Approaches
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Scar Type</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Appearance &amp; Characteristics</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Recommended Revision Options</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Hypertrophic Scars", "Thick, raised, firm, pink or dark scars that stay strictly within the original wound boundary.", "Silicone gel therapy, corticosteroid/5-FU micro-injections, pulsed dye or fractional laser, pressure therapy."],
                    ["Keloid Scars", "Overgrown, firm, itchy scars that expand beyond the original cut (common on chest, jawline, earlobes).", "Targeted steroid injections, cryotherapy, surgical excision paired with immediate adjuvant therapy to reduce recurrence."],
                    ["Atrophic / Acne Scars (Ice-pick, Boxcar, Rolling)", "Sunken, pitted depressions caused by collagen loss during inflammatory acne or chickenpox healing.", "Subcision, fractional CO2 / MNRF laser, PRP + microneedling, TCA CROSS, or dermal fillers."],
                    ["Contracture Scars (Burn / Tight Scars)", "Tight, puckered skin (often after burns) that pulls surrounding tissue and limits joint or neck motion.", "Surgical Z-plasty, W-plasty, skin grafting, or local flap reconstruction to release tension cleanly."],
                    ["Widened / Surgical Scars", "Flat, stretched, or indented lines resulting from wound tension during initial healing.", "Fine-layer surgical re-excision aligned with natural skin creases, followed by laser smoothing and silicone care."],
                  ].map(([scar, appearance, options], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{scar}</td>
                      <td className="px-3 py-2.5">{appearance}</td>
                      <td className="px-3 py-2.5">{options}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Non-Surgical vs Surgical */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              3. Non-Surgical vs. Surgical Scar Revision
            </h3>
            <h4 className="font-bold text-[#00583F]">
              Non-Surgical &amp; Minimally Invasive Treatments
            </h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Fractional Laser Resurfacing (CO2 &amp; Erbium):</strong> Creates microscopic thermal columns inside scar tissue to break down disorganized collagen and stimulate smooth, even new skin growth.</li>
              <li><strong>RF Microneedling (MNRF):</strong> Combines gold-plated micro-needles with controlled radiofrequency heat to rebuild deep dermal collagen—safe and effective for melanin-rich Indian skin tones.</li>
              <li><strong>Subcision:</strong> Uses a fine specialized needle beneath depressed rolling scars to gently release fibrous tethers pulling the skin downward, lifting the scar naturally.</li>
              <li><strong>Injectable Therapies:</strong> Intralesional corticosteroids flatten thick keloids and hypertrophic scars, while hyaluronic acid fillers lift select soft, sunken scars immediately.</li>
              <li><strong>Silicone Gel &amp; Sheets:</strong> Medical-grade silicone hydrates the scar barrier, regulates collagen overproduction, and steadily fades redness and firmness.</li>
            </ul>

            <h4 className="font-bold text-[#00583F]">
              Surgical Scar Revision Techniques
            </h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Simple Excision &amp; Layered Closure:</strong> Carefully removes an old wide or raised scar and re-closes the fresh edges in multiple tension-free layers using ultra-fine sutures for a thin, flat line.</li>
              <li><strong>Z-Plasty &amp; W-Plasty:</strong> Reorients straight, tight scars into broken geometric patterns that blend into natural relaxed skin tension lines (RSTLs) and release functional tightness.</li>
              <li><strong>Flap Surgery &amp; Skin Grafting:</strong> Used for extensive burn or trauma scars where surrounding healthy skin is repositioned to restore soft, flexible coverage.</li>
            </ul>

            <p className="rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
              <strong>Timing Matters for Scar Revision:</strong> Most scars continue to mature, soften, and fade naturally for 6 to 12 months after an injury or surgery. Surgeons typically recommend non-invasive silicone and SPF care early, reserving surgical revision until the scar has stabilized—unless a tight contracture restricts movement.
            </p>
          </div>

          {/* Step-by-Step Journey */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              4. Step-by-Step Scar Revision Journey
            </h3>
            <ol className="list-decimal space-y-2 pl-6">
              <li><strong>Detailed Scar Evaluation:</strong> A dermatologist or plastic surgeon examines scar depth, color, tension direction, skin type, and keloid history to build a multi-modal plan.</li>
              <li><strong>Customized Treatment Plan:</strong> Because scars vary in depth and texture, combining approaches (such as subcision + RF microneedling, or surgical excision + silicone + laser) often delivers the smoothest blend.</li>
              <li><strong>Precision Procedure:</strong> Performed in-clinic under topical numbing cream or local anesthesia for minor revisions, or under sedation/general anesthesia for extensive contracture release.</li>
              <li><strong>Structured Healing &amp; Scar Maturation Care:</strong> Follow-up visits, timely suture removal, gentle silicone therapy, and strict daily sun protection guide optimal fading.</li>
            </ol>
          </div>

          {/* Recovery & Aftercare */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              5. Recovery Timeline &amp; Post-Treatment Care Guidelines
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Keep Healing Skin Clean &amp; Moisturized:</strong> Follow prescribed ointment and gentle cleansing protocols so incisions heal smoothly without thick crusting.</li>
              <li><strong>Strict Daily Sun Protection (SPF 50+):</strong> Freshly revised skin and healing scars darken easily in UV light. Apply broad-spectrum SPF 50 daily for at least 6 to 12 months to prevent permanent hyperpigmentation.</li>
              <li><strong>Silicone Gel or Sheets:</strong> Once wounds are fully closed and stitches are removed, consistent silicone application for 8 to 12 weeks helps keep scars flat and supple.</li>
              <li><strong>Avoid Tension &amp; Picking:</strong> Avoid stretching the treated area during heavy workouts until cleared, and never pick at flaking skin or scabs.</li>
            </ul>
          </div>

       
        </div>
      </section>

      {/* FAQ Section */}
      <section
        aria-labelledby="scar-revision-faq-heading"
        className="w-full bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: FAQ Accordion (4 Q) */}
          <div className="lg:col-span-7">
            <h2
              id="scar-revision-faq-heading"
              className="text-2xl font-bold text-[#00583F] sm:text-3xl"
            >
              Frequently Asked Questions 
            </h2>

            <div className="mt-6 space-y-3">
              {[
                {
                  question: "Can scar revision remove a scar completely?",
                  answer:
                    "No medical or surgical procedure can completely erase a scar that extends into the deeper dermis. However, expert scar revision significantly reduces visibility—making raised, wide, dark, or sunken scars flatter, softer, and closely matched to surrounding skin.",
                },
                {
                  question:
                    "How many laser or microneedling sessions are needed for acne scars?",
                  answer:
                    "Most patients see progressive smoothing over 3 to 6 sessions spaced 4 to 6 weeks apart, depending on scar depth and whether subcision or PRP is combined.",
                },
                {
                  question: "Do keloid scars come back after removal?",
                  answer:
                    "Keloids have a higher tendency to recur after surgery alone. Combining precision excision with targeted corticosteroid injections, pressure therapy, or silicone sheeting dramatically lowers the risk of regrowth.",
                },
                {
                  question: "Is scar revision painful?",
                  answer:
                    "With topical numbing cream or local anesthesia, both non-surgical laser/microneedling sessions and minor surgical revisions are comfortable and well tolerated.",
                },
              ].map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-sm border transition-colors ${
                      isOpen
                        ? "border-[#D6B65C] bg-white shadow-2xs"
                        : "border-[#E8DCD0] bg-[#F8F5EF] hover:border-[#D6B65C]/70"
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
                        <p className="text-xs leading-[1.75] text-black sm:text-sm">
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
            <div className="overflow-hidden  p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/icons/aboutleftimage.jpg"
                  alt="Scar Revision FAQ"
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