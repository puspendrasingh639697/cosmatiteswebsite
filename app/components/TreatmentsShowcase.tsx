import Link from "next/link";

export default function TreatmentsShowcase() {
  return (
    <section className="w-full bg-white pt-14 sm:pt-16 lg:pt-20 border-t border-[#efe4dc]">
      {/* Top Centered Heading & Intro */}
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
        <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#a89046] leading-tight">
          Comprehensive Range of Aesthetic Treatments in Delhi
        </h2>
        <p className="text-xs sm:text-sm md:text-[15px] text-[#2b211d] leading-[1.75] mt-4">
          Dr. Neha Batra&apos;s Delhi clinic provides a variety of modern Aesthetic
          treatments such as Botox, dermal fillers, lip fillers, and laser hair
          removal. These treatments address anti-aging, body contouring, and a
          variety of skincare concerns. Whether you wish to look younger or
          address a specific issue, we provide safe and exceptional care
          tailored to your needs. Each therapy is tailored to your specific
          requirements and provides the finest possible outcomes.
        </p>
      </div>

      {/* Full-Width Banner Without Top/Bottom Cropping */}
      <div className="relative w-full overflow-hidden bg-[#f9f1f5] border-y border-[#f0e5ea]">
        {/* Full Image Shown Without Cropping */}
        <img
          src="/image/baner2.png"
          alt="Effective Anti-Aging Treatments for Youthful Skin"
          className="w-full h-auto max-h-[460px] sm:max-h-[500px] object-contain object-right ml-auto block select-none"
        />

        {/* Soft Left Wash so Left Text Stands Out Clearly */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#f9f1f5] via-[#f9f1f5]/85 to-transparent sm:from-[#f9f1f5]/95 sm:via-[#f9f1f5]/50 sm:to-transparent"
        />

        {/* Left Content Positioned Safely Inside Left Zone */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">
            <div className="max-w-[330px] sm:max-w-[400px] lg:max-w-[460px] space-y-3.5 sm:space-y-4">
              <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-4xl lg:text-[42px] font-semibold text-[#a89046] leading-[1.12]">
                Effective Anti-Aging Treatments for Youthful Skin
              </h3>

              <p className="text-xs sm:text-sm text-[#2b211d] leading-[1.7]">
                For people who do not want to look older, our anti-ageing
                treatments are there. It helps reduce wrinkles while tightening
                your skin. Some options include Botox and dermal fillers, which
                help you look fresh and young again naturally.
              </p>

              <div className="pt-1">
                <Link
                  href="/skin-treatment"
                  className="inline-block bg-[#563d33] text-white px-5 py-2.5 rounded text-xs sm:text-sm font-semibold hover:bg-[#3e2b24] transition-colors shadow-xs"
                >
                  Explore Treatments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}