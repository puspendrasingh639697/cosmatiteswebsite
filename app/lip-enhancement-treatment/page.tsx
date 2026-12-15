"use client";

import React, { useState } from "react";
import lipTreatmentData from "@/app/data/lip-enhancement-treatment.json";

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
          className="w-full border-t border-[#E8DCD0] bg-[#F8F5EF] py-12 sm:py-16"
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
                    className={`rounded-xl border transition-colors ${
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

      {/* Footer */}
      <footer className="w-full border-t border-[#E8DCD0] bg-[#00583F] text-white">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold text-[#D6B65C]">
                La Medix Clinic
              </h3>
              <p className="mt-2 text-xs text-white/85">
                Evidence-based aesthetic care in Paschim Vihar, Delhi.
              </p>
            </div>
            <div>
              <h4 className="font-[family-name:var(--font-cormorant),serif] text-lg font-bold text-[#D6B65C]">
                Address
              </h4>
              <p className="mt-2 text-xs text-white/85">
                Meera Bagh, Paschim Vihar, Delhi-87
              </p>
            </div>
            <div>
              <h4 className="font-[family-name:var(--font-cormorant),serif] text-lg font-bold text-[#D6B65C]">
                Phone
              </h4>
              <a
                href="tel:+918862903624"
                className="mt-2 inline-block text-xs font-semibold text-white hover:text-[#D6B65C]"
              >
                +91 88629 03624
              </a>
            </div>
            <div>
              <h4 className="font-[family-name:var(--font-cormorant),serif] text-lg font-bold text-[#D6B65C]">
                Email
              </h4>
              <a
                href="mailto:lamedixclinic@gmail.com"
                className="mt-2 inline-block text-xs font-semibold text-white hover:text-[#D6B65C]"
              >
                lamedixclinic@gmail.com
              </a>
            </div>
          </div>
          <div className="mt-6 border-t border-white/15 pt-4 text-center text-[11px] text-white/75">
            © 2026 La Medix Clinic. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}