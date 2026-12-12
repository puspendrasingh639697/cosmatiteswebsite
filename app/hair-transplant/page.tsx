


import React from "react";
import Link from "next/link";
import ScientificTrichologySection from "./ScientificTrichologySection";
import HairProceduresSection from "./HairProceduresSection";
import HairTimelineSection from "./HairTimelineSection";

import MeetLeadSurgeonSection from "./MeetLeadSurgeonSection";
import Footer from "../components/Footer";

export default function HairTransplantPage() {
  return (
    <>
      <main className="w-full bg-[#F8F5EF] text-[#263C32] font-[family-name:var(--font-jakarta),sans-serif]">
        {/* ================= HAIR TRANSPLANT HERO BANNER ================= */}
        <section
          id="sec-hair-hero"
          aria-labelledby="hair-hero-heading"
          className="relative h-[380px] w-full overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] text-white sm:h-[420px] lg:h-[450px]"
        >
          {/* Background Image */}
          <img
            src="/hairimage/hairimage.avif"
            alt="Precision hair transplant and natural hair restoration"
            className="h-full w-full select-none object-cover object-right sm:object-center"
            style={{ position: "absolute", inset: 0 }}
          />

          {/* Brand Dark-to-Gold-Tinted Overlay Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#263C32]/95 via-[#00583F]/75 to-[#263C32]/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#263C32]/85 via-transparent to-[#263C32]/35"
          />

          {/* Banner Content */}
          <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 sm:px-10 lg:px-14">
            <div className="max-w-2xl space-y-3 sm:space-y-3.5">
             

              {/* Main Heading */}
              <h1
                id="hair-hero-heading"
                className="font-[family-name:var(--font-cormorant),serif] text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[48px]"
              >
                Precision Hair Transplant &amp;{" "}
                <span className="text-[#D6B65C]">Natural Restoration</span>
              </h1>

              {/* Description */}
              <p className="max-w-xl text-xs leading-relaxed text-[#F8F5EF]/90 sm:text-sm md:text-[15px]">
                Permanent, scar-free Sapphire FUE, Direct Hair Implantation
                (DHI), and GFC follicular growth therapies crafted by experienced
                trichology specialists.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/about#sec-contact"
                  className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#D6B65C] px-5 py-2.5 text-xs font-bold text-[#263C32] shadow-md transition-colors hover:bg-[#00583F] hover:text-white sm:text-sm"
                >
                  <span>Book Free Graft Analysis</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4 shrink-0"
                  >
                    <path
                      d="M4.5 10H15.5M11 5.5L15.5 10L11 14.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>

                <a
                  href="#procedures"
                  className="inline-flex items-center justify-center rounded-md border border-[#D6B65C]/60 bg-[#263C32]/65 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#D6B65C] hover:bg-[#00583F] sm:text-sm"
                >
                  Explore Procedures
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Target anchor for "Explore Procedures" */}
        <div id="procedures" />
      </main>

      <ScientificTrichologySection />
      <HairProceduresSection />
      <HairTimelineSection />
      
      <MeetLeadSurgeonSection />
      <Footer />
    </>
  );
}