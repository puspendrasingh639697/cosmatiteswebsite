import Link from "next/link";

export default function AboutPhysician() {
  return (
    <section
      id="about-physician"
      aria-labelledby="about-physician-heading"
      className="w-full border-t border-[#E8DCD0] bg-[#F8F5EF] px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Centered Heading */}
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
            Clinical Excellence &bull; New Delhi
          </p>
          <h2
            id="about-physician-heading"
            className="mt-1.5 inline-block font-[family-name:var(--font-cormorant),serif] text-[32px] font-semibold leading-[1.15] text-[#00583F] sm:text-[38px] lg:text-[42px]"
          >
            Best Aesthetic Physician in{" "}
            <span className="text-[#D6B65C]">Delhi</span>
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
        </div>

        {/* Flex / Grid Layout With Guaranteed Full-Width Text Column */}
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-start lg:gap-10">
          {/* Left Side: Full-Width Paragraphs & CTA */}
          <div className="w-full min-w-0 space-y-4 font-[family-name:var(--font-jakarta),sans-serif] text-[14px] leading-[1.78] text-[#263C32] sm:space-y-5 sm:text-[15px] lg:w-1/2">
            <p className="w-full">
              Dr. Neha Batra is a well-recognized Aesthetic Physician in New
              Delhi, known for her expertise in anti-aging, skin rejuvenation,
              and sophisticated Aesthetic procedures. Dr. Batra&apos;s clinic is
              a 5-star verified clinic with over 100+ positive Google reviews
              from satisfied patients, reflecting her commitment to excellence and
              the high quality of service provided.
            </p>

            <p className="w-full">
              She specializes in Botox, lip fillers, dermal fillers, laser hair
              removal, Hydrafacials, and pre-wedding packages that highlight
              natural beauty and radiance. Dr. Batra is an internationally
              recognized expert who travels frequently to keep up with the newest
              developments in aesthetic medicine.
            </p>

            <p className="w-full">
              Her dedication to providing personalized, high-quality care has won
              her a well-deserved reputation among patients in India.
            </p>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#00583F] px-6 py-2.5 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-[14px]"
              >
                <span>Read More About Us</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Right Side: Collage Image Box */}
          <div className="w-full min-w-0 lg:w-1/2">
            <div className="overflow-hidden rounded-sm bg-[#00583F] p-2 shadow-sm sm:p-2.5">
              <img
                src="/image/about.png"
                alt="Aesthetic Skin and Laser Treatments in Delhi"
                className="block h-[340px] w-full select-none rounded-lg object-cover object-top sm:h-[400px] lg:h-[430px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}