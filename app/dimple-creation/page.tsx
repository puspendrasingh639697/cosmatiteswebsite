import React from "react";
import Link from "next/link";
import SmileMappingOverviewSection from "./SmileMappingOverviewSection";
import DimplePlacementSection from './DimplePlacementSection'
import DimpleHealingSection from './DimpleHealingSection'
import DimpleSpecialistsSection from './DimpleSpecialistsSection'
import DimpleStylesSection from './DimpleStylesSection'
import Footer from "../components/Footer";

export default function DimpleCreationPage() {
  return (
    <main className="min-h-screen w-full bg-[#F8F3EA] text-[#1A1A1A]">
      {/* ================= DIMPLE CREATION FULL BANNER ================= */}
      <section
        id="sec-dimple-hero"
        aria-labelledby="dimple-hero-heading"
        className="relative min-h-[560px] w-full overflow-hidden bg-[#143628] text-white sm:min-h-[640px]"
      >
        {/* Full Banner Background Image */}
        <img
          src="/dimplecreation/dimple.png"
          alt="Balanced dimple creation and natural smile design at Cosmatites Clinic"
          className="h-full w-full object-cover object-right sm:object-center"
          style={{ position: "absolute", inset: 0 }}
        />

        {/* Dark Forest-Green Gradient Overlay for Crisp Text Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0e261c]/95 via-[#143628]/75 to-[#143628]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e261c]/85 via-transparent to-[#0e261c]/25"
        />

        {/* Full Banner Content */}
        <div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl flex-col justify-center px-6 py-14 sm:min-h-[640px] sm:px-10 lg:px-8">
          <div className="max-w-2xl space-y-5">
            

            <h1
              id="dimple-hero-heading"
              className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]"
            >
              Balanced Dimple Creation Designed Around Your Smile
            </h1>

            <p className="max-w-xl text-xs leading-relaxed text-white/85 sm:text-sm md:text-base">
              Precision cheek and chin dimple creation crafted through a
              concealed inner-mouth suture technique for expressive smile
              symmetry with no visible external scars.
            </p>

            {/* Banner CTA & Contact Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/about#sec-contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#EBC37A] px-5 py-3 text-xs font-bold text-[#143628] shadow-md transition-colors hover:bg-[#dfb362] sm:text-sm"
              >
                <span>Book Consultation</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>

              <Link
                href="/about#sec-contact"
                className="inline-flex items-center justify-center rounded-lg border border-[#EBC37A]/50 bg-[#0c2118]/70 px-5 py-3 text-xs font-semibold text-[#EBC37A] transition-colors hover:bg-[#0c2118] sm:text-sm"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CLINICAL OVERVIEW SECTION ================= */}
      <SmileMappingOverviewSection />
      <DimplePlacementSection/>
      {/* <DimpleHealingSection/> */}
      {/* <DimpleSpecialistsSection/> */}
      <DimpleStylesSection/>
      <Footer/>

      <div id="placement-healing" />
    </main>
  );
}