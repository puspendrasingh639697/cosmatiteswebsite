import React from "react";

const OVERVIEW_ITEMS = [
  {
    id: "visia-scan",
    title: "VISIA 8-Spectrum Scan",
    description:
      "Sub-surface UV pigment, pore depth, and moisture barrier mapping before every rejuvenation protocol.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3zm6.5 11l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1z"
        />
      </svg>
    ),
  },
  {
    id: "barrier-bio-actives",
    title: "Barrier-First Bio-Actives",
    description:
      "Pharmaceutical-grade peptides, exosomes, and calibrated energy devices tuned for Indian & Fitzpatrick skin tones.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    id: "minimal-downtime",
    title: "Zero-to-Minimal Downtime",
    description:
      "Lunchtime radiance infusions alongside progressive collagen remodeling plans with clear post-care guidance.",
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 7v5l3 2"
        />
      </svg>
    ),
  },
];

export default function SkinOverviewSection() {
  return (
    <section
      id="sec-overview"
      aria-label="Clinical Dermatology Overview"
      className="relative w-full border-b border-[#E6DAC4] bg-[#F8F3EA] py-12 lg:py-14"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        {OVERVIEW_ITEMS.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-4 rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-xs"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#143628] text-[#EBC37A]">
              {item.icon}
            </span>
            <div>
              <h2 className="font-serif text-xl font-bold text-[#143628] sm:text-2xl">
                {item.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5C6660]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}