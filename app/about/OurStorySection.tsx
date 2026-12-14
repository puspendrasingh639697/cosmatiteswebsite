import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function OurStorySection() {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="w-full scroll-mt-24  bg-white"
    >
      <div className="grid w-full grid-cols-1 items-center gap-0 md:grid-cols-2">
        {/* LEFT COLUMN: Full-Bleed Story Image */}
        <div className="relative h-[320px] w-full overflow-hidden border-b border-[#E8DCD0] bg-[#F8F5EF] sm:h-[380px] md:h-[440px] md:border-r md:border-b-0">
          <Image
            src="/icons/aboutleftimage.jpg"
            alt="Our Story - La Medix Clinic aesthetic care"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* RIGHT COLUMN: Top Heading, Story Copy, Address & WhatsApp Contact, Single Book Button */}
        <div className="w-full space-y-4 bg-white px-6 py-10 sm:px-10 md:px-12 lg:px-14 lg:py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00583F]">
            La Medix Clinic &bull; Noida &amp; Delhi-87
          </p>

          <h2
            id="our-story-heading"
            className="text-3xl font-semibold leading-[1.12] text-[#00583F] sm:text-4xl lg:text-[42px]"
          >
            Our <span className="text-[#D6B65C]">Story</span>
          </h2>

          <div className="h-[2px] w-14 rounded-full bg-[#D6B65C]" />

        <p className="max-w-xl text-sm leading-[1.78] text-black sm:text-base">
  La Medix Clinic was founded with a clear commitment.
  Everyone deserves safe and attentive aesthetic care.
  We also believe in thoughtful family health guidance.
  True confidence begins when you feel comfortable in your skin.
  Our journey started with a passion for honest clinical care.
  We focus on natural balance rather than artificial excess.
  Every visitor is welcomed with warmth, respect, and clarity.
  We listen carefully before suggesting any skin or hair plan.
  Modern technology is paired with hygienic clinical standards.
  Each treatment is tailored to individual comfort and goals.
  We serve families across Sector 75, Noida with dedication.
  We also welcome guests at Meera Bagh, Paschim Vihar, Delhi-87.
  Transparent advice helps you make confident decisions.
  Personalised care remains at the heart of every visit.
  At La Medix Clinic, your care always comes first.
</p>

         

          {/* Single Book Button */}
          <div className="pt-1">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#00583F] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
            >
              <span>Book Appointment</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}