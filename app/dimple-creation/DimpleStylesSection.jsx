import React from "react";

const DIMPLE_STYLES = [
  {
    title: "Natural Cheek Dimple",
    description:
      "Balanced cheek dimple along your natural smile line for a soft expression.",
    image: "/image/dimples.png",
  },
  {
    title: "Dynamic Smile Dimple",
    description:
      "Appears naturally when smiling and relaxes smoothly when your face rests.",
    image: "/image/dimples1.png",
  },
  {
    title: "Soft Subtle Dimple",
    description:
      "Gentle upper-cheek contour for a delicate, understated smile accent.",
    image: "/image/dimples2.png",
  },
  {
    title: "Bilateral Symmetry Dimples",
    description:
      "Twin cheek dimples mapped for balanced harmony across both sides.",
    image: "/image/dimples3.png",
  },
  {
    title: "Unilateral Accent Dimple",
    description:
      "Single-side cheek placement tailored to your natural facial balance.",
    image: "/image/dimples4.png",
  },
  {
    title: "Chin Cleft Contour",
    description:
      "Refined mental-midline contour designed to add natural lower-face balance.",
    image: "/image/dimples5.png",
  },
];

export default function DimpleStylesSection() {
  return (
    <section
      id="sec-styles"
      aria-labelledby="dimple-styles-heading"
      className="w-full scroll-mt-24 border-t border-b border-[#E8DCD0] bg-[#F8F5EF] py-8 font-[family-name:var(--font-jakarta),sans-serif] sm:py-10 lg:py-12"
    >
      <div className="w-full px-6 sm:px-8">
        {/* Heading */}
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
          <h2
            id="dimple-styles-heading"
            className="text-center font-[family-name:var(--font-cormorant),serif] text-2xl font-bold tracking-tight text-[#00583F] sm:text-3xl lg:text-[36px]"
          >
            Dimple Creation <span className="text-[#D6B65C]">Styles</span>
          </h2>
          <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
        </div>

        {/* 3-Column Style Cards Grid (6 Cards Total) */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DIMPLE_STYLES.map((style) => (
            <article
              key={style.title}
              className="flex flex-col overflow-hidden rounded-xl border border-[#E8DCD0] bg-white shadow-2xs transition-colors duration-200 hover:border-[#D6B65C]"
            >
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-[#E8DCD0] bg-[#F8F5EF] p-3">
                <img
                  src={style.image}
                  alt={style.title}
                  className="block h-full w-full select-none object-contain object-center"
                />
              </div>

              <div className="p-4 sm:p-5">
                <h3 className="font-[family-name:var(--font-cormorant),serif] text-lg font-bold leading-snug text-[#00583F] sm:text-xl">
                  {style.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#263C32]/85 sm:text-[13px]">
                  {style.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}