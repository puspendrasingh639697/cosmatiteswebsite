"use client";

import React, { useState } from "react";
import Link from "next/link";

const PROTOCOL_STEPS = [
  {
    id: "step-01",
    badge: "Step 01 • 15 Min",
    timeRange: "00–15m",
    title: "3D Topographic & VISIA Capture",
    description:
      "High-resolution multi-angle photogrammetry and sub-surface dermal scan to establish objective baseline metrics.",
    charterNote:
      "Zero-Pressure Charter: Diagnostic imaging is purely informational—you never have to commit to a procedure during or after your capture session.",
  },
  {
    id: "step-02",
    badge: "Step 02 • 20 Min",
    timeRange: "15–35m",
    title: "Anatomical & Lifestyle Dialogue",
    description:
      "In-depth review of your aesthetic goals, medical history, downtime windows, and natural expression priorities.",
    charterNote:
      "Zero-Pressure Charter: Your specialist listens first and advises only on options that respect your natural facial character and recovery calendar.",
  },
  {
    id: "step-03",
    badge: "Step 03 • 15 Min",
    timeRange: "35–50m",
    title: "Live Simulation & Option Matrix",
    description:
      "Side-by-side comparison of conservative non-surgical versus surgical pathways with realistic outcome previews.",
    charterNote:
      "Zero-Pressure Charter: Transparent pros, cons, and conservative alternatives are shared openly—including when waiting or gentle care is best.",
  },
  {
    id: "step-04",
    badge: "Step 04 • 10 Min",
    timeRange: "50–60m",
    title: "Bespoke Dossier & Fee Transparency",
    description:
      "Take home a bound clinical dossier detailing staged timelines, recovery milestones, and itemized fee clarity.",
    charterNote:
      "Zero-Pressure Charter: Take your written dossier home and decide at your own pace—no same-day upsells or rushed decisions.",
  },
];

export default function ConsultationProtocolSection() {
  const [selectedStepId, setSelectedStepId] = useState("step-01");
  const [showCharterBox, setShowCharterBox] = useState(false);

  const currentStep =
    PROTOCOL_STEPS.find((step) => step.id === selectedStepId) ||
    PROTOCOL_STEPS[0];

  return (
    <section
      id="sec-protocol"
      aria-labelledby="consultation-protocol-heading"
      className="w-full bg-white py-14 text-black sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top Row: Eyebrow + Colored Heading on Left, Ethics Charter Button on Right */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D6B65C] sm:text-xs">
              60-MINUTE STRUCTURED JOURNEY
            </p>
            <h2
              id="consultation-protocol-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-[#00583F] sm:text-4xl lg:text-[42px]"
            >
              4-Step Private{" "}
              <span className="text-[#D6B65C]">Consultation Protocol</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowCharterBox((prev) => !prev)}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center self-start rounded-full border border-[#D6B65C] bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-[#F8F5EF] sm:self-auto"
          >
            Zero-Pressure Medical Ethics Charter
          </button>
        </div>

        {/* Optional Ethics Charter Note */}
        {showCharterBox && (
          <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-[#DFD3C3] bg-white px-5 py-4 text-xs text-black sm:flex-row sm:items-center sm:text-sm">
            <p>{currentStep.charterNote}</p>
            <button
              type="button"
              onClick={() => setShowCharterBox(false)}
              className="shrink-0 cursor-pointer self-start text-xs font-semibold text-black underline hover:opacity-75 sm:self-center"
            >
              Hide
            </button>
          </div>
        )}

        {/* 4 Step Cards Grid */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PROTOCOL_STEPS.map((step) => {
            const isSelected = step.id === selectedStepId;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setSelectedStepId(step.id)}
                aria-pressed={isSelected}
                className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left text-black transition ${
                  isSelected
                    ? "border-[#00583F] bg-white shadow-md"
                    : "border-[#DFD3C3] bg-white hover:border-[#D6B65C]"
                }`}
              >
                <div>
                  {/* Top Pill + Time Window */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#DFD3C3] bg-white px-3 py-1 text-[11px] font-semibold text-black">
                      {step.badge}
                    </span>
                    <span className="text-xs font-medium text-black">
                      {step.timeRange}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h3 className="mt-5 text-xl font-bold leading-snug text-black sm:text-2xl">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="mt-3 text-xs leading-relaxed text-black sm:text-[13px]">
                    {step.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Website Contact */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DFD3C3] bg-white px-5 py-4 text-black sm:px-6">
          <div>
            <h3 className="text-lg font-bold text-[#00583F] sm:text-xl">
              Website <span className="text-[#D6B65C]">Contact</span>
            </h3>
            <p className="mt-0.5 text-xs text-black sm:text-sm">
              Connect with us for consultation scheduling and support.
            </p>
          </div>

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D6B65C] bg-[#00583F] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#D6B65C] hover:text-black sm:text-sm"
          >
            <span>Contact Us</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}