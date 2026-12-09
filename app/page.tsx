import Link from "next/link";
import AboutPhysician from "./components/AboutPhysician";
import WhyChooseUs from "./components/WhyChooseUs";
import TreatmentsShowcase from "./components/TreatmentsShowcase";
import TreatmentCards from "./components/TreatmentCards"
import AdvancedSkinSection from "./components/AdvancedSkinSection";
import TreatmentProcedure from "./components/TreatmentProcedure";
import FaqSection from "./components/FaqSection";
import ContactSection from "./components/ContactSection";
import PatientReviewsSlider from "./components/PatientReviewsSlider";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#f8f3ef]">
        {/* Full-Width Banner Image */}
        <img
          src="/image/baner.png"
          alt="Skin, Hair and Cosmetic Care Banner"
          className="w-full h-[540px] sm:h-[580px] lg:h-[620px] object-cover object-[75%_center] lg:object-right block select-none"
        />

        {/* Smooth Left-to-Right Cream Fade for Crisp Text Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#f8f3ef] via-[#f8f3ef]/85 to-transparent sm:via-[#f8f3ef]/70 lg:from-[#f8f3ef]/95 lg:via-[#f8f3ef]/55 lg:to-transparent"
        />

        {/* Left Content Overlay */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-10">
            <div className="max-w-lg lg:max-w-xl space-y-4 sm:space-y-5">
              <p className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#b86b52]">
                Healthy Skin &amp; Radiant Glow
              </p>

              <h1 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.08] text-[#2b1d17]">
                Best Dermatologist and Skin Specialist for Your Skin Health
              </h1>

              <p className="text-xs sm:text-sm lg:text-[15px] text-[#4f3d35] leading-relaxed max-w-md sm:max-w-lg">
                Discover expert dermatology, aesthetic treatments, and trusted skincare
                solutions tailored to give you healthy, glowing skin and confidence every day.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                <Link
                  href="/appointment"
                  className="bg-[#563d33] text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded text-xs sm:text-sm font-semibold hover:bg-[#3e2b24] transition-colors shadow-sm"
                >
                  Book Appointment
                </Link>
                <Link
                  href="/shop"
                  className="border border-[#563d33] bg-white/80 text-[#563d33] px-5 sm:px-6 py-2.5 sm:py-3 rounded text-xs sm:text-sm font-semibold hover:bg-[#563d33] hover:text-white transition-colors"
                >
                  Explore Shop
                </Link>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-5 sm:gap-8 pt-4 border-t border-[#563d33]/15 max-w-sm sm:max-w-md">
                <div>
                  <p className="text-xl sm:text-3xl font-bold text-[#2b1d17] leading-none">
                    7,000+
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#5c4940] mt-1.5">
                    Happy Clients
                  </p>
                </div>
                <div>
                  <p className="text-xl sm:text-3xl font-bold text-[#2b1d17] leading-none">
                    30+
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#5c4940] mt-1.5">
                    Treatments
                  </p>
                </div>
                <div>
                  <p className="text-xl sm:text-3xl font-bold text-[#2b1d17] leading-none">
                    10+
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#5c4940] mt-1.5">
                    Years Experience
                  </p>
                </div>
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
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
          </svg>
        </a>
      </section>

      <AboutPhysician />
      <WhyChooseUs/>
      <TreatmentsShowcase />
      <TreatmentCards/>
      <AdvancedSkinSection/>
      <TreatmentProcedure/>
      <FaqSection/>
      <ContactSection/>
      <PatientReviewsSlider/>
      <Footer/>
    </>
  );
}