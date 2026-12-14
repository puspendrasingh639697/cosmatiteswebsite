import React from "react";

const PROCESS_STEPS = [
  {
    step: 1,
    title: "Trichoscopy Mapping",
    description:
      "200x digital scan calculates donor density and exact graft count needed.",
    image: "/hairimage/hair.png",
    alt: "Trichoscopy 200x digital scalp mapping",
  },
  {
    step: 2,
    title: "Hairline Artistry",
    description:
      "Laser symmetry alignment designs a natural, age-appropriate hairline.",
    image: "/hairimage/hair1.png",
    alt: "Custom hairline symmetry and artistry",
  },
  {
    step: 3,
    title: "FUE / DHI Grafting",
    description:
      "Painless local numbing with 0.7mm extraction & Sapphire/Choi implantation.",
    image: "/hairimage/hair2.png",
    alt: "FUE and DHI precision graft implantation",
  },
  {
    step: 4,
    title: "12-Month Growth Care",
    description:
      "Complimentary post-op scalp washes and monthly trichologist check-ups.",
    image: "/hairimage/hair3.png",
    alt: "Post-procedure growth care and follow-up",
  },
];

export default function HairTimelineSection() {
  return (
    <section
      id="sec-timeline"
      aria-labelledby="process-heading"
      className="relative w-full max-w-none scroll-mt-24 border-t border-b border-[#E8DCD0] bg-white px-0 py-8 sm:py-10 lg:py-12"
    >
      <div className="w-full px-6 sm:px-8">
        {/* Creative Heading */}
        <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-7">
          <div className="mb-1.5 flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-[1.5px] w-8 bg-[#D6B65C] sm:w-20" />
            <h2
              id="process-heading"
              className="text-2xl font-bold tracking-tight text-[#00583F] sm:text-3xl lg:text-[36px]"
            >
              From First Graft to{" "}
              <span className="text-[#D6B65C]">Full Crown Density</span>
            </h2>
            <span className="h-[1.5px] w-8 bg-[#D6B65C] sm:w-20" />
          </div>

          <p className="text-xs leading-relaxed text-[#263C32]/85 sm:text-sm">
            Comfortable, outpatient micro-surgical protocol from hairline
            planning to lush regrowth.
          </p>
        </div>
      </div>

      {/* Full-Width Patti (#00583F BG + Gold Tinted Images) */}
      <div className="w-full border-y border-[#D6B65C] bg-[#00583F] px-6 py-10 text-white sm:px-10 sm:py-12">
        <div className="mx-auto grid max-w-8xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col items-center text-center"
            >
              <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full  bg-white shadow-sm sm:h-24 sm:w-24">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="block h-full w-full select-none object-contain p-2 brightness-110 contrast-110 sepia hue-rotate-[-8deg] saturate-150"
                />
                <span className="pointer-events-none absolute inset-0 rounded-full bg-[#D6B65C]/25 mix-blend-color" />
              </div>

              <h3 className="mt-4 text-base font-bold text-white sm:text-lg">
                {item.title}
              </h3>

              <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-white/85 sm:text-[13px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}