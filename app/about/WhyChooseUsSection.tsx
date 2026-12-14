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
      className="relative w-full scroll-mt-24 bg-white pt-8 pb-0"
    >
      <div className="mb-6 px-4 text-center sm:mb-8">
        <h2
          id="why-choose-us-heading"
          className="text-2xl font-bold tracking-tight text-[#00583F] sm:text-3xl lg:text-[34px]"
        >
          Why Choose <span className="text-[#D6B65C]">Us</span>
        </h2>
      </div>

      {/* Full-Width Gold Strip (#D6B65C) with Larger Green Circle Badges (#00583F) */}
      <div className="w-full bg-[#D6B65C] py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:gap-8">
            {featureItems.map((item) => (
              <div
                key={item.titleLines.join(" ")}
                className="flex flex-col items-center text-center"
              >
                {/* Larger Green Circle Badge with Larger Image */}
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/85 bg-[#00583F] p-2.5 shadow-sm sm:h-24 sm:w-24 sm:p-3">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="block h-full w-full select-none object-contain brightness-0 invert"
                  />
                </div>

                {/* Label Below Circle */}
                <h3 className="mt-3 text-xs font-semibold leading-snug text-[#182921] sm:text-sm">
                  {item.titleLines[0]}
                  <br />
                  {item.titleLines[1]}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}