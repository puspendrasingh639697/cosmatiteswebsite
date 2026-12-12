import React from "react";
import Link from "next/link";

const FACULTY_MEMBERS = [
  {
    id: "dr-rhea-kapoor",
    role: "DIRECTOR OF NON-SURGICAL BODY CONTOURING",
    name: "Dr. Rhea Kapoor, MD",
    bio: "15+ years specializing in multi-applicator cryo-lipolysis, supramaximal HIFEM core & glute sculpting, and post-partum abdominal diastasis rehabilitation protocols.",
    badges: [
      "Fellowship in Energy-Based Devices",
      "6,500+ Body Cycles",
    ],
    image: "/bodytreatment/skintetment9.png",
    ctaLabel: "Consult With Dr. Rhea",
  },
  {
    id: "dr-arjun-malhotra",
    role: "AESTHETIC PLASTIC & BODY REMODELING SURGEON",
    name: "Dr. Arjun Malhotra, MS, MCh",
    bio: "Board-certified aesthetic surgeon renowned for submental laser lipo-contouring, deep RF microneedle skin tightening, and post-weight-loss dermal firming architecture.",
    badges: [
      "MCh Plastic & Reconstructive",
      "3D Volumetric Specialist",
    ],
    image: "/bodytreatment/skintetment10.png",
    ctaLabel: "Consult With Dr. Arjun",
  },
];

export default function BodySculptingFaculty() {
  return (
    <section
      id="sec-body-faculty"
      aria-labelledby="body-faculty-heading"
      className="w-full bg-[#F8F3EA] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Subtitle */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A742E] sm:text-xs">
            MEDICAL LEADERSHIP &bull; BODY CONTOURING BOARD
          </p>
          <h2
            id="body-faculty-heading"
            className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-[#143628] sm:text-4xl lg:text-[42px]"
          >
            Body Sculpting Faculty
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm md:text-[15px]">
            Every body contouring and dermal tightening regimen is planned by our
            senior medical faculty using ultrasound fat-layer diagnostics and
            personalized energy dosing.
          </p>
        </div>

        {/* 2 Faculty Cards Grid */}
        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {FACULTY_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] shadow-xs transition hover:shadow-md"
            >
              <div>
                {/* Top Specialist Photo */}
                <div className="relative h-64 w-full overflow-hidden bg-[#EAE2D3] sm:h-72">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>

                {/* Specialist Info */}
                <div className="p-6 sm:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A742E] sm:text-[11px]">
                    {member.role}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl font-bold text-[#143628] sm:text-3xl">
                    {member.name}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                    {member.bio}
                  </p>

                  {/* Credential Badges */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {member.badges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-md border border-[#E6DAC4] bg-[#F8F3EA] px-3 py-1 text-[11px] font-medium text-[#374151]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="border-t border-[#EFE7D8] px-6 py-4 sm:px-7">
                <Link
                  href="/about#sec-contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#143628] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1c4a37] sm:text-sm"
                >
                  <span>{member.ctaLabel}</span>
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