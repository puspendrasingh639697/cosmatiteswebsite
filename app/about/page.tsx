// import React from "react";
// import Image from "next/image";
// import Link from "next/link";
// import OurStorySection from "./OurStorySection";
// import WhyChooseUsSection from "./WhyChooseUsSection";
// import OurSpecialitiesSection from './OurSpecialitiesSection';
// import MeetOurExpertSection from "./MeetOurExpertSection";
// import TestimonialsSection from "./TestimonialsSection";
// import GetInTouchSection from "./GetInTouchSection";


// export default function AboutPage() {
//   return (
//    <>

//     <main className="min-h-screen w-full bg-[#F8F3EA] text-[#1A1A1A]">
//       {/* ================= ABOUT US HERO SECTION ================= */}
//       <section className="mx-auto max-w-7xl px-6 py-14 sm:px-10 md:py-20 lg:px-14">
//         <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
//           {/* LEFT COLUMN: Eyebrow, Heading, Subtitle, Copy & CTA */}
//           <div className="space-y-5 lg:col-span-5">
//             <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#A3885E]">
//               <span className="inline-block h-[1px] w-5 bg-[#A3885E]" />
//               <span>About Us</span>
//             </div>

//             <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#111827] sm:text-5xl">
//               About Our Clinic
//             </h1>

//             <h2 className="text-lg font-bold tracking-tight text-[#1F2937] sm:text-xl">
//               Confidence, Care &amp; Natural Beauty
//             </h2>

//             <p className="max-w-md text-sm leading-relaxed text-[#6B7280] sm:text-base">
//               We are dedicated to helping you look and feel your best with
//               personalised aesthetic care, modern treatments, and attentive
//               clinical guidance.
//             </p>

//             <div className="pt-2">
//               <Link
//                 href="/contact"
//                 className="inline-flex items-center gap-2 rounded-md bg-[#EBC37A] px-5 py-3 text-sm font-semibold text-[#111827] shadow-xs transition-colors hover:bg-[#dfb362]"
//               >
//                 <span>Book a Consultation</span>
//                 <span aria-hidden="true">-&gt;</span>
//               </Link>
//             </div>
//           </div>

//           {/* RIGHT COLUMN: Featured Clinic Image */}
//           <div className="lg:col-span-7">
//             <div className="relative h-[300px] w-full overflow-hidden rounded-2xl bg-[#EAE2D3] shadow-sm sm:h-[380px] md:h-[430px]">
//               <Image
//                 src="/aboutimageall/aboutright.png"
//                 alt="Aesthetic treatment at Cosmatites clinic"
//                 fill
//                 priority
//                 sizes="(max-width: 1024px) 100vw, 58vw"
//                 className="object-cover object-center"
//               />
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//     <OurStorySection/>
//     <WhyChooseUsSection/>
//     <OurSpecialitiesSection />
//     <MeetOurExpertSection />
//     <TestimonialsSection/>
//     <GetInTouchSection/>
   
//    </>
//   );
// }

import React from "react";
import Image from "next/image";
import Link from "next/link";
import OurStorySection from "./OurStorySection";
import WhyChooseUsSection from "./WhyChooseUsSection";
import OurSpecialitiesSection from "./OurSpecialitiesSection";
import MeetOurExpertSection from "./MeetOurExpertSection";
import TestimonialsSection from "./TestimonialsSection";
import GetInTouchSection from "./GetInTouchSection";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <main className="w-full bg-[#F8F5EF] text-[#263C32] font-[family-name:var(--font-jakarta),sans-serif]">
        {/* ================= FULL-BLEED ABOUT HERO BANNER ================= */}
        <section
          aria-label="About Us Hero Banner"
          className="relative h-[380px] w-full overflow-hidden border-b border-[#E8DCD0] bg-[#F8F5EF] sm:h-[420px] lg:h-[450px]"
        >
          {/* Full-Bleed Banner Image */}
          <Image
            src="/aboutimageall/aboutright.png"
            alt="Aesthetic treatment at Cosmatites clinic"
            fill
            priority
            sizes="100vw"
            className="block h-full w-full select-none object-cover object-center sm:object-[78%_25%] lg:object-[80%_25%]"
          />

          {/* Soft Left-to-Right Cream Fade so Text is Clear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8F5EF] via-[#F8F5EF]/85 to-transparent sm:via-[#F8F5EF]/70 lg:from-[#F8F5EF]/95 lg:via-[#F8F5EF]/50 lg:to-transparent"
          />

          {/* Banner Text & CTA Button */}
          <div className="relative z-10 flex h-full items-center">
            <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
              <div className="max-w-lg space-y-2.5 sm:space-y-3 lg:max-w-xl">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
                  <span className="inline-block h-[1.5px] w-5 bg-[#D6B65C]" />
                  <span>About Us</span>
                </div>

                <h1 className="font-[family-name:var(--font-cormorant),serif] text-3xl font-semibold leading-[1.08] text-[#00583F] sm:text-4xl lg:text-[48px]">
                  About Our <span className="text-[#D6B65C]">Clinic</span>
                </h1>

                <h2 className="text-sm font-bold text-[#263C32] sm:text-base lg:text-lg">
                  Confidence, Care &amp; Natural Beauty
                </h2>

                <p className="max-w-md text-xs leading-relaxed text-[#263C32] sm:max-w-lg sm:text-sm">
                  We are dedicated to helping you look and feel your best with
                  personalised aesthetic care, modern treatments, and attentive
                  clinical guidance.
                </p>

                <div className="pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#00583F] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
                  >
                    <span>Book a Consultation</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <OurStorySection />
      <WhyChooseUsSection />
      <OurSpecialitiesSection />
      <MeetOurExpertSection />
      <TestimonialsSection />
      <GetInTouchSection />
      <Footer/>
    </>
  );
}