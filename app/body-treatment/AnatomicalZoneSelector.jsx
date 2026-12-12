"use client";

import React, { useState } from "react";
import Link from "next/link";

const BODY_ZONES = [
  {
    id: "submental-neck",
    tabLabel: "Submental & Neck",
    zoneTag: "ZONE 04 • SUBMENTAL POCKET, JAWLINE & PLATYSMAL NECK",
    title: "Submental & Neck Contour",
    metricBadge: "Jawline Angle Definition: +22°",
    description:
      "Sculpts fullness beneath the chin and tightens early neck laxity using 1060nm hyperthermic laser lipolysis followed by superficial dermal radiofrequency.",
    layerSummary: "Epidermis, Dermis & Submental Fat (6–14 mm)",
    recommendedModality: "1060nm Laser Lipo + Neck RF",
    sessionCount: "2–3 Sessions (4 Wks Apart)",
    clinicalDowntime: "Zero Social Downtime",
    image: "/bodytreatment/skintetment2.png",
    captionLeft: "Active Zone: Submental & Neck Contour",
    captionRight: "3D Symmetry Mapped",
  },
  {
    id: "abdomen-core",
    tabLabel: "Abdomen & Flanks",
    zoneTag: "ZONE 01 • INFRA-UMBILICAL, OBLIQUES & CORE DEFINITION",
    title: "Abdominal & Flank Sculpting",
    metricBadge: "Waist Contour Refinement: -3.8 cm",
    description:
      "Targets stubborn abdominal and flank adipose pockets while stimulating deep dermal collagen and core muscle tone for a cleaner midsection silhouette.",
    layerSummary: "Epidermis, Dermis & Subcutaneous Fat (10–25 mm)",
    recommendedModality: "Targeted Thermal + HIFEM Sculpt",
    sessionCount: "3–4 Sessions (2 Wks Apart)",
    clinicalDowntime: "Minimal 24 Hrs Mild Warmth",
    image: "/bodytreatment/skintetment2.png",
    captionLeft: "Active Zone: Abdominal & Flank Sculpting",
    captionRight: "Core & Dermal Contour",
  },
  {
    id: "arms-axillary",
    tabLabel: "Upper Arms",
    zoneTag: "ZONE 02 • POSTERIOR TRICEPS & BRACHIAL LAXITY",
    title: "Upper Arm & Tricep Tightening",
    metricBadge: "Dermal Firmness Index: +28%",
    description:
      "Refines soft upper-arm fullness and improves skin elasticity along the tricep contour with calibrated radiofrequency and biostimulatory energy.",
    layerSummary: "Epidermis, Dermis & Brachial Fat (6–15 mm)",
    recommendedModality: "Bipolar RF + Collagen Matrix",
    sessionCount: "3 Sessions (3 Wks Apart)",
    clinicalDowntime: "Zero Social Downtime",
    image: "/bodytreatment/skintetment2.png",
    captionLeft: "Active Zone: Upper Arm & Tricep Tightening",
    captionRight: "Elasticity Calibrated",
  },
  {
    id: "thighs-gluteal",
    tabLabel: "Thighs & Glutes",
    zoneTag: "ZONE 03 • INNER/OUTER THIGH & GLUTEAL TRANSITION",
    title: "Thigh & Gluteal Contour Architecture",
    metricBadge: "Contour Smoothness: +31%",
    description:
      "Smooths dimpled skin texture, supports gluteal transition lines, and sculpts inner or outer thigh contours with non-invasive thermal and acoustic energy.",
    layerSummary: "Epidermis, Dermis & Subcutaneous Plane (8–22 mm)",
    recommendedModality: "Acoustic Wave + Deep Dermal RF",
    sessionCount: "4 Sessions (2–3 Wks Apart)",
    clinicalDowntime: "Zero Social Downtime",
    image: "/bodytreatment/skintetment2.png",
    captionLeft: "Active Zone: Thigh & Gluteal Contour Architecture",
    captionRight: "Proportion Balanced",
  },
];

const TISSUE_LAYERS = [
  { id: "01", label: "01. Epidermis", depth: "0.1–1.5 mm • Surface barrier & tone" },
  { id: "02", label: "02. Dermis", depth: "1.5–4.0 mm • Collagen & elastin matrix" },
  {
    id: "03",
    label: "03. Subcutaneous Fat",
    depth: "4.0–22.0 mm • Adipose volume sculpting",
  },
  {
    id: "04",
    label: "04. Muscle Tone",
    depth: "Deep plane • Structural support & tone",
  },
];

export default function AnatomicalZoneSelector() {
  const [activeZoneId, setActiveZoneId] = useState("submental-neck");
  const [activeLayerId, setActiveLayerId] = useState("01");

  const currentZone =
    BODY_ZONES.find((zone) => zone.id === activeZoneId) || BODY_ZONES[0];

  const currentLayer =
    TISSUE_LAYERS.find((layer) => layer.id === activeLayerId) ||
    TISSUE_LAYERS[0];

  return (
    <section
      id="anatomical-zones"
      aria-labelledby="anatomical-zone-heading"
      className="w-full bg-[#F8F3EA] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A742E] sm:text-xs">
              3D CONTOUR STUDIO &bull; TARGETED SCULPTING
            </p>
            <h2
              id="anatomical-zone-heading"
              className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-[#143628] sm:text-4xl lg:text-[42px]"
            >
              Anatomical Body Zone &amp; Sculpting Selector
            </h2>
          </div>

          {/* Zone Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Anatomical body zones"
            className="flex flex-wrap items-center gap-2"
          >
            {BODY_ZONES.map((zone) => {
              const isSelected = zone.id === activeZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    isSelected
                      ? "bg-[#143628] text-white shadow-xs"
                      : "border border-[#E5D8C0] bg-[#FCFBF7] text-[#374151] hover:border-[#C8A96E] hover:text-[#143628]"
                  }`}
                >
                  {zone.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Left & Right Split Layout */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Zone Details, Tissue Meter & Modality Specs */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div>
              {/* Zone Eyebrow + Metric Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A742E] sm:text-[11px]">
                  {currentZone.zoneTag}
                </span>
                <span className="rounded-full border border-[#E5D8C0] bg-[#F3EBDD] px-3 py-1 text-xs font-semibold text-[#143628]">
                  {currentZone.metricBadge}
                </span>
              </div>

              {/* Zone Title */}
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#143628] sm:text-3xl lg:text-[34px]">
                {currentZone.title}
              </h3>

              {/* Zone Description */}
              <p className="mt-3 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                {currentZone.description}
              </p>

              {/* Interactive Tissue-Layer Penetration Meter Box */}
              <div className="mt-6 rounded-2xl border border-[#EAE0CE] bg-[#F8F3EA] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#9A742E] sm:text-[11px]">
                    INTERACTIVE TISSUE-LAYER PENETRATION METER
                  </span>
                  <span className="text-xs font-medium text-[#5C6660]">
                    {currentZone.layerSummary}
                  </span>
                </div>

                {/* 4 Layer Selector Pills */}
                <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {TISSUE_LAYERS.map((layer) => {
                    const isLayerActive = layer.id === activeLayerId;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setActiveLayerId(layer.id)}
                        className={`cursor-pointer rounded-xl px-3 py-2.5 text-center text-xs font-semibold transition ${
                          isLayerActive
                            ? "bg-[#143628] text-white shadow-2xs"
                            : "border border-[#E2D5BE] bg-[#FCFBF7] text-[#1F2937] hover:border-[#143628]"
                        }`}
                      >
                        {layer.label}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 text-xs font-medium text-[#143628]">
                  Selected Plane: {currentLayer.depth}
                </p>
              </div>

              {/* 3 Clinical Spec Cards */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#EAE0CE] bg-[#F8F3EA] p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A746B]">
                    RECOMMENDED MODALITY
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#143628] sm:text-sm">
                    {currentZone.recommendedModality}
                  </p>
                </div>

                <div className="rounded-xl border border-[#EAE0CE] bg-[#F8F3EA] p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A746B]">
                    SESSION COUNT
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#143628] sm:text-sm">
                    {currentZone.sessionCount}
                  </p>
                </div>

                <div className="rounded-xl border border-[#EAE0CE] bg-[#F8F3EA] p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A746B]">
                    CLINICAL DOWNTIME
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#143628] sm:text-sm">
                    {currentZone.clinicalDowntime}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Note & CTA */}
            <div className="mt-6 flex flex-col justify-between gap-3 border-t border-[#EFE7D8] pt-4 sm:flex-row sm:items-center">
              <p className="text-xs text-[#6B7280]">
                Includes 3D volumetric circumference &amp; caliper ultrasound
                scan
              </p>

              <Link
                href="/about#sec-contact"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#EBC37A] px-5 py-2.5 text-xs font-bold text-[#143628] shadow-2xs transition hover:bg-[#dfb362] sm:text-sm"
              >
                <span>Book Assessment for This Zone</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Dark Framed Visual Card */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#1E3F31] bg-[#143628] p-4 text-white shadow-sm lg:col-span-5">
            <div className="relative h-[320px] w-full overflow-hidden rounded-2xl bg-[#0c2118] sm:h-[400px] lg:h-full lg:min-h-[420px]">
              <img
                src={currentZone.image}
                alt={`${currentZone.title} body contouring visual`}
                className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-2 px-1 text-xs">
              <span className="font-medium text-white/90">
                {currentZone.captionLeft}
              </span>
              <span className="font-semibold text-[#EBC37A]">
                {currentZone.captionRight}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}