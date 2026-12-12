"use client";

import React, { useState } from "react";
import Link from "next/link";

const PLACEMENT_OPTIONS = [
  {
    id: "mid-cheek",
    label: "Mid-Cheek Dimple",
    tag: "30–40 Mins • Smile-Line Symmetry",
    summary:
      "Balanced smile-line placement that appears naturally when smiling and stays smooth at rest.",
  },
  {
    id: "high-cheek",
    label: "High Cheek / Soft Dimple",
    tag: "30–45 Mins • Upper Cheek Accent",
    summary:
      "Soft upper-cheek contour placement designed for a subtle, delicate expression accent.",
  },
  {
    id: "chin-cleft",
    label: "Chin Cleft",
    tag: "30–40 Mins • Lower Face Balance",
    summary:
      "Mental midline placement crafted for natural lower-face definition with concealed care.",
  },
];

export default function DimplePlacementSection() {
  const [selectedId, setSelectedId] = useState("mid-cheek");

  const activeOption =
    PLACEMENT_OPTIONS.find((item) => item.id === selectedId) ||
    PLACEMENT_OPTIONS[0];

  return (
    <section
      id="sec-styles"
      aria-labelledby="dimple-placement-heading"
      className="w-full scroll-mt-24 border-t border-b border-[#E8DCD0] bg-[#F8F5EF] py-8 font-[family-name:var(--font-jakarta),sans-serif] sm:py-10"
    >
      <div className="w-full px-6 sm:px-8">
        <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN (Col-2): Matched-Height Image */}
          <div className="lg:col-span-5">
            <div className="relative h-[280px] w-full overflow-hidden rounded-xl border border-[#E8DCD0] bg-white shadow-xs transition-colors duration-200 hover:border-[#D6B65C] sm:h-[340px] lg:h-[360px]">
              <img
                src="/image/dimple.png"
                alt="Dimple placement guide at Cosmatites Clinic"
                className="block h-full w-full select-none object-cover object-center"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Equal-Height Heading & Simple Contact */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7 lg:h-[360px]">
            {/* Heading + Interactive Active Selector Card */}
            <div className="flex flex-1 flex-col justify-between rounded-xl border border-[#E8DCD0] bg-white p-5 shadow-2xs sm:p-6">
              <div>
                <div className="flex items-center justify-center gap-3">
                  <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F] sm:text-xs">
                    ANATOMICAL MAPPING &bull; PLACEMENT GUIDE
                  </p>
                  <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
                </div>

                <h2
                  id="dimple-placement-heading"
                  className="mt-1.5 text-center font-[family-name:var(--font-cormorant),serif] text-2xl font-bold tracking-tight text-[#00583F] sm:text-3xl lg:text-[34px]"
                >
                  Dimple Placement <span className="text-[#D6B65C]">Options</span>
                </h2>

                {/* Interactive Option Pills */}
                <div
                  role="tablist"
                  aria-label="Dimple placement options"
                  className="mt-3 flex flex-wrap items-center justify-center gap-2"
                >
                  {PLACEMENT_OPTIONS.map((option) => {
                    const isActive = option.id === selectedId;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedId(option.id)}
                        className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                          isActive
                            ? "border border-[#D6B65C] bg-[#00583F] text-white shadow-2xs"
                            : "border border-[#E8DCD0] bg-[#F8F5EF] text-[#263C32] hover:border-[#D6B65C] hover:text-[#00583F]"
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Option Live Strip */}
              <div className="mt-3 rounded-lg border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#00583F]">
                    {activeOption.label}
                  </span>
                  <span className="text-[11px] font-semibold text-[#263C32]/80">
                    {activeOption.tag}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-snug text-[#263C32]/90">
                  {activeOption.summary}
                </p>
              </div>
            </div>

            {/* Simple Contact Card */}
            <div className="rounded-xl border border-[#E8DCD0] bg-white px-5 py-4 shadow-2xs sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-cormorant),serif] text-lg font-bold text-[#00583F] sm:text-xl">
                    Simple <span className="text-[#D6B65C]">Contact</span>
                  </h3>
                </div>

                <Link
                  href="/about#sec-contact"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D6B65C] bg-[#00583F] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#D6B65C] hover:text-[#263C32]"
                >
                  <span>Contact Us</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-3.5 w-3.5 shrink-0"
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
              </div>

              <ul className="mt-2.5 grid grid-cols-1 gap-x-6 gap-y-1.5 border-t border-[#E8DCD0] pt-2.5 text-xs text-[#263C32] sm:grid-cols-2">
                <li>
                  <span className="font-semibold text-[#00583F]">Phone: </span>
                  <a
                    href="tel:+919876543210"
                    className="hover:text-[#00583F] hover:underline"
                  >
                    +91 98765 43210
                  </a>
                </li>
                <li>
                  <span className="font-semibold text-[#00583F]">Email: </span>
                  <a
                    href="mailto:hello@aestheticclinic.com"
                    className="hover:text-[#00583F] hover:underline"
                  >
                    hello@aestheticclinic.com
                  </a>
                </li>
                <li>
                  <span className="font-semibold text-[#00583F]">Location: </span>
                  <span>MG Road, New Delhi</span>
                </li>
                <li>
                  <span className="font-semibold text-[#00583F]">Hours: </span>
                  <span>Mon &ndash; Sat, 9 AM &ndash; 7 PM</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}