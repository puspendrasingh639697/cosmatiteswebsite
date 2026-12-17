import React from "react";
import Image from "next/image";
import Link from "next/link";
import OurStorySection from "./OurStorySection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import OurSpecialitiesSection from "./OurSpecialitiesSection";
import MeetOurExpertSection from "./MeetOurExpertSection";
import TestimonialsSection from "./TestimonialsSection";
import GetInTouchSection from "./GetInTouchSection";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <main className="w-full bg-white text-[#263C32]">
        {/* ================= FULL-BLEED ABOUT HERO BANNER ================= */}
        <section
          aria-label="About Us Hero Banner"
          className="relative h-[420px] w-full overflow-hidden border-b border-[#E8DCD0] bg-[#00583F] sm:h-[480px] lg:h-[540px]"
        >
          {/* Full Banner Image */}
          <Image
            src="/icons/aboutbaner.png"
            alt="La Medix Clinic banner"
            fill
            priority
            sizes="100vw"
            className="block h-full w-full select-none object-cover object-center"
          />

          {/* Banner Text & Custom Clinic Contact CTAs */}
          <div className="relative z-10 flex h-full items-center">
            <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
              <div className="max-w-lg space-y-2.5 sm:space-y-3 lg:max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#00583F]">
                  La Medix Clinic • Paschim Vihar, Delhi
                </p>

                <h1 className="text-3xl font-semibold leading-[1.08] text-[#00583F] sm:text-4xl lg:text-[48px]">
                  About <span className="text-[#D6B65C]">La Medix Clinic</span>
                </h1>

                <h2 className="text-sm font-bold text-[#263C32] sm:text-base lg:text-lg">
                  A Family &amp; Aesthetic Clinic
                </h2>

                <p className="max-w-md text-xs leading-relaxed text-[#263C32] sm:max-w-lg sm:text-sm">
                  Personalized aesthetic and clinical care at Sunder Vihar,
                  14/468, opp. Meera Bagh, Block 14, Sunder Vihar, Paschim
                  Vihar, Delhi, 110087.
                </p>
                

                <div className="flex flex-wrap items-center gap-3 pt-1.5">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#00583F] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
                  >
                    <span>Book a Consultation</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>

                 
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <OurStorySection />
      <WhyChooseUsSection />
      <OurSpecialitiesSection />
      {/* <MeetOurExpertSection /> */}
      {/* <TestimonialsSection /> */}
      <GetInTouchSection />
      <Footer />
    </>
  );
}