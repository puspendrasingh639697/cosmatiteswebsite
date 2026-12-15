import React from "react";

const DIMPLE_STYLES = [
  { alt: "Natural Cheek Dimple", image: "/image/dimples.png" },
  { alt: "Dynamic Smile Dimple", image: "/image/dimples1.png" },
  { alt: "Soft Subtle Dimple", image: "/image/dimples2.png" },
  { alt: "Bilateral Symmetry Dimples", image: "/image/dimples3.png" },
  { alt: "Unilateral Accent Dimple", image: "/image/dimples4.png" },
  { alt: "Chin Cleft Contour", image: "/image/dimples5.png" },
];

export default function DimpleStylesSection() {
  return (
    <section
      id="sec-styles"
      aria-labelledby="dimple-styles-heading"
      className="w-full scroll-mt-24 border-t border-b border-[#E6DDD0] bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Heading */}
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h2
            id="dimple-styles-heading"
            className="text-3xl font-bold tracking-tight text-[#00583F] sm:text-4xl lg:text-[42px]"
          >
            Dimple Creation <span className="text-[#D6B65C]">Styles</span>
          </h2>
          <p className="mt-2 text-xs text-[#263C32]/80 sm:text-sm">
            Explore our customized dimple styles crafted for natural facial harmony.
          </p>
        </div>

        {/* 3-Column Full Image Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DIMPLE_STYLES.map((style) => (
            <div
              key={style.image}
              className="overflow-hidden rounded-2xl border border-[#DFD3C3] bg-white p-2 shadow-xs transition-colors duration-200 hover:border-[#D6B65C]"
            >
              <img
                src={style.image}
                alt={style.alt}
                className="block h-auto w-full select-none rounded-xl object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}