"use client";

import React, { useState } from "react";
import lipTreatmentData from "@/app/data/lip-enhancement-treatment.json";
import GetInTouchSection from "../about/GetInTouchSection";
import Footer from "../components/Footer";

interface GuideSection {
  id: number;
  heading: string;
  lines: string[];
}

interface FaqItem {
  question: string;
  answer: string;
}

interface LipEnhancementPageData {
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    primaryCtaText: string;
    primaryCtaHref: string;
    secondaryCtaText: string;
    secondaryCtaHref: string;
    image: string;
    imageAlt: string;
  };
  sections: GuideSection[];
  faqSection?: {
    heading: string;
    defaultOpenIndex: number;
    items: FaqItem[];
  };
}

const data = lipTreatmentData as LipEnhancementPageData;

export default function LipEnhancementTreatmentPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(
    data.faqSection?.defaultOpenIndex ?? 0
  );

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-[#F8F5EF] text-[#263C32] font-[family-name:var(--font-jakarta),sans-serif]">
      {/* Hero Banner (top same) */}
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] sm:min-h-[430px] lg:min-h-[570px]">
        <img
          src={data.hero.image}
          alt={data.hero.imageAlt}
          className="absolute inset-0 block h-full w-full select-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#00583F]/60 via-[#263C32]/75 to-[#263C32]/35"
        />
        <div className="relative z-10 w-full px-6 py-10 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            <h1 className="mt-2.5 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[44px]">
              {data.hero.titlePrefix}{" "}
              <span className="text-[#D6B65C]">{data.hero.titleHighlight}</span>
            </h1>

            <p className="mt-3 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm">
              {data.hero.subtitle}
            </p>

          

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={data.hero.primaryCtaHref}
                className="inline-flex items-center rounded-md border border-[#D6B65C] bg-[#D6B65C] px-5 py-2.5 text-xs font-bold text-[#263C32] transition hover:bg-[#00583F] hover:text-white sm:text-sm"
              >
                {data.hero.primaryCtaText}
              </a>
              <a
                href={data.hero.secondaryCtaHref}
                className="inline-flex items-center rounded-md border border-white/70 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-2xs transition hover:border-[#D6B65C] hover:bg-[#00583F]/80 sm:text-sm"
              >
                {data.hero.secondaryCtaText}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: 13 Sections */}
      <section
        id="lip-overview"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="space-y-10">
            {data.sections.map((section) => (
              <article
                key={section.id}
                className="space-y-3  pb-4 last:border-b-0"
              >
                <h2 className=" text-2xl font-bold  text-[#00583F] sm:text-3xl">
                   {section.heading}
                </h2>
                <div className="space-y-2 text-6x1 text-black sm:text-sm">
                  {section.lines.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* FAQ (optional — only renders if present in JSON) */}
      {data.faqSection && (
        <section
          aria-labelledby="lip-faq-heading"
          className="w-full  bg-white py-12 sm:py-16"
        >
          <div className="mx-auto max-w-5xl px-6 sm:px-8">
            <h2
              id="lip-faq-heading"
              className="font-[family-name:var(--font-cormorant),serif] text-3xl font-bold text-[#00583F] sm:text-4xl"
            >
              {data.faqSection.heading}
            </h2>
            <div className="mt-6 space-y-3">
              {data.faqSection.items.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-sm border transition-colors ${
                      isOpen
                        ? "border-[#D6B65C] bg-white shadow-2xs"
                        : "border-[#E8DCD0] bg-white/80 hover:border-[#D6B65C]/70"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleFaq(index)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-xs font-bold text-[#00583F] sm:text-sm">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-lg font-bold leading-none text-[#00583F] select-none"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E8DCD0] px-5 pt-3 pb-4">
                        <p className="text-xs leading-[1.75] text-[#263C32] sm:text-sm">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        
      )}
            {/* Lip Treatment Section — Heading + Paragraphs Left, Clean Image Right */}
      <section className="w-full  bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          {/* Top Heading */}
          <div className="mb-8 text-center">
          

            <h2 className="mt-2 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold text-[#00583F] sm:text-4xl">
              Best Lip Treatment — La Medix Clinic
            </h2>
          </div>

          {/* Left Paragraphs + Right Image */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Paragraphs */}
            <div className="space-y-4 lg:col-span-6">
              <p className="text-sm leading-[1.8] text-[#263C32]">
                Lip Enhancement Treatment in  Delhi  refers to cosmetic procedures designed to improve the shape, volume, symmetry, and definition of the lips. Most commonly, this involves a lip filler treatment using hyaluronic acid-based fillers.
              </p>

              <p className="text-sm leading-[1.8] text-[#263C32]">
                Hyaluronic acid is naturally present in the body. It attracts water and creates softness and hydration. When placed carefully into the lips, it enhances volume while maintaining flexibility and movement.
              </p>

              <p className="text-sm leading-[1.8] text-[#263C32]">
                In simple terms, lip enhancement is not about making lips bigger. It’s about improving proportion and balance. A well-done lip enhancement treatment in  Delhi  should look natural and complement your facial features, not overpower them.
              </p>

              <p className="text-sm leading-[1.8] text-[#263C32]">
                Here’s the thing. Lips frame your smile. They influence how youthful and balanced your face appears. When done right, enhancement is subtle. People won’t ask what you had done. They’ll simply say you look refreshed.
              </p>

              <p className="text-sm leading-[1.8] text-[#263C32]">
                If you’re considering Lip Enhancement Treatment in  Delhi , this guide will walk you through everything you need to know from someone who works with faces every day. At La Medix Clinic, we combine expert assessment with safe, US FDA-approved fillers for natural-looking results with minimal downtime.
              </p>
            </div>

            {/* Right: Image — clean, no frame */}
            <div className="lg:col-span-6">
              <img
                src="/lip/lipbaner1.jpg"
                alt="Lip Enhancement Treatment at La Medix Clinic"
                className="block h-auto w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

    <GetInTouchSection />
    <Footer/>
    </main>
  );
}