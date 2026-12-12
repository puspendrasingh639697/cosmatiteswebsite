"use client";

import React, { useState } from "react";

const BOOKING_FAQS = [
  {
    id: "booking-faq-1",
    question:
      "Is my consultation fee credited toward my procedure if I proceed?",
    answer:
      "Yes. 100% of your private consultation and 3D VISIA diagnostic fee (\u20b93,500) is credited directly toward any Dimple Creation, Skin Rejuvenation, Skin Treatment, or Body Contouring procedure scheduled within 60 days.",
  },
  {
    id: "booking-faq-2",
    question:
      "Can I undergo Dimple Creation or Laser Rejuvenation on the same day as my consultation?",
    answer:
      "Yes, provided you select an In-Clinic Private Suite slot and note same-day treatment preference in Step 05. Our surgical and laser nursing teams hold an adjacent ISO Class-5 bay following your 3D Vectra / VISIA clearance.",
  },
  {
    id: "booking-faq-3",
    question:
      "How does the .ICS Calendar Invite and Official Appointment Pass work?",
    answer:
      "Upon confirming Step 05, your unique Reference ID (e.g., AC-2026-XXXX) is generated immediately. You can download a standard .ics calendar file for Apple/Google/Outlook Calendar as well as an Official .txt Appointment Pass containing private valet arrival instructions.",
  },
  {
    id: "booking-faq-4",
    question:
      "What is the rescheduling window for private clinical suites?",
    answer:
      "You may reschedule your private consultation slot online via the Lookup bar above up to 24 hours before your appointment with zero fee. Surgical suite reservations require 72 hours notice.",
  },
];

export default function BookingFaqSection() {
  const [openId, setOpenId] = useState("booking-faq-1");

  function handleToggle(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="sec-booking-faq"
      aria-labelledby="booking-faq-heading"
      className="w-full border-b border-[#E6DAC4] bg-[#F3ECE0] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A742E]">
            SCHEDULING &amp; FEE TRANSPARENCY
          </span>
          <h2
            id="booking-faq-heading"
            className="mt-1 font-serif text-3xl font-bold text-[#143628] sm:text-5xl"
          >
            Appointment &amp; Clinical Scheduling FAQ
          </h2>
        </div>

        <div className="space-y-3.5">
          {BOOKING_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#E6DAC4] bg-[#FCFBF7] shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => handleToggle(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition hover:bg-[#F8F3EA]"
                >
                  <h3 className="font-serif text-xl font-bold text-[#143628] sm:text-2xl">
                    {item.question}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8EFEA] text-sm font-bold text-[#143628] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    &#9662;
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-[#E6DAC4] px-6 pt-2 pb-5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}