// import React from "react";

// const PILLARS = [
//   {
//     title: "Dynamic vs. Static",
//     description: "Tuned to appear naturally when you smile.",
//   },
//   {
//     title: "Outpatient Comfort",
//     description: "Performed under targeted local comfort.",
//   },
//   {
//     title: "Tailored Symmetry",
//     description: "Bilateral, unilateral, or chin cleft options.",
//   },
// ];

// export default function SmileMappingOverviewSection() {
//   return (
//     <section
//       id="sec-overview"
//       aria-labelledby="smile-mapping-heading"
//       className="w-full bg-[#F8F3EA] py-14 sm:py-16 lg:py-20"
//     >
//       <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
//           {/* Left Column: Image Card */}
//           <div className="lg:col-span-6">
//             <div className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-[#E3D5BC] bg-[#EAE2D3] shadow-sm sm:h-[340px]">
//               <img
//                 src="/dimplecreation/dimple1.avif"
//                 alt="Artistic smile mapping and dimple creation consultation at Cosmatites Clinic"
//                 className="h-full w-full object-cover object-center"
//               />
//             </div>
//           </div>

//           {/* Right Column: Eyebrow, Heading, Copy & 3 Pillar Cards */}
//           <div className="space-y-4 lg:col-span-6">
//             <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A742E] sm:text-xs">
//               CLINICAL OVERVIEW &bull; EXPRESSION HARMONICS
//             </p>

//             <h2
//               id="smile-mapping-heading"
//               className="font-serif text-3xl font-bold leading-[1.15] tracking-tight text-[#143628] sm:text-4xl lg:text-[42px]"
//             >
//               Artistic Smile Mapping With Concealed Intraoral Care
//             </h2>

//             <p className="text-xs leading-relaxed text-[#4B5563] sm:text-sm md:text-[15px]">
//               Every dimpleplasty consultation maps your dynamic smile arc, cheek
//               fullness, and resting facial balance in front of a mirror before
//               placement. By working strictly from inside the cheek or lower lip,
//               there are no external skin incisions or visible scars.
//             </p>

//             {/* 3 Highlight Cards */}
//             <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
//               {PILLARS.map((pillar) => (
//                 <div
//                   key={pillar.title}
//                   className="rounded-xl border border-[#E5D8C0] bg-[#FCFBF7] p-3.5 shadow-2xs"
//                 >
//                   <h3 className="font-serif text-sm font-bold text-[#143628]">
//                     {pillar.title}
//                   </h3>
//                   <p className="mt-1 text-[11px] leading-snug text-[#5C6660] sm:text-xs">
//                     {pillar.description}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";

const PILLARS = [
  {
    title: "Dynamic vs. Static",
    description: "Tuned to appear naturally when you smile.",
  },
  {
    title: "Outpatient Comfort",
    description: "Performed under targeted local comfort.",
  },
  {
    title: "Tailored Symmetry",
    description: "Bilateral, unilateral, or chin cleft options.",
  },
];

export default function SmileMappingOverviewSection() {
  return (
    <section
      id="sec-overview"
      aria-labelledby="smile-mapping-heading"
      className="w-full scroll-mt-24 border-t border-b border-[#E8DCD0] bg-[#F8F5EF] py-8 font-[family-name:var(--font-jakarta),sans-serif] sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Image Card */}
          <div className="lg:col-span-5">
            <div className="relative h-[270px] w-full overflow-hidden rounded-xl border border-[#E8DCD0] bg-white shadow-xs transition-colors duration-200 hover:border-[#D6B65C] sm:h-[320px]">
              <img
                src="/image/faceimage.jpg"
                alt="Artistic smile mapping and dimple creation consultation at Cosmatites Clinic"
                className="block h-full w-full select-none object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Eyebrow, Heading, Copy & 3 Pillar Cards */}
          <div className="space-y-3.5 lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-7 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F] sm:text-xs">
                CLINICAL OVERVIEW &bull; EXPRESSION HARMONICS
              </p>
            </div>

            <h2
              id="smile-mapping-heading"
              className="font-[family-name:var(--font-cormorant),serif] text-3xl font-bold leading-[1.15] tracking-tight text-[#00583F] sm:text-4xl lg:text-[40px]"
            >
              Artistic Smile Mapping With{" "}
              <span className="text-[#D6B65C]">Concealed Intraoral Care</span>
            </h2>

            <p className="text-xs leading-relaxed text-[#263C32] sm:text-sm md:text-[15px]">
              Every dimpleplasty consultation maps your dynamic smile arc, cheek
              fullness, and resting facial balance in front of a mirror before
              placement. By working strictly from inside the cheek or lower lip,
              there are no external skin incisions or visible scars.
            </p>

            {/* 3 Highlight Cards */}
            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#E8DCD0] border-t-2 border-t-[#D6B65C] bg-white p-3.5 shadow-2xs transition-colors duration-200 hover:border-[#D6B65C]"
                >
                  <h3 className="font-[family-name:var(--font-cormorant),serif] text-base font-bold text-[#00583F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-snug text-[#263C32]/85 sm:text-xs">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}