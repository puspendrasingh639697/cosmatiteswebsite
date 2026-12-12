import React from "react";
import Link from "next/link";
import SkinOverviewSection from  './SkinOverviewSection';
import SkinRejuvenationTreatmentsSection from "./SkinRejuvenationTreatmentsSection";
import MeetLeadSurgeonSection from '../hair-transplant/MeetLeadSurgeonSection'
import Footer from '../components/Footer'

export default function SkinCarePage() {
  return (
    <main className="min-h-screen w-full bg-[#F8F3EA] text-[#1A1A1A]">
      {/* ================= SKIN CARE HERO BANNER ================= */}
      <section
        id="sec-skin-hero"
        aria-labelledby="skin-hero-heading"
        className="relative min-h-[560px] w-full overflow-hidden bg-[#143628] text-white sm:min-h-[640px]"
      >
        {/* Full Banner Background Image */}
        <img
          src="/skincare/slinbaner1.avif"
          alt="Skin care and skin rejuvenation facial treatment at Cosmatites Clinic"
          className="h-full w-full object-cover object-right sm:object-center"
          style={{ position: "absolute", inset: 0 }}
        />

        {/* Forest-Green Gradient Overlay for Crisp Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0d241a]/95 via-[#143628]/75 to-[#143628]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d241a]/80 via-transparent to-[#0d241a]/20"
        />

        {/* Banner Content */}
        <div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl flex-col justify-center px-6 py-14 sm:min-h-[640px] sm:px-10 lg:px-8">
          <div className="max-w-2xl space-y-5">
           

            {/* Main Heading */}
            <h1
              id="skin-hero-heading"
              className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]"
            >
              Skin Care &amp; Skin Rejuvenation
            </h1>

            {/* Description */}
            <p className="max-w-xl text-xs leading-relaxed text-white/85 sm:text-sm md:text-base">
              Restore glass-skin hydration, remodel deep dermal collagen, and
              refine uneven pigment clarity with dermatologist-guided cellular
              therapies tailored to your skin barrier.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#skin-treatments"
                className="inline-flex items-center gap-2 rounded-lg bg-[#EBC37A] px-5 py-3 text-xs font-bold text-[#143628] shadow-md transition-colors hover:bg-[#dfb362] sm:text-sm"
              >
                <span>Explore Treatments</span>
                <span aria-hidden="true">&rarr;</span>
              </a>

              <Link
                href="/about#sec-contact"
                className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-[#0c2017]/75 px-5 py-3 text-xs font-medium text-white backdrop-blur-xs transition-colors hover:border-[#EBC37A] hover:text-[#EBC37A] sm:text-sm"
              >
                Schedule Skin Analysis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CLINICAL DERMATOLOGY OVERVIEW ================= */}
      <SkinOverviewSection />
      <SkinRejuvenationTreatmentsSection/>
      
       <MeetLeadSurgeonSection/>
      <Footer/>

      {/* Target anchor for "Explore Treatments" */}
      <div id="skin-treatments" />
    </main>
  );
}