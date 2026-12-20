

// import Link from "next/link";
// import AboutPhysician from "./components/AboutPhysician";
// import WhyChooseUs from "./components/WhyChooseUs";
// import TreatmentsShowcase from "./components/TreatmentsShowcase";
// import TreatmentCards from "./components/TreatmentCards";
// import AdvancedSkinSection from "./components/AdvancedSkinSection";
// import TreatmentProcedure from "./components/TreatmentProcedure";
// import FaqSection from "./components/FaqSection";
// import ContactSection from "./components/ContactSection";
// import PatientReviewsSlider from "./components/PatientReviewsSlider";
// import Footer from "./components/Footer";

// export default function HomePage() {
//   return (
//     <>
//       <style>{`
//         @keyframes printLine {
//           0% {
//             opacity: 0;
//             clip-path: inset(0 100% 0 0);
//           }
//           100% {
//             opacity: 1;
//             clip-path: inset(0 0 0 0);
//           }
//         }
//         .print-line {
//           display: block;
//           opacity: 0;
//           animation: printLine 0.7s steps(28, end) forwards;
//         }
//         .print-line-1 { animation-delay: 0.1s; }
//         .print-line-2 { animation-delay: 0.7s; }
//         .print-line-3 { animation-delay: 1.3s; }
//       `}</style>

//       <section
//         aria-label="Hero Banner"
//         className="relative min-h-[420px] w-full overflow-hidden bg-[#F8F5EF] sm:min-h-[460px] lg:min-h-[500px]"
//       >
//         {/* Full-Bleed Banner Image */}
//         <img
//           src="/image/baner.png"
//           alt="Skin, Hair and Cosmetic Care Banner"
//           className="absolute inset-0 h-full w-full select-none object-cover object-[78%_15%] sm:object-[79%_15%] lg:object-[80%_15%]"
//         />

//         {/* Soft Left-to-Right Cream Fade so Text is Clear */}
//         <div className="absolute inset-0 bg-gradient-to-r from-[#F8F5EF]/95 via-[#F8F5EF]/80 to-transparent sm:via-[#F8F5EF]/60" />

//         {/* Banner Text & CTA Buttons */}
//         <div className="relative z-10 flex min-h-[420px] items-center py-10 sm:min-h-[460px] lg:min-h-[500px]">
//           <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
//             <div className="max-w-lg space-y-4 lg:max-w-xl">
//               <h1 className="text-2xl font-bold text-[#00583F] sm:text-3xl lg:text-[50px] [font-family:var(--font-cormorant),serif]">
//                 <span className="print-line print-line-1">
//                   Advanced Hair Transplant,
//                 </span>
//                 <span className="print-line print-line-2">
//                   Dimple Creation &amp;
//                 </span>
//                 <span className="print-line print-line-3">
//                   Aesthetic Skin Care Clinic
//                 </span>
//               </h1>

//               <p className="max-w-md text-xs leading-relaxed text-[#263C32] sm:max-w-lg sm:text-sm lg:text-base">
//                 Discover advanced aesthetic and cosmetic treatments designed to
//                 enhance your natural beauty. From expert hair transplant
//                 procedures and aesthetic dimple creation to advanced skin care
//                 treatments, we offer personalized solutions tailored to your
//                 unique needs
//               </p>

//               <div className="flex flex-wrap items-center gap-3 pt-1">
//                 <Link
//                   href="/appointment"
//                   className="rounded-md border border-[#D6B65C] bg-[#00583F] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
//                 >
//                   Book Appointment
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>

//         <Link
//           href="https://wa.me/088826 64322"
//           target="_blank"
//           rel="noopener noreferrer"
//           aria-label="Chat on WhatsApp"
//           className="fixed right-6 bottom-6 z-40 flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-105"
//         >
//           <img
//             src="/icons/whatsapp.png"
//             alt="WhatsApp"
//             className="h-7 w-7 object-contain"
//           />
//         </Link>
//       </section>

//       <AboutPhysician />
//       <WhyChooseUs />
//       <TreatmentsShowcase />
//       <TreatmentCards />
//       <AdvancedSkinSection />
//       <TreatmentProcedure />
//       <PatientReviewsSlider />
//       <ContactSection />
//       <FaqSection />
//       <Footer />
//     </>
//   );
// }


import Link from "next/link";
import AboutPhysician from "./components/AboutPhysician";
import WhyChooseUs from "./components/WhyChooseUs";
import TreatmentsShowcase from "./components/TreatmentsShowcase";
import TreatmentCards from "./components/TreatmentCards";
import AdvancedSkinSection from "./components/AdvancedSkinSection";
import TreatmentProcedure from "./components/TreatmentProcedure";
import FaqSection from "./components/FaqSection";
import ContactSection from "./components/ContactSection";
import PatientReviewsSlider from "./components/PatientReviewsSlider";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <style>{`
        @keyframes printLine {
          0% {
            opacity: 0;
            clip-path: inset(0 100% 0 0);
          }
          100% {
            opacity: 1;
            clip-path: inset(0 0 0 0);
          }
        }
        .print-line {
          display: block;
          opacity: 0;
          animation: printLine 0.7s steps(28, end) forwards;
        }
        .print-line-1 { animation-delay: 0.1s; }
        .print-line-2 { animation-delay: 0.7s; }
        .print-line-3 { animation-delay: 1.3s; }
      `}</style>

      <section
        aria-label="Hero Banner"
        className="relative min-h-[420px] w-full overflow-hidden  sm:min-h-[460px] lg:min-h-[570px]"
      >
        {/* Full-Bleed Banner Video */}
        <video
          src="/contactus/homevideo.mp4"
          poster="/image/baner.png"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Skin, Hair and Cosmetic Care Video Banner"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[78%_15%] sm:object-[79%_15%] lg:object-[80%_15%]"
        />

        {/* Soft Left-to-Right Cream Fade so Text is Clear */}
        <div className="absolute inset-0 to-transparent sm:via-[#F8F5EF]/60" />

        {/* Banner Text & CTA Buttons */}
        <div className="relative z-10 flex min-h-[420px] items-center py-10 sm:min-h-[460px] lg:min-h-[500px]">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-lg space-y-4 lg:max-w-xl">
              <h1 className="text-2xl font-bold text-[#00583F] sm:text-3xl lg:text-[50px] [font-family:var(--font-cormorant),serif]">
                <span className="print-line print-line-1">
                  Advanced Hair Transplant,
                </span>
                <span className="print-line print-line-2">
                  Dimple Creation &amp;
                </span>
                <span className="print-line print-line-3">
                  Aesthetic Skin Care Clinic
                </span>
              </h1>

              <p className="max-w-md text-xs leading-relaxed text-white sm:max-w-lg sm:text-sm lg:text-base">
                Discover advanced aesthetic and cosmetic treatments designed to
                enhance your natural beauty. From expert hair transplant
                procedures and aesthetic dimple creation to advanced skin care
                treatments, we offer personalized solutions tailored to your
                unique needs
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/appointment"
                  className="rounded-md border border-[#D6B65C] bg-[#00583F] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>

        <Link
          href="https://wa.me/088826 64322"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed right-6 bottom-6 z-40 flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-105"
        >
          <img
            src="/icons/whatsapp.png"
            alt="WhatsApp"
            className="h-7 w-7 object-contain"
          />
        </Link>
      </section>

      <AboutPhysician />
      <WhyChooseUs />
      <TreatmentsShowcase />
      <TreatmentCards />
      <AdvancedSkinSection />
      <TreatmentProcedure />
      <PatientReviewsSlider />
      <ContactSection />
      <FaqSection />
      <Footer />
    </>
  );
}