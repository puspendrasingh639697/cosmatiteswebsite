// "use client";

// import React, { useState } from "react";
// import Link from "next/link";

// const PROCEDURES = [
//   {
//     id: "sapphire-fue",
//     title: "Sapphire FUE Hair Transplant",
//     badgeLeft: "1,500–4,500 Grafts",
//     badgeRight: "Scar-Free FUE",
//     modalMeta: "1,500–4,500 GRAFTS • SINGLE-DAY PROCEDURE",
//     shortDesc:
//       "Micro-channel creation with precision sapphire blades for dense, natural hairline restoration with minimal downtime.",
//     fullDesc:
//       "Uses ultra-sharp sapphire blades to create fine V-shaped recipient channels, allowing high-density graft placement with minimal tissue trauma and fast healing.",
//     image: "/hairimage/hairimage8.png",
//     bookingHref: "/about#sec-contact",
//   },
//   {
//     id: "dhi-restoration",
//     title: "Direct Hair Implantation (DHI)",
//     badgeLeft: "1,200–3,500 Grafts",
//     badgeRight: "Choi Implanter",
//     modalMeta: "1,200–3,500 GRAFTS • DIRECT IMPLANTATION",
//     shortDesc:
//       "Direct follicle placement with implanter pens for controlled angle, depth, and direction across frontal and crown areas.",
//     fullDesc:
//       "Follicles are loaded into implanter pens and placed directly into the scalp without pre-made incisions, supporting accurate angle control and natural density.",
//     image: "/hairimage/hairimage9.png",
//     bookingHref: "/about#sec-contact",
//   },
//   {
//     id: "gfc-therapy",
//     title: "GFC Hair Regrowth Therapy",
//     badgeLeft: "3–6 Sessions",
//     badgeRight: "Non-Surgical",
//     modalMeta: "3–6 SESSIONS • GROWTH FACTOR CONCENTRATE",
//     shortDesc:
//       "Concentrated autologous growth factors prepared for targeted scalp nourishment to reduce shedding and strengthen hair roots.",
//     fullDesc:
//       "Prepared from your own blood sample to isolate growth factors without platelet debris, helping support follicular health and reduce hair fall.",
//     image: "/hairimage/hairimage10.png",
//     bookingHref: "/about#sec-contact",
//   },
//   {
//     id: "beard-mustache",
//     title: "Beard & Mustache Reconstruction",
//     badgeLeft: "800–2,500 Grafts",
//     badgeRight: "Patch Filling",
//     modalMeta: "800–2,500 GRAFTS • FACIAL HAIR DESIGN",
//     shortDesc:
//       "Fill patchy cheeks, define sharp jawline contours, and thicken mustache density with single-hair grafts placed at flat 15° angles.",
//     fullDesc:
//       "Custom-mapped beard and mustache restoration placing fine follicles at natural low exit angles so facial hair grows flat and blends naturally.",
//     image: "/hairimage/hairimage11.png",
//     bookingHref: "/about#sec-contact",
//   },
//   {
//     id: "eyebrow-restoration",
//     title: "Eyebrow Restoration & Shaping",
//     badgeLeft: "200–500 Grafts",
//     badgeRight: "2-Hour Session",
//     modalMeta: "200–500 SINGLE GRAFTS • 2 HOURS",
//     shortDesc:
//       "Restore sparse, over-plucked, or scarred eyebrows using ultra-fine single-strand follicles aligned to natural brow arch direction.",
//     fullDesc:
//       "Selects the finest single-hair follicles and implants each strand along your custom-mapped eyebrow arch for natural fullness and shape.",
//     image: "/hairimage/hairimage12.png",
//     bookingHref: "/about#sec-contact",
//   },
//   {
//     id: "prp-hair-therapy",
//     title: "PRP & GFC Hair Regrowth Therapy",
//     badgeLeft: "4–6 Sessions",
//     badgeRight: "Non-Surgical",
//     modalMeta: "4–6 SESSIONS • SCALP REJUVENATION",
//     shortDesc:
//       "Concentrated platelet growth factors (VEGF, PDGF, IGF-1) micro-infused into thinning scalp zones to halt shedding and thicken roots.",
//     fullDesc:
//       "Targeted scalp micro-sessions delivering growth factors into thinning zones to support existing hair thickness and overall scalp vitality.",
//     image: "/hairimage/hairimage13.png",
//     bookingHref: "/about#sec-contact",
//   },
// ];

// function ArrowRightIcon({ className = "h-3.5 w-3.5" }) {
//   return (
//     <svg
//       aria-hidden="true"
//       viewBox="0 0 20 20"
//       fill="none"
//       className={`${className} shrink-0 select-none`}
//     >
//       <path
//         d="M4.5 10H15.5M11 5.5L15.5 10L11 14.5"
//         stroke="currentColor"
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );
// }

// export default function HairProceduresSection() {
//   const [selectedProcedure, setSelectedProcedure] = useState(null);

//   return (
//     <section
//       id="procedures"
//       aria-labelledby="procedures-heading"
//       className="w-full scroll-mt-24 border-t border-[#E8DCD0] bg-[#F8F5EF] py-8 font-[family-name:var(--font-jakarta),sans-serif] sm:py-10 lg:py-12"
//     >
//       <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
//         {/* Section Heading */}
//         <div className="mx-auto mb-6 max-w-2xl text-center">
//           <div className="flex items-center justify-center gap-3">
//             <span className="inline-block h-[1.5px] w-8 bg-[#D6B65C]" />
//             <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
//               Targeted Treatments
//             </p>
//             <span className="inline-block h-[1.5px] w-8 bg-[#D6B65C]" />
//           </div>

//           <h2
//             id="procedures-heading"
//             className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold tracking-tight text-[#00583F] sm:text-4xl lg:text-[40px]"
//           >
//             Hair Restoration <span className="text-[#D6B65C]">Procedures</span>
//           </h2>

//           <p className="mt-1.5 text-xs leading-relaxed text-[#263C32]/85 sm:text-sm">
//             Explore our restoration options, view procedure details, or book a
//             consultation directly.
//           </p>
//         </div>

//         {/* 3-Column Procedure Cards Grid */}
//         <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
//           {PROCEDURES.map((proc) => (
//             <article
//               key={proc.id}
//               className="flex flex-col overflow-hidden rounded-xl border border-[#E8DCD0] bg-white shadow-2xs transition hover:border-[#D6B65C] hover:shadow-md"
//             >
//               {/* Top Image */}
//               <div className="relative h-44 w-full overflow-hidden border-b border-[#E8DCD0] bg-[#F8F5EF] sm:h-48">
//                 <img
//                   src={proc.image}
//                   alt={proc.title}
//                   className="block h-full w-full select-none object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
//                 />
//               </div>

//               {/* Card Body */}
//               <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
//                 <div>
//                   {/* Pill Badges */}
//                   <div className="mb-2.5 flex flex-wrap items-center gap-2">
//                     <span className="rounded-md border border-[#D6B65C]/50 bg-[#F8F5EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#00583F]">
//                       {proc.badgeLeft}
//                     </span>
//                     <span className="rounded-md border border-[#E8DCD0] bg-[#F8F5EF] px-2.5 py-0.5 text-[11px] font-medium text-[#263C32]">
//                       {proc.badgeRight}
//                     </span>
//                   </div>

//                   {/* Title */}
//                   <h3 className="font-[family-name:var(--font-cormorant),serif] text-lg font-bold leading-snug text-[#00583F] sm:text-xl">
//                     {proc.title}
//                   </h3>

//                   {/* Description */}
//                   <p className="mt-1.5 text-xs leading-relaxed text-[#263C32]/90 sm:text-[13px]">
//                     {proc.shortDesc}
//                   </p>
//                 </div>

//                 {/* Card Footer Actions */}
//                 <div className="mt-4 flex items-center justify-between border-t border-[#E8DCD0] pt-3">
//                   <button
//                     type="button"
//                     onClick={() => setSelectedProcedure(proc)}
//                     className="cursor-pointer text-xs font-semibold text-[#263C32] transition hover:text-[#00583F]"
//                   >
//                     View Details
//                   </button>

//                   <Link
//                     href={proc.bookingHref}
//                     className="inline-flex items-center gap-1 rounded-full border border-[#D6B65C] bg-[#00583F] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#D6B65C] hover:text-[#263C32]"
//                   >
//                     <span>Book</span>
//                     <ArrowRightIcon className="h-3.5 w-3.5" />
//                   </Link>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>

//       {/* Procedure Details Modal */}
//       {selectedProcedure && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-[#263C32]/60 px-4 backdrop-blur-2xs"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="procedure-modal-title"
//         >
//           <div className="relative w-full max-w-lg rounded-2xl border border-[#D6B65C] bg-[#F8F5EF] p-6 text-[#263C32] shadow-2xl">
//             <button
//               type="button"
//               onClick={() => setSelectedProcedure(null)}
//               aria-label="Close procedure details"
//               className="absolute right-4 top-4 cursor-pointer rounded-lg p-1.5 text-[#263C32]/70 transition hover:bg-[#E8DCD0] hover:text-[#00583F]"
//             >
//               <svg
//                 className="h-4 w-4"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth={2.2}
//                 viewBox="0 0 24 24"
//                 aria-hidden="true"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </button>

//             <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00583F]">
//               {selectedProcedure.modalMeta}
//             </p>

//             <h3
//               id="procedure-modal-title"
//               className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-2xl font-bold text-[#00583F]"
//             >
//               {selectedProcedure.title}
//             </h3>

//             <p className="mt-3 text-xs leading-relaxed text-[#263C32] sm:text-sm">
//               {selectedProcedure.fullDesc}
//             </p>

//             <div className="mt-6 flex items-center justify-end gap-3">
//               <button
//                 type="button"
//                 onClick={() => setSelectedProcedure(null)}
//                 className="cursor-pointer rounded-full border border-[#E8DCD0] bg-white px-5 py-2 text-xs font-semibold text-[#263C32] transition hover:border-[#D6B65C]"
//               >
//                 Close
//               </button>

//               <Link
//                 href={selectedProcedure.bookingHref}
//                 onClick={() => setSelectedProcedure(null)}
//                 className="inline-flex items-center gap-1.5 rounded-full border border-[#00583F] bg-[#D6B65C] px-5 py-2 text-xs font-bold text-[#263C32] shadow-2xs transition hover:bg-[#00583F] hover:border-[#D6B65C] hover:text-white"
//               >
//                 <span>Book This Procedure</span>
//                 <ArrowRightIcon className="h-3.5 w-3.5" />
//               </Link>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }


"use client";

import React, { useState } from "react";
import Link from "next/link";

interface ProcedureItem {
  id: string;
  title: string;
  badgeLeft: string;
  badgeRight: string;
  modalMeta: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  bookingHref: string;
}

const PROCEDURES: ProcedureItem[] = [
  {
    id: "sapphire-fue",
    title: "Sapphire FUE Hair Transplant",
    badgeLeft: "1,500–4,500 Grafts",
    badgeRight: "Scar-Free FUE",
    modalMeta: "1,500–4,500 GRAFTS • SINGLE-DAY PROCEDURE",
    shortDesc:
      "Micro-channel creation with precision sapphire blades for dense, natural hairline restoration with minimal downtime.",
    fullDesc:
      "Uses ultra-sharp sapphire blades to create fine V-shaped recipient channels, allowing high-density graft placement with minimal tissue trauma and fast healing.",
    image: "/hairimage/hairimage8.png",
    bookingHref: "/about#sec-contact",
  },
  {
    id: "dhi-restoration",
    title: "Direct Hair Implantation (DHI)",
    badgeLeft: "1,200–3,500 Grafts",
    badgeRight: "Choi Implanter",
    modalMeta: "1,200–3,500 GRAFTS • DIRECT IMPLANTATION",
    shortDesc:
      "Direct follicle placement with implanter pens for controlled angle, depth, and direction across frontal and crown areas.",
    fullDesc:
      "Follicles are loaded into implanter pens and placed directly into the scalp without pre-made incisions, supporting accurate angle control and natural density.",
    image: "/hairimage/hairimage9.png",
    bookingHref: "/about#sec-contact",
  },
  {
    id: "gfc-therapy",
    title: "GFC Hair Regrowth Therapy",
    badgeLeft: "3–6 Sessions",
    badgeRight: "Non-Surgical",
    modalMeta: "3–6 SESSIONS • GROWTH FACTOR CONCENTRATE",
    shortDesc:
      "Concentrated autologous growth factors prepared for targeted scalp nourishment to reduce shedding and strengthen hair roots.",
    fullDesc:
      "Prepared from your own blood sample to isolate growth factors without platelet debris, helping support follicular health and reduce hair fall.",
    image: "/hairimage/hairimage10.png",
    bookingHref: "/about#sec-contact",
  },
  {
    id: "beard-mustache",
    title: "Beard & Mustache Reconstruction",
    badgeLeft: "800–2,500 Grafts",
    badgeRight: "Patch Filling",
    modalMeta: "800–2,500 GRAFTS • FACIAL HAIR DESIGN",
    shortDesc:
      "Fill patchy cheeks, define sharp jawline contours, and thicken mustache density with single-hair grafts placed at flat 15° angles.",
    fullDesc:
      "Custom-mapped beard and mustache restoration placing fine follicles at natural low exit angles so facial hair grows flat and blends naturally.",
    image: "/hairimage/hairimage11.png",
    bookingHref: "/about#sec-contact",
  },
  {
    id: "eyebrow-restoration",
    title: "Eyebrow Restoration & Shaping",
    badgeLeft: "200–500 Grafts",
    badgeRight: "2-Hour Session",
    modalMeta: "200–500 SINGLE GRAFTS • 2 HOURS",
    shortDesc:
      "Restore sparse, over-plucked, or scarred eyebrows using ultra-fine single-strand follicles aligned to natural brow arch direction.",
    fullDesc:
      "Selects the finest single-hair follicles and implants each strand along your custom-mapped eyebrow arch for natural fullness and shape.",
    image: "/hairimage/hairimage12.png",
    bookingHref: "/about#sec-contact",
  },
  {
    id: "prp-hair-therapy",
    title: "PRP & GFC Hair Regrowth Therapy",
    badgeLeft: "4–6 Sessions",
    badgeRight: "Non-Surgical",
    modalMeta: "4–6 SESSIONS • SCALP REJUVENATION",
    shortDesc:
      "Concentrated platelet growth factors (VEGF, PDGF, IGF-1) micro-infused into thinning scalp zones to halt shedding and thicken roots.",
    fullDesc:
      "Targeted scalp micro-sessions delivering growth factors into thinning zones to support existing hair thickness and overall scalp vitality.",
    image: "/hairimage/hairimage13.png",
    bookingHref: "/about#sec-contact",
  },
];

function ArrowRightIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className={`${className} shrink-0 select-none`}
    >
      <path
        d="M4.5 10H15.5M11 5.5L15.5 10L11 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HairProceduresSection() {
  const [selectedProcedure, setSelectedProcedure] = useState<ProcedureItem | null>(
    null
  );

  return (
    <section
      id="procedures"
      aria-labelledby="procedures-heading"
      className="w-full scroll-mt-24 border-t border-[#E8DCD0] bg-[#F8F5EF] py-8 font-[family-name:var(--font-jakarta),sans-serif] sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="mx-auto mb-6 max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="inline-block h-[1.5px] w-8 bg-[#D6B65C]" />
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
              Targeted Treatments
            </p>
            <span className="inline-block h-[1.5px] w-8 bg-[#D6B65C]" />
          </div>

          <h2
            id="procedures-heading"
            className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold tracking-tight text-[#00583F] sm:text-4xl lg:text-[40px]"
          >
            Hair Restoration <span className="text-[#D6B65C]">Procedures</span>
          </h2>

          <p className="mt-1.5 text-xs leading-relaxed text-[#263C32]/85 sm:text-sm">
            Explore our restoration options, view procedure details, or book a
            consultation directly.
          </p>
        </div>

        {/* 3-Column Procedure Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROCEDURES.map((proc) => (
            <article
              key={proc.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#E8DCD0] bg-white shadow-2xs transition hover:border-[#D6B65C] hover:shadow-md"
            >
              {/* Top Image */}
              <div className="relative h-44 w-full overflow-hidden border-b border-[#E8DCD0] bg-[#F8F5EF] sm:h-48">
                <img
                  src={proc.image}
                  alt={proc.title}
                  className="block h-full w-full select-none object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  {/* Pill Badges */}
                  <div className="mb-2.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-[#D6B65C]/50 bg-[#F8F5EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#00583F]">
                      {proc.badgeLeft}
                    </span>
                    <span className="rounded-md border border-[#E8DCD0] bg-[#F8F5EF] px-2.5 py-0.5 text-[11px] font-medium text-[#263C32]">
                      {proc.badgeRight}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-[family-name:var(--font-cormorant),serif] text-lg font-bold leading-snug text-[#00583F] sm:text-xl">
                    {proc.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-1.5 text-xs leading-relaxed text-[#263C32]/90 sm:text-[13px]">
                    {proc.shortDesc}
                  </p>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-4 flex items-center justify-between border-t border-[#E8DCD0] pt-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProcedure(proc)}
                    className="cursor-pointer text-xs font-semibold text-[#263C32] transition hover:text-[#00583F]"
                  >
                    View Details
                  </button>

                  <Link
                    href={proc.bookingHref}
                    className="inline-flex items-center gap-1 rounded-full border border-[#D6B65C] bg-[#00583F] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#D6B65C] hover:text-[#263C32]"
                  >
                    <span>Book</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Procedure Details Modal */}
      {selectedProcedure && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#263C32]/60 px-4 backdrop-blur-2xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="procedure-modal-title"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-[#D6B65C] bg-[#F8F5EF] p-6 text-[#263C32] shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedProcedure(null)}
              aria-label="Close procedure details"
              className="absolute right-4 top-4 cursor-pointer rounded-lg p-1.5 text-[#263C32]/70 transition hover:bg-[#E8DCD0] hover:text-[#00583F]"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00583F]">
              {selectedProcedure.modalMeta}
            </p>

            <h3
              id="procedure-modal-title"
              className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-2xl font-bold text-[#00583F]"
            >
              {selectedProcedure.title}
            </h3>

            <p className="mt-3 text-xs leading-relaxed text-[#263C32] sm:text-sm">
              {selectedProcedure.fullDesc}
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProcedure(null)}
                className="cursor-pointer rounded-full border border-[#E8DCD0] bg-white px-5 py-2 text-xs font-semibold text-[#263C32] transition hover:border-[#D6B65C]"
              >
                Close
              </button>

              <Link
                href={selectedProcedure.bookingHref}
                onClick={() => setSelectedProcedure(null)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#00583F] bg-[#D6B65C] px-5 py-2 text-xs font-bold text-[#263C32] shadow-2xs transition hover:bg-[#00583F] hover:border-[#D6B65C] hover:text-white"
              >
                <span>Book This Procedure</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}