import Link from "next/link";



export default function AdvancedSkinSection() {
  return (
    <section
      id="advanced-skin-section"
      aria-label="Advanced Skin Solutions"
      className="w-full border-t border-[#E8DCD0] -mt-10 bg-[#F8F5EF] pt-0 pb-0 font-[family-name:var(--font-jakarta),sans-serif]"
    >
      {/* 1. Top Full-Width Banner with Content Overlaid on Left */}
      <div className="relative w-full overflow-hidden  bg-[#F8F5EF]">
        <img
          src="/image/advancedskin.png"
          alt="Advanced Skin Solutions at La Medix for Radiant Complexion"
          className="block h-[360px] w-full select-none object-cover object-[80%_20%] brightness-105 contrast-105 sm:h-[410px] lg:h-[440px]"
        />

        {/* Soft Left Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8F5EF] via-[#F8F5EF]/85 to-transparent sm:from-[#F8F5EF]/95 sm:via-[#F8F5EF]/55 sm:to-transparent"
        />

        {/* Overlaid Left Content Directly on Banner */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="max-w-[340px] space-y-3 sm:max-w-[420px] sm:space-y-4 lg:max-w-[470px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
                La Medix • Delhi 
              </p>

              <h2 className="font-[family-name:var(--font-cormorant),serif] text-3xl font-semibold leading-[1.15] text-[#00583F] sm:text-4xl lg:text-[42px]">
                Advanced Skin Solutions for Radiant{" "}
                <span className="text-[#D6B65C]">Complexion</span>
              </h2>

              <p className="text-xs leading-[1.75] text-[#263C32] sm:text-sm md:text-[15px]">
                At La Medix, our skin treatments are designed to help your skin
                look healthy, refreshed, and luminous. We address common concerns
                such as uneven skin tone, dullness, and texture irregularities
                with personalized care and modern dermatological techniques.
              </p>
            </div>
          </div>
        </div>
      </div>

     
    </section>
  );
}