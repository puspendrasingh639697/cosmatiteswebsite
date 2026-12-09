import Link from "next/link";

export default function AboutPhysician() {
  return (
    <section className="w-full bg-[#fcf9f7] py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#efe4dc]">
      <div className="max-w-6xl mx-auto">
        {/* Top Centered Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#a89046] inline-block">
            Best Aesthetic Physician in Delhi
          </h2>
          <div className="w-16 h-[2px] bg-[#d4b86a] mx-auto mt-3 rounded-full" />
        </div>

        {/* 2-Column Content: Left Text + Right Collage Image Aligned to Top */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Side: Paragraphs & CTA */}
          <div className="lg:col-span-6 space-y-5 text-sm sm:text-[15px] text-[#2b211d] leading-[1.78]">
            <p>
              Dr. Neha Batra is a well-recognized Aesthetic Physician in New Delhi,
              known for her expertise in anti-aging, skin rejuvenation, and
              sophisticated Aesthetic procedures. Dr. Batra&apos;s clinic is a
              5-star verified clinic with over 100+ positive Google reviews from
              satisfied patients, reflecting her commitment to excellence and the
              high quality of service provided.
            </p>

            <p>
              She specializes in Botox, lip fillers, dermal fillers, laser hair
              removal, Hydrafacials, and pre-wedding packages that highlight
              natural beauty and radiance. Dr. Batra is an internationally
              recognized expert who travels frequently to keep up with the newest
              developments in aesthetic medicine.
            </p>

            <p>
              Her dedication to providing personalized, high-quality care has won
              her a well-deserved reputation among patients in India.
            </p>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#563d33] text-white px-6 py-2.5 rounded text-xs sm:text-sm font-semibold hover:bg-[#3e2b24] transition-colors shadow-sm"
              >
                <span>Read More About Us</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Right Side: Top-Aligned Image with Clean Frame */}
          <div className="lg:col-span-6">
            <div className="rounded-sm overflow-hidden bg-white p-2 sm:p-2.5 shadow-md border border-[#ead9ce]">
              <img
                src="/image/about.png"
                alt="Aesthetic Skin and Laser Treatments in Delhi"
                className="w-full h-[380px] sm:h-[440px] lg:h-[465px] object-cover object-top rounded-lg block select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}