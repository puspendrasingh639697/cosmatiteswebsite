"use client";

import React, { useState } from "react";
import Link from "next/link";

const SCULPTING_PROTOCOLS = [
  {
    id: "cryo-sculpting-lipolysis",
    category: "FAT REDUCTION • CRYO-ADIPOLYSIS",
    title: "Cryo-Sculpting Lipolysis",
    subtitle: "Targeted Cold Adipolysis",
    description:
      "Controlled -11°C thermal cooling crystallizes stubborn subcutaneous adipocytes in the abdomen, flanks, and bra-line pockets for natural lymphatic elimination.",
    duration: "45 Mins",
    sessions: "2–3 Sessions",
    downtime: "Zero",
    image: "/bodytreatment/skintetment4.png",
    imagePosition: "object-center",
    protocolSteps: [
      "Ultrasound caliper check & applicator placement along mapped fat zone",
      "Controlled cryotherapy cooling cycle with protective gel membrane",
      "Post-session gentle massage & natural metabolic clearance over weeks",
    ],
  },
  {
    id: "hifem-core-glute-toning",
    category: "MUSCLE & TONE • SUPRAMAXIMAL HIFEM",
    title: "HIFEM Core & Glute Toning",
    subtitle: "30,000 Supramaximal Contractions",
    description:
      "High-Intensity Focused Electromagnetic fields trigger 30,000 supramaximal muscle contractions in 30 minutes, building core definition and non-invasive gluteal lift.",
    duration: "30 Mins",
    sessions: "4 Sessions",
    downtime: "Zero",
    image: "/bodytreatment/skintetment5.png",
    imagePosition: "object-top",
    protocolSteps: [
      "Ergonomic positioning over abdominal core or gluteal muscle groups",
      "Progressive electromagnetic pulse ramp for deep motor-unit engagement",
      "No recovery lag—resume routine daily activities right away",
    ],
  },
  {
    id: "subdermal-rf-tightening",
    category: "SKIN TIGHTENING • SUBDERMAL RF",
    title: "Subdermal RF & Collagen Remodeling",
    subtitle: "Multi-Depth Thermal Firming",
    description:
      "Precision radiofrequency heating elevates dermal temperature to remodel collagen and elastin fibers, improving skin firmness across relaxed body contours.",
    duration: "40 Mins",
    sessions: "3–4 Sessions",
    downtime: "Zero",
    image: "/bodytreatment/skintetment6.png",
    imagePosition: "object-center",
    protocolSteps: [
      "Real-time skin surface temperature monitoring for safe thermal dosing",
      "Uniform pass coverage across lax or post-weight-loss body areas",
      "Gradual collagen tightening builds over 4 to 8 weeks",
    ],
  },
  {
    id: "acoustic-wave-contour",
    category: "SKIN TIGHTENING • ACOUSTIC WAVE",
    title: "Acoustic Wave & Cellulite Smoothing",
    subtitle: "Radial Micro-Circulation Therapy",
    description:
      "Radial acoustic pulses stimulate local micro-circulation and soften fibrous septal tension to smooth dimpled skin texture on thighs and glutes.",
    duration: "35 Mins",
    sessions: "4–6 Sessions",
    downtime: "Zero",
    image: "/bodytreatment/skintetment7.png",
    imagePosition: "object-top",
    protocolSteps: [
      "Targeted radial acoustic impulses across textured thigh or glute zones",
      "Enhances tissue elasticity and local blood/lymphatic flow",
      "Comfortable outpatient visit with zero needle or incision",
    ],
  },
  {
    id: "laser-lipolysis-jaw-body",
    category: "CONTOUR SCULPTING • 1060NM LASER",
    title: "Hyperthermic Laser Fat & Neck Sculpt",
    subtitle: "Controlled Thermal Lipolysis",
    description:
      "1060nm diode laser energy warms targeted adipose layers without harming the skin surface, refining submental fullness, arms, or localized body contours.",
    duration: "25–40 Mins",
    sessions: "2–3 Sessions",
    downtime: "Minimal",
    image: "/bodytreatment/skintetment8.png",
    imagePosition: "object-center",
    protocolSteps: [
      "Alternating thermal & contact-cooling cycles for patient comfort",
      "Disrupts stubborn fat cell integrity for gradual body clearance",
      "Hydration and sun protection advised after each visit",
    ],
  },
  {
    id: "biostimulatory-body-lift",
    category: "DERMAL ARCHITECTURE • BIO-STIMULATORS",
    title: "Biostimulatory Body Firming & Tone",
    subtitle: "Collagen Matrix Reinforcement",
    description:
      "Tailored bio-remodeling and firming protocols designed to support crepey skin texture, improve surface resilience, and complement fat-sculpting plans.",
    duration: "45 Mins",
    sessions: "2–3 Sessions",
    downtime: "24 Hrs Mild",
    image: "/bodytreatment/skintetmen3.png",
    imagePosition: "object-top",
    protocolSteps: [
      "Pre-treatment skin laxity & thickness mapping by specialist",
      "Targeted biostimulatory & tightening application on selected zone",
      "Simple post-care protocol with scheduled follow-up check",
    ],
  },
];

export default function BodySculptingProtocols() {
  const [selectedProtocol, setSelectedProtocol] = useState(null);

  return (
    <section
      id="sec-sculpting-protocols"
      aria-labelledby="sculpting-protocols-heading"
      className="w-full bg-[#F8F3EA] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A742E] sm:text-xs">
            CLINICAL MODALITIES &bull; CONTOUR &amp; FIRMNESS
          </p>
          <div className="mt-2 flex items-center justify-center gap-4">
            <span className="h-[1px] w-10 bg-[#EBC37A] sm:w-20" />
            <h2
              id="sculpting-protocols-heading"
              className="font-serif text-3xl font-bold text-[#143628] sm:text-4xl lg:text-[42px]"
            >
              Body Sculpting &amp; Tightening Protocols
            </h2>
            <span className="h-[1px] w-10 bg-[#EBC37A] sm:w-20" />
          </div>
        </div>

        {/* 6 Protocol Cards Grid */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {SCULPTING_PROTOCOLS.map((protocol) => (
            <article
              key={protocol.id}
              className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] shadow-xs transition hover:shadow-md sm:grid-cols-12"
            >
              {/* Left Image Panel */}
              <div className="relative h-60 w-full overflow-hidden bg-[#143628] sm:col-span-5 sm:h-auto sm:min-h-[300px]">
                <img
                  src={protocol.image}
                  alt={protocol.title}
                  className={`h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02] ${protocol.imagePosition}`}
                />
              </div>

              {/* Right Content Panel */}
              <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
                <div>
                  {/* Category */}
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#9A742E] sm:text-[11px]">
                    {protocol.category}
                  </p>

                  {/* Title & Subtitle */}
                  <h3 className="mt-1.5 font-serif text-2xl font-bold leading-snug text-[#143628] sm:text-[26px]">
                    {protocol.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#8A6522] sm:text-sm">
                    {protocol.subtitle}
                  </p>

                  {/* Description */}
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-[13px]">
                    {protocol.description}
                  </p>

                  {/* 3 Spec Boxes: Duration, Sessions, Downtime */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="rounded-xl border border-[#EAE0CE] bg-[#F8F3EA] px-2.5 py-2.5 text-center">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#7A746B] sm:text-[10px]">
                        DURATION
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#143628] sm:text-sm">
                        {protocol.duration}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#EAE0CE] bg-[#F8F3EA] px-2.5 py-2.5 text-center">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#7A746B] sm:text-[10px]">
                        SESSIONS
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#143628] sm:text-sm">
                        {protocol.sessions}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#EAE0CE] bg-[#F8F3EA] px-2.5 py-2.5 text-center">
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#7A746B] sm:text-[10px]">
                        DOWNTIME
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#143628] sm:text-sm">
                        {protocol.downtime}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Two Buttons */}
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProtocol(protocol)}
                    className="cursor-pointer rounded-xl border border-[#D8CBB3] bg-[#FCFBF7] px-3.5 py-2.5 text-xs font-semibold text-[#143628] transition hover:border-[#143628] hover:bg-[#F3EBDD] sm:text-[13px]"
                  >
                    Inspect Protocol
                  </button>

                  <Link
                    href="/about#sec-contact"
                    className="inline-flex items-center justify-center rounded-xl bg-[#EBC37A] px-3.5 py-2.5 text-center text-xs font-bold text-[#143628] shadow-2xs transition hover:bg-[#dfb362] sm:text-[13px]"
                  >
                    Select for Consultation
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Inspect Protocol Modal */}
      {selectedProtocol && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="body-protocol-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-2xs"
          onClick={() => setSelectedProtocol(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A742E]">
                  {selectedProtocol.category}
                </p>
                <h3
                  id="body-protocol-modal-title"
                  className="mt-1 font-serif text-2xl font-bold text-[#143628]"
                >
                  {selectedProtocol.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#8A6522]">
                  {selectedProtocol.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProtocol(null)}
                aria-label="Close protocol modal"
                className="cursor-pointer rounded-lg border border-[#E6DAC4] px-2.5 py-1 text-xs font-bold text-[#143628] hover:bg-[#F3EBDD]"
              >
                &#10005;
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
              {selectedProtocol.description}
            </p>

            <ul className="mt-4 space-y-2 border-t border-[#EFE7D8] pt-4 text-xs text-[#1F2937] sm:text-sm">
              {selectedProtocol.protocolSteps.map((step) => (
                <li key={step} className="flex items-start gap-2">
                  <span className="mt-0.5 font-bold text-[#9A742E]">
                    &bull;
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#EFE7D8] pt-4 text-center text-xs">
              <div>
                <p className="text-[10px] text-[#7A746B]">DURATION</p>
                <p className="font-bold text-[#143628]">
                  {selectedProtocol.duration}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-[#7A746B]">SESSIONS</p>
                <p className="font-bold text-[#143628]">
                  {selectedProtocol.sessions}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-[#7A746B]">DOWNTIME</p>
                <p className="font-bold text-[#143628]">
                  {selectedProtocol.downtime}
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProtocol(null)}
                className="cursor-pointer rounded-full border border-[#D8CBB3] px-4 py-2 text-xs font-semibold text-[#374151] hover:bg-[#F3EBDD]"
              >
                Close
              </button>
              <Link
                href="/about#sec-contact"
                onClick={() => setSelectedProtocol(null)}
                className="inline-flex items-center justify-center rounded-full bg-[#EBC37A] px-5 py-2 text-xs font-bold text-[#143628] hover:bg-[#dfb362]"
              >
                Select for Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}