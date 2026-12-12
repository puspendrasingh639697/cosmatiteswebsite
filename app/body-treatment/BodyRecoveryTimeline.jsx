"use client";

import React, { useState } from "react";

const RECOVERY_PHASES = [
  {
    id: "phase-1",
    badge: "Day 0",
    stageLabel: "Baseline Scan",
    title: "Day 0: 3D Body Scan & Mapping",
    description:
      "Multi-angle 3D body composition imaging and pinch-caliper mapping establish exact applicator placement and symmetrical energy vectors.",
    explorerTitle: "DAY 0 • BASELINE SCAN & VECTOR CALIBRATION",
    explorerDetail:
      "Baseline circumference measurements and 3D scans are recorded before session one so every subsequent contour shift is tracked objectively.",
    careFocus: "Baseline & Symmetry Check",
  },
  {
    id: "phase-2",
    badge: "Days 1–7",
    stageLabel: "Drainage",
    title: "Days 1–7: Lymphatic Activation",
    description:
      "Acoustic wave drainage and gentle hydration stimulate lymphatic microcirculation while treated tissues calm with zero downtime.",
    explorerTitle: "DAYS 1–7 • LYMPHATIC FLOW & GENTLE HYDRATION",
    explorerDetail:
      "Drink plenty of water, keep light movement going, and follow recommended hydration/drainage steps to support comfortable early tissue recovery.",
    careFocus: "Lymphatic Microcirculation",
  },
  {
    id: "phase-3",
    badge: "Weeks 3–6",
    stageLabel: "Remodeling",
    title: "Weeks 3–6: Adipocyte Clearance & Neocollagenesis",
    description:
      "Crystallized fat cells clear naturally via macrophage pathways while dermal fibroblasts synthesize dense Type I & III collagen.",
    explorerTitle: "WEEKS 3–6 • COLLAGEN SYNTHESIS & CLEARANCE",
    explorerDetail:
      "Sub-dermal remodeling progresses gradually across treated zones; stay consistent with scheduled sessions and clinical skin/body care.",
    careFocus: "Dermal Collagen Remodeling",
  },
  {
    id: "phase-4",
    badge: "Weeks 8–12",
    stageLabel: "Final Contour",
    title: "Weeks 8–12: Peak Contour Definition",
    description:
      "Visible reduction in localized volume, sharper waistline or jawline definition, and tighter skin elasticity verified on follow-up 3D scan.",
    explorerTitle: "WEEKS 8–12 • PEAK CONTOUR & 3D VERIFICATION",
    explorerDetail:
      "Follow-up imaging compares your final contour and skin firmness against Day 0 baselines to plan maintenance or next-stage refinement.",
    careFocus: "3D Follow-Up Verification",
  },
];

export default function BodyRecoveryTimeline() {
  const [selectedPhaseId, setSelectedPhaseId] = useState("phase-1");
  const [showExplorer, setShowExplorer] = useState(false);

  const currentPhase =
    RECOVERY_PHASES.find((phase) => phase.id === selectedPhaseId) ||
    RECOVERY_PHASES[0];

  return (
    <section
      id="sec-recovery-timeline"
      aria-labelledby="body-recovery-heading"
      className="w-full bg-[#102B20] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#EBC37A] sm:text-xs">
              BIOLOGICAL CONTOUR EVOLUTION &bull; ZERO-SURGERY PATHWAY
            </p>
            <h2
              id="body-recovery-heading"
              className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[46px]"
            >
              4-Phase Body Remodeling &amp; Lymphatic Recovery Timeline
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowExplorer((prev) => !prev)}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center self-start rounded-full border border-[#EBC37A]/35 bg-[#16382A] px-4 py-2 text-xs font-medium text-white/90 transition hover:border-[#EBC37A] hover:text-[#EBC37A] sm:self-auto"
          >
            Interactive Milestone Explorer
          </button>
        </div>

        {/* 4 Phase Cards Grid */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {RECOVERY_PHASES.map((phase) => {
            const isSelected = phase.id === selectedPhaseId;

            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setSelectedPhaseId(phase.id)}
                aria-pressed={isSelected}
                className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left transition ${
                  isSelected
                    ? "border-[#EBC37A]/80 bg-[#173B2C] shadow-lg"
                    : "border-[#244D3B] bg-[#143527]/90 hover:border-[#EBC37A]/45 hover:bg-[#16392B]"
                }`}
              >
                <div>
                  {/* Top Badge + Right Stage Label */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#EBC37A]/30 bg-[#1F4636] px-3 py-1 text-[11px] font-semibold text-[#EBC37A]">
                      {phase.badge}
                    </span>
                    <span className="text-xs font-medium text-white/60">
                      {phase.stageLabel}
                    </span>
                  </div>

                  {/* Phase Title */}
                  <h3 className="mt-5 font-serif text-xl font-bold leading-snug text-white sm:text-2xl">
                    {phase.title}
                  </h3>

                  {/* Phase Description */}
                  <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-[13px]">
                    {phase.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Optional Interactive Milestone Explorer Strip */}
        {showExplorer && (
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#EBC37A]/30 bg-[#153629] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#EBC37A] sm:text-[11px]">
                {currentPhase.explorerTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/85 sm:text-sm">
                {currentPhase.explorerDetail}
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center self-start rounded-full border border-[#EBC37A]/30 bg-[#1C4333] px-3.5 py-1.5 text-xs font-semibold text-[#EBC37A] sm:self-center">
              {currentPhase.careFocus}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}