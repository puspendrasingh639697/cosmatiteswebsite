import React from "react";

const WHY_CHOOSE_ITEMS = [
  {
    title: "6x Optical Magnification",
    description:
      "Zero follicle transection during micro-punch extraction and graft sorting.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: "Needle-Free Comfort",
    description:
      "Gentle local comfort anesthesia so you relax throughout your session.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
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
    title: "Sapphire & DHI Suites",
    description:
      "Single-use sterile gemstone blades and Choi implanters for every patient.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3l2.6 5.3 5.9.8-4.2 4.1 1 5.8L12 16.2 6.7 19l1-5.8-4.2-4.1 5.9-.8L12 3z"
        />
      </svg>
    ),
  },
  {
    title: "1-Year Follow-Up Care",
    description:
      "Dedicated post-op recovery kit and scheduled monthly density reviews.",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 20.5s-7-4.5-8.5-9.2C2.3 7.7 4.8 4.5 8.2 4.5c2 0 3.3 1 3.8 2 .5-1 1.8-2 3.8-2 3.4 0 5.9 3.2 4.7 6.8-1.5 4.7-8.5 9.2-8.5 9.2z"
        />
      </svg>
    ),
  },
];

export default function WhyChooseHairSection() {
  return (
    <section
      id="sec-why-us"
      aria-labelledby="why-choose-hair-heading"
      className="relative w-full border-y border-[#E3D5BC] bg-[#F3EBDD]/70 py-10 lg:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-center justify-center gap-4">
          <span className="h-[1px] w-10 bg-[#EBC37A] sm:w-24" />
          <h2
            id="why-choose-hair-heading"
            className="text-center font-serif text-2xl font-bold text-[#143628] sm:text-3xl"
          >
            Why Choose Cosmatites Clinic
          </h2>
          <span className="h-[1px] w-10 bg-[#EBC37A] sm:w-24" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#EBC37A]/40 bg-white p-6 text-center shadow-xs transition hover:shadow-md"
            >
              <div className="mx-auto mb-3.5 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3EBDD] text-[#143628]">
                {item.icon}
              </div>
              <h3 className="mb-1 font-sans text-base font-bold text-gray-900">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}