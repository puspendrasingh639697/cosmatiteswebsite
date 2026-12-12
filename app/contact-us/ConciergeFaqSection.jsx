"use client";

import React, { useState } from "react";

const FAQ_CATEGORIES = [
  { id: "all", label: "All Questions" },
  { id: "privacy", label: "Privacy & Discretion" },
  { id: "appointments", label: "Appointments & Rescheduling" },
  { id: "travel", label: "International Travel" },
];

const FAQ_ITEMS = [
  {
    id: "faq-1",
    category: "privacy",
    categoryLabel: "Privacy & Discretion",
    question:
      "How does Cosmatites Clinic ensure complete privacy for high-profile or discreet guests?",
    answer:
      "We enforce strict zero-overlap scheduling across our private suites. Guests enter via dedicated private access points, are escorted directly into sound-insulated suites, and may register under a confidential concierge alias.",
  },
  {
    id: "faq-2",
    category: "appointments",
    categoryLabel: "Appointments & Rescheduling",
    question:
      "How quickly will the concierge desk confirm my preferred date and specialist?",
    answer:
      "Our Patient Relations Directors respond within 15 minutes during studio hours. Once confirmed, you receive a Concierge Pass with arrival instructions, specialist briefing notes, and direct coordinator contact.",
  },
  {
    id: "faq-3",
    category: "appointments",
    categoryLabel: "Appointments & Rescheduling",
    question:
      "What is your policy for rescheduling a consultation or surgical/laser slot?",
    answer:
      "In-clinic and HD video consultations may be rescheduled up to 24 hours prior with zero administrative fee. For reserved surgical or procedure suites, we request 72 hours notice so our clinical team can adjust schedules smoothly.",
  },
  {
    id: "faq-4",
    category: "travel",
    categoryLabel: "International Travel",
    question:
      "How many days should international fly-in patients plan for Dimple Creation or Laser Rejuvenation?",
    answer:
      "For intraoral Dimple Creation or non-ablative laser rejuvenation, we typically recommend a 3-to-4 day stay—allowing for Day 1 3D imaging & procedure, Day 2 soothing & check-in, and Day 3 post-visit clearance.",
  },
  {
    id: "faq-5",
    category: "travel",
    categoryLabel: "International Travel",
    question:
      "Do you assist with e-Medical Visa letters and airport chauffeur transfers?",
    answer:
      "Yes. Our International Medical Liaison provides official hospital invitation letters for medical visas, coordinates private chauffeur pickups, and helps arrange partner hotel or recovery suite bookings.",
  },
  {
    id: "faq-6",
    category: "privacy",
    categoryLabel: "Privacy & Discretion",
    question:
      "Are my 3D facial scans and pre-consultation photographs kept confidential?",
    answer:
      "All clinical imagery, skin maps, and consultation records are handled under strict medical confidentiality and stored securely for your treating specialist and authorized care team.",
  },
];

export default function ConciergeFaqSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openId, setOpenId] = useState("faq-1");

  const filteredFaqs =
    activeCategory === "all"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  function handleToggle(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="sec-concierge-faq"
      aria-labelledby="concierge-faq-heading"
      className="w-full border-b border-[#E6DAC4] bg-[#F3ECE0] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Pills */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#E6DAC4] pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A742E]">
              PATIENT CONCIERGE GUIDANCE
            </span>
            <h2
              id="concierge-faq-heading"
              className="mt-1 font-serif text-3xl font-bold leading-tight text-[#143628] sm:text-5xl"
            >
              Confidentiality, Booking &amp; Visit FAQ
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="FAQ Category Filter"
          >
            {FAQ_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-2 text-xs transition ${
                    isSelected
                      ? "bg-[#143628] font-bold text-[#EBC37A] shadow-xs"
                      : "border border-[#E6DAC4] bg-[#FCFBF7] font-semibold text-[#1A1A1A] hover:border-[#C8A96E]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Expandable Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.map((item) => {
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
                  <div className="space-y-1">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#9A742E]">
                      {item.categoryLabel}
                    </span>
                    <h3 className="font-serif text-xl font-bold leading-snug text-[#143628] sm:text-2xl">
                      {item.question}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E6DAC4]/70 text-sm font-bold text-[#143628] transition-transform duration-200 ${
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