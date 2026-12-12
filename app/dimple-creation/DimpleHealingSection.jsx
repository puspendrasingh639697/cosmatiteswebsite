import React from "react";

const HEALING_STAGES = [
  {
    title: "Immediate Care",
    summary: "Mild fullness; cool compresses and soft foods.",
  },
  {
    title: "Early Settling",
    summary: "Swelling eases as internal tissues adapt.",
  },
  {
    title: "Softened Expression",
    summary: "Responds smoothly as facial movement settles.",
  },
  {
    title: "Natural Harmony",
    summary: "Appears when smiling and relaxes at rest.",
  },
];

export default function DimpleHealingSection() {
  return (
    <section
      id="placement-healing"
      aria-labelledby="healing-progression-heading"
      className="w-full scroll-mt-24 border-t border-b border-[#E8DCD0] bg-[#F8F5EF] py-8 font-[family-name:var(--font-jakarta),sans-serif] sm:py-10"
    >
      <div className="w-full px-6 sm:px-8">
        <div className="mb-5 flex items-center gap-2.5">
          <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
          <h2
            id="healing-progression-heading"
            className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold tracking-tight text-[#00583F] sm:text-3xl"
          >
            4-Stage Healing <span className="text-[#D6B65C]">Progression</span>
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HEALING_STAGES.map((stage) => (
            <div
              key={stage.title}
              className="rounded-xl border border-[#E8DCD0] bg-white p-4 shadow-2xs transition-colors duration-200 hover:border-[#D6B65C]"
            >
              <h3 className="font-[family-name:var(--font-cormorant),serif] text-lg font-bold text-[#00583F]">
                {stage.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#263C32]/85">
                {stage.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}