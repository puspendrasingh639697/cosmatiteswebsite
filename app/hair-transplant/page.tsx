


// import React from "react";
// import Link from "next/link";
// import ScientificTrichologySection from "./ScientificTrichologySection";
// import HairProceduresSection from "./HairProceduresSection";
// import HairTimelineSection from "./HairTimelineSection";
// import MeetLeadSurgeonSection from "./MeetLeadSurgeonSection";
// import Footer from "../components/Footer";
// import GetInTouchSection from "../about/GetInTouchSection";

// export default function HairTransplantPage() {
//   return (
//     <>
//       <main className="mt-0 w-full bg-white pt-0 text-[#263C32]">
//         {/* ================= HAIR TRANSPLANT HERO BANNER ================= */}
//         <section
//           id="sec-hair-hero"
//           aria-labelledby="hair-hero-heading"
//           className="relative mt-0 h-[400px] w-full overflow-hidden border-b border-[#E8DCD0] bg-[#182921] pt-0 text-white sm:h-[440px] lg:h-[470px]"
//         >
//           {/* Full-Bleed Banner Image */}
//           <img
//             src="/icons/hairbanerbg.png"
//             alt="Precision hair transplant and natural hair restoration at La Medix Clinic"
//             className="h-full w-full select-none object-cover object-top sm:object-[65%_20%]"
//             style={{ position: "absolute", inset: 0 }}
//           />

//           {/* Clean Dark Scrim Behind Left Text */}
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent"
//           />

//           {/* Banner Content */}
//           <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 sm:px-10 lg:px-14">
//             <div className="max-w-2xl space-y-3 sm:space-y-3.5">
             

//               {/* Main Heading */}
//               <h1
//                 id="hair-hero-heading"
//                 className="text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[48px]"
//               >
//                 Precision Hair Transplant &amp;{" "}
//                 <span className="text-[#D6B65C]">Natural Restoration</span>
//               </h1>

//               {/* Description */}
//               <p className="max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm md:text-[15px]">
//                 Permanent, natural-looking Sapphire FUE, Direct Hair
//                 Implantation (DHI), and GFC follicular growth care at La Medix
//                 Clinic across Sector 75,  Delhi  and Meera Bagh, Paschim Vihar,
//                 Delhi-87.
//               </p>

//               {/* CTA Buttons */}
//               <div className="flex flex-wrap items-center gap-3 pt-1">
//                 <Link
//                   href="/contact-us"
//                   className="inline-flex items-center gap-2 rounded-sm  bg-[#182921] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#00583F] hover:text-white sm:text-sm"
//                 >
//                   <span>Book Apponitment</span>
//                   <span aria-hidden="true">&rarr;</span>
//                 </Link>

//                 <a
//                   href="#procedures"
//                   className="inline-flex items-center justify-center rounded-md border border-white/70 bg-black/45 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#D6B65C] hover:bg-[#00583F] sm:text-sm"
//                 >
//                   Explore Procedures
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Target anchor for "Explore Procedures" */}
//         <div id="procedures" />
//       </main>

//       <ScientificTrichologySection />
//       <HairProceduresSection />
     
//       <HairTimelineSection />
//        <GetInTouchSection />
//       {/* <MeetLeadSurgeonSection /> */}

//       <Footer />
//     </>
//   );
// }

import React from "react";
import Link from "next/link";
import ScientificTrichologySection from "./ScientificTrichologySection";
import HairProceduresSection from "./HairProceduresSection";
import HairTimelineSection from "./HairTimelineSection";
import MeetLeadSurgeonSection from "./MeetLeadSurgeonSection";
import Footer from "../components/Footer";
import GetInTouchSection from "../about/GetInTouchSection";

export default function HairTransplantPage() {
  return (
    <>
      <main className="mt-0 w-full bg-white pt-0 text-[#263C32]">
        {/* ================= HAIR TRANSPLANT HERO BANNER ================= */}
        <section
          id="sec-hair-hero"
          aria-labelledby="hair-hero-heading"
          className="relative mt-0 h-[400px] w-full overflow-hidden border-b border-[#E8DCD0] bg-[#182921] pt-0 text-white sm:h-[440px] lg:h-[470px]"
        >
          {/* Full-Bleed Banner Image */}
          <img
            src="/icons/hairbanerbg.png"
            alt="Precision hair transplant and natural hair restoration at La Medix Clinic"
            className="h-full w-full select-none object-cover object-top sm:object-[65%_20%]"
            style={{ position: "absolute", inset: 0 }}
          />

          {/* Clean Dark Scrim Behind Left Text */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent"
          />

          {/* Banner Content */}
          <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 sm:px-10 lg:px-14">
            <div className="max-w-2xl space-y-3 sm:space-y-3.5">
              {/* Main Heading */}
              <h1
                id="hair-hero-heading"
                className="text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[48px]"
              >
                Precision Hair Transplant &amp;{" "}
                <span className="text-[#D6B65C]">Natural Restoration</span>
              </h1>

              {/* Description */}
              <p className="max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm md:text-[15px]">
                Permanent, natural-looking Sapphire FUE, Direct Hair
                Implantation (DHI), and GFC follicular growth care at La Medix
                Clinic, Sunder Vihar, 14/468, opp. Meera Bagh, Block 14,
                Sunder Vihar, Paschim Vihar, Delhi, 110087.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#182921] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#00583F] hover:text-white sm:text-sm"
                >
                  <span>Book Appointment</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>

                <a
                  href="#procedures"
                  className="inline-flex items-center justify-center rounded-md border border-white/70 bg-black/45 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#D6B65C] hover:bg-[#00583F] sm:text-sm"
                >
                  Explore Procedures
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Target anchor for "Explore Procedures" */}
        <div id="procedures" />
      </main>

      <ScientificTrichologySection />
      <HairProceduresSection />
      <HairTimelineSection />
      <GetInTouchSection />
      {/* <MeetLeadSurgeonSection /> */}

      <Footer />
    </>
  );
}