import React from "react";
import FiveStepReservationEngine from "./FiveStepReservationEngine";
import BookingFaqSection from "./BookingFaqSection";
import Footer from "../components/Footer";

export default function AppointmentPage() {
  return (
    <div className="min-h-screen w-full bg-[#F8F3EA] text-[#1A1A1A]">
      <main>
        {/* ================= APPOINTMENT HERO BANNER (/appointment) ================= */}
        <section
          id="sec-appointment-hero"
          aria-labelledby="appointment-hero-heading"
          className="relative w-full overflow-hidden bg-[#143628] py-12 text-white sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Eyebrow, Title, Subtitle & CTAs */}
              <div className="space-y-5 lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#EBC37A]/35 bg-[#1B4332] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#EBC37A]">
                  <span aria-hidden="true">&#9783;</span>
                  <span>PRIVATE SUITE SCHEDULER &bull; INSTANT PASS</span>
                </div>

                <h1
                  id="appointment-hero-heading"
                  className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]"
                >
                  Reserve Your <span className="italic">Private</span>
                  <br />
                  Clinical Suite
                </h1>

                <p className="max-w-xl text-sm leading-relaxed text-[#F8F3EA]/85 sm:text-base">
                  Configure your bespoke consultation or procedure slot across
                  our private sanctuaries—complete with VISIA 3D diagnostics and
                  zero-overlap VIP entry.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#reservation-builder"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#EBC37A] px-5 py-3 text-xs font-bold text-[#143628] shadow-md transition hover:bg-[#dfb362] sm:text-sm"
                  >
                    <span>Begin 5-Step Reservation</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>

                  <a
                    href="#step-5-patient"
                    className="inline-flex items-center justify-center rounded-xl border border-[#EBC37A]/35 bg-[#1B4332] px-5 py-3 text-xs font-semibold text-[#F8F3EA] transition hover:border-[#EBC37A] hover:text-[#EBC37A] sm:text-sm"
                  >
                    Lookup / Reschedule ID
                  </a>
                </div>
              </div>

              {/* Right Column: Featured Suite Banner Image + Golden Ratio Seal Card */}
              <div className="lg:col-span-6">
                <div className="relative min-h-[340px] w-full overflow-hidden rounded-3xl border border-[#EBC37A]/40 bg-[#0D231A] shadow-2xl sm:min-h-[420px] lg:min-h-[450px]">
                  <img
                    src="/expertconsultation/expert14.avif"
                    alt="Private clinical consultation and procedure suite at Cosmatites Clinic"
                    className="block h-full w-full object-cover object-center"
                    style={{ position: "absolute", inset: 0 }}
                  />

                  {/* Subtle Contrast Vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#091912]/45 via-transparent to-transparent"
                  />

                  {/* Top-Left Golden-Ratio Seal Card */}
                  <div className="relative z-10 p-4 sm:p-6">
                    <div className="w-full max-w-sm rounded-2xl border border-[#E5D8C0] bg-[#FCFBF7]/95 p-4 text-[#1A1A1A] shadow-xl backdrop-blur-xs sm:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A742E]">
                          GOLDEN-RATIO SEAL &bull; &Phi; 1.618
                        </span>
                        <span className="rounded-full bg-[#143628] px-2.5 py-0.5 text-[10px] font-semibold text-[#EBC37A]">
                          Verified
                        </span>
                      </div>

                      <p className="mt-2 font-serif text-base font-bold leading-snug text-[#143628] sm:text-lg">
                        ISO Class-5 Suites &bull; Same-Day VISIA 3D Diagnostics
                        &bull; Zero-Wait VIP Entry
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 5-STEP PRIVATE APPOINTMENT RESERVATION ================= */}
        <FiveStepReservationEngine />

        {/* ================= APPOINTMENT & CLINICAL SCHEDULING FAQ ================= */}
        <BookingFaqSection />
      </main>

      {/* ================= APPOINTMENT SUITE FOOTER ================= */}
      <Footer/>
    </div>
  );
}