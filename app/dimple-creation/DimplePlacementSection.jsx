import React from "react";

export default function DimplePlacementSection() {
  return (
    <section
      id="sec-styles"
      aria-labelledby="dimple-placement-heading"
      className="w-full scroll-mt-24 border-t border-b border-[#E6DDD0] bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <h2
            id="dimple-placement-heading"
            className="text-3xl font-bold tracking-tight text-[#00583F] sm:text-4xl lg:text-[42px]"
          >
            Dimple Placement <span className="text-[#D6B65C]">Options</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <img
              src="/image/dimple.png"
              alt="Dimple placement options and concealed intraoral technique at La Medix Clinic"
              className="block h-[340px] w-full select-none rounded-xl object-contain sm:h-[380px] lg:h-[420px]"
            />
          </div>

          <div className="space-y-4 lg:col-span-6">
            <h3 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
              Tailored Cheek &amp; Chin Contours With{" "}
              <span className="text-[#D6B65C]">Natural Muscle Harmony</span>
            </h3>

            <p className="text-sm leading-relaxed text-[#263C32]/90 sm:text-[15px]">
              At La Medix Clinic, selecting the ideal dimple placement is guided
              by your unique facial proportions, smile line curvature, and
              buccinator muscle dynamics rather than a standard mark. During
              your pre-procedure facial assessment, our specialists evaluate
              three primary anatomical zones—central mid-cheek dimples for
              classic smile symmetry, high-cheek soft accents for a delicate
              lifted expression, and subtle lower-jaw or chin cleft contours for
              balanced lower-face definition. Using sterile intraoral marking
              and a concealed mucosal anchorage technique from inside the mouth,
              the underlying muscle is gently linked to the dermis so the
              dimple engages naturally whenever you smile and relaxes smoothly
              when your face is at rest. Because every suture remains completely
              hidden inside the oral mucosa, there are zero external skin marks,
              minimal swelling, and a refined, authentic result crafted
              specifically around your natural expression.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}