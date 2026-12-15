"use client";

import React from "react";

const GALLERY_CARDS = [
  {
    id: "card-16",
    title: "Consultation Suite & Diagnostic Setup",
    description:
      "Private consultation room equipped for calm one-on-one diagnostic discussions and visual planning.",
    image: "/expertconsultation/expert16.png",
  },
  {
    id: "card-17",
    title: "Facial Contour & Symmetry Planning",
    description:
      "Detailed facial proportion review to map balanced contour harmony before any procedure.",
    image: "/expertconsultation/expert17.png",
  },
  {
    id: "card-18",
    title: "3D Vector Proportion Assessment",
    description:
      "Precision structural alignment and vector mapping tailored to natural facial anatomy.",
    image: "/expertconsultation/expert18.png",
  },
  {
    id: "card-19",
    title: "Dermal & Barrier Evaluation",
    description:
      "Targeted skin texture, clarity, and barrier assessment for personalized aesthetic care.",
    image: "/expertconsultation/expert19.png",
  },
  {
    id: "card-20",
    title: "Smile Arc & Perioral Mapping",
    description:
      "Dynamic expression and smile-line evaluation for natural movement at rest and in motion.",
    image: "/expertconsultation/expert20.png",
  },
  {
    id: "card-21",
    title: "Personalized Care Roadmap",
    description:
      "Clear, step-by-step consultation plan aligned with individual goals and comfort.",
    image: "/expertconsultation/expert21.png",
  },
  {
    id: "card-22",
    title: "Specialist Advisory Review",
    description:
      "Focused clinical guidance answering every question transparently before treatment begins.",
    image: "/expertconsultation/expert22.png",
  },
  {
    id: "card-23",
    title: "Post-Visit Guidance & Follow-Up",
    description:
      "Structured recovery notes and follow-up support for steady, confident progress.",
    image: "/expertconsultation/expert23.png",
  },
];

export default function SpecialistTracksSection() {
  return (
    <section
      id="sec-tracks"
      aria-labelledby="specialist-tracks-heading"
      className="w-full bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top Heading & Paragraph */}
        <div className="mx-auto mb-6 max-w-2xl pt-2 text-center">
          <h2
            id="specialist-tracks-heading"
            className="text-2xl font-bold text-black sm:text-3xl lg:text-4xl"
          >
            Face &amp; <span className="text-[#D6B65C]">Retive</span>
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-black sm:text-sm">
            Explore how our consultation process combines facial proportion
            assessment, restorative planning, and clear guidance across every
            stage of your care journey.
          </p>
        </div>

        {/* 16 to 23 Image Cards With Higher Image Box */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_CARDS.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-sm shadow-xs transition hover:border-[#D6B65C]"
            >
              <div className="h-64 w-full overflow-hidden bg-[#F8F5EF] sm:h-72">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover object-top contrast-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-3.5">
               
                <h3 className="mt-0.5 text-sm font-bold text-[#00583F]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-black">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>

       
      </div>
    </section>
  );
}