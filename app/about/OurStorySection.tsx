// import React from "react";
// import Image from "next/image";

// export default function OurStorySection() {
//   return (
//     <section className="w-full bg-[#F8F3EA] py-12 sm:py-16 md:py-20">
//       <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
//         <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
//           {/* LEFT COLUMN: Featured Story Image */}
//           <div className="lg:col-span-6">
//             <div className="relative h-[280px] w-full overflow-hidden rounded-2xl bg-[#EAE2D3] shadow-sm sm:h-[340px] md:h-[380px]">
//               <Image
//                 src="/aboutimageall/aboutimage1.png"
//                 alt="Our Story - Cosmatites aesthetic care team"
//                 fill
//                 sizes="(max-width: 1024px) 100vw, 50vw"
//                 className="object-cover object-center"
//               />
//             </div>
//           </div>

//           {/* RIGHT COLUMN: Heading & Story Copy */}
//           <div className="space-y-4 lg:col-span-6 lg:pl-4">
//             <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
//               Our Story
//             </h2>

//             <p className="max-w-xl text-sm leading-relaxed text-[#6B7280] sm:text-base">
//               Our clinic was founded with a simple belief - everyone deserves to
//               feel confident in their own skin. We started with a passion for
//               aesthetic care and a commitment to deliver the highest standards of
//               treatment and personalised guidance.
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import Image from "next/image";

export default function OurStorySection() {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="w-full scroll-mt-24 border-t border-b border-[#E8DCD0] bg-[#F8F5EF] px-0 py-0 font-[family-name:var(--font-jakarta),sans-serif]"
    >
      <div className="grid w-full grid-cols-1 items-center gap-0 md:grid-cols-2">
        {/* LEFT COLUMN: Full-Bleed Story Image */}
        <div className="relative h-[300px] w-full overflow-hidden border-b border-[#E8DCD0] bg-white sm:h-[360px] md:h-[420px] md:border-r md:border-b-0">
          <Image
            src="/aboutimageall/aboutimage1.png"
            alt="Our Story - Cosmatites aesthetic care team"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* RIGHT COLUMN: Heading & Story Copy */}
        <div className="w-full space-y-4 px-6 py-10 sm:px-10 md:px-12 lg:px-14 lg:py-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
            Clinic Heritage &bull; Philosophy
          </p>

          <h2
            id="our-story-heading"
            className="font-[family-name:var(--font-cormorant),serif] text-3xl font-semibold leading-[1.12] text-[#00583F] sm:text-4xl lg:text-[42px]"
          >
            Our <span className="text-[#D6B65C]">Story</span>
          </h2>

          <div className="h-[2px] w-14 rounded-full bg-[#D6B65C]" />

          <p className="max-w-xl text-sm leading-[1.78] text-[#263C32] sm:text-base">
            Our clinic was founded with a simple belief - everyone deserves to
            feel confident in their own skin. We started with a passion for
            aesthetic care and a commitment to deliver the highest standards of
            treatment and personalised guidance.
          </p>
        </div>
      </div>
    </section>
  );
}