import React from "react";
import Link from "next/link";
import ConciergeStudioSection from "./ConciergeStudioSection";
import FlyInProtocolSection from "./FlyInProtocolSection";
import ConciergeDirectorsSection from "./ConciergeDirectorsSection";
import ConciergeFaqSection from "./ConciergeFaqSection";

import Footer from "../components/Footer";

export default function ContactUsPage() {
  return (
    <div className="min-h-screen w-full bg-[#F8F3EA] text-[#1A1A1A]">
      <main>
        {/* ================= CONTACT US HERO BANNER ================= */}
        <section
          id="sec-contact-hero"
          aria-labelledby="contact-hero-heading"
          className="relative w-full overflow-hidden bg-[#143628] text-white"
        >
          {/* Top Heading Strip */}
          <div className="mx-auto max-w-7xl px-4 pt-8 pb-6 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EBC37A] sm:text-xs">
                  PRIVATE CONCIERGE &amp; SANCTUARY LOCATIONS
                </p>
                <h1
                  id="contact-hero-heading"
                  className="mt-1.5 font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
                >
                  Discreet Access to Surgical &amp; Dermatological Artistry
                </h1>
              </div>

              <a
                href="#contact-concierge"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#EBC37A]/35 bg-[#0d241a]/80 px-4 py-2 text-xs font-medium text-white/90 transition hover:border-[#EBC37A] hover:text-[#EBC37A] sm:self-auto"
              >
                <span>Concierge Desk</span>
                <span aria-hidden="true">&darr;</span>
              </a>
            </div>
          </div>

          {/* Full-Bleed Sanctuary Banner with Concierge Overlay Card */}
          <div className="relative min-h-[480px] w-full overflow-hidden bg-[#0e261c] sm:min-h-[540px]">
            {/* Banner Background Image */}
            <img
              src="/contactus/contactus8.avif"
              alt="Private lounge and discreet sanctuary arrival at Cosmatites Clinic"
              className="h-full w-full object-cover object-center"
              style={{ position: "absolute", inset: 0 }}
            />

            {/* Subtle Gradient Vignettes for Readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a1d15]/60 via-[#0a1d15]/20 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1d15]/55 via-transparent to-[#0a1d15]/20"
            />

            {/* Foreground Overlay Card */}
            <div className="relative z-10 mx-auto flex min-h-[480px] max-w-7xl flex-col justify-between gap-6 px-4 py-7 sm:min-h-[540px] sm:px-6 lg:px-8">
              <div className="w-full max-w-sm rounded-3xl border border-[#E5D8C0] bg-[#FCFBF7]/95 p-6 text-[#1A1A1A] shadow-2xl backdrop-blur-xs sm:p-7">
                {/* Top Meta Row */}
                <div className="flex items-start justify-between gap-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A742E]">
                    DIRECT CONCIERGE SEAL &bull; &Phi; 1.618
                  </span>
                  <span className="rounded-lg bg-[#143628] px-3 py-1 text-center text-[10px] font-semibold leading-tight text-white">
                    Zero-Overlap
                    <br />
                    Entry
                  </span>
                </div>

                {/* Card Title */}
                <h2 className="mt-3 font-serif text-2xl font-bold leading-snug text-[#143628] sm:text-[28px]">
                  Confidential Arrival &amp; Dedicated Medical Liaison
                </h2>

                {/* Card Description */}
                <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-[13px]">
                  Every appointment is staggered across private architectural
                  wings so you never share a waiting lounge with another guest.
                </p>

                {/* Action Buttons */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <Link
                    href="/expert-consultation"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#EBC37A] px-4 py-2.5 text-xs font-bold text-[#143628] transition hover:bg-[#dfb362]"
                  >
                    <span>Book Private Visit</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>

                  <a
                    href="#contact-concierge"
                    className="inline-flex items-center justify-center rounded-lg border border-[#143628]/25 bg-[#F8F3EA] px-4 py-2.5 text-xs font-semibold text-[#143628] transition hover:border-[#143628]"
                  >
                    Concierge Info
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MULTI-CHANNEL CONCIERGE & APPOINTMENT STUDIO ================= */}
        <ConciergeStudioSection />

        {/* ================= INTERNATIONAL PATIENT & DISCREET VIP FLY-IN PROTOCOL ================= */}
        <FlyInProtocolSection />

        {/* ================= PRIVATE CONCIERGE & PATIENT RELATIONS DIRECTORS ================= */}
        <ConciergeDirectorsSection />

        {/* ================= CONFIDENTIALITY, BOOKING & VISIT FAQ ================= */}
        <ConciergeFaqSection />
      </main>

      {/* ================= EDITORIAL FOOTER ================= */}
      <Footer/>
    </div>
  );
}