// 

import Link from "next/link";

export default function TreatmentsShowcase() {
  return (
    <section
      id="treatments-showcase"
      aria-labelledby="treatments-showcase-heading"
      className="w-full scroll-mt-24 border-t border-[#E8DCD0] bg-[#F8F5EF]"
    >
      <style>{`
        @keyframes printLineFast {
          0% {
            opacity: 0;
            clip-path: inset(0 100% 0 0);
          }
          18% {
            opacity: 1;
            clip-path: inset(0 0 0 0);
          }
          75% {
            opacity: 1;
            clip-path: inset(0 0 0 0);
          }
          88% {
            opacity: 0;
            clip-path: inset(0 0 0 100%);
          }
          100% {
            opacity: 0;
            clip-path: inset(0 0 0 100%);
          }
        }
        .print-line-fast {
          display: block;
          opacity: 0;
          animation: printLineFast 3.2s linear infinite;
        }
        .print-line-fast-1 { animation-delay: 0s; }
        .print-line-fast-2 { animation-delay: 0.55s; }

        @media (prefers-reduced-motion: reduce) {
          .print-line-fast {
            animation: none !important;
            opacity: 1 !important;
            clip-path: none !important;
          }
        }
      `}</style>

      {/* Top Centered Heading & Intro (#00583F + White Text) */}
      <div className="w-full bg-[#00583F] py-14 text-white sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 text-center sm:px-10 lg:px-14">
          <div className="mx-auto max-w-4xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6B65C]">
              La Medix • Aesthetic &amp; Dermatology Suite
            </p>
            <h2
              id="treatments-showcase-heading"
              className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-[32px] font-semibold leading-[1.15] text-white sm:text-[38px] lg:text-[44px]"
            >
              <span className="print-line-fast print-line-fast-1">
                Comprehensive Range of Aesthetic Treatments at
              </span>
              <span className="print-line-fast print-line-fast-2">
                <span className="text-[#D6B65C]">La Medix</span>
              </span>
            </h2>
            <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
            <p className="mt-4 font-[family-name:var(--font-jakarta),sans-serif] text-[13px] leading-[1.78] text-white sm:text-[14px] md:text-[15px]">
              La Medix in Delhi provides a variety of modern aesthetic
              treatments such as Botox, dermal fillers, lip fillers, and laser
              hair reduction. These treatments address anti-aging, body
              contouring, and a variety of skincare concerns. Whether you wish
              to look refreshed or address a specific skin goal, we provide
              safe and personalized care tailored to your needs for
              natural-looking outcomes.
            </p>
          </div>
        </div>
      </div>

      {/* Full-Width Responsive Banner Strip */}
      <div className="relative w-full overflow-hidden bg-[#E8DCD0]/45">
        <div className="relative mx-auto flex max-w-8xl flex-col sm:block">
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
                For individuals looking to maintain a fresh, youthful
                appearance, our anti-aging treatments at La Medix help soften
                fine lines and support firmer-looking skin. Options such as
                Botox and dermal fillers are tailored to help you look
                naturally rejuvenated.
              </p>

              <div className="pt-1">
                <Link
                  href="/"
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