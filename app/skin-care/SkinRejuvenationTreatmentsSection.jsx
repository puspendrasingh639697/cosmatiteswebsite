"use client";

import React, { useState } from "react";
import Link from "next/link";

const TREATMENTS = [
  {
    id: "hydrafacial-md",
    category: "HYDRATION & GLOW",
    downtime: "Zero Downtime",
    title: "HydraFacial MD & Glass-Skin Infusion",
    description:
      "Three-stage vortex hydro-dermabrasion, painless salicylic pore extraction, and multi-molecular hyaluronic & peptide infusion for instant glass-skin luminosity.",
    duration: "Duration: 45 Mins",
    price: "₹6,500 / session",
    image: "/skincare/slin.png",
    protocolNotes: [
      "Gentle vortex cleansing, exfoliation & salicylic pore extraction",
      "Hyaluronic acid, antioxidant & peptide serum infusion",
      "Safe for sensitive and event-ready skin with no peeling",
    ],
  },
  {
    id: "pico-laser-toning",
    category: "LASER & PIGMENT",
    downtime: "Zero Downtime",
    title: "Pico Laser Toning & Pigment Clarity",
    description:
      "Ultra-short picosecond photo-acoustic pulses shatter stubborn melasma, sun spots, and post-acne marks without thermal heat damage to surrounding tissue.",
    duration: "Duration: 30 Mins",
    price: "₹8,500 / session",
    image: "/skincare/slin2.png",
    protocolNotes: [
      "Picosecond energy targets melanin clusters with minimal heat",
      "Helps even out blotchy tone, sun tanning & acne marks",
      "Strict broad-spectrum sunscreen advised post-session",
    ],
  },
  {
    id: "rf-microneedling",
    category: "COLLAGEN & RESURFACING",
    downtime: "24–48 Hrs Mild Pinkness",
    title: "RF Microneedling & Collagen Remodeling",
    description:
      "Insulated gold-tipped micro-needles deliver controlled radiofrequency energy into the deep dermis to tighten laxity, shrink enlarged pores, and smooth acne scars.",
    duration: "Duration: 60 Mins",
    price: "₹12,000 / session",
    image: "/skincare/slin3.png",
    protocolNotes: [
      "Topical numbing applied prior to insulated micro-needle passes",
      "Stimulates new dermal collagen & elastin remodeling",
      "Avoid makeup, heat & active acids for 24–48 hours",
    ],
  },
  {
    id: "exosome-mesotherapy",
    category: "CELLULAR REPAIR",
    downtime: "Minimal 24 Hrs",
    title: "Exosome & Peptide Barrier Renewal",
    description:
      "Targeted micro-infusion of bio-active growth factors, peptides, and exosomes to calm inflammation, reinforce barrier lipids, and restore bouncy texture.",
    duration: "Duration: 40 Mins",
    price: "₹9,500 / session",
    image: "/skincare/slin4.png",
    protocolNotes: [
      "Calms stressed, dehydrated, or over-exfoliated skin barriers",
      "Supports faster recovery and smoother skin elasticity",
      "Recommended as a 3–4 session restorative course",
    ],
  },
  {
    id: "biorevitalization-peel",
    category: "RADIANCE & TEXTURE",
    downtime: "Zero Downtime",
    title: "Luminous Peel & Enzymatic Glow",
    description:
      "Dermatologist-calibrated gentle resurfacing that lifts dull surface cells, refines congested pores, and brightens uneven tone without heavy flaking.",
    duration: "Duration: 35 Mins",
    price: "₹5,500 / session",
    image: "/skincare/slin5.png",
    protocolNotes: [
      "Custom strength selected after skin barrier check",
      "Boosts immediate brightness and smooth makeup finish",
      "Ideal monthly maintenance protocol for dull skin",
    ],
  },
  {
    id: "oxygen-cryo-soothe",
    category: "CALMING & HYDRATION",
    downtime: "Zero Downtime",
    title: "Cryo-Oxygen Soothing & Dewy Finish",
    description:
      "Cooling cryo-calming therapy paired with pressurized hydrating actives to soothe redness, lock in moisture, and leave skin calm and supple.",
    duration: "Duration: 30 Mins",
    price: "₹6,000 / session",
    image: "/skincare/slinbaner1.avif",
    protocolNotes: [
      "Cooling therapy reduces surface warmth and mild redness",
      "Deeply replenishes moisture levels for a dewy finish",
      "Great standalone or post-procedure calming add-on",
    ],
  },
];

export default function SkinRejuvenationTreatmentsSection() {
  const [selectedProtocol, setSelectedProtocol] = useState(null);

  return (
    <section
      id="skin-treatments"
      aria-labelledby="skin-treatments-heading"
      className="w-full bg-[#F8F3EA] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A742E] sm:text-xs">
            DERMATOLOGY PROTOCOLS &bull; TARGETED CARE
          </p>
          <div className="mt-2 flex items-center justify-center gap-4">
            <span className="h-[1px] w-10 bg-[#EBC37A] sm:w-20" />
            <h2
              id="skin-treatments-heading"
              className="font-serif text-3xl font-bold text-[#143628] sm:text-4xl lg:text-[42px]"
            >
              Skin Rejuvenation Treatments
            </h2>
            <span className="h-[1px] w-10 bg-[#EBC37A] sm:w-20" />
          </div>
        </div>

        {/* 6 Treatment Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] shadow-xs transition hover:shadow-md"
            >
              <div>
                {/* Top Image */}
                <div className="relative h-48 w-full overflow-hidden bg-[#EAE2D3] sm:h-52">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6">
                  {/* Top Category & Downtime Pill */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9A742E]">
                      {item.category}
                    </span>
                    <span className="rounded-full border border-[#E6DAC4] bg-[#F8F3EA] px-3 py-1 text-[11px] font-medium text-[#4B5563]">
                      {item.downtime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-[#143628]">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2.5 text-xs leading-relaxed text-[#5C6660] sm:text-[13px]">
                    {item.description}
                  </p>

                  {/* Duration & Price Meta */}
                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#EFE7D8] pt-3.5 text-xs">
                    <span className="font-medium text-[#6B7280]">
                      {item.duration}
                    </span>
                    <span className="font-bold text-[#143628]">
                      {item.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 px-6 pb-6">
                <button
                  type="button"
                  onClick={() => setSelectedProtocol(item)}
                  className="cursor-pointer rounded-full border border-[#D8CBB3] bg-[#F8F3EA] px-4 py-2.5 text-xs font-semibold text-[#143628] transition hover:border-[#143628] hover:bg-[#EFE7D8] sm:text-sm"
                >
                  View Protocol
                </button>

                <Link
                  href="/about#sec-contact"
                  className="inline-flex items-center justify-center gap-1 rounded-full bg-[#EBC37A] px-4 py-2.5 text-xs font-bold text-[#143628] shadow-2xs transition hover:bg-[#dfb362] sm:text-sm"
                >
                  <span>Book Treatment</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Protocol Details Modal */}
      {selectedProtocol && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="protocol-modal-title"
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
                  {selectedProtocol.category} &bull; {selectedProtocol.downtime}
                </p>
                <h3
                  id="protocol-modal-title"
                  className="mt-1 font-serif text-2xl font-bold text-[#143628]"
                >
                  {selectedProtocol.title}
                </h3>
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
              {selectedProtocol.protocolNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span className="mt-0.5 font-bold text-[#9A742E]">
                    &bull;
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between border-t border-[#EFE7D8] pt-4 text-xs font-bold text-[#143628] sm:text-sm">
              <span>{selectedProtocol.duration}</span>
              <span>{selectedProtocol.price}</span>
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
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EBC37A] px-5 py-2 text-xs font-bold text-[#143628] hover:bg-[#dfb362]"
              >
                <span>Book Treatment</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}