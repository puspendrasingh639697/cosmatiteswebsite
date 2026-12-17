"use client";

import React, { useState } from "react";
import Link from "next/link";
import FacialMappingSection from "./FacialMappingSection";
import SpecialistTracksSection from "./SpecialistTracksSection";
import ConsultationProtocolSection from "./ConsultationProtocolSection";
import GetInTouchSection from '../about/GetInTouchSection'
import Footer from "../components/Footer";

export default function ExpertConsultationPage() {



  return (
    <main className="min-h-screen w-full bg-[#F8F5EF] text-[#182921]">
      {/* ================= EXPERT CONSULTATION HERO BANNER ================= */}
      <section
        id="sec-expert-hero"
        aria-labelledby="expert-hero-heading"
        className="relative min-h-[460px] w-full overflow-hidden bg-[#00583F] text-white sm:min-h-[500px]"
      >
        {/* Full Banner Background Image */}
        <img
          src="/expertconsultation/expert14.avif"
          alt="Private aesthetic and surgical advisory consultation room at La Medix Clinic"
          className="h-full w-full object-cover object-right sm:object-center"
          style={{ position: "absolute", inset: 0 }}
        />

        {/* Readability Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#003E2C]/90 via-[#00583F]/70 to-[#00583F]/25"
        />

        {/* Banner Content With Compact Top/Bottom Gap */}
        <div className="relative z-10 mx-auto flex min-h-[460px] max-w-7xl items-center px-6 py-6 sm:min-h-[500px] sm:px-10 lg:px-8">
          <div className="max-w-2xl">
            <h1
              id="expert-hero-heading"
              className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[54px]"
            >
              Bespoke Expert Consultation Guided by Anatomical Harmony
            </h1>

            <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm md:text-base">
              An unhurried, one-on-one diagnostic advisory combining 3D facial
              vector imaging, multi-disciplinary board review, and transparent
              surgical or non-surgical roadmaps before any treatment begins.
            </p>

            <div className="mt-3.5">
              <a
                href="#sec-custom-contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D6B65C] bg-[#D6B65C] px-5 py-2.5 text-xs font-bold text-[#182921] shadow-md transition-colors hover:bg-[#e5c770] sm:text-sm"
              >
                <span>Book Appointment</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3D FACIAL MAPPING & ASSESSMENT STAGE ================= */}
      <FacialMappingSection />
      <SpecialistTracksSection />
      <GetInTouchSection />




      
      {/* <ConsultationProtocolSection /> */}


      <Footer />
    </main>
  );
}