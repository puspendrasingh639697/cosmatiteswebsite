import React from "react";
import Link from "next/link";

const SKIN_TREATMENTS = [
  {
    id: "hydrafacial-md",
    category: "HYDRATION & GLOW",
    title: "HydraFacial MD & Glass-Skin Infusion",
    description:
      "Three-stage vortex hydro-dermabrasion, painless pore extraction, and hyaluronic & peptide infusion for instant glass-skin luminosity.",
    image: "/skincare/skins.png",
  },
  {
    id: "pico-laser-toning",
    category: "LASER & PIGMENT",
    title: "Pico Laser Toning & Pigment Clarity",
    description:
      "Picosecond photo-acoustic pulses target stubborn melasma, sun spots, and post-acne marks without thermal damage to surrounding skin.",
    image: "/skincare/skins1.png",
  },
  {
    id: "rf-microneedling",
    category: "COLLAGEN & RESURFACING",
    title: "RF Microneedling & Collagen Remodeling",
    description:
      "Gold-tipped micro-needles deliver controlled radiofrequency into the deep dermis to refine texture, shrink pores, and smooth scars.",
    image: "/skincare/skins2.png",
  },
  {
    id: "exosome-mesotherapy",
    category: "CELLULAR REPAIR",
    title: "Exosome & Peptide Barrier Renewal",
    description:
      "Targeted micro-infusion of bio-active peptides and exosomes to calm sensitivity, reinforce skin barrier lipids, and restore bounce.",
    image: "/skincare/skins4.png",
  },
  {
    id: "biorevitalization-peel",
    category: "RADIANCE & TEXTURE",
    title: "Luminous Peel & Enzymatic Glow",
    description:
      "Gentle clinical resurfacing that lifts dull surface cells, refines congested pores, and brightens uneven tone without heavy flaking.",
    image: "/skincare/skins5.png",
  },
  {
    id: "oxygen-cryo-soothe",
    category: "CALMING & HYDRATION",
    title: "Cryo-Oxygen Soothing & Dewy Finish",
    description:
      "Cooling cryo-calming therapy paired with hydrating actives to soothe surface warmth, lock in moisture, and leave skin calm and supple.",
    image: "/skincare/skins6.png",
  },
  {
    id: "under-eye-revitalizer",
    category: "EYE CONTOUR CARE",
    title: "Under-Eye Brightening & Hydration",
    description:
      "Targeted periorbital care designed to soften fine lines, ease dullness, and nourish delicate under-eye skin with gentle actives.",
    image: "/skincare/skins7.png",
  },
  {
    id: "sculpt-contour-facial",
    category: "LIFT & CONTOUR",
    title: "Sculpting Facial & Lymphatic Lift",
    description:
      "Precision facial sculpting and contour work to release tension, support micro-circulation, and refine cheek and jawline balance.",
    image: "/skincare/skins8.png",
  },
  {
    id: "derm-skin-analysis",
    category: "CLINICAL DIAGNOSTICS",
    title: "Dermoscopic Skin Mapping & Care Plan",
    description:
      "Magnified skin evaluation assessing pigment depth, pore congestion, hydration balance, and barrier health prior to treatment.",
    image: "/skincare/skins9.png",
  },
  {
    id: "barrier-lipid-therapy",
    category: "BARRIER RECOVERY",
    title: "Ceramide & Lipid Barrier Restore",
    description:
      "Replenishing infusion and topical care focused on rebuilding compromised barriers, easing tightness, and restoring comfort.",
    image: "/skincare/skins10.png",
  },
  {
    id: "led-phototherapy-glow",
    category: "LIGHT THERAPY",
    title: "LED Phototherapy & Cellular Calm",
    description:
      "Calibrated medical-grade LED light wavelengths to soothe surface reactivity, support collagen activity, and promote even clarity.",
    image: "/skincare/skins11.png",
  },
  {
    id: "brightening-renewal-facial",
    category: "RADIANCE & CLARITY",
    title: "Clinical Brightening & Renewal Protocol",
    description:
      "Multi-step brightening and texture-refining treatment crafted to boost clarity, smooth uneven tone, and leave skin refreshed.",
    image: "/skincare/skins12.png",
  },
];

export default function SkinRejuvenationTreatmentsSection() {
  return (
    <section
      id="sec-skin-treatments"
      aria-labelledby="skin-treatments-heading"
      className="w-full scroll-mt-24  bg-white py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top Center Heading */}
        <div className="mx-auto mb-6 max-w-2xl text-center">
          <h2
            id="skin-treatments-heading"
            className="text-2xl font-bold tracking-tight text-[#00583F] sm:text-3xl lg:text-[38px]"
          >
            Skin Rejuvenation <span className="text-[#D6B65C]">Treatments</span>
          </h2>
        </div>

        {/* Wide 4-Column Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKIN_TREATMENTS.map((treatment) => (
            <article
              key={treatment.id}
              className="flex flex-col justify-between overflow-hidden rounded-sm  border border-[#DFD3C3] bg-white transition-colors duration-150 hover:border-[#D6B65C]"
            >
              <div>
                {/* Slightly Taller Full-Width Image Box */}
                <div className="h-56 w-full overflow-hidden border-b border-[#E6DDD0] bg-[#F8F5EF] sm:h-64">
                  <img
                    src={treatment.image}
                    alt={treatment.title}
                    className="block h-full w-full select-none object-cover object-top"
                  />
                </div>

                {/* Compact Card Content */}
                <div className="p-3.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#00583F]">
                    {treatment.category}
                  </div>

                  <h3 className="mt-1 text-sm font-bold leading-snug text-[#00583F] sm:text-base">
                    {treatment.title}
                  </h3>

                  <p className="mt-1 text-xs leading-snug text-[#263C32]/85">
                    {treatment.description}
                  </p>
                </div>
              </div>

              {/* Book Now Button */}
              <div className="px-3.5 pb-3.5 pt-1">
                <Link
                  href="/contact-us"
                  className="inline-flex w-full items-center justify-center rounded-lg border border-[#D6B65C] bg-[#00583F] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#D6B65C] hover:text-[#182921]"
                >
                  Book Now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}