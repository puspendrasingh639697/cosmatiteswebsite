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
      className="w-full max-w-none scroll-mt-24 border-t border-b border-[#E8DCD0] bg-[#F8F5EF] px-0 py-10 font-[family-name:var(--font-jakarta),sans-serif] sm:py-12 lg:py-14"
    >
      <div className="w-full px-6 sm:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Clean Sized Image Card */}
          <div className="lg:col-span-5">
            <div className="relative h-[270px] w-full overflow-hidden rounded-xl border border-[#E8DCD0] bg-white shadow-xs transition-colors duration-200 hover:border-[#D6B65C] sm:h-[320px] lg:h-[340px]">
              <img
                src="/aboutimageall/aboutimage6.png"
                alt="Scientific trichology and digital scalp diagnostics at Cosmatites"
                className="block h-full w-full select-none object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Eyebrow, Heading, Copy & 2x2 Feature Cards */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F] sm:text-xs">
                SCIENTIFIC TRICHOLOGY
              </p>
            </div>

            <h2
              id="trichology-heading"
              className="font-[family-name:var(--font-cormorant),serif] text-3xl font-bold leading-[1.15] tracking-tight text-[#00583F] sm:text-4xl lg:text-[42px]"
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
                  className="flex items-center gap-3 rounded-xl border border-[#E8DCD0] bg-white px-4 py-3 shadow-2xs transition-colors duration-200 hover:border-[#D6B65C]"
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