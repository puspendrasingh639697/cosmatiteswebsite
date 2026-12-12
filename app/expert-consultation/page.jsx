import React from "react";
import Link from "next/link";
import FacialMappingSection from "./FacialMappingSection";
import SpecialistTracksSection from "./SpecialistTracksSection";
import ConsultationProtocolSection from "./ConsultationProtocolSection";
import Footer from "../components/Footer";

export default function ExpertConsultationPage() {
  return (
    <main className="min-h-screen w-full bg-[#F8F3EA] text-[#1A1A1A]">
      {/* ================= EXPERT CONSULTATION HERO BANNER ================= */}
      <section
        id="sec-expert-hero"
        aria-labelledby="expert-hero-heading"
        className="relative min-h-[560px] w-full overflow-hidden bg-[#143628] text-white sm:min-h-[640px]"
      >
        {/* Full Banner Background Image */}
        <img
          src="/expertconsultation/expert14.avif"
          alt="Private aesthetic and surgical advisory consultation room at Cosmatites Clinic"
          className="h-full w-full object-cover object-right sm:object-center"
          style={{ position: "absolute", inset: 0 }}
        />

        {/* Forest-Green Gradient Overlay for Crisp Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0c2218]/95 via-[#143628]/75 to-[#143628]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c2218]/85 via-transparent to-[#0c2218]/25"
        />

        {/* Banner Content */}
        <div className="relative z-10 mx-auto grid min-h-[560px] max-w-7xl grid-cols-1 items-center gap-8 px-6 py-14 sm:min-h-[640px] sm:px-10 lg:grid-cols-12 lg:px-8">
          {/* Left Column: Eyebrow, Heading, Description & Buttons */}
          <div className="space-y-5 lg:col-span-7">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EBC37A]/35 bg-[#0b1f16]/80 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EBC37A] backdrop-blur-xs sm:text-[11px]">
              <span aria-hidden="true" className="text-xs leading-none">
                &#9678;
              </span>
              <span>PRIVATE AESTHETIC &amp; SURGICAL ADVISORY</span>
            </div>

            {/* Main Heading */}
            <h1
              id="expert-hero-heading"
              className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]"
            >
              Bespoke Expert Consultation Guided by Anatomical Harmony
            </h1>

            {/* Description */}
            <p className="max-w-xl text-xs leading-relaxed text-white/85 sm:text-sm md:text-base">
              An unhurried, one-on-one diagnostic advisory combining 3D facial
              vector imaging, multi-disciplinary board review, and transparent
              surgical or non-surgical roadmaps before any treatment begins.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/about#sec-contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#EBC37A] px-5 py-3 text-xs font-bold text-[#143628] shadow-md transition-colors hover:bg-[#dfb362] sm:text-sm"
              >
                <span>Book 1-on-1 Advisory</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>

              <a
                href="#facial-studio"
                className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-[#0b1f16]/75 px-5 py-3 text-xs font-medium text-white backdrop-blur-xs transition-colors hover:border-[#EBC37A] hover:text-[#EBC37A] sm:text-sm"
              >
                Launch 3D Facial Studio
              </a>
            </div>
          </div>

          {/* Right Column: Golden-Ratio Proportion Audit Card */}
          <div className="flex justify-start lg:col-span-5 lg:justify-end">
            <div className="w-full max-w-md rounded-2xl border border-[#EBC37A]/35 bg-[#102b20]/90 p-6 text-white shadow-2xl backdrop-blur-md">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#EBC37A]">
                    GOLDEN-RATIO INDEX
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl font-bold leading-snug text-white sm:text-[26px]">
                    1 : 1.618 Proportion Audit
                  </h2>
                </div>

                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EBC37A]/30 bg-[#143628] font-serif text-base text-[#EBC37A]"
                >
                  &phi;
                </span>
              </div>

              {/* 2 Stat Boxes */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-[#0b1f16]/85 px-3.5 py-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60">
                    ADVISORY DURATION
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#EBC37A] sm:text-sm">
                    60 Full Minutes
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0b1f16]/85 px-3.5 py-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60">
                    BOARD SECOND-LOOK
                  </p>
                  <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                    Dual Specialist
                  </p>
                </div>
              </div>

              {/* Footer Note */}
              <p className="mt-4 text-xs leading-relaxed text-white/75">
                Includes full 3D topographic morphing, skin-layer ultrasound
                check, and a written treatment dossier valid for 90 days.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3D FACIAL MAPPING & ASSESSMENT STAGE ================= */}
      <FacialMappingSection />
      <SpecialistTracksSection/>
      <ConsultationProtocolSection/>
      <Footer/>
    </main>
  );
}