"use client";

import React from "react";
import Link from "next/link";

export default function AppointmentSuiteFooter() {
  return (
    <footer
      id="sec-appointment-footer"
      className="w-full border-t-2 border-[#EBC37A]/50 bg-[#0D231A] px-4 py-14 text-xs text-[#F8F3EA]/85"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Top Grid: Clinic Crest + Architectural Suite Detail Card */}
        <div className="grid grid-cols-1 items-center gap-8 border-b border-white/15 pb-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <span className="block font-serif text-2xl font-bold text-white sm:text-3xl">
              COSMATITES CLINIC &bull; /appointment
            </span>
            <p className="max-w-xl text-xs leading-relaxed text-[#F8F3EA]/80">
              Private Architectural Sanctuaries for aesthetic surgery, clinical
              dermatology, and bespoke suite scheduling. Every appointment is
              handled with strict confidentiality.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-[#EBC37A]">
              <span className="rounded-full border border-[#EBC37A]/45 bg-[#143628] px-3 py-1">
                ISO Class-5 Sterile Suites
              </span>
              <span className="rounded-full border border-[#EBC37A]/45 bg-[#143628] px-3 py-1">
                3D VISIA Biometrics
              </span>
              <span className="rounded-full border border-[#EBC37A]/45 bg-[#143628] px-3 py-1">
                Zero-Overlap VIP Entry
              </span>
            </div>
          </div>

          {/* Architectural Suite Detail Card Using /contactus/contactus5.png */}
          <div className="lg:col-span-5 overflow-hidden rounded-3xl border border-[#EBC37A]/55 bg-[#1B4332] shadow-xl">
            <div className="relative h-48 w-full overflow-hidden bg-[#143628]">
              <img
                src="/contactus/contactus5.png"
                alt="Minimalist architectural foyer and private sanctuary pavilion detail"
                className="block h-full w-full object-cover object-center"
              />
            </div>
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 text-[11px]">
              <span className="font-bold text-[#EBC37A]">
                Private Sanctuary Suites
              </span>
              <span className="text-[#F8F3EA]/75">
                Mon&ndash;Sat 10 AM &ndash; 7:30 PM
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Navigation Links */}
        <div className="flex flex-col items-start justify-between gap-3 text-[11px] text-[#F8F3EA]/65 md:flex-row md:items-center">
          <p>
            &copy; {new Date().getFullYear()} Cosmatites Clinic &bull; Private
            Appointment &amp; Clinical Scheduling Suite (/appointment). All
            rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 font-semibold text-[#F8F3EA]/85">
            <Link href="/" className="transition hover:text-[#EBC37A]">
              Home
            </Link>
            <a
              href="#reservation-builder"
              className="transition hover:text-[#EBC37A]"
            >
              Book Suite
            </a>
            <a
              href="#step-5-patient"
              className="transition hover:text-[#EBC37A]"
            >
              Manage Booking
            </a>
            <a
              href="#sec-booking-faq"
              className="transition hover:text-[#EBC37A]"
            >
              FAQ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}