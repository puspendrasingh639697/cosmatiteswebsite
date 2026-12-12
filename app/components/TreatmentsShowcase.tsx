import Link from "next/link";

export default function TreatmentsShowcase() {
  return (
    <section
      id="treatments-showcase"
      aria-labelledby="treatments-showcase-heading"
      className="w-full scroll-mt-24 border-t border-[#E8DCD0] bg-[#F8F5EF] pt-14 sm:pt-16 lg:pt-20"
    >
      {/* Top Centered Heading & Intro */}
      <div className="mx-auto mb-10 max-w-7xl px-6 text-center sm:mb-12 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-4xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
            Aesthetic &amp; Dermatology Suite
          </p>
          <h2
            id="treatments-showcase-heading"
            className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-[32px] font-semibold leading-[1.15] text-[#00583F] sm:text-[38px] lg:text-[44px]"
          >
            Comprehensive Range of Aesthetic Treatments in{" "}
            <span className="text-[#D6B65C]">Delhi</span>
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
          <p className="mt-4 font-[family-name:var(--font-jakarta),sans-serif] text-[13px] leading-[1.78] text-[#263C32] sm:text-[14px] md:text-[15px]">
            Dr. Neha Batra&apos;s Delhi clinic provides a variety of modern
            Aesthetic treatments such as Botox, dermal fillers, lip fillers, and
            laser hair removal. These treatments address anti-aging, body
            contouring, and a variety of skincare concerns. Whether you wish to
            look younger or address a specific issue, we provide safe and
            exceptional care tailored to your needs. Each therapy is tailored to
            your specific requirements and provides the finest possible outcomes.
          </p>
        </div>
      </div>

      {/* Full-Width Responsive Banner Strip */}
      <div className="relative w-full overflow-hidden border-y border-[#E8DCD0] bg-[#E8DCD0]/45">
        <div className="relative mx-auto flex max-w-7xl flex-col sm:block">
          {/* Banner Image */}
          <div className="h-60 w-full overflow-hidden sm:h-[440px] lg:h-[480px]">
            <img
              src="/image/baner2.png"
              alt="Effective Anti-Aging Treatments for Youthful Skin"
              className="block h-full w-full select-none object-cover object-center sm:ml-auto sm:object-contain sm:object-right"
            />
          </div>

          {/* Soft Left Cream Wash on Tablet/Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:absolute sm:inset-0 sm:block sm:bg-gradient-to-r sm:from-[#F8F5EF] sm:via-[#F8F5EF]/80 sm:to-transparent lg:from-[#F8F5EF]/95 lg:via-[#F8F5EF]/50 lg:to-transparent"
          />

          {/* Left Content: Clean Stack on Mobile, Overlay on sm+ */}
          <div className="z-10 bg-[#F8F5EF] px-6 py-7 sm:absolute sm:inset-0 sm:flex sm:items-center sm:bg-transparent sm:px-10 sm:py-0 lg:px-14">
            <div className="max-w-full space-y-3 sm:max-w-[390px] sm:space-y-4 lg:max-w-[460px]">
              <h3 className="font-[family-name:var(--font-cormorant),serif] text-[26px] font-semibold leading-[1.12] text-[#00583F] sm:text-[36px] lg:text-[42px]">
                Effective Anti-Aging Treatments for{" "}
                <span className="text-[#D6B65C]">Youthful Skin</span>
              </h3>

              <p className="font-[family-name:var(--font-jakarta),sans-serif] text-[13px] leading-[1.72] text-[#263C32] sm:text-[14px]">
                For people who do not want to look older, our anti-ageing
                treatments are there. It helps reduce wrinkles while tightening
                your skin. Some options include Botox and dermal fillers, which
                help you look fresh and young again naturally.
              </p>

              <div className="pt-1">
                <Link
                  href="/skin-treatment"
                  className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#00583F] px-5 py-2.5 text-[12px] font-semibold text-white shadow-xs transition-colors hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-[14px]"
                >
                  <span>Explore Treatments</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}