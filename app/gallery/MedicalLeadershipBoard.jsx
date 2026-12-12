import React from "react";
import Link from "next/link";

const LEADERS = [
  {
    id: "dr-ananya-rao",
    role: "CHIEF FACIAL & DIMPLEPLASTY SURGEON",
    name: "Dr. Ananya Rao, MS, MCh",
    bio: "18+ years pioneering intraoral scarless dimpleplasty, dynamic cheek-smile architecture, and golden-ratio perioral micro-sculpting with 4,200+ documented cases.",
    schedule: "Mon, Wed & Fri",
    ctaLabel: "Consult Dr. Rao",
    image: "/gallery/gallery2.png",
  },
  {
    id: "dr-vikramaditya-sen",
    role: "DIRECTOR OF CRANIOFACIAL & BODY ARCHITECTURE",
    name: "Dr. Vikramaditya Sen, MCh",
    bio: "Fellowship-trained reconstructive and aesthetic surgeon specializing in 3D volumetric body contouring, submental laser lipo-definition, and post-partum dermal remodeling.",
    schedule: "Tue, Thu & Sat",
    ctaLabel: "Consult Dr. Sen",
    image: "/gallery/gallery3.png",
  },
  {
    id: "dr-meera-krishnan",
    role: "HEAD OF CLINICAL DERMATOLOGY & LASER SCIENCE",
    name: "Dr. Meera Krishnan, MD",
    bio: "Renowned dermatologist leading picosecond pigment clearance, regenerative exosome therapy, and Fitzpatrick IV-VI barrier-safe energy calibration across our laser bays.",
    schedule: "Mon - Sat",
    ctaLabel: "Consult Dr. Krishnan",
    image: "/gallery/gallery4.png",
  },
];

export default function MedicalLeadershipBoard() {
  return (
    <section
      id="sec-medical-leadership"
      aria-labelledby="medical-leadership-heading"
      className="w-full bg-[#F8F3EA] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Subtitle */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A742E] sm:text-xs">
            SENIOR CLINICAL FACULTY &bull; CONTINUITY OF CARE
          </p>
          <h2
            id="medical-leadership-heading"
            className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-[#143628] sm:text-4xl lg:text-[42px]"
          >
            Medical Leadership &amp; Scientific Board
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm md:text-[15px]">
            Every surgical, laser, and non-invasive contouring protocol is
            personally led by our senior directors with direct pre- and
            post-care continuity.
          </p>
        </div>

        {/* 3 Leadership Cards Grid */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LEADERS.map((doc) => (
            <article
              key={doc.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] shadow-xs transition hover:shadow-md"
            >
              <div>
                {/* Top Portrait */}
                <div className="relative h-56 w-full overflow-hidden bg-[#EAE2D3] sm:h-64">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#9A742E]">
                    {doc.role}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl font-bold leading-snug text-[#143628]">
                    {doc.name}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-[13px]">
                    {doc.bio}
                  </p>
                </div>
              </div>

              {/* Bottom Schedule & Pill CTA */}
              <div className="flex items-center justify-between gap-2 border-t border-[#EFE7D8] px-6 py-4">
                <span className="text-xs font-medium text-[#6B7280]">
                  {doc.schedule}
                </span>

                <Link
                  href="/about#sec-contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#143628] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1c4a37]"
                >
                  <span>{doc.ctaLabel}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}