import React from "react";
import Link from "next/link";
import AnatomicalZoneSelector from "./AnatomicalZoneSelector";
import BodySculptingProtocols from "./BodySculptingProtocols";
import BodyRecoveryTimeline from "./BodyRecoveryTimeline";
import BodySculptingFaculty from "./BodySculptingFaculty";
import Footer from "@/app/components/Footer";

export default function BodyTreatmentPage() {
  return (
    <div className="min-h-screen w-full bg-[#F8F3EA] text-[#1A1A1A]">
      <main>
        {/* ================= BODY TREATMENT HERO BANNER ================= */}
        <section
          id="sec-body-hero"
          aria-labelledby="body-hero-heading"
          className="relative w-full overflow-hidden bg-[#143628] text-white"
        >
          {/* Top Heading & Zone Pill Bar */}
          <div className="mx-auto max-w-7xl px-4 pt-8 pb-6 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EBC37A] sm:text-xs">
                  BODY CONTOURING, SCULPTING &amp; DERMAL TIGHTENING
                </p>
                <h1
                  id="body-hero-heading"
                  className="mt-1.5 font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
                >
                  Precision Body Architecture &amp; Dermal Tightening
                </h1>
              </div>

              <a
                href="#anatomical-zones"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#EBC37A]/35 bg-[#0d241a]/80 px-4 py-2 text-xs font-medium text-white/90 transition hover:border-[#EBC37A] hover:text-[#EBC37A] sm:self-auto"
              >
                <span>4 Anatomical Zones</span>
                <span aria-hidden="true">&darr;</span>
              </a>
            </div>
          </div>

          {/* Full-Bleed Visual Banner with Golden-Ratio Overlay Card */}
          <div className="relative min-h-[480px] w-full overflow-hidden bg-[#0e261c] sm:min-h-[540px]">
            {/* Banner Background Image */}
            <img
              src="/bodytreatment/skintetment1.avif"
              alt="Precision body architecture, sculpting, and dermal tightening at Cosmatites Clinic"
              className="h-full w-full object-cover object-center"
              style={{ position: "absolute", inset: 0 }}
            />

            {/* Subtle Gradient Vignette for Crisp Overlay Readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a1d15]/75 via-[#0a1d15]/30 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1d15]/60 via-transparent to-[#0a1d15]/25"
            />

            {/* Banner Foreground Content */}
            <div className="relative z-10 mx-auto flex min-h-[480px] max-w-7xl flex-col justify-between gap-6 px-4 py-8 sm:min-h-[540px] sm:px-6 lg:px-8">
              {/* Golden-Ratio Dossier Card */}
              <div className="w-full max-w-sm rounded-3xl border border-[#E5D8C0] bg-[#FCFBF7]/95 p-6 text-[#1A1A1A] shadow-2xl backdrop-blur-xs sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A742E]">
                    GOLDEN-RATIO DOSSIER &bull; &Phi; 1.618
                  </span>
                  <span className="rounded-full bg-[#143628] px-3 py-1 text-[10px] font-semibold text-white">
                    3D Scan Verified
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-2xl font-bold leading-snug text-[#143628] sm:text-[26px]">
                  Tri-Layer Fat, Muscle &amp; Collagen Calibration
                </h2>

                <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-[13px]">
                  Every contouring plan combines ultrasound fat-thickness mapping
                  with targeted thermal &amp; electromagnetic energy for natural
                  anatomical symmetry.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <Link
                    href="/about#sec-contact"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#EBC37A] px-4 py-2.5 text-xs font-bold text-[#143628] transition hover:bg-[#dfb362]"
                  >
                    <span>Book Body Audit</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>

                  <Link
                    href="/about#sec-contact"
                    className="inline-flex items-center justify-center rounded-lg border border-[#143628]/25 bg-[#F8F3EA] px-4 py-2.5 text-xs font-semibold text-[#143628] transition hover:border-[#143628]"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ANATOMICAL BODY ZONE & SCULPTING SELECTOR ================= */}
        <AnatomicalZoneSelector />

        {/* ================= BODY SCULPTING & TIGHTENING PROTOCOLS ================= */}
        <BodySculptingProtocols />

        {/* ================= 4-PHASE BODY REMODELING & LYMPHATIC RECOVERY TIMELINE ================= */}
        <BodyRecoveryTimeline />

        {/* ================= BODY SCULPTING FACULTY ================= */}
        <BodySculptingFaculty />
      </main>

      {/* ================= FOOTER ================= */}
      <Footer />
    </div>
  );
}