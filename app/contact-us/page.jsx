// import React from "react";
import Link from "next/link";
import ConciergeStudioSection from "./ConciergeStudioSection";
import FlyInProtocolSection from "./FlyInProtocolSection";
import ConciergeDirectorsSection from "./ConciergeDirectorsSection";
import ConciergeFaqSection from "./ConciergeFaqSection";

import Footer from "../components/Footer";

export default function ContactUsPage() {
  return (
    <div className="min-h-screen w-full bg-white text-black">
      <main>
        {/* ================= CONTACT US HERO BANNER ================= */}
        <section
          id="sec-contact-hero"
          aria-labelledby="contact-hero-heading"
          className="relative w-full overflow-hidden bg-[#143628] text-white"
        >
          <div className="relative min-h-[480px] w-full overflow-hidden bg-[#0e261c] sm:min-h-[540px]">
            {/* Banner Background Image */}
            <img
              src="/contactus/modicontact.png"
              alt="Contact La Medix Clinic"
              className="h-full w-full object-cover object-center"
              style={{ position: "absolute", inset: 0 }}
            />

            {/* Gradient Overlays */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00583F]/90 via-[#00583F]/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
            />

            {/* Content */}
            <div className="relative z-10 mx-auto flex min-h-[480px] w-full max-w-7xl items-center px-6 py-10 sm:min-h-[540px] sm:px-8 lg:px-12">
              <div className="max-w-2xl space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6B65C]">
                    Contact Us • La Medix Clinic
                  </p>
                </div>

                <h1
                  id="contact-hero-heading"
                  className="text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[46px]"
                >
                  Get in Touch With La Medix Clinic
                </h1>

                <p className="max-w-xl text-sm leading-[1.8] text-white/90 sm:text-base">
                  Have a question about treatments, appointments, or pricing?
                  Reach out to our team — we&apos;re here to help.
                </p>

               

               
              </div>
            </div>
          </div>
        </section>

        {/* ================= MULTI-CHANNEL CONCIERGE & APPOINTMENT STUDIO ================= */}
        <ConciergeStudioSection />
      </main>

      {/* ================= EDITORIAL FOOTER ================= */}
      <Footer />
    </div>
  );
}