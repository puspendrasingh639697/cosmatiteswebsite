import React from "react";

export default function SmileMappingOverviewSection() {
  return (
    <section id="sec-overview" className="w-full  bg-white py-10">
      <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12">
        <div className="flex justify-center  p-2 lg:col-span-5">
          <img
            src="/image/faceimage.jpg"
            alt="Artistic smile mapping"
            className="max-h-[420px] w-full rounded-xl object-contain"
          />
        </div>

        <div className="space-y-4 lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#00583F]">
            CLINICAL OVERVIEW &bull; EXPRESSION HARMONICS
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#00583F] sm:text-4xl">
            Artistic Smile Mapping With{" "}
            <span className="text-[#D6B65C]">Concealed Intraoral Care</span>
          </h2>

          <p className="text-sm leading-relaxed text-[#263C32]/90 sm:text-[15px]">
            Every dimpleplasty consultation begins with precision facial and
            smile mapping in front of a mirror, carefully evaluating your
            dynamic smile arc, cheek fullness, muscle movement, and resting
            facial balance before marking the exact dimple coordinates. Rather
            than applying a one-size-fits-all template, our aesthetic specialists
            tailor the depth, angle, and symmetry—whether you prefer soft
            bilateral cheek dimples, a subtle unilateral accent, or a balanced
            chin cleft—so the indentation appears effortlessly natural when you
            smile and softens gracefully at rest. Performed gently under targeted
            local comfort, the entire procedure works strictly through a
            concealed intraoral approach from inside the cheek or lower lip,
            using fine dissolvable sutures that create a secure, natural
            tissue attachment without any external skin incisions, stitches, or
            visible surface scars. Most patients return comfortably to daily
            routines the very next day while the dimple settles into a smooth,
            expressive contour over the following weeks.
          </p>
        </div>
      </div>
    </section>
  );
}