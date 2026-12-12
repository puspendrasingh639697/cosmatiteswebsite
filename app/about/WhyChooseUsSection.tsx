import React from "react";

const featureItems = [
  {
    titleLines: ["Experienced", "Specialists"],
    image: "/image/expertise.png",
    alt: "Experienced Specialists",
  },
  {
    titleLines: ["Safe & Trusted", "Care"],
    image: "/image/shield.png",
    alt: "Safe & Trusted Care",
  },
  {
    titleLines: ["Modern", "Technology"],
    image: "/image/technology.png",
    alt: "Modern Technology",
  },
  {
    titleLines: ["Patient-First", "Approach"],
    image: "/image/patient.png",
    alt: "Patient-First Approach",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="sec-why-us"
      aria-labelledby="why-choose-us-heading"
      className="relative w-full scroll-mt-24  bg-[#F8F5EF] py-7 font-[family-name:var(--font-jakarta),sans-serif] sm:py-8 lg:py-9"
    >
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-10">
        {/* Centered Decorative Divider Heading */}
        <div className="mb-6 flex items-center justify-center gap-3 sm:mb-7 sm:gap-4">
         
          <h2
            id="why-choose-us-heading"
            className="text-center font-[family-name:var(--font-cormorant),serif] text-2xl font-bold tracking-tight text-[#00583F] sm:text-3xl lg:text-[32px]"
          >
            Why Choose <span className="text-[#D6B65C]">Us</span>
          </h2>
          
        </div>

        {/* 4 Horizontal Feature Cards (~20% Left Image Strip + Centered Title) */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {featureItems.map((item) => (
            <div
              key={item.titleLines.join(" ")}
              className="flex h-[76px] w-full items-stretch overflow-hidden rounded-sm border border-[#D6B65C] bg-[#00583F] shadow-2xs transition-all duration-200 hover:border-[#D6B65C] hover:shadow-xs sm:h-[86px]"
            >
              {/* Left ~20% Image Strip */}
              <div className="flex w-[22%] min-w-[56px] max-w-[72px] shrink-0 items-center justify-center border-r border-[#E8DCD0] bg-[#00583F]  p-1.5">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="block h-full w-full select-none object-contain"
                />
              </div>

              {/* Right Text Area */}
              <div className="flex flex-1 items-center justify-center px-3 text-center">
                <h3 className="font-[family-name:var(--font-jakarta),sans-serif] text-xs font-semibold leading-snug text-white sm:text-sm">
                  {item.titleLines[0]}
                  <br />
                  {item.titleLines[1]}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}