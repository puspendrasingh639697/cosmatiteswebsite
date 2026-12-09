"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How much does Botox cost in Delhi?",
    answer:
      "Varies depending upon the area of treatment but our clinic gives it very economically.",
  },
  {
    question: "Are treatments safe?",
    answer:
      "Yes, all aesthetic procedures are performed using approved protocols, sterile equipment, and personalized skin assessments.",
  },
  {
    question: "How long does a HydraFacial take?",
    answer:
      "A standard HydraFacial session typically takes around 30 to 45 minutes with zero downtime.",
  },
  {
    question: "Is laser hair removal permanent?",
    answer:
      "Laser hair removal offers long-term hair reduction over a recommended series of sessions, leaving skin noticeably smoother.",
  },
  {
    question: "How soon can I see the results from dermal fillers?",
    answer:
      "Results are often visible immediately after the session, with final refinement settling over a few days.",
  },
  {
    question: "Are these procedures painful?",
    answer:
      "Most treatments are comfortable and well-tolerated, with numbing options available whenever needed.",
  },
  {
    question: "Can I get multiple treatments done in one session?",
    answer:
      "Depending on your skin goals and sensitivity, complementary treatments may be planned together after consultation.",
  },
  {
    question: "Why should I choose Dr Neha Batra for Aesthetic treatments in Delhi?",
    answer:
      "Personalized care plans, modern aesthetic technology, and a focus on natural, balanced results.",
  },
  {
    question: "Do you offer consultation?",
    answer:
      "Yes, we begin every plan with a detailed consultation to understand your skin goals and recommend suitable options.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-[#efe4dc]">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-center font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#a89046] mb-8 sm:mb-10">
          Frequently Asked Questions
        </h2>

        <div className="border border-[#e6e0d8] divide-y divide-[#e6e0d8] bg-white">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question} className="w-full">
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-3 px-4 sm:px-5 py-4 text-left bg-white hover:bg-[#fcfaf8] transition-colors cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={`text-base sm:text-lg font-semibold leading-none select-none ${
                      isOpen ? "text-[#a89046]" : "text-[#2b211d]"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>

                  <span
                    className={`text-sm sm:text-[15px] font-semibold leading-snug ${
                      isOpen ? "text-[#a89046]" : "text-[#2b211d]"
                    }`}
                  >
                    {faq.question}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-2.5 border-t border-[#ece6de] bg-white">
                    <p className="m-0 text-xs sm:text-sm text-[#3d312c] leading-[1.7]">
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