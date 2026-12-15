"use client";

import React from "react";

export default function FacialMappingSection() {
  return (
    <section
      id="facial-studio"
      aria-labelledby="facial-mapping-heading"
      className="w-full bg-white py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top Heading */}
        <h2
          id="facial-mapping-heading"
          className="mb-6 text-center text-2xl font-bold text-[#00583F] sm:text-3xl lg:text-4xl"
        >
          Clinical Overview &bull;{" "}
          <span className="text-[#D6B65C]">Expression &amp; Facial Mapping</span>
        </h2>

        {/* Left Green Image + Right 15-Line Clinical Content */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Image Box */}
          <div className="overflow-hidden  lg:col-span-5">
            <img
              src="/icons/faceimage.jpg"
              alt="Live 3D Face Map"
              className="h-full min-h-[380px] w-full select-none object-cover object-top brightness-95 contrast-105 saturate-150 hue-rotate-[65deg]"
            />
          </div>

          {/* Right Clinical Text Card */}
          <div className="flex flex-col justify-center  p-5 sm:p-6 lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D6B65C] sm:text-xs">
              CLINICAL OVERVIEW &bull; EXPRESSION HARMONICS
            </p>

            <h3 className="mt-1.5 text-xl font-bold text-[#00583F] sm:text-2xl">
              Artistic Smile &amp; Facial Mapping With Precision Care
            </h3>

            <div className="mt-3.5 space-y-3 text-xs leading-relaxed text-[#263C32]/90 sm:text-sm">
              <p>
                Every consultation begins with precision facial and expression
                mapping in front of a mirror, carefully evaluating your dynamic
                smile arc, cheek fullness, muscle movement, and resting facial
                balance before marking exact anatomical coordinates. Rather than
                applying a one-size-fits-all template, our specialists tailor
                depth, angle, and symmetry to your natural features.
              </p>
              <p>
                Whether you prefer subtle soft definition, balanced contour
                harmony, or refreshed expression clarity, each protocol is
                planned around your resting and active facial dynamics so
                results look natural in motion and soft at rest. Performed
                gently under targeted comfort with clear pre- and post-care
                guidance, every roadmap remains transparent, safe, and
                unhurried from diagnosis to final follow-up.
              </p>
              <p>
                During your one-on-one session, our diagnostic specialists also
                review skin texture, proportion vectors, and progressive tissue
                support so every non-surgical or restorative recommendation
                aligns seamlessly with your facial anatomy and personal aesthetic
                goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}