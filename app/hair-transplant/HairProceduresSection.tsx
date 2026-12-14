"use client";

import React from "react";

interface ProcedureItem {
  id: string;
  title: string;
  image: string;
}

const PROCEDURES: ProcedureItem[] = [
  {
    id: "sapphire-fue",
    title: "Sapphire FUE Hair Transplant",
     image: "/hairimage/hairimage13.png",
    
  },
  {
    id: "dhi-restoration",
    title: "Direct Hair Implantation (DHI)",
    image: "/hairimage/hairimage8.png",
   
  },
  {
    id: "gfc-therapy",
    title: "GFC Hair Regrowth Therapy",
     image: "/hairimage/hairimage9.png",
    
  },
  {
    id: "beard-mustache",
    title: "Beard & Mustache Reconstruction",
    image: "/hairimage/hairimage10.png",
    
  },
  {
    id: "eyebrow-restoration",
    title: "Eyebrow Restoration & Shaping",
    image: "/hairimage/hairimage11.png",
   
  },
  {
    id: "prp-hair-therapy",
    title: "PRP & GFC Hair Regrowth Therapy",
     image: "/hairimage/hairimage12.png",
   
  },
];

export default function HairProceduresSection() {
  return (
    <section
      id="procedures"
      aria-labelledby="procedures-heading"
      className="w-full scroll-mt-24 py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-8xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="mx-auto mb-6 max-w-2xl text-center">
          <h2
            id="procedures-heading"
            className="mt-1.5 text-3xl font-bold tracking-tight text-[#00583F] sm:text-4xl lg:text-[40px]"
          >
            Hair Restoration <span className="text-[#D6B65C]">Procedures</span>
          </h2>

          <p className="mt-1.5 text-xs leading-relaxed text-[#263C32]/85 sm:text-sm">
            Explore our restoration options, view procedure details, or book a
            consultation directly.
          </p>
        </div>

        {/* Clean Image Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROCEDURES.map((proc) => (
            <div
              key={proc.id}
              className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#E8DCD0] bg-[#F8F5EF]"
            >
              <img
                src={proc.image}
                alt={proc.title}
                className="block h-full w-full select-none object-cover object-top"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}