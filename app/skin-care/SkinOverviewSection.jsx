import React from "react";

const SKIN_STRIP_ITEMS = [
  {
    id: "acne-treatment",
    label: "Acne Treatment",
    icon: "/icons/acne-treatment.png",
  },
  {
    id: "beauty-treatment",
    label: "Beauty Treatment",
    icon: "/icons/beauty-treatment.png",
  },
  {
    id: "cream",
    label: "Derma Cream Care",
    icon: "/icons/cream.png",
  },
  {
    id: "dry-skin",
    label: "Dry Skin Relief",
    icon: "/icons/dry-skin.png",
  },
  {
    id: "face",
    label: "Facial Aesthetics",
    icon: "/icons/face.png",
  },
  {
    id: "facial-treatment",
    label: "Clinical Facial",
    icon: "/icons/facial-treatment.png",
  },
  {
    id: "glowing-skin",
    label: "Glowing Skin",
    icon: "/icons/glowing-skin.png",
  },
  {
    id: "skincare",
    label: "Skin Rejuvenation",
    icon: "/icons/skincare.png",
  },
];

export default function SkinOverviewSection() {
  return (
    <section
      id="sec-overview"
      aria-label="Skin Care Highlights"
      className="relative w-full bg-white py-6 sm:py-8"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-sm bg-[#D6B65C] px-4 py-6 sm:px-8 sm:py-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8 lg:gap-4">
            {SKIN_STRIP_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-sm  p-3 shadow-xs transition-transform duration-150 hover:scale-105 sm:h-20 sm:w-20">
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="block h-full w-full select-none object-contain"
                  />
                </span>
                <span className="mt-2.5 text-xs font-bold leading-snug text-[#182921] sm:text-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}