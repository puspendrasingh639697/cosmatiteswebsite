import React from "react";
import Link from "next/link";

const SPECIALISTS = [
  {
    name: "Dr. Arjun Mehta",
    role: "Lead Aesthetic & Facial Plastic Specialist",
    credentials:
      "MD (Dermatology), Fellowship in Facial Aesthetics & Intraoral Micro-Contouring",
    note: "Specializes in dynamic smile-line mapping, bilateral cheek dimple symmetry, and scar-free recovery protocols.",
    ctaLabel: "Consult With Dr. Arjun",
  },
  {
    name: "Dr. Kavita Nair",
    role: "Cosmetic & Smile Harmony Specialist",
    credentials:
      "MDS / Aesthetic Medicine Specialist • Facial Proportions & Soft-Tissue Care",
    note: "Focuses on subtle high-cheek accents, chin cleft balance, and personalized post-procedure care.",
    ctaLabel: "Book Smile Assessment",
  },
];

export default function DimpleSpecialistsSection() {
  return (
    <section
      id="sec-specialists"
      aria-labelledby="dimple-specialists-heading"
      className="w-full border-t border-[#E6DAC4] bg-[#F3EBDD]/65 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A742E] sm:text-xs">
            SPECIALISTS &bull; FACIAL AESTHETICS TEAM
          </p>
          <h2
            id="dimple-specialists-heading"
            className="font-serif text-3xl font-bold tracking-tight text-[#143628] sm:text-4xl lg:text-[42px]"
          >
            Guided by Smile &amp; Contour Specialists
          </h2>
          <p className="text-xs leading-relaxed text-[#4B5563] sm:text-sm">
            Every dimpleplasty plan is tailored to your natural facial anatomy,
            expression dynamics, and comfort preferences.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SPECIALISTS.map((doc) => (
            <article
              key={doc.name}
              className="flex flex-col justify-between rounded-2xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-xs sm:p-7"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A742E]">
                  {doc.role}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#143628]">
                  {doc.name}
                </h3>
                <p className="mt-2 text-xs font-semibold text-[#1F2937] sm:text-sm">
                  {doc.credentials}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                  {doc.note}
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href="/about#sec-contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#143628] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1c4a37] sm:text-sm"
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