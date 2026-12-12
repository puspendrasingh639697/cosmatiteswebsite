"use client";

import React, { useState } from "react";
import Link from "next/link";

const CONSULTATION_TRACKS = [
  {
    id: "facial-harmony-audit",
    category: "SURGICAL PLANNING • 3D MORPHING",
    fee: "₹3,500 (Credited to Plan)",
    title: "Comprehensive Facial Harmony & 3D Vector Audit",
    description:
      "Full-face golden-ratio proportion evaluation combining 3D Vectra imaging, dynamic expression analysis, and conservative surgical vs. non-surgical pathway comparison.",
    duration: "60 Mins Private Advisory",
    advisoryLead: "Dual Medical Board",
    image: "/expertconsultation/expert11.avif",
    imagePosition: "object-center",
    deliverables: [
      "3D facial proportion & symmetry report across front and profile views",
      "Side-by-side comparison of surgical and non-surgical options",
      "Written clinical roadmap with transparent session sequencing",
    ],
  },
  {
    id: "dimpleplasty-symmetry",
    category: "SURGICAL PLANNING • INTRAORAL",
    fee: "₹2,500 (Credited to Plan)",
    title: "Dimpleplasty & Perioral Symmetry Consultation",
    description:
      "Precision mirror-guided smile arc mapping for bilateral cheek dimples, subtle unilateral balance, or chin cleft creation via scarless intraoral suturing.",
    duration: "45 Mins Private Advisory",
    advisoryLead: "Dr. Vikramaditya Sen",
    image: "/expertconsultation/expert13.avif",
    imagePosition: "object-top",
    deliverables: [
      "Dynamic smile & resting cheek contour placement marking",
      "Intraoral suture technique walkthrough & healing stage timeline",
      "Personalized care checklist for first 4 weeks of settling",
    ],
  },
  {
    id: "regenerative-skin-advisory",
    category: "NON-SURGICAL • CELLULAR DERMATOLOGY",
    fee: "₹2,200 (Includes VISIA)",
    title: "Regenerative Skin & Barrier Diagnostic Advisory",
    description:
      "Multi-spectrum sub-surface UV pigment, pore architecture, and dermal hydration audit to build a personalized laser, exosome, or bio-remodeling regimen.",
    duration: "45 Mins Private Advisory",
    advisoryLead: "Dr. Nandini Deshmukh",
    image: "/expertconsultation/expert10.avif",
    imagePosition: "object-center",
    deliverables: [
      "8-spectrum skin & barrier health snapshot",
      "AM/PM clinical skincare & active ingredient calibration",
      "Phased treatment schedule for pigment, texture, or hydration",
    ],
  },
  {
    id: "myomodulation-bioremodeling",
    category: "NON-SURGICAL • PAN-FACIAL LIFT",
    fee: "₹2,500",
    title: "Myomodulation & Bio-Remodeling Strategy",
    description:
      "Conservative structural support planning using micro-droplet neuromodulators, bio-stimulatory polynucleotides, and deep-plane hydration without overfilled volume.",
    duration: "45 Mins Private Advisory",
    advisoryLead: "Dr. Nandini Deshmukh",
    image: "/expertconsultation/expert8.avif",
    imagePosition: "object-top",
    deliverables: [
      "Expression muscle balance & soft-tissue lift map",
      "Conservative micro-dosing plan tailored to natural movement",
      "Follow-up & maintenance cadence summary",
    ],
  },
  {
    id: "revision-second-opinion",
    category: "SECOND-OPINION • BOARD REVIEW",
    fee: "₹4,000",
    title: "Independent Revision & Second-Opinion Board",
    description:
      "Objective, compassionate evaluation for patients seeking clarity on prior procedures, asymmetry correction, or conservative tissue restoration options.",
    duration: "60 Mins Private Advisory",
    advisoryLead: "Dual Medical Board",
    image: "/expertconsultation/expert7.avif",
    imagePosition: "object-top",
    deliverables: [
      "Independent review of past records, photos & current tissue state",
      "Honest candidacy assessment—including when to wait vs. treat",
      "Board-backed restoration options & realistic recovery expectations",
    ],
  },
  {
    id: "tele-fly-in-advisory",
    category: "VIRTUAL & GLOBAL • TELE-ADVISORY",
    fee: "₹2,500 / $35 USD",
    title: "Encrypted Video & International Fly-In Advisory",
    description:
      "Pre-travel encrypted video evaluation with standardized photo upload, preliminary candidacy review, and coordinated recovery stay scheduling.",
    duration: "45 Mins Private Advisory",
    advisoryLead: "Senior Advisory Desk",
    image: "/expertconsultation/expert9.avif",
    imagePosition: "object-top",
    deliverables: [
      "Private video consultation & standardized angle review guide",
      "Preliminary plan & estimated clinic stay days before travel",
      "Priority appointment & post-visit check-in coordination",
    ],
  },
];

export default function SpecialistTracksSection() {
  const [selectedTrack, setSelectedTrack] = useState(null);

  return (
    <section
      id="sec-tracks"
      aria-labelledby="specialist-tracks-heading"
      className="w-full bg-[#F8F3EA] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A742E] sm:text-xs">
            ADVISORY PACKAGES &bull; TAILORED PATHWAYS
          </p>
          <div className="mt-2 flex items-center justify-center gap-4">
            <span className="h-[1px] w-10 bg-[#EBC37A] sm:w-20" />
            <h2
              id="specialist-tracks-heading"
              className="font-serif text-3xl font-bold text-[#143628] sm:text-4xl lg:text-[42px]"
            >
              Specialist Consultation Tracks
            </h2>
            <span className="h-[1px] w-10 bg-[#EBC37A] sm:w-20" />
          </div>
        </div>

        {/* 6 Specialist Track Cards */}
        <div className="space-y-6">
          {CONSULTATION_TRACKS.map((track, index) => {
            const imageOnRight = index % 2 === 1;

            return (
              <article
                key={track.id}
                className="grid grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] shadow-xs transition hover:shadow-md lg:grid-cols-12"
              >
                {/* Image Column */}
                <div
                  className={`lg:col-span-5 ${
                    imageOnRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="h-60 w-full overflow-hidden bg-[#EAE2D3] sm:h-72 lg:h-full lg:min-h-[290px]">
                    <img
                      src={track.image}
                      alt={track.title}
                      className={`h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02] ${track.imagePosition}`}
                    />
                  </div>
                </div>

                {/* Details Column */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-7 lg:col-span-7 lg:p-8 ${
                    imageOnRight ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div>
                    {/* Category & Fee Pill Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A742E] sm:text-[11px]">
                        {track.category}
                      </span>
                      <span className="rounded-full border border-[#E6DAC4] bg-[#F8F3EA] px-3.5 py-1 text-xs font-semibold text-[#143628]">
                        {track.fee}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-[#143628] sm:text-[28px]">
                      {track.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                      {track.description}
                    </p>

                    {/* Duration & Advisory Lead Boxes */}
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#EAE0CE] bg-[#F8F3EA] px-4 py-3">
                        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A746B]">
                          SESSION DURATION
                        </p>
                        <p className="mt-1 text-xs font-bold text-[#143628] sm:text-sm">
                          {track.duration}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#EAE0CE] bg-[#F8F3EA] px-4 py-3">
                        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A746B]">
                          ADVISORY LEAD
                        </p>
                        <p className="mt-1 text-xs font-bold text-[#143628] sm:text-sm">
                          {track.advisoryLead}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedTrack(track)}
                      className="cursor-pointer rounded-full border border-[#D8CBB3] bg-[#FCFBF7] px-5 py-2.5 text-xs font-semibold text-[#143628] transition hover:border-[#143628] hover:bg-[#F3EBDD] sm:text-sm"
                    >
                      Inspect Deliverables
                    </button>

                    <Link
                      href="/about#sec-contact"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#EBC37A] px-5 py-2.5 text-xs font-bold text-[#143628] shadow-2xs transition hover:bg-[#dfb362] sm:text-sm"
                    >
                      <span>Reserve This Track</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Deliverables Modal */}
      {selectedTrack && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="deliverables-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-2xs"
          onClick={() => setSelectedTrack(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A742E]">
                  {selectedTrack.category} &bull; {selectedTrack.fee}
                </p>
                <h3
                  id="deliverables-modal-title"
                  className="mt-1 font-serif text-2xl font-bold text-[#143628]"
                >
                  {selectedTrack.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTrack(null)}
                aria-label="Close deliverables modal"
                className="cursor-pointer rounded-lg border border-[#E6DAC4] px-2.5 py-1 text-xs font-bold text-[#143628] hover:bg-[#F3EBDD]"
              >
                &#10005;
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
              {selectedTrack.description}
            </p>

            <ul className="mt-4 space-y-2 border-t border-[#EFE7D8] pt-4 text-xs text-[#1F2937] sm:text-sm">
              {selectedTrack.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-0.5 font-bold text-[#9A742E]">
                    &bull;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between border-t border-[#EFE7D8] pt-4 text-xs font-bold text-[#143628] sm:text-sm">
              <span>{selectedTrack.duration}</span>
              <span>{selectedTrack.advisoryLead}</span>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedTrack(null)}
                className="cursor-pointer rounded-full border border-[#D8CBB3] px-4 py-2 text-xs font-semibold text-[#374151] hover:bg-[#F3EBDD]"
              >
                Close
              </button>
              <Link
                href="/about#sec-contact"
                onClick={() => setSelectedTrack(null)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EBC37A] px-5 py-2 text-xs font-bold text-[#143628] hover:bg-[#dfb362]"
              >
                <span>Reserve This Track</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}