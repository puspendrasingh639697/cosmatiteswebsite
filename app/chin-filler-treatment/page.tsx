"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import chinFillerData from "@/app/data/chin-filler-treatment.json";

interface ComparisonCardItem {
  title: string;
  description: string;
  bestForLabel: string;
  bestFor: string[];
}

interface ProcedureStepItem {
  step: string;
  description: string;
}

interface ClinicHighlightItem {
  title: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface ChinFillerPageData {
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
  introSection: {
    heading: string;
    paragraphs: string[];
  };
  introductionSection: {
    heading: string;
    paragraphs: string[];
    highlights: string[];
    closing: string;
  };
  whyChinFillerSection: {
    heading: string;
    lead: string;
    intro: string;
    bullets: string[];
    closing: string;
  };
  benefitsSection: {
    heading: string;
    lead: string;
    subHeading: string;
    bullets: string[];
    closing: string;
  };
  comparisonSection: {
    heading: string;
    intro: string;
    cards: ComparisonCardItem[];
    closing: string;
  };
  procedureSection: {
    heading: string;
    intro: string;
    steps: ProcedureStepItem[];
    closingLines: string[];
  };
  resultsSection: {
    heading: string;
    intro: string;
    bullets: string[];
    paragraphs: string[];
  };
  sideEffectsSection: {
    heading: string;
    intro: string;
    commonLabel: string;
    commonItems: string[];
    commonNote: string;
    safetyNote: string;
  };
  whyChooseClinicSection: {
    heading: string;
    intro: string;
    items: ClinicHighlightItem[];
    closing: string;
  };
  aftercareSection: {
    heading: string;
    lead: string;
    windowLabel: string;
    bullets: string[];
    closingLines: string[];
  };
  appointmentSidebar: {
    formTitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    messagePlaceholder: string;
    submitLabel: string;
    successMessage: string;
    clinicLabel: string;
    clinicAddress: string;
    clinicHours: string;
    mapTitle: string;
    mapEmbedUrl: string;
    directionsUrl: string;
  };
  faqSection: {
    heading: string;
    image: string;
    imageAlt: string;
    defaultOpenIndex: number;
    items: FaqItem[];
  };
  consultationCtaSection: {
    heading: string;
    paragraphs: string[];
    ctaText: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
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

const data = chinFillerData as ChinFillerPageData;

export default function ChinFillerTreatmentPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(
    data.faqSection.defaultOpenIndex
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || mobile.trim().length < 10) return;
    setSubmitted(true);
  };

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-[#F8F5EF] text-[#263C32] font-[family-name:var(--font-jakarta),sans-serif]">
      {/* Full-Bleed Overlay Banner (/gallery/chin-filler.png) */}
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] sm:min-h-[430px] lg:min-h-[470px]">
        <img
          src={data.hero.image}
          alt={data.hero.imageAlt}
          className="absolute inset-0 block h-full w-full select-none object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#00583F]/90 via-[#263C32]/75 to-[#263C32]/35"
        />

        <div className="relative z-10 w-full px-6 py-10 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6B65C]">
                {data.hero.eyebrow}
              </p>
            </div>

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

      {/* Main Content + Appointment Form & Map Sidebar */}
      <section
        id="chin-filler-overview"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-14"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Comprehensive Content Column */}
          <div className="space-y-10 lg:col-span-7">
            {/* 1. Intro Heading & Copy */}
            <article className="space-y-3.5">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl lg:text-[34px]">
                {data.introSection.heading}
              </h2>

              <div className="space-y-3.5 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.introSection.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </article>

            {/* 2. Introduction to Chin Filler Treatment */}
            <article className="space-y-3.5 border-t border-[#E8DCD0] pt-8">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.introductionSection.heading}
              </h2>

              <div className="space-y-3 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.introductionSection.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {data.introductionSection.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-lg border border-[#E8DCD0] bg-[#F8F5EF] px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B65C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="pt-1 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.introductionSection.closing}
              </p>
            </article>

            {/* 3. Why Choose Chin Filler? */}
            <article className="space-y-3.5 border-t border-[#E8DCD0] pt-8">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.whyChinFillerSection.heading}
              </h2>

              <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.whyChinFillerSection.lead}
              </p>

              <p className="text-xs font-semibold text-[#00583F] sm:text-sm">
                {data.whyChinFillerSection.intro}
              </p>

              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {data.whyChinFillerSection.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-center gap-2.5 rounded-lg border border-[#E8DCD0] bg-[#F8F5EF] px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00583F]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <p className="pt-1 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.whyChinFillerSection.closing}
              </p>
            </article>

            {/* 4. Benefits of Chin Filler */}
            <article className="space-y-3.5 border-t border-[#E8DCD0] pt-8">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.benefitsSection.heading}
              </h2>

              <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.benefitsSection.lead}
              </p>

              <h3 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#00583F]">
                {data.benefitsSection.subHeading}
              </h3>

              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {data.benefitsSection.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-center gap-2.5 rounded-lg border border-[#E8DCD0] bg-[#F8F5EF] px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B65C]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <p className="pt-1 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.benefitsSection.closing}
              </p>
            </article>

            {/* 5. Jaw Chin Filler vs Chin Filler */}
            <article className="space-y-4 border-t border-[#E8DCD0] pt-8">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.comparisonSection.heading}
              </h2>

              <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.comparisonSection.intro}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {data.comparisonSection.cards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl border border-[#E8DCD0] bg-[#F8F5EF]/75 p-5 transition hover:border-[#D6B65C]"
                  >
                    <h3 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#00583F]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-[1.75] text-[#263C32] sm:text-sm">
                      {card.description}
                    </p>
                    <p className="mt-3 text-xs font-bold text-[#00583F]">
                      {card.bestForLabel}
                    </p>
                    <ul className="mt-1.5 space-y-1.5 text-xs text-[#263C32]">
                      {card.bestFor.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B65C]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <p className="rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-[#263C32] sm:text-sm">
                {data.comparisonSection.closing}
              </p>
            </article>

            {/* 6. Procedure Step-by-Step */}
            <article className="space-y-4 border-t border-[#E8DCD0] pt-8">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.procedureSection.heading}
              </h2>

              <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.procedureSection.intro}
              </p>

              <div className="space-y-3">
                {data.procedureSection.steps.map((st) => (
                  <div
                    key={st.step}
                    className="rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] p-4 transition hover:border-[#D6B65C]"
                  >
                    <h3 className="font-[family-name:var(--font-cormorant),serif] text-lg font-bold text-[#00583F]">
                      {st.step}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#263C32]/90 sm:text-[13px]">
                      {st.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 pt-1 text-xs font-semibold text-[#00583F] sm:text-sm">
                {data.procedureSection.closingLines.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </article>

            {/* 7. Before and After */}
            <article className="space-y-3.5 border-t border-[#E8DCD0] pt-8">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.resultsSection.heading}
              </h2>

              <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.resultsSection.intro}
              </p>

              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {data.resultsSection.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-center gap-2.5 rounded-lg border border-[#E8DCD0] bg-[#F8F5EF] px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B65C]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 pt-1 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.resultsSection.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </article>

            {/* 8. Side Effects & Safety */}
            <article className="space-y-3.5 border-t border-[#E8DCD0] pt-8">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.sideEffectsSection.heading}
              </h2>

              <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.sideEffectsSection.intro}
              </p>

              <p className="text-xs font-semibold text-[#00583F] sm:text-sm">
                {data.sideEffectsSection.commonLabel}
              </p>

              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {data.sideEffectsSection.commonItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-lg border border-[#E8DCD0] bg-[#F8F5EF] px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00583F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.sideEffectsSection.commonNote}
              </p>

              <p className="rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs leading-[1.75] text-[#263C32] sm:text-sm">
                {data.sideEffectsSection.safetyNote}
              </p>
            </article>

            {/* 9. Why Choose Dr. Ritesh Aesthetics Clinic in Noida? */}
            <article className="space-y-4 border-t border-[#E8DCD0] pt-8">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.whyChooseClinicSection.heading}
              </h2>

              <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.whyChooseClinicSection.intro}
              </p>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {data.whyChooseClinicSection.items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] p-4 transition hover:border-[#D6B65C]"
                  >
                    <h3 className="font-[family-name:var(--font-cormorant),serif] text-lg font-bold text-[#00583F]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#263C32]/90">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="pt-1 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.whyChooseClinicSection.closing}
              </p>
            </article>

            {/* 10. Aftercare Tips */}
            <article className="space-y-3.5 border-t border-[#E8DCD0] pt-8">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.aftercareSection.heading}
              </h2>

              <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.aftercareSection.lead}
              </p>

              <p className="text-xs font-semibold text-[#00583F] sm:text-sm">
                {data.aftercareSection.windowLabel}
              </p>

              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {data.aftercareSection.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-center gap-2.5 rounded-lg border border-[#E8DCD0] bg-[#F8F5EF] px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B65C]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-1.5 pt-1 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.aftercareSection.closingLines.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </article>
          </div>

          {/* Right Sticky Sidebar: Appointment Form + Sector 75 Noida Map */}
          <aside
            id="schedule-appointment"
            className="scroll-mt-24 space-y-6 lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#D6B65C]/60 bg-[#F8F5EF] p-6 shadow-sm sm:p-7">
              <h2 className="text-center font-[family-name:var(--font-cormorant),serif] text-2xl font-bold text-[#00583F] sm:text-[28px]">
                {data.appointmentSidebar.formTitle}
              </h2>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    aria-label={data.appointmentSidebar.namePlaceholder}
                    placeholder={data.appointmentSidebar.namePlaceholder}
                    value={name}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    required
                    aria-label={data.appointmentSidebar.emailPlaceholder}
                    placeholder={data.appointmentSidebar.emailPlaceholder}
                    value={email}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      setEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    aria-label={data.appointmentSidebar.phonePlaceholder}
                    placeholder={data.appointmentSidebar.phonePlaceholder}
                    value={mobile}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      const digitsOnly = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
                      setMobile(digitsOnly);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>

                <div>
                  <textarea
                    rows={4}
                    aria-label={data.appointmentSidebar.messagePlaceholder}
                    placeholder={data.appointmentSidebar.messagePlaceholder}
                    value={message}
                    onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                      setMessage(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full resize-none rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-lg border border-[#D6B65C] bg-[#00583F] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
                >
                  {data.appointmentSidebar.submitLabel}
                </button>

                {submitted && (
                  <p className="rounded-lg border border-[#00583F]/25 bg-white px-3.5 py-2.5 text-center text-xs font-semibold text-[#00583F]">
                    {data.appointmentSidebar.successMessage}
                  </p>
                )}
              </form>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E8DCD0] bg-[#F8F5EF] shadow-xs">
              <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#00583F]">
                  {data.appointmentSidebar.clinicLabel}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#00583F]">
                  {data.appointmentSidebar.clinicAddress}
                </h3>
                <p className="mt-1 text-xs text-[#263C32]/85">
                  {data.appointmentSidebar.clinicHours}
                </p>
              </div>

              <div className="h-60 w-full border-y border-[#E8DCD0] bg-white">
                <iframe
                  title={data.appointmentSidebar.mapTitle}
                  src={data.appointmentSidebar.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>

              <div className="p-4 text-center">
                <a
                  href={data.appointmentSidebar.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00583F] transition hover:text-[#D6B65C]"
                >
                  <span>Open in Google Maps</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Frequently Asked Questions Section (/image/chin1.webp) */}
      <section
        aria-labelledby="chin-filler-faq-heading"
        className="w-full border-t border-[#E8DCD0] bg-[#F8F5EF] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
                Patient Guidance
              </p>
            </div>

            <h2
              id="chin-filler-faq-heading"
              className="mt-2 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold text-[#00583F] sm:text-4xl"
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

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#E8DCD0] bg-white p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F8F5EF]">
                <img
                  src={data.faqSection.image}
                  alt={data.faqSection.imageAlt}
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Book Your Chin Filler Consultation Today CTA Section (/image/chin2.webp) */}
      <section className="w-full border-t border-[#E8DCD0] bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E8DCD0] bg-[#F8F5EF] shadow-xs">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={data.consultationCtaSection.image}
                  alt={data.consultationCtaSection.imageAlt}
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl lg:text-[36px]">
              {data.consultationCtaSection.heading}
            </h2>

            <div className="space-y-3 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
              {data.consultationCtaSection.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-2">
              <a
                href={data.consultationCtaSection.ctaHref}
                className="inline-flex items-center gap-2.5 rounded-md border border-[#D6B65C] bg-[#00583F] px-6 py-3 text-xs font-bold tracking-wider text-white transition hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
              >
                <span>{data.consultationCtaSection.ctaText}</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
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
    </main>
  );
}