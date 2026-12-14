"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What skin and aesthetic treatments does La Medix Clinic offer?",
    answer:
      "La Medix Clinic offers a comprehensive range of skin, hair, and aesthetic care including HydraFacial, laser hair reduction, anti-aging treatments, Botox, dermal fillers, chemical peels, and personalized skin rejuvenation.",
  },
  {
    question: "How much do aesthetic treatments cost at La Medix Clinic?",
    answer:
      "Treatment charges depend on the procedure type, target area, and number of sessions required. At La Medix Clinic, we provide clear, transparent pricing after your initial skin evaluation.",
  },
  {
    question: "Are the treatments at La Medix Clinic safe for all skin types?",
    answer:
      "Yes, all procedures at La Medix Clinic are performed using US-FDA approved technology, sterile clinical protocols, and customized settings tailored to Indian skin types.",
  },
  {
    question: "How long does a HydraFacial session take at La Medix Clinic?",
    answer:
      "A standard HydraFacial session at La Medix Clinic takes around 30 to 45 minutes with zero downtime, allowing you to return to your daily routine immediately with refreshed, glowing skin.",
  },
  {
    question: "Is laser hair reduction permanent?",
    answer:
      "Laser hair reduction at La Medix Clinic provides long-term hair reduction across a recommended series of sessions, leaving skin noticeably smoother and even-toned.",
  },
  {
    question: "How soon can I see results from Botox or dermal fillers?",
    answer:
      "Dermal filler results are visible right after the session, while Botox gradually softens fine lines over 5 to 10 days for a natural, well-rested appearance.",
  },
  {
    question: "Are these aesthetic procedures painful?",
    answer:
      "Most treatments at La Medix Clinic are gentle and comfortable. Whenever needed, topical numbing cream and cooling techniques are used to ensure a smooth experience.",
  },
  {
    question: "Why should I choose La Medix Clinic for my skin and hair care?",
    answer:
      "La Medix Clinic combines experienced aesthetic specialists, modern equipment, strict hygiene standards, and personalized care plans focused on safe, natural-looking results.",
  },
  {
    question: "How can I book a consultation at La Medix Clinic?",
    answer:
      "You can book an appointment directly through our website or message La Medix Clinic on WhatsApp to schedule your personalized skin and aesthetic consultation.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq-section"
      aria-labelledby="faq-section-heading"
      className="w-full scroll-mt-20 bg-white px-4 pt-6 pb-12 sm:px-8 sm:pt-8 sm:pb-16 lg:px-12"
    >
      <div className="mx-auto max-w-4xl">
        {/* Top Heading */}
        <div className="mb-6 text-center sm:mb-8">
         
          <h2
            id="faq-section-heading"
            className="mt-1 text-3xl font-semibold leading-[1.15] text-[#00583F] sm:text-4xl lg:text-[42px]"
          >
            Frequently Asked <span className="text-[#D6B65C]">Questions</span>
          </h2>
          <div className="mx-auto mt-2 h-[2.5px] w-16 rounded-full bg-[#D6B65C]" />
        </div>

        {/* Active Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-sm border transition-all duration-200 ${
                  isOpen
                    ? "border-[#00583F] bg-[#F8F5EF] shadow-sm"
                    : "border-[#E8DCD0] bg-white hover:border-[#D6B65C]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors sm:px-5 sm:py-4"
                >
                  <div className="flex items-start gap-3 sm:items-center">
                   

                    <span
                      className={`text-sm font-semibold leading-snug sm:text-[15px] ${
                        isOpen ? "text-[#00583F]" : "text-[#263C32]"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-base font-bold transition-colors ${
                      isOpen
                        ? "bg-[#D6B65C] text-[#263C32]"
                        : "bg-[#00583F] text-white "
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-[#E8DCD0] bg-white px-4 pt-3 pb-4 sm:px-5 sm:pb-5">
                    <p className="m-0 pl-0 text-xs leading-[1.75] text-[#263C32] sm:pl-9 sm:text-sm">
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
  );
}