import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function MeetOurExpertSection() {
  return (
    <section
      id="sec-meet-expert"
      aria-labelledby="meet-expert-heading"
      className="w-full scroll-mt-24 border-t border-b border-[#E8DCD0] bg-[#F8F5EF] py-8 font-[family-name:var(--font-jakarta),sans-serif] sm:py-10 lg:py-10"
    >
      <div className="mx-auto w-full px-6 sm:px-8 lg:px-10">
        <div className="grid w-full grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Fitted Image with Clean Alignment */}
          <div className="lg:col-span-5">
            <div className="relative h-[250px] w-full overflow-hidden rounded-sm  bg-white shadow-2xs sm:h-[290px] lg:h-[310px]">
              <Image
                src="/aboutimageall/aboutimage6.png"
                alt="Dr. Priya Sharma - Dermatologist & Aesthetic Specialist"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="block h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Heading, Description, Doctor Badge & CTA */}
          <div className="flex w-full flex-col justify-center space-y-3.5 lg:col-span-7 lg:pl-2">
            <div className="flex items-center gap-3">
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
                Clinical Leadership &bull; Specialist Care
              </p>
            </div>

            <h2
              id="meet-expert-heading"
              className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-tight tracking-tight text-[#00583F] sm:text-3xl lg:text-[34px]"
            >
              Meet Our <span className="text-[#D6B65C]">Expert</span>
            </h2>

            <p className="max-w-xl text-xs leading-relaxed text-[#263C32] sm:text-sm">
              Our team of experienced dermatologists and aesthetic specialists is
              committed to delivering the best care with a personalised
              approach.
            </p>

            {/* Doctor Info Highlight Box */}
            <div className="max-w-md rounded-lg border border-[#E8DCD0] border-l-4 border-l-[#D6B65C] bg-white px-4 py-2.5 shadow-2xs">
              <h3 className="font-[family-name:var(--font-cormorant),serif] text-base font-bold text-[#00583F] sm:text-lg">
                Dr. Priya Sharma
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#263C32]">
                Dermatologist &amp; Aesthetic Specialist
              </p>
            </div>

            <div className="pt-0.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#00583F] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
              >
                <span>Know More</span>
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