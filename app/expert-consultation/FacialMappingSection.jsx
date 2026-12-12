"use client";

import React, { useState } from "react";
import Link from "next/link";

const MAPPING_ZONES = [
  {
    id: "upper-third",
    tabLabel: "Upper Third",
    zoneLabel: "ZONE 01 • FRONTALIS & PERIORBITAL AXIS",
    title: "Upper Third & Brow Arch Harmony",
    symmetryIndex: "Symmetry Index: 98.4%",
    description:
      "Evaluates resting brow elevation, temple hollowing, and dynamic glabellar muscle balance to ensure refreshed, alert expression without over-freezing natural movement.",
    diagnosticScan: "3D Vectra + Dynamic EMG",
    advisoryOptions: "Micro-Modulation / Endoscopic",
    reviewLead: "Facial Plastic & Derm Board",
    image: "/expertconsultation/expert15.jpeg",
    marker01: "01 • Upper Third",
    marker02: "02 • Mid-Face",
    marker03: "03 • Lower Jaw",
  },
  {
    id: "mid-face",
    tabLabel: "Mid-Face & Cheek",
    zoneLabel: "ZONE 02 • ZYGOMATIC & NASOLABIAL CONTOUR",
    title: "Mid-Face Cheek Lift & Smile Arc",
    symmetryIndex: "Symmetry Index: 97.9%",
    description:
      "Maps malar fat-pad support, under-eye transition, and dynamic smile excursion so cheek fullness restores soft mid-face projection without heaviness.",
    diagnosticScan: "3D Topographic + Volume Map",
    advisoryOptions: "Structural Contouring / Biostimulators",
    reviewLead: "Aesthetic & Plastic Board",
    image: "/expertconsultation/expert15.jpeg",
    marker01: "01 • Upper Third",
    marker02: "02 • Mid-Face",
    marker03: "03 • Lower Jaw",
  },
  {
    id: "lower-face",
    tabLabel: "Lower Face & Jaw",
    zoneLabel: "ZONE 03 • MANDIBULAR BORDER & SUBMENTAL",
    title: "Jawline Definition & Chin Balance",
    symmetryIndex: "Symmetry Index: 98.1%",
    description:
      "Assesses gonial angle sharpness, chin projection ratio, and submental contour to create a clean, well-proportioned jawline from front and profile views.",
    diagnosticScan: "3D Profile Vector + Ratio Check",
    advisoryOptions: "Contour Refinement / Chin Balance",
    reviewLead: "Craniofacial Advisory Team",
    image: "/expertconsultation/expert15.jpeg",
    marker01: "01 • Upper Third",
    marker02: "02 • Mid-Face",
    marker03: "03 • Lower Jaw",
  },
  {
    id: "dermal-quality",
    tabLabel: "Dermal Quality",
    zoneLabel: "ZONE 04 • EPIDERMIS, PIGMENT & ELASTICITY",
    title: "Skin Texture, Pigment & Barrier Audit",
    symmetryIndex: "Symmetry Index: 96.8%",
    description:
      "Inspects sub-surface melanin unevennes, pore architecture, and dermal elasticity to pair energy or bio-regenerative protocols with your structural plan.",
    diagnosticScan: "8-Spectrum Scan + Ultrasound",
    advisoryOptions: "Pico / RF / Cellular Peptides",
    reviewLead: "Lead Clinical Dermatologist",
    image: "/expertconsultation/expert15.jpeg",
    marker01: "01 • Upper Third",
    marker02: "02 • Mid-Face",
    marker03: "03 • Lower Jaw",
  },
];

export default function FacialMappingSection() {
  const [activeZoneId, setActiveZoneId] = useState("upper-third");

  const currentZone =
    MAPPING_ZONES.find((zone) => zone.id === activeZoneId) || MAPPING_ZONES[0];

  return (
    <section
      id="facial-studio"
      aria-labelledby="facial-mapping-heading"
      className="w-full bg-[#F8F3EA] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Heading */}
        <div className="mb-10 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A742E] sm:text-xs">
            3D DIAGNOSTIC ATELIER &bull; ANATOMICAL ZONES
          </p>
          <div className="mt-2 flex items-center justify-center gap-4">
            <span className="h-[1px] w-10 bg-[#EBC37A] sm:w-20" />
            <h2
              id="facial-mapping-heading"
              className="font-serif text-3xl font-bold text-[#143628] sm:text-4xl lg:text-[42px]"
            >
              3D Facial Mapping &amp; Assessment Stage
            </h2>
            <span className="h-[1px] w-10 bg-[#EBC37A] sm:w-20" />
          </div>
        </div>

        {/* Split Layout: Left Mapped Image + Right Zone Assessment Panel */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Facial Mapping Visual with Zone Markers */}
          <div className="lg:col-span-5">
            <div className="relative h-[380px] w-full overflow-hidden rounded-3xl border border-[#E6DAC4] bg-[#143628] shadow-sm sm:h-[460px]">
              <img
                src={currentZone.image}
                alt={`${currentZone.title} 3D facial mapping`}
                className="h-full w-full object-cover object-top"
              />

              {/* Subtle Alignment Guide Lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <div className="absolute top-0 bottom-0 left-1/2 w-[1px] border-l border-dashed border-[#EBC37A]/55" />
                <div className="absolute top-[28%] right-6 left-6 h-[1px] border-t border-dashed border-white/35" />
                <div className="absolute top-[52%] right-6 left-6 h-[1px] border-t border-dashed border-white/35" />
              </div>

              {/* Zone Marker Badges */}
              <span className="absolute top-[24%] left-1/2 -translate-x-1/2 rounded-full border border-[#EBC37A]/70 bg-[#143628]/90 px-3 py-1 text-[11px] font-bold text-[#EBC37A] shadow-md">
                {currentZone.marker01}
              </span>

              <span className="absolute top-[48%] right-4 rounded-full border border-[#EBC37A]/70 bg-[#143628]/90 px-3 py-1 text-[11px] font-bold text-[#EBC37A] shadow-md">
                {currentZone.marker02}
              </span>

              <span className="absolute bottom-[22%] left-5 rounded-full border border-[#EBC37A]/70 bg-[#143628]/90 px-3 py-1 text-[11px] font-bold text-[#EBC37A] shadow-md">
                {currentZone.marker03}
              </span>
            </div>
          </div>

          {/* Right Column: Tabs + Assessment Card */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            {/* Zone Selector Pills */}
            <div
              role="tablist"
              aria-label="Facial assessment zones"
              className="flex flex-wrap items-center gap-2.5"
            >
              {MAPPING_ZONES.map((zone) => {
                const isActive = zone.id === activeZoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveZoneId(zone.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? "bg-[#143628] text-white shadow-xs"
                        : "border border-[#E6DAC4] bg-[#FCFBF7] text-[#374151] hover:border-[#C8A96E] hover:text-[#143628]"
                    }`}
                  >
                    {zone.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Assessment Detail Card */}
            <div className="flex flex-1 flex-col justify-between rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-xs sm:p-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A742E] sm:text-[11px]">
                  {currentZone.zoneLabel}
                </p>

                <h3 className="mt-2 font-serif text-2xl font-bold text-[#143628] sm:text-3xl">
                  {currentZone.title}
                </h3>

                <span className="mt-2.5 inline-block rounded-md border border-[#E6DAC4] bg-[#F8F3EA] px-3 py-1 text-xs font-semibold text-[#143628]">
                  {currentZone.symmetryIndex}
                </span>

                <p className="mt-4 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                  {currentZone.description}
                </p>

                {/* 3 Assessment Spec Boxes */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#EAE0CE] bg-[#F8F3EA] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A746B]">
                      DIAGNOSTIC SCAN
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#143628] sm:text-sm">
                      {currentZone.diagnosticScan}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#EAE0CE] bg-[#F8F3EA] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A746B]">
                      ADVISORY OPTIONS
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#143628] sm:text-sm">
                      {currentZone.advisoryOptions}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#EAE0CE] bg-[#F8F3EA] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A746B]">
                      REVIEW LEAD
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#143628] sm:text-sm">
                      {currentZone.reviewLead}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Strip & CTA */}
              <div className="mt-6 flex flex-col justify-between gap-3 border-t border-[#EFE7D8] pt-4 sm:flex-row sm:items-center">
                <p className="text-xs text-[#6B7280]">
                  Includes printed 3D vector simulation report
                </p>

                <Link
                  href="/about#sec-contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#EBC37A] px-5 py-2.5 text-xs font-bold text-[#143628] shadow-2xs transition hover:bg-[#dfb362] sm:text-sm"
                >
                  <span>Request Zone Assessment</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}