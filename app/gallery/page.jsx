import React from "react";
import Link from "next/link";
import MedicalLeadershipBoard from "./MedicalLeadershipBoard";
import ArchitecturalAtelierSuites from "./ArchitecturalAtelierSuites";
import Footer from "@/app/components/Footer";

const BANNER_STATS = [
  "12+ Years Clinical Excellence",
  "14,800+ Documented Procedures",
  "0.3 \u00b5m HEPA Air Purity",
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen w-full bg-[#F8F3EA] text-[#1A1A1A]">
      <main>
        {/* ================= GALLERY HERO SECTION ================= */}
        <section
          id="sec-gallery-hero"
          aria-labelledby="gallery-hero-heading"
          className="relative w-full overflow-hidden bg-[#143628] text-white"
        >
          {/* Top Heading Strip */}
          <div className="mx-auto max-w-7xl px-4 pt-8 pb-6 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EBC37A] sm:text-xs">
                  ARCHITECTURAL ATELIER &bull; CLINICAL GALLERY
                </p>
                <h1
                  id="gallery-hero-heading"
                  className="mt-1.5 font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
                >
                  Where Medical Precision Meets Architectural Serenity
                </h1>
              </div>

              <a
                href="#gallery-showcase"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#EBC37A]/35 bg-[#0d241a]/80 px-4 py-2 text-xs font-medium text-white/90 transition hover:border-[#EBC37A] hover:text-[#EBC37A] sm:self-auto"
              >
                <span>Explore Spaces</span>
                <span aria-hidden="true">&darr;</span>
              </a>
            </div>
          </div>

          {/* Full-Bleed Banner Image with Overlay Card & Bottom Metrics */}
          <div className="relative min-h-[480px] w-full overflow-hidden bg-[#0e261c] sm:min-h-[540px]">
            {/* Banner Background Image */}
            <img
              src="/gallery/gallery1.png"
              alt="Clinical suite and architectural serenity at Cosmatites Clinic gallery"
              className="h-full w-full object-cover object-center"
              style={{ position: "absolute", inset: 0 }}
            />

            {/* Subtle Gradient Overlays for Readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a1d15]/65 via-[#0a1d15]/25 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1d15]/75 via-transparent to-[#0a1d15]/20"
            />

            {/* Foreground Content */}
            <div className="relative z-10 mx-auto flex min-h-[480px] max-w-7xl flex-col justify-between gap-6 px-4 py-7 sm:min-h-[540px] sm:px-6 lg:px-8">
              {/* Top-Left Feature Card */}
              <div className="w-full max-w-sm rounded-3xl border border-[#E5D8C0] bg-[#FCFBF7]/95 p-6 text-[#1A1A1A] shadow-2xl backdrop-blur-xs sm:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A742E]">
                  ISO-CLASS STERILE SUITES &bull; 100%
                </p>

                <h2 className="mt-2 font-serif text-2xl font-bold leading-snug text-[#143628] sm:text-3xl">
                  Board-Certified Faculty
                </h2>

                <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-[13px]">
                  Positive-pressure HEPA filtration, 3D Vectra volumetric
                  mapping, and zero-compromise surgical protocols in a quiet
                  botanical pavilion.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <Link
                    href="/about#sec-contact"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#EBC37A] px-4 py-2 text-xs font-bold text-[#143628] transition hover:bg-[#dfb362]"
                  >
                    <span>Book Visit</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>

                  <Link
                    href="/expert-consultation"
                    className="inline-flex items-center justify-center rounded-lg border border-[#143628]/25 bg-[#F8F3EA] px-4 py-2 text-xs font-semibold text-[#143628] transition hover:border-[#143628]"
                  >
                    Advisory
                  </Link>
                </div>
              </div>

              {/* Bottom Metric Pills */}
              <div className="flex flex-wrap items-center gap-3">
                {BANNER_STATS.map((stat) => (
                  <span
                    key={stat}
                    className="rounded-full border border-[#EBC37A]/35 bg-[#122E22]/90 px-4 py-2 text-xs font-semibold text-[#EBC37A] shadow-md backdrop-blur-xs sm:text-sm"
                  >
                    {stat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= MEDICAL LEADERSHIP & SCIENTIFIC BOARD ================= */}
        <MedicalLeadershipBoard />

        {/* ================= ARCHITECTURAL ATELIER & PRIVATE SUITES ================= */}
        <ArchitecturalAtelierSuites />
      </main>

      {/* ================= FOOTER ================= */}
      <Footer />
    </div>
  );
}