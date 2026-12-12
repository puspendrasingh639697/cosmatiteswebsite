// import Link from "next/link";

// const skinCards = [
//   {
//     title: "HydraFacial in Delhi",
//     href: "/skin-treatment",
//     image: "/image/advancedskin2.png",
//     objectClass: "object-[50%_45%]",
//     description:
//       "Experience deep cleansing, leading to hydration and glowing skin with a mild but powerful HydraFacial. It suits all skin types. It prevents skin damage and makes it a perfect solution for a full skincare treatment that removes skin debris such as; dirt, and oil.",
//   },
//   {
//     title: "Laser Hair Removal in Delhi",
//     href: "/hair-treatment",
//     image: "/image/advancedskin1.png",
//     objectClass: "object-[50%_20%]",
//     description:
//       "Get rid of unwanted hair now with a state-of-the-art laser that gives longer results. Our treatment is completely painless. Laser Hair removal is safer for all body parts. Make your skin smoother by completely removing unwanted hair.",
//   },
// ];

// export default function AdvancedSkinSection() {
//   return (
//     <section className="w-full bg-white pt-0 sm:pt-16 border-t border-[#efe4dc]">
//       {/* 1. Top Full-Width Banner with Content Overlaid on Left */}
//       <div className="relative w-full overflow-hidden bg-[#f7f5f3] border-b border-[#ece5dd]">
//         <img
//           src="/image/advancedskin.png"
//           alt="Advanced Skin Solutions for Radiant Complexion"
//           className="w-full h-[380px] sm:h-[430px] lg:h-[460px] object-cover object-[80%_20%] brightness-105 contrast-105 block select-none"
//         />

//         {/* Soft Left Gradient */}
//         <div
//           aria-hidden="true"
//           className="absolute inset-0 bg-gradient-to-r from-[#f7f5f3] via-[#f7f5f3]/85 to-transparent sm:from-[#f7f5f3]/95 sm:via-[#f7f5f3]/55 sm:to-transparent"
//         />

//         {/* Overlaid Left Content Directly on Banner */}
//         <div className="absolute inset-0 z-10 flex items-center">
//           <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">
//             <div className="max-w-[340px] sm:max-w-[420px] lg:max-w-[470px] space-y-3.5 sm:space-y-4">
//               <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#a89046] leading-[1.15]">
//                 Advanced Skin Solutions for Radiant Complexion
//               </h2>

//               <p className="text-xs sm:text-sm md:text-[15px] text-[#2b211d] leading-[1.75]">
//                 Our skin treatments are designed to make your skin glow, look
//                 healthy, and feel refreshed. We address common issues such as
//                 uneven skin tone, dullness, and texture concerns. Using advanced
//                 techniques and personalized care, we bring out your skin&apos;s
//                 natural radiance, leaving it smooth, vibrant, and youthful.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* 2. Bottom 2-Column Cards: Brighter & Sharper Images */}
//       <div className="w-full px-0 py-10 sm:py-12">
//         <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
//           {skinCards.map((card) => (
//             <Link
//               key={card.title}
//               href={card.href}
//               className="group flex flex-col bg-white p-4 border border-[#ece5dd] shadow-xs hover:shadow-md transition"
//             >
//               <div className="w-full h-[210px] sm:h-[230px] overflow-hidden bg-white">
//                 <img
//                   src={card.image}
//                   alt={card.title}
//                   className={`w-full h-full object-cover ${card.objectClass} brightness-105 contrast-110 saturate-110 block select-none transition-transform duration-300 group-hover:scale-[1.02]`}
//                 />
//               </div>

//               <h3 className="mt-4 mb-2 text-center font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-semibold text-[#a89046] group-hover:text-[#563d33] transition-colors">
//                 {card.title}
//               </h3>

//               <p className="m-0 text-center text-xs sm:text-[14px] leading-[1.7] text-[#3d312c]">
//                 {card.description}
//               </p>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import Link from "next/link";

const skinCards = [
  {
    title: "HydraFacial in Delhi",
    href: "/skin-treatment",
    image: "/image/advancedskin2.png",
    objectClass: "object-[50%_45%]",
    description:
      "Experience deep cleansing, leading to hydration and glowing skin with a mild but powerful HydraFacial. It suits all skin types. It prevents skin damage and makes it a perfect solution for a full skincare treatment that removes skin debris such as; dirt, and oil.",
  },
  {
    title: "Laser Hair Removal in Delhi",
    href: "/hair-treatment",
    image: "/image/advancedskin1.png",
    objectClass: "object-[50%_20%]",
    description:
      "Get rid of unwanted hair now with a state-of-the-art laser that gives longer results. Our treatment is completely painless. Laser Hair removal is safer for all body parts. Make your skin smoother by completely removing unwanted hair.",
  },
];

export default function AdvancedSkinSection() {
  return (
    <section
      id="advanced-skin-section"
      aria-label="Advanced Skin Solutions"
      className="w-full border-t border-[#E8DCD0] bg-[#F8F5EF] pt-0 pb-0 font-[family-name:var(--font-jakarta),sans-serif]"
    >
      {/* 1. Top Full-Width Banner with Content Overlaid on Left */}
      <div className="relative w-full overflow-hidden bg-[#F8F5EF] border-b border-[#E8DCD0]">
        <img
          src="/image/advancedskin.png"
          alt="Advanced Skin Solutions for Radiant Complexion"
          className="block h-[360px] w-full select-none object-cover object-[80%_20%] brightness-105 contrast-105 sm:h-[410px] lg:h-[440px]"
        />

        {/* Soft Left Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8F5EF] via-[#F8F5EF]/85 to-transparent sm:from-[#F8F5EF]/95 sm:via-[#F8F5EF]/55 sm:to-transparent"
        />

        {/* Overlaid Left Content Directly on Banner */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-[340px] space-y-3 sm:max-w-[420px] sm:space-y-4 lg:max-w-[470px]">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-3xl font-semibold leading-[1.15] text-[#00583F] sm:text-4xl lg:text-[42px]">
                Advanced Skin Solutions for Radiant{" "}
                <span className="text-[#D6B65C]">Complexion</span>
              </h2>

              <p className="text-xs leading-[1.75] text-[#263C32] sm:text-sm md:text-[15px]">
                Our skin treatments are designed to make your skin glow, look
                healthy, and feel refreshed. We address common issues such as
                uneven skin tone, dullness, and texture concerns. Using advanced
                techniques and personalized care, we bring out your skin&apos;s
                natural radiance, leaving it smooth, vibrant, and youthful.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Bottom 2-Column Cards: Flush Top/Bottom Spacing */}
      <div className="w-full px-0 py-0">
        <div className="grid w-full grid-cols-1 gap-0 md:grid-cols-2">
          {skinCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group flex flex-col border border-[#E8DCD0] bg-white p-4 transition hover:border-[#D6B65C] no-underline"
            >
              <div className="h-[210px] w-full overflow-hidden bg-[#F8F5EF] sm:h-[230px]">
                <img
                  src={card.image}
                  alt={card.title}
                  className={`block h-full w-full select-none object-cover ${card.objectClass} brightness-105 contrast-110 saturate-110 transition-transform duration-300 group-hover:scale-[1.02]`}
                />
              </div>

              <h3 className="mt-4 mb-2 text-center font-[family-name:var(--font-cormorant),serif] text-xl font-semibold text-[#00583F] transition-colors group-hover:text-[#D6B65C] sm:text-2xl">
                {card.title}
              </h3>

              <p className="m-0 text-center text-xs leading-[1.7] text-[#263C32] sm:text-[14px]">
                {card.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}