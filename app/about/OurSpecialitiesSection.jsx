import React from "react";
import Image from "next/image";

const SPECIALITIES = [
  {
    title: "Hair Transplant",
    image: "/aboutimageall/aboutimage2.png",
    alt: "Hair Transplant procedure at Cosmatites",
  },
  {
    title: "Dimple Creation",
    image: "/aboutimageall/aboutimage3.png",
    alt: "Dimple Creation aesthetic treatment",
  },
  {
    title: "Skin Care",
    image: "/aboutimageall/aboutimage4.png",
    alt: "Skin Care facial treatment",
  },
  {
    title: "Expert Consultation",
    image: "/aboutimageall/aboutimage5.png",
    alt: "Expert aesthetic consultation",
  },
];

export default function OurSpecialitiesSection() {
  return (
    <section
      id="sec-specialities"
      aria-labelledby="specialities-heading"
      className="w-full bg-[#F8F3EA] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        {/* Centered Decorative Divider Heading */}
        <div className="mb-10 flex items-center justify-center gap-4">
          <span
            aria-hidden="true"
            className="h-[1px] w-12 bg-[#C8A96E] sm:w-28"
          />
          <h2
            id="specialities-heading"
            className="text-center  text-2xl font-bold tracking-tight text-[#143628] sm:text-3xl"
          >
            Our Specialities
          </h2>
          <span
            aria-hidden="true"
            className="h-[1px] w-12 bg-[#C8A96E] sm:w-28"
          />
        </div>

        {/* 4 Speciality Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALITIES.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-sm bg-[#00583F] shadow-xs transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative h-56 w-full overflow-hidden bg-[#EAE2D3]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="px-4 py-4 text-center">
                <h3 className="font-sans text-sm font-semibold text-white sm:text-base">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}