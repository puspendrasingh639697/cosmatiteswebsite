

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
//       <section
//         aria-label="Hero Banner"
//         className="relative h-[380px] w-full overflow-hidden bg-[#F8F5EF] sm:h-[420px] lg:h-[450px]"
//       >
//         {/* Full-Bleed Banner Image */}
//         <img
//           src="/image/baner.png"
//           alt="Skin, Hair and Cosmetic Care Banner"
//           className="block h-full w-full select-none object-cover object-[78%_15%] sm:object-[79%_15%] lg:object-[80%_15%]"
//         />

//         {/* Soft Left-to-Right Cream Fade so Text is Clear */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#faf6f0] via-[#faf6f0]/85 to-transparent sm:via-[#faf6f0]/65 lg:from-[#faf6f0]/95 lg:via-[#faf6f0]/45 lg:to-transparent"
//         />

//         {/* Banner Text & CTA Buttons */}
//         <div className="absolute inset-0 z-10 flex items-center">
//           <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
//             <div className="max-w-lg space-y-3 sm:space-y-3.5 lg:max-w-xl">
//               <h1 className="font-[family-name:var(--font-cormorant)] text-3xl font-semibold leading-[1.08] text-[#261b16] sm:text-4xl lg:text-[48px]">
//                 Best Dermatologist and Skin Specialist for Your Skin Health
//               </h1>

//               <p className="max-w-md text-xs leading-relaxed text-[#57463e] sm:max-w-lg sm:text-sm">
//                 Discover expert dermatology, aesthetic treatments, and trusted
//                 skincare solutions tailored to give you healthy, glowing skin and
//                 confidence every day.
//               </p>

//               <div className="flex flex-wrap items-center gap-3 pt-0.5">
//                 <Link
//                   href="/appointment"
//                   className="rounded-md bg-[#c7a246] px-5 py-2 text-xs font-semibold text-black shadow-xs transition-colors hover:bg-[#3f2c24] sm:py-2.5 sm:text-sm"
//                 >
//                   Book Appointment
//                 </Link>
//                 <Link
//                   href="/shop"
//                   className="rounded-md bg-[#c7a246] px-5 py-2 text-xs font-semibold text-black shadow-xs transition-colors hover:bg-[#b08d37] sm:py-2.5 sm:text-sm"
//                 >
//                   Explore Shop
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Floating WhatsApp Quick Button */}
//         <a
//           href="https://wa.me/917718889040"
//           target="_blank"
//           rel="noopener noreferrer"
//           aria-label="Chat on WhatsApp"
//           className="fixed right-6 bottom-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
//         >
//           <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
//             <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
//           </svg>
//         </a>
//       </section>

//       <AboutPhysician />
//       <WhyChooseUs />
//       <TreatmentsShowcase />
//       <TreatmentCards />
//       <AdvancedSkinSection />
//       <TreatmentProcedure />
//       <FaqSection />
//       <ContactSection />
//       <PatientReviewsSlider />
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
      <section
        aria-label="Hero Banner"
        className="relative h-[380px] w-full overflow-hidden bg-[#F8F5EF] sm:h-[420px] lg:h-[450px]"
      >
        {/* Full-Bleed Banner Image */}
        <img
          src="/image/baner.png"
          alt="Skin, Hair and Cosmetic Care Banner"
          className="block h-full w-full select-none object-cover object-[78%_15%] sm:object-[79%_15%] lg:object-[80%_15%]"
        />

        {/* Soft Left-to-Right Cream Fade so Text is Clear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8F5EF] via-[#F8F5EF]/85 to-transparent sm:via-[#F8F5EF]/65 lg:from-[#F8F5EF]/95 lg:via-[#F8F5EF]/45 lg:to-transparent"
        />

        {/* Banner Text & CTA Buttons */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-lg space-y-3 sm:space-y-3.5 lg:max-w-xl">
              <h1 className="font-[family-name:var(--font-cormorant)] text-3xl font-semibold leading-[1.08] text-[#00583F] sm:text-4xl lg:text-[48px]">
                Best Dermatologist and Skin Specialist for Your Skin Health
              </h1>

              <p className="max-w-md text-xs leading-relaxed text-[#263C32] sm:max-w-lg sm:text-sm">
                Discover expert dermatology, aesthetic treatments, and trusted
                skincare solutions tailored to give you healthy, glowing skin and
                confidence every day.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                <Link
                  href="/appointment"
                  className="rounded-md border border-[#D6B65C] bg-[#00583F] px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#D6B65C] hover:text-[#263C32] sm:py-2.5 sm:text-sm"
                >
                  Book Appointment
                </Link>
                <Link
                  href="/shop"
                  className="rounded-md border border-[#00583F] bg-[#D6B65C] px-5 py-2 text-xs font-semibold text-[#263C32] shadow-xs transition-colors hover:bg-[#00583F] hover:text-white sm:py-2.5 sm:text-sm"
                >
                  Explore Shop
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Floating WhatsApp Quick Button */}
        <a
          href="https://wa.me/917718889040"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed right-6 bottom-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
        >
          <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
          </svg>
        </a>
      </section>

      <AboutPhysician />
      <WhyChooseUs />
      <TreatmentsShowcase />
      <TreatmentCards />
      <AdvancedSkinSection />
      <TreatmentProcedure />
      <FaqSection />
      <ContactSection />
      <PatientReviewsSlider />
      <Footer />
    </>
  );
}