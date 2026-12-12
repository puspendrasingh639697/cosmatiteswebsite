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
      className="relative w-full max-w-none scroll-mt-24 border-t border-b border-[#E8DCD0] bg-[#F8F5EF] px-0 py-8 font-[family-name:var(--font-jakarta),sans-serif] sm:py-10 lg:py-12"
    >
      <div className="w-full px-6 sm:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-7">
          <div className="mb-1.5 flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-[1.5px] w-8 bg-[#D6B65C] sm:w-20" />
            <h2
              id="process-heading"
              className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold tracking-tight text-[#00583F] sm:text-3xl lg:text-[36px]"
            >
              4-Step Hair Transplant{" "}
              <span className="text-[#D6B65C]">Process</span>
            </h2>
            <span className="h-[1.5px] w-8 bg-[#D6B65C] sm:w-20" />
          </div>

          <p className="text-xs leading-relaxed text-[#263C32]/85 sm:text-sm">
            Comfortable, outpatient micro-surgical protocol from hairline
            planning to lush regrowth.
          </p>
        </div>

        {/* 4 Image + Step Cards */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PROCESS_STEPS.map((item) => (
            <article
              key={item.step}
              className="flex flex-col overflow-hidden rounded-xl border border-[#E8DCD0] bg-white shadow-2xs transition-all duration-200 hover:border-[#D6B65C] hover:shadow-md"
            >
              {/* Top Illustration Box */}
              <div className="relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[#E8DCD0] bg-[#F8F5EF] p-3 sm:h-44">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="block h-full w-full select-none object-contain object-center"
                />
                <span className="absolute top-2.5 left-2.5 inline-flex h-7 w-8 items-center justify-center rounded-md border border-[#D6B65C] bg-[#00583F] text-xs font-bold text-white shadow-2xs">
                  0{item.step}
                </span>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-start p-4 text-center">
                <h3 className="font-[family-name:var(--font-cormorant),serif] text-lg font-bold leading-snug text-[#00583F] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#263C32]/90 sm:text-[13px]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}