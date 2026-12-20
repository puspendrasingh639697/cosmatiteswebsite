import React from "react";
import Image from "next/image";
import Link from "next/link";

const SPECIALITIES = [
  {
    title: "Expert Consultation",
    image: "/skincare/expert.png",
    alt: "Expert aesthetic consultation at La Medix",
    href: "/contact-us",
  },
  {
    title: "Hair Transplant",
    image: "/skincare/hairtransplant.png",
    alt: "Hair Transplant procedure at La Medix",
    href: "/hair-transplant",
  },
  {
    title: "Dimple Creation",
    image: "/skincare/dimpleeation.png",
    alt: "Dimple Creation aesthetic treatment at La Medix",
    href: "/dimple-creation",
  },
  {
    title: "Skin Care",
    image: "/skincare/skins8.png",
    alt: "Skin Care facial treatment at La Medix",
    href: "/skin-care",
  },
];

export default function OurSpecialitiesSection() {
  return (
    <section
      id="sec-specialities"
      aria-labelledby="specialities-heading"
      className="w-full py-12 sm:py-16"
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
            className="text-center text-2xl font-bold tracking-tight text-[#143628] sm:text-3xl"
          >
            Our Specialities
          </h2>
          <span
            aria-hidden="true"
            className="h-[1px] w-12 bg-[#C8A96E] sm:w-28"
          />
        </div>

        {/* 4 Interactive Speciality Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALITIES.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group block overflow-hidden rounded-sm  bg-[#00583F] shadow-xs transition-all duration-200 hover:-translate-y-1  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B65C] active:scale-[0.98]"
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

              <div className="bg-[#00583F] px-2 py-2 text-center transition-colors duration-200 group-hover:bg-[#004632]">
                <h3 className="font-sans text-sm font-semibold text-white sm:text-base">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}