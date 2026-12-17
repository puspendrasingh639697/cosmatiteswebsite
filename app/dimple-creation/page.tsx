

import React from "react";
import Link from "next/link";
import SmileMappingOverviewSection from "./SmileMappingOverviewSection";
import DimplePlacementSection from "./DimplePlacementSection";
import DimpleHealingSection from "./DimpleHealingSection";
import DimpleSpecialistsSection from "./DimpleSpecialistsSection";
import DimpleStylesSection from "./DimpleStylesSection";
import Footer from "../components/Footer";
import GetInTouchSection from "../about/GetInTouchSection";

export default function DimpleCreationPage() {
  return (
    <main className="mt-0 min-h-screen w-full bg-[#F8F5EF] pt-0 text-[#263C32]">
      {/* ================= DIMPLE CREATION TOP BANNER ================= */}
      <section
        id="sec-dimple-hero"
        aria-labelledby="dimple-hero-heading"
        className="relative mt-0 min-h-[540px] w-full overflow-hidden bg-[#00583F] pt-0 text-white sm:min-h-[620px]"
      >
        {/* Full Banner Background Image */}
        <img
          src="/dimplecreation/dimple.png"
          alt="Balanced dimple creation and natural smile design at La Medix Clinic"
          className="h-full w-full select-none object-cover object-right sm:object-center"
          style={{ position: "absolute", inset: 0 }}
        />

        {/* Emerald & Dark Gradient Overlay for Crisp Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00583F]/95 via-[#00583F]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
        />

        {/* Banner Content */}
        <div className="relative z-10 mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-6 py-12 sm:min-h-[620px] sm:px-10 lg:px-8">
          <div className="max-w-2xl space-y-4 sm:space-y-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6B65C]">
              La Medix Clinic &bull;  Delhi  &amp; Delhi-87
            </p>

            <h1
              id="dimple-hero-heading"
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]"
            >
              Balanced Dimple Creation Designed Around Your{" "}
              <span className="text-[#D6B65C]">Smile</span>
            </h1>

            <p className="max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm md:text-base">
              Precision cheek and chin dimple creation crafted through a
              concealed inner-mouth suture technique for expressive smile
              symmetry with no visible external scars.
            </p>

           

            {/* Banner CTA & Contact Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#D6B65C] px-5 py-3 text-xs font-bold text-[#182921] shadow-md transition-colors hover:bg-[#00583F] hover:text-white sm:text-sm"
              >
                <span>Book Consultation</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>

              <a
                href="https://wa.me/088826 64322"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-[#D6B65C] bg-black/35 px-5 py-3 text-xs font-semibold text-[#D6B65C] transition-colors hover:bg-[#00583F] hover:text-white sm:text-sm"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CLINICAL OVERVIEW SECTION ================= */}
      <SmileMappingOverviewSection />
      <DimplePlacementSection />
      {/* <DimpleHealingSection/> */}
      {/* <DimpleSpecialistsSection/> */}
      <DimpleStylesSection />
       <GetInTouchSection />
      <Footer />

      <div id="placement-healing" />
    </main>
  );
}