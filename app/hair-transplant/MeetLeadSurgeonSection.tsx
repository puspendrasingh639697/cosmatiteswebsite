

import React from "react";
import Link from "next/link";

export default function MeetLeadSurgeonSection() {
  return (
    <section
      id="sec-surgeon"
      aria-labelledby="lead-surgeon-heading"
      className="w-full scroll-mt-24  bg-[#F8F5EF] py-8 font-[family-name:var(--font-jakarta),sans-serif] sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-8xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Image Card */}
          <div className="lg:col-span-5">
            <div className="relative h-[270px] w-full overflow-hidden rounded-sm border border-[#E8DCD0] bg-white shadow-xs transition-colors duration-200 hover:border-[#D6B65C] sm:h-[310px]">
              <img
                src="/hairimage/hairimage7.png"
                alt="Dr. Arjun Mehta — Lead Trichologist and Hair Transplant Surgeon"
                className="block h-full w-full select-none object-cover object-top"
              />
            </div>
          </div>

          {/* Right Surgeon Bio & Credentials */}
          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-7 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F] sm:text-xs">
                LEAD TRICHOLOGIST &amp; TRANSPLANT SURGEON
              </p>
            </div>

            <h2
              id="lead-surgeon-heading"
              className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-tight tracking-tight text-[#00583F] sm:text-3xl lg:text-[36px]"
            >
              Meet Our Lead <span className="text-[#D6B65C]">Surgeon</span>
            </h2>

            <p className="max-w-2xl text-xs leading-relaxed text-[#263C32] sm:text-sm">
              Dr. Arjun Mehta heads our Hair Restoration unit, blending
              micro-surgical precision with artistic hairline architecture. He
              has performed over 1,800 successful Sapphire FUE and DHI
              transplants with natural, undetectable density.
            </p>

            {/* Credentials Highlight Box */}
            <div className="max-w-2xl rounded-lg border border-[#E8DCD0] border-l-4 border-l-[#D6B65C] bg-white px-4 py-3 shadow-2xs">
              <h3 className="font-[family-name:var(--font-cormorant),serif] text-base font-bold text-[#00583F] sm:text-lg">
                Dr. Arjun Mehta
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#263C32] sm:text-sm">
                MD (Dermatology), Fellowship in Trichology &amp; Follicular
                Microsurgery
              </p>
              <p className="mt-0.5 text-[11px] text-[#263C32]/75 sm:text-xs">
                ISHRS Associate Member &bull; 98% Graft Survival Track Record
              </p>
            </div>

            {/* Action Button */}
            <div className="pt-0.5">
              <Link
                href="/about#sec-contact"
                className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#00583F] px-5 py-2.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
              >
                <span>Consult With Dr. Arjun</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4 shrink-0"
                >
                  <path
                    d="M4.5 10H15.5M11 5.5L15.5 10L11 14.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}