"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import lipPigmentationData from "@/app/data/lip-pigmentation-laser-treatment.json";
import GetInTouchSection from "../about/GetInTouchSection";
import Footer from "../components/Footer";

interface TreatmentTypeItem {
  number: string;
  title: string;
  description: string;
}

interface ProcessStepItem {
  step: string;
  description: string;
}

interface ResultStageItem {
  title: string;
  bullets: string[];
}

interface FaqItem {
  question: string;
  answer: string;
}

interface LipPigmentationPageData {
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
  whatIsSection: {
    heading: string;
    paragraphs: string[];
    whyDarkHeading: string;
    whyDarkIntro: string;
    whyDarkReasons: string[];
    distinctionIntro: string;
    consideredWhen: string[];
    distinctionOutro: string;
  };
  howItWorksSection: {
    heading: string;
    paragraphs: string[];
    mechanismIntro: string;
    mechanismSteps: string[];
    closingParagraphs: string[];
  };
  typesSection: {
    heading: string;
    intro: string;
    items: TreatmentTypeItem[];
    extraNotes: string[];
  };
  processSection: {
    heading: string;
    intro: string;
    steps: ProcessStepItem[];
    closing: string;
  };
  resultsSection: {
    heading: string;
    intro: string;
    stages: ResultStageItem[];
    closingParagraphs: string[];
  };
  costSection: {
    heading: string;
    intro: string;
    rangesIntro: string;
    ranges: string[];
    priceFactorsIntro: string;
    priceFactors: string[];
    closing: string;
  };
  whyChooseSection: {
    heading: string;
    intro: string;
    highlights: string[];
    closingParagraphs: string[];
  };
  aftercareSection: {
    heading: string;
    intro: string;
    guidelines: string[];
    closing: string;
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
  consultationCtaSection: {
    heading: string;
    paragraphs: string[];
    ctaText: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
  };
  faqSection: {
    heading: string;
    image: string;
    imageAlt: string;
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

const data = lipPigmentationData as LipPigmentationPageData;

export default function LipPigmentationLaserTreatmentPage() {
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
      {/* Full-Bleed Overlay Banner */}
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] sm:min-h-[430px] lg:min-h-[550px]">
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

      <section
        id="lip-pigmentation-overview"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-14"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Comprehensive Content Column */}
          <div className="space-y-10 lg:col-span-7">
            {/* 1. Intro */}
            <article className="space-y-3.5">
              <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl lg:text-[34px]">
                {data.introSection.heading}
              </h2>
              <div className="space-y-3.5 text-xs leading-[1.8] text-black sm:text-sm">
                {data.introSection.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </article>

            {/* 2. What is Lip Pigmentation */}
            <article className="space-y-4  pt-8">
              <h2 className=" text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.whatIsSection.heading}
              </h2>
              <div className="space-y-3 text-xs leading-[1.8] text-black sm:text-sm">
                {data.whatIsSection.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-2">
                <h3 className="text-xl font-bold text-[#00583F] sm:text-2xl">
                  {data.whatIsSection.whyDarkHeading}
                </h3>
                <p className="mt-2 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                  {data.whatIsSection.whyDarkIntro}
                </p>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-1">
                  {data.whatIsSection.whyDarkReasons.map((reason) => (
                    <li
                      key={reason}
                      className="flex items-center gap-2.5  px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                    >
                      
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-2 text-xs leading-[1.8] text-black sm:text-sm">
                <p>{data.whatIsSection.distinctionIntro}</p>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-1">
                  {data.whatIsSection.consideredWhen.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5  px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00583F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-1">{data.whatIsSection.distinctionOutro}</p>
              </div>
            </article>

            {/* 3. Laser Treatment */}
            <article className="space-y-3.5  pt-8">
              <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.howItWorksSection.heading}
              </h2>
              <div className="space-y-3 text-xs leading-[1.8] text-black sm:text-sm">
                {data.howItWorksSection.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <p className="pt-1 text-xs font-semibold text-[#00583F] sm:text-sm">
                {data.howItWorksSection.mechanismIntro}
              </p>
              <ul className="space-y-2">
                {data.howItWorksSection.mechanismSteps.map((step) => (
                  <li
                    key={step}
                    className="flex items-center gap-2.5  px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
              <div className="space-y-3 pt-1 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.howItWorksSection.closingParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </article>

            {/* 4. Types */}
            <article className="space-y-4  pt-2">
              <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.typesSection.heading}
              </h2>
              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                {data.typesSection.intro}
              </p>
              <div className="space-y-3.5">
                {data.typesSection.items.map((item) => (
                  <div
                    key={item.title}
                    className="p-2 transition hover:border-[#D6B65C]"
                  >
                    <div className="flex items-center gap-2">
                     
                      <h3 className="text-xl font-bold text-[#00583F]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs leading-[1.75] text-black sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="space-y-2.5 pt-1 text-xs leading-[1.8] text-black sm:text-sm">
                {data.typesSection.extraNotes.map((note, idx) => (
                  <p key={idx}>{note}</p>
                ))}
              </div>
            </article>

            {/* 5. Process */}
            <article className="space-y-4  pt-2">
              <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.processSection.heading}
              </h2>
              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                {data.processSection.intro}
              </p>
              <div className="space-y-3">
                {data.processSection.steps.map((st) => (
                  <div
                    key={st.step}
                    className="p-4 transition hover:border-[#D6B65C]"
                  >
                    <h3 className="text-lg font-bold text-[#00583F]">
                      {st.step}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-black sm:text-[13px]">
                      {st.description}
                    </p>
                  </div>
                ))}
              </div>
              <p className="p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
                {data.processSection.closing}
              </p>
            </article>

           

            {/* 7. Cost */}
            <article className="space-y-3.5  pt-2">
              <h2 className=" text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
                {data.costSection.heading}
              </h2>
              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                {data.costSection.intro}
              </p>
              <p className="text-xs font-semibold text-[#00583F] sm:text-sm">
                {data.costSection.rangesIntro}
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-1">
                {data.costSection.ranges.map((rng) => (
                  <li
                    key={rng}
                    className="flex items-center gap-2.5  px-3.5 py-2.5 text-xs font-semibold text-[#00583F] sm:text-sm"
                  >
                   
                    <span>{rng}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-1 text-xs font-semibold text-[#00583F] sm:text-sm">
                {data.costSection.priceFactorsIntro}
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {data.costSection.priceFactors.map((pf) => (
                  <li
                    key={pf}
                    className="flex items-center gap-2.5  px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                   
                    <span>{pf}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-1 text-xs leading-[1.8] text-black sm:text-sm">
                {data.costSection.closing}
              </p>
            </article>

       

          
          </div>

                    {/* Right Sidebar: Appointment Form (Normal Scroll — NOT Sticky) */}
          <aside
            id="schedule-appointment"
            className="scroll-mt-24 lg:col-span-5"
          >
            <div className="rounded-sm border border-[#D6B65C]/60 bg-[#F8F5EF] p-6 shadow-sm sm:p-7">
              <h2 className="text-center  text-2xl font-bold text-[#00583F] sm:text-[28px]">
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
          </aside>
        </div>
      </section>

      {/* Book a Consultation CTA Section */}
      <section className="w-full border-t border-[#E8DCD0] bg-[#D6B65C] py-12 sm:py-16">
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#E8DCD0] bg-[#F8F5EF] shadow-xs">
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

                <section
        aria-labelledby="lip-pigmentation-faq-heading"
        className="w-full py-12 sm:py-16 bg-white"
      >
        <div className="mx-auto max-w-4xl  px-6 sm:px-8">
         

          <h2
            id="lip-pigmentation-faq-heading"
            className="mt-2  text-3xl font-bold text-[#00583F] sm:text-4xl"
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

     <GetInTouchSection />
     <Footer/>
    </main>
  );
}