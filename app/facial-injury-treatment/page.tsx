"use client";

import React, { useState } from "react";
import facialInjuryData from "@/app/data/facial-injury-treatment.json";

interface InjuryItem {
  title: string;
  description: string;
}

interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
}

interface BenefitItem {
  title: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface FacialInjuryPageData {
  hero: {
    title: string;
    showImage: boolean;
    referenceImage: string;
  };
  contentSection: {
    heading: string;
    subHeading: string;
    description: string;
    commonInjuriesHeading: string;
    commonInjuries: InjuryItem[];
    processHeading: string;
    processSteps: ProcessStepItem[];
    benefitsHeading: string;
    benefits: BenefitItem[];
  };
  faqSection: {
    heading: string;
    defaultOpenIndex: number;
    items: FaqItem[];
  };
  footerSection: {
    brandName: string;
    brandTagline: string;
    addressTitle: string;
    addressLines: string[];
    phoneTitle: string;
    phoneDisplay: string;
    phoneHref: string;
    hoursNote: string;
    emailTitle: string;
    emailDisplay: string;
    emailHref: string;
    copyrightText: string;
  };
}

const data = facialInjuryData as FacialInjuryPageData;

function Footer() {
  return (
    <footer className="w-full border-t border-[#E8DCD0] bg-[#00583F] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:py-12">
        <div>
          <h3 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold text-[#D6B65C]">
            {data.footerSection.brandName}
          </h3>
          <p className="mt-2.5 text-xs leading-relaxed text-white/85">
            {data.footerSection.brandTagline}
          </p>
        </div>

        <div>
          <h4 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#D6B65C]">
            {data.footerSection.addressTitle}
          </h4>
          <address className="mt-2.5 not-italic text-xs leading-relaxed text-white/85">
            {data.footerSection.addressLines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>

        <div>
          <h4 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#D6B65C]">
            {data.footerSection.phoneTitle}
          </h4>
          <a
            href={data.footerSection.phoneHref}
            className="mt-2.5 inline-block text-xs font-semibold text-white transition hover:text-[#D6B65C]"
          >
            {data.footerSection.phoneDisplay}
          </a>
          <p className="mt-1.5 text-[11px] text-white/75">
            {data.footerSection.hoursNote}
          </p>
        </div>

        <div>
          <h4 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#D6B65C]">
            {data.footerSection.emailTitle}
          </h4>
          <a
            href={data.footerSection.emailHref}
            className="mt-2.5 inline-block text-xs font-semibold text-white transition hover:text-[#D6B65C]"
          >
            {data.footerSection.emailDisplay}
          </a>
        </div>
      </div>

      <div className="border-t border-white/15 px-6 py-4 text-center text-[11px] text-white/75">
        {data.footerSection.copyrightText}
      </div>
    </footer>
  );
}

export default function FacialInjuryTreatmentPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(
    data.faqSection.defaultOpenIndex
  );

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-[#F8F5EF] text-[#263C32] font-[family-name:var(--font-jakarta),sans-serif]">
      {/* Top Title Strip (No Image) */}
      <section className="w-full border-b border-[#E8DCD0] bg-[#E8DCD0]/70 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <span className="inline-block h-[3px] w-14 bg-[#D6B65C]" />
          <h1 className="mt-3 inline-block bg-[#D6B65C]/45 px-2.5 py-1 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold leading-tight text-[#263C32] sm:text-4xl lg:text-[46px]">
            {data.hero.title}
          </h1>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-5xl space-y-8 px-6 sm:px-8">
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold text-[#263C32] sm:text-3xl lg:text-[36px]">
              {data.contentSection.heading}
            </h2>
          </div>

          <div className="space-y-3">
            <h3 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#00583F] sm:text-2xl">
              {data.contentSection.subHeading}
            </h3>
            <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
              {data.contentSection.description}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#00583F] sm:text-2xl">
              {data.contentSection.commonInjuriesHeading}
            </h3>
            <ul className="list-disc space-y-2.5 pl-6 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
              {data.contentSection.commonInjuries.map((item) => (
                <li key={item.title}>
                  <span className="font-bold text-[#00583F]">{item.title}:</span>{" "}
                  <span>{item.description}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#00583F] sm:text-2xl">
              {data.contentSection.processHeading}
            </h3>
            <ol className="space-y-2.5 pl-2 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
              {data.contentSection.processSteps.map((step) => (
                <li key={step.title} className="flex items-start gap-2">
                  <span className="font-semibold text-[#263C32]">
                    {step.number}
                  </span>
                  <div>
                    <span className="font-bold text-[#00583F]">
                      {step.title}:
                    </span>{" "}
                    <span>{step.description}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-3">
            <h3 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#00583F] sm:text-2xl">
              {data.contentSection.benefitsHeading}
            </h3>
            <ul className="list-disc space-y-2.5 pl-6 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
              {data.contentSection.benefits.map((benefit) => (
                <li key={benefit.title}>
                  <span className="font-bold text-[#00583F]">
                    {benefit.title}:
                  </span>{" "}
                  <span>{benefit.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section
        aria-labelledby="facial-injury-faq-heading"
        className="w-full border-t border-[#E8DCD0] bg-white py-10 sm:py-14"
      >
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="rounded-2xl border border-[#E8DCD0] bg-[#D6B65C]/25 p-6 sm:p-8">
            <h2
              id="facial-injury-faq-heading"
              className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold text-[#263C32] sm:text-3xl"
            >
              {data.faqSection.heading}
            </h2>

            <div className="mt-6 space-y-3">
              {data.faqSection.items.map((faq, index) => {
                const isOpen = openFaqIndex === index;

                return (
                  <div
                    key={faq.question}
                    className="rounded-lg border border-[#D6B65C]/45 bg-[#F8F5EF]"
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
                        className="text-lg font-bold leading-none text-[#263C32] select-none"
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
        </div>
      </section>

      <Footer />
    </main>
  );
}
