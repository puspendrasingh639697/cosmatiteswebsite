import React from "react";

const HIGHLIGHTS = [
  {
    title: "Single-Hair Feathered Frontal Zone",
  },
  {
    title: "Hypothermosol Bio-Graft Preservation",
  },
  {
    title: "15°–40° Natural Exit Angle Control",
  },
  {
    title: "Same-Day Walk-Out Painless Care",
  },
];

export default function ScientificTrichologySection() {
  return (
    <section
      id="sec-overview"
      aria-labelledby="trichology-heading"
      className="w-full max-w-none scroll-mt-24  px-0 py-10 sm:py-12 lg:py-14"
    >
      <div className="w-full px-6 sm:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Full Image Visible Without Crop */}
          <div className="lg:col-span-5">
            <div className="flex min-h-[280px] w-full items-center justify-center overflow-hidden  p-2 shadow-xs transition-colors duration-200 hover:border-[#D6B65C] sm:min-h-[330px] lg:min-h-[360px]">
              <img
                src="/icons/haircut.jpg"
                alt="Scientific trichology and hair restoration at La Medix Clinic"
                className="block max-h-[340px] w-full select-none object-contain object-center"
              />
            </div>
          </div>

          {/* Right Column: Eyebrow, Heading, Copy & 2x2 Feature Cards */}
          <div className="space-y-4 lg:col-span-7">
           

            <h2
              id="trichology-heading"
              className="text-3xl font-bold leading-[1.15] tracking-tight text-[#00583F] sm:text-4xl lg:text-[42px]"
            >
              Artistic Hairline Design Backed by{" "}
              <span className="text-[#D6B65C]">200x Scalp Diagnostics</span>
            </h2>

            <p className="text-xs leading-relaxed text-[#263C32] sm:text-sm md:text-[15px]">
              Every restoration plan starts with digital follicular mapping to
              measure donor graft thickness, multi-hair follicular unit ratios,
              and scalp vascular health&mdash;ensuring undetectable density and
              lifelong natural growth.
            </p>

            {/* 2x2 Feature Cards */}
            <div className="grid grid-cols-1 gap-3.5 pt-1 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-sm border border-[#E8DCD0] bg-white px-4 py-3 shadow-2xs transition-colors duration-200 hover:border-[#D6B65C]"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D6B65C] bg-[#00583F] text-white"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  <span className="text-xs font-semibold leading-snug text-[#263C32] sm:text-[13px]">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}