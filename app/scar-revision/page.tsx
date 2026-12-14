"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import scarRevisionData from "@/app/data/scar-revision.json";

interface ScarTypeItem {
  title: string;
  description: string;
}

interface ApproachSubOptionItem {
  title: string;
  description: string;
}

interface ApproachStepItem {
  number: string;
  title: string;
  description: string;
  subOptions?: ApproachSubOptionItem[];
}

interface BenefitItem {
  title: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface ScarRevisionPageData {
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    primaryCtaText: string;
    primaryCtaHref: string;
    secondaryCtaText: string;
    secondaryCtaHref: string;
    showImage: boolean;
  };
  overviewSection: {
    heading: string;
    subHeading: string;
    description: string;
    whatIsHeading: string;
    whatIsDescription: string;
    typesHeading: string;
    scarTypes: ScarTypeItem[];
    approachHeading: string;
    approachSteps: ApproachStepItem[];
  };
  recoveryAndBenefitsSection: {
    image: string;
    imageAlt: string;
    recoveryHeading: string;
    recoveryDescription: string;
    recoveryBullets: string[];
    ctaText: string;
    ctaHref: string;
    benefitsHeading: string;
    benefits: BenefitItem[];
    closingStatement: string;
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

const data = scarRevisionData as ScarRevisionPageData;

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

export default function ScarRevisionPage() {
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
      {/* Top Banner Strip */}
      <section className="relative flex min-h-[260px] w-full items-center overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] sm:min-h-[300px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#00583F]/95 via-[#263C32]/90 to-[#263C32]"
        />

        <div className="relative z-10 w-full px-6 py-10 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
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

            <p className="mt-3 max-w-2xl text-xs leading-relaxed text-white/90 sm:text-sm">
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
        id="scar-revision-overview"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-14"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="space-y-10 lg:col-span-7">
            {/* Overview, What Is Scar Revision, Types & Our Approach */}
            <article className="space-y-6">
              <h2 className="text-center font-[family-name:var(--font-cormorant),serif] text-2xl font-bold leading-snug text-[#263C32] sm:text-3xl lg:text-[34px]">
                {data.overviewSection.heading}
              </h2>

              <div className="space-y-2.5">
                <h3 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#00583F]">
                  {data.overviewSection.subHeading}
                </h3>
                <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                  {data.overviewSection.description}
                </p>
              </div>

              <div className="space-y-2.5 border-t border-[#E8DCD0] pt-6">
                <h3 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#00583F]">
                  {data.overviewSection.whatIsHeading}
                </h3>
                <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                  {data.overviewSection.whatIsDescription}
                </p>
              </div>

              <div className="space-y-3 border-t border-[#E8DCD0] pt-6">
                <h3 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#00583F]">
                  {data.overviewSection.typesHeading}
                </h3>

                <ul className="list-disc space-y-2.5 pl-6 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                  {data.overviewSection.scarTypes.map((scar) => (
                    <li key={scar.title}>
                      <span className="font-bold text-[#00583F]">
                        {scar.title}:
                      </span>{" "}
                      <span>{scar.description}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 border-t border-[#E8DCD0] pt-6">
                <h3 className="font-[family-name:var(--font-cormorant),serif] text-xl font-bold text-[#00583F] sm:text-2xl">
                  {data.overviewSection.approachHeading}
                </h3>

                <div className="space-y-4">
                  {data.overviewSection.approachSteps.map((step) => (
                    <div key={step.title} className="space-y-2">
                      <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                        <span className="font-bold text-[#00583F]">
                          {step.number} {step.title}:
                        </span>{" "}
                        <span>{step.description}</span>
                      </p>

                      {step.subOptions && step.subOptions.length > 0 && (
                        <ul className="list-disc space-y-2 pl-8 text-xs leading-[1.75] text-[#263C32] sm:text-sm">
                          {step.subOptions.map((option) => (
                            <li key={option.title}>
                              <span className="font-bold text-[#00583F]">
                                {option.title}:
                              </span>{" "}
                              <span>{option.description}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* Image + Recovery and Aftercare (/lip/ppp.webp) */}
            <article className="grid grid-cols-1 items-center gap-6 border-t border-[#E8DCD0] pt-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#E8DCD0] bg-[#F8F5EF] p-2 shadow-xs">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                    <img
                      src={data.recoveryAndBenefitsSection.image}
                      alt={data.recoveryAndBenefitsSection.imageAlt}
                      className="block h-full w-full select-none object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 md:col-span-7">
                <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold text-[#00583F] sm:text-3xl">
                  {data.recoveryAndBenefitsSection.recoveryHeading}
                </h2>
                <p className="text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                  {data.recoveryAndBenefitsSection.recoveryDescription}
                </p>

                <ul className="list-disc space-y-2 pl-5 text-xs leading-[1.75] text-[#263C32] sm:text-sm">
                  {data.recoveryAndBenefitsSection.recoveryBullets.map(
                    (bullet) => (
                      <li key={bullet}>{bullet}</li>
                    )
                  )}
                </ul>

                <div className="pt-1">
                  <a
                    href={data.recoveryAndBenefitsSection.ctaHref}
                    className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#00583F] px-5 py-2.5 text-xs font-bold tracking-wider text-white transition hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
                  >
                    <span>{data.recoveryAndBenefitsSection.ctaText}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </article>

            {/* Benefits of Scar Revision */}
            <article className="space-y-3 border-t border-[#E8DCD0] pt-8">
              <h2 className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold text-[#00583F] sm:text-3xl">
                {data.recoveryAndBenefitsSection.benefitsHeading}
              </h2>

              <ul className="list-disc space-y-2.5 pl-6 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.recoveryAndBenefitsSection.benefits.map((benefit) => (
                  <li key={benefit.title}>
                    <span className="font-bold text-[#00583F]">
                      {benefit.title}:
                    </span>{" "}
                    <span>{benefit.description}</span>
                  </li>
                ))}
              </ul>

              <p className="pt-2 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
                {data.recoveryAndBenefitsSection.closingStatement}
              </p>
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

      {/* Frequently Asked Questions Section */}
      <section
        aria-labelledby="scar-revision-faq-heading"
        className="w-full border-t border-[#E8DCD0] bg-white py-10 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="rounded-2xl border border-[#E8DCD0] bg-[#D6B65C]/25 p-6 sm:p-8">
            <h2
              id="scar-revision-faq-heading"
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
