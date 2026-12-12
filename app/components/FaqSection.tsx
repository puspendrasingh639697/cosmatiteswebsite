// "use client";

// import { useState } from "react";

// const faqs = [
//   {
//     question: "How much does Botox cost in Delhi?",
//     answer:
//       "Varies depending upon the area of treatment but our clinic gives it very economically.",
//   },
//   {
//     question: "Are treatments safe?",
//     answer:
//       "Yes, all aesthetic procedures are performed using approved protocols, sterile equipment, and personalized skin assessments.",
//   },
//   {
//     question: "How long does a HydraFacial take?",
//     answer:
//       "A standard HydraFacial session typically takes around 30 to 45 minutes with zero downtime.",
//   },
//   {
//     question: "Is laser hair removal permanent?",
//     answer:
//       "Laser hair removal offers long-term hair reduction over a recommended series of sessions, leaving skin noticeably smoother.",
//   },
//   {
//     question: "How soon can I see the results from dermal fillers?",
//     answer:
//       "Results are often visible immediately after the session, with final refinement settling over a few days.",
//   },
//   {
//     question: "Are these procedures painful?",
//     answer:
//       "Most treatments are comfortable and well-tolerated, with numbing options available whenever needed.",
//   },
//   {
//     question: "Can I get multiple treatments done in one session?",
//     answer:
//       "Depending on your skin goals and sensitivity, complementary treatments may be planned together after consultation.",
//   },
//   {
//     question: "Why should I choose Dr Neha Batra for Aesthetic treatments in Delhi?",
//     answer:
//       "Personalized care plans, modern aesthetic technology, and a focus on natural, balanced results.",
//   },
//   {
//     question: "Do you offer consultation?",
//     answer:
//       "Yes, we begin every plan with a detailed consultation to understand your skin goals and recommend suitable options.",
//   },
// ];

// export default function FaqSection() {
//   const [openIndex, setOpenIndex] = useState(0);

//   const handleToggle = (index) => {
//     setOpenIndex((prev) => (prev === index ? null : index));
//   };

//   return (
//     <section
//       id="faq-section"
//       aria-labelledby="faq-section-heading"
//       className="w-full scroll-mt-0  bg-[#F8F5EF] px-5 py-12 font-[family-name:var(--font-jakarta),sans-serif] sm:px-8 sm:py-16 lg:px-12"
//     >
//       <div className="mx-auto max-w-5xl">
//         <div className="mb-8 text-center sm:mb-10">
          
//           <h2
//             id="faq-section-heading"
//             className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-3xl font-semibold leading-[1.15] text-[#00583F] sm:text-4xl lg:text-[42px]"
//           >
//             Frequently Asked <span className="text-[#D6B65C]">Questions</span>
//           </h2>
//           <div className="mx-auto mt-2.5 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
//         </div>

//         <div className="divide-y divide-[#E8DCD0] overflow-hidden rounded-lg border border-[#E8DCD0] bg-white shadow-xs">
//           {faqs.map((faq, index) => {
//             const isOpen = openIndex === index;

//             return (
//               <div
//                 key={faq.question}
//                 className={`w-full transition-colors ${
//                   isOpen ? "bg-[#F8F5EF]/60" : "bg-white"
//                 }`}
//               >
//                 <button
//                   type="button"
//                   onClick={() => handleToggle(index)}
//                   aria-expanded={isOpen}
//                   className="flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-[#F8F5EF] sm:px-5"
//                 >
//                   <span
//                     aria-hidden="true"
//                     className={`text-base font-semibold leading-none select-none sm:text-lg ${
//                       isOpen ? "text-[#D6B65C]" : "text-[#00583F]"
//                     }`}
//                   >
//                     {isOpen ? "−" : "+"}
//                   </span>

//                   <span
//                     className={`text-sm font-semibold leading-snug sm:text-[15px] ${
//                       isOpen ? "text-[#00583F]" : "text-[#263C32]"
//                     }`}
//                   >
//                     {faq.question}
//                   </span>
//                 </button>

//                 {isOpen && (
//                   <div className="border-t border-[#E8DCD0] bg-white px-4 pt-2.5 pb-5 sm:px-5">
//                     <p className="m-0 text-xs leading-[1.7] text-[#263C32] sm:text-sm">
//                       {faq.answer}
//                     </p>
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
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
    <section
      id="faq-section"
      aria-labelledby="faq-section-heading"
      className="w-full scroll-mt-0 bg-[#F8F5EF] px-5 py-12 font-[family-name:var(--font-jakarta),sans-serif] sm:px-8 sm:py-16 lg:px-12"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center sm:mb-10">
          <h2
            id="faq-section-heading"
            className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-3xl font-semibold leading-[1.15] text-[#00583F] sm:text-4xl lg:text-[42px]"
          >
            Frequently Asked <span className="text-[#D6B65C]">Questions</span>
          </h2>
          <div className="mx-auto mt-2.5 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
        </div>

        <div className="divide-y divide-[#E8DCD0] overflow-hidden rounded-lg border border-[#E8DCD0] bg-white shadow-xs">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`w-full transition-colors ${
                  isOpen ? "bg-[#F8F5EF]/60" : "bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-[#F8F5EF] sm:px-5"
                >
                  <span
                    aria-hidden="true"
                    className={`text-base font-semibold leading-none select-none sm:text-lg ${
                      isOpen ? "text-[#D6B65C]" : "text-[#00583F]"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>

                  <span
                    className={`text-sm font-semibold leading-snug sm:text-[15px] ${
                      isOpen ? "text-[#00583F]" : "text-[#263C32]"
                    }`}
                  >
                    {faq.question}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-[#E8DCD0] bg-white px-4 pt-2.5 pb-5 sm:px-5">
                    <p className="m-0 text-xs leading-[1.7] text-[#263C32] sm:text-sm">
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