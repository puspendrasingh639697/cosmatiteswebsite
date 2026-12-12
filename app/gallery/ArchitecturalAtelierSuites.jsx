"use client";

import React, { useState } from "react";
import Link from "next/link";

const ATELIER_SUITES = [
  {
    id: "suite-01",
    group: "surgical-laser",
    tag: "SURGICAL & LASER • SUITE 01",
    title: "ISO Class-5 Micro-Surgical & Dimpleplasty Suite",
    description:
      "Positive-pressure sterile suite engineered for intraoral micro-suturing, precise contour alignment, and quiet single-patient surgical care.",
    specLabel: "Air & Sterility",
    specValue: "ISO Class-5 HEPA",
    image: "/gallery/gallery5.png",
  },
  {
    id: "suite-02",
    group: "diagnostics",
    tag: "3D DIAGNOSTICS • SUITE 02",
    title: "3D Vectra & 8-Spectrum VISIA Biometric Lab",
    description:
      "Controlled lighting and calibrated multi-angle imaging studio for facial proportions, dermal pigment depth, and baseline progress tracking.",
    specLabel: "Imaging Precision",
    specValue: "3D + 8-Spectrum Scan",
    image: "/gallery/gallery6.png",
  },
  {
    id: "suite-03",
    group: "surgical-laser",
    tag: "SURGICAL & LASER • SUITE 03",
    title: "Picosecond & Fractional Energy Laser Pavilion",
    description:
      "Dedicated energy-based device bay calibrated for pigment clarity, skin resurfacing, and non-invasive dermal tightening across skin tones.",
    specLabel: "Device Calibration",
    specValue: "Multi-Wavelength Bay",
    image: "/gallery/gallery7.png",
  },
  {
    id: "suite-04",
    group: "recovery-lounges",
    tag: "RECOVERY LOUNGES • SUITE 04",
    title: "Private Acoustic Recovery & Botanical Lounge",
    description:
      "Calm post-procedure rest suite with warm wood tones, soothing acoustics, and one-on-one nurse check-ins before heading home.",
    specLabel: "Environment",
    specValue: "Private Quiet Suite",
    image: "/gallery/gallery8.png",
  },
  {
    id: "suite-05",
    group: "diagnostics",
    tag: "CONSULTATION ATELIER • SUITE 05",
    title: "Bespoke Advisory & Treatment Planning Room",
    description:
      "Unhurried private consultation space where your scan metrics, recovery timeline, and personalized care plan are reviewed together.",
    specLabel: "Advisory Format",
    specValue: "1-on-1 Private Dossier",
    image: "/gallery/gallery9.png",
  },
  {
    id: "suite-06",
    group: "recovery-lounges",
    tag: "WELLNESS & AFTERCARE • SUITE 06",
    title: "Lymphatic & Post-Care Regeneration Suite",
    description:
      "Designed for comfortable lymphatic drainage, barrier-calming sessions, and structured follow-up care throughout your recovery.",
    specLabel: "Care Focus",
    specValue: "Guided Aftercare",
    image: "/gallery/gallery10.png",
  },
];

const SUITE_FILTERS = [
  { id: "all", label: "All Suites" },
  { id: "surgical-laser", label: "Surgical & Laser" },
  { id: "diagnostics", label: "3D & Advisory" },
  { id: "recovery-lounges", label: "Recovery Lounges" },
];

export default function ArchitecturalAtelierSuites() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleSuites =
    activeFilter === "all"
      ? ATELIER_SUITES
      : ATELIER_SUITES.filter((suite) => suite.group === activeFilter);

  return (
    <section
      id="gallery-showcase"
      aria-labelledby="atelier-suites-heading"
      className="w-full border-t border-[#E6DAC4] bg-[#F8F3EA] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Filter Pills Row */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A742E] sm:text-xs">
              SPACES &bull; CLINICAL ARCHITECTURE
            </p>
            <h2
              id="atelier-suites-heading"
              className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-[#143628] sm:text-4xl lg:text-[42px]"
            >
              Architectural Atelier &amp; Private Suites
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter clinic suites"
            className="flex flex-wrap items-center gap-2"
          >
            {SUITE_FILTERS.map((tab) => {
              const isSelected = tab.id === activeFilter;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    isSelected
                      ? "bg-[#143628] text-white shadow-xs"
                      : "border border-[#E5D8C0] bg-[#FCFBF7] text-[#374151] hover:border-[#C8A96E] hover:text-[#143628]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 Suite Cards Grid */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleSuites.map((suite) => (
            <article
              key={suite.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] shadow-xs transition hover:shadow-md"
            >
              <div>
                {/* Top Suite Image */}
                <div className="relative h-52 w-full overflow-hidden bg-[#EAE2D3] sm:h-56">
                  <img
                    src={suite.image}
                    alt={suite.title}
                    className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#9A742E]">
                    {suite.tag}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl font-bold leading-snug text-[#143628]">
                    {suite.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-[13px]">
                    {suite.description}
                  </p>
                </div>
              </div>

              {/* Card Bottom Meta & Action */}
              <div className="flex items-center justify-between gap-2 border-t border-[#EFE7D8] px-6 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A746B]">
                    {suite.specLabel}
                  </p>
                  <p className="text-xs font-bold text-[#143628]">
                    {suite.specValue}
                  </p>
                </div>

                <Link
                  href="/about#sec-contact"
                  className="inline-flex items-center gap-1 rounded-xl bg-[#EBC37A] px-4 py-2 text-xs font-bold text-[#143628] transition hover:bg-[#dfb362]"
                >
                  <span>Book Suite</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}