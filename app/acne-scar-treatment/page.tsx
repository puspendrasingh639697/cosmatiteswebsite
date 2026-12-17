// "use client";

// import React, { useState } from "react";
// import treatmentData from "@/app/data/acne-scar-treatment.json";
// import Footer from "../components/Footer";
// import GetInTouchSection from "../about/GetInTouchSection";

// interface GroupItem {
//   title: string;
//   points: string[];
// }

// interface PartPoints {
//   heading: string;
//   points: string[];
// }

// interface PartGroups {
//   heading: string;
//   groups: GroupItem[];
// }

// interface FaqItem {
//   question: string;
//   answer: string;
// }

// interface ContactStrip {
//   heading: string;
//   subtext: string;
//   phoneLabel: string;
//   phoneDisplay: string;
//   phoneHref: string;
//   whatsappLabel: string;
//   whatsappDisplay: string;
//   whatsappHref: string;
//   emailLabel: string;
//   emailDisplay: string;
//   emailHref: string;
//   visitLabel: string;
//   visitText: string;
//   visitHref: string;
// }

// interface AcneScarTreatmentPageData {
//   hero: {
//     eyebrow: string;
//     titlePrefix: string;
//     titleHighlight: string;
//     subtitle: string;
//     primaryCtaText: string;
//     primaryCtaHref: string;
//     secondaryCtaText: string;
//     secondaryCtaHref: string;
//     image: string;
//     imageAlt: string;
//   };
//   part1: PartPoints;
//   part2: PartPoints;
//   part3: PartGroups;
//   part4: PartPoints;
//   part5: PartPoints;
//   part6: PartPoints;
//   part7: PartPoints;
//   part8: PartPoints;
//   contactStrip: ContactStrip;
//   faqSection: {
//     heading: string;
//     image: string;
//     imageAlt: string;
//     defaultOpenIndex: number;
//     items: FaqItem[];
//   };
//   consultationCtaSection: {
//     heading: string;
//     paragraphs: string[];
//     ctaText: string;
//     ctaHref: string;
//     image: string;
//     imageAlt: string;
//   };
//   footerSection: {
//     brandName: string;
//     brandTagline: string;
//     addressTitle: string;
//     addressLines: string[];
//     phoneTitle: string;
//     phoneDisplay: string;
//     phoneHref: string;
//     hoursNote: string;
//     emailTitle: string;
//     emailDisplay: string;
//     emailHref: string;
//     copyrightText: string;
//   };
// }

// const data = treatmentData as AcneScarTreatmentPageData;

// function cleanPartPrefix(text: string) {
//   return text.replace(/^\s*Part\s*\d+\s*[:\-–—]?\s*/i, "").trim();
// }

// export default function AcneScarTreatmentPage() {
//   const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(
//     data.faqSection.defaultOpenIndex
//   );

//   const handleToggleFaq = (index: number) => {
//     setOpenFaqIndex((prev) => (prev === index ? null : index));
//   };

//   return (
//     <main className="w-full  text-[#263C32] font-[family-name:var(--font-jakarta),sans-serif]">
//       {/* Hero Banner */}
//       <section className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] sm:min-h-[440px] lg:min-h-[580px]">
//         <img
//           src={data.hero.image}
//           alt={data.hero.imageAlt}
//           className="absolute inset-0 block h-full w-full select-none object-cover object-center"
//         />
//         <div
//           aria-hidden="true"
//           className="absolute inset-0 bg-gradient-to-r from-[#00583F]/90 via-[#263C32]/75 to-[#263C32]/40"
//         />
//         <div className="relative z-10 w-full px-6 py-12 sm:px-10 lg:px-16">
//           <div className="max-w-2xl">
//             <h1 className="mt-2.5 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
//               {data.hero.titlePrefix}{" "}
//               <span className="text-[#D6B65C]">{data.hero.titleHighlight}</span>
//             </h1>
//             <p className="mt-3.5 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm">
//               {data.hero.subtitle}
//             </p>
//             <div className="mt-6 flex flex-wrap items-center gap-3">
//               <a
//                 href={data.hero.primaryCtaHref}
//                 className="inline-flex items-center gap-1.5 rounded-md border border-[#D6B65C] bg-[#D6B65C] px-5 py-2.5 text-xs font-bold text-[#263C32] transition hover:bg-[#00583F] hover:text-white sm:text-sm"
//               >
//                 <span>{data.hero.primaryCtaText}</span>
//                 <span aria-hidden="true">&rarr;</span>
//               </a>
//               <a
//                 href={data.hero.secondaryCtaHref}
//                 className="inline-flex items-center rounded-md border border-white/60 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-2xs transition hover:border-[#D6B65C] hover:bg-[#00583F]/80 sm:text-sm"
//               >
//                 {data.hero.secondaryCtaText}
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Editorial Content */}
//       <section className="w-full bg-white py-10 font-sans sm:py-14">
//         <div className="mx-auto max-w-8xl px-5 sm:px-8">
//           <div className="space-y-9">
//             {/* Part 1 */}
//             <article className="space-y-4">
//               <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
//                 {cleanPartPrefix(data.part1.heading)}
//               </h2>
//               <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
//                 {data.part1.points.map((point, idx) => (
//                   <p key={idx}>{point}</p>
//                 ))}
//               </div>
//             </article>

//             {/* Part 2 */}
//             <article className="space-y-4 pt-2">
//               <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
//                 {cleanPartPrefix(data.part2.heading)}
//               </h2>
//               <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
//                 {data.part2.points.map((point, idx) => (
//                   <p key={idx}>{point}</p>
//                 ))}
//               </div>
//             </article>

//             {/* Part 3 */}
//             <article id="advanced-treatments" className="scroll-mt-24 space-y-6 pt-2">
//               <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
//                 {cleanPartPrefix(data.part3.heading)}
//               </h2>
//               <div className="space-y-6">
//                 {data.part3.groups.map((group) => (
//                   <div key={group.title} className="space-y-2.5">
//                     <h3 className="text-base font-bold text-[#00583F] sm:text-lg">
//                       {cleanPartPrefix(group.title)}
//                     </h3>
//                     <ul className="list-disc space-y-2 pl-5 text-sm leading-[1.75] text-black sm:text-[15px]">
//                       {group.points.map((pt, pIdx) => (
//                         <li key={pIdx}>{pt}</li>
//                       ))}
//                     </ul>
//                   </div>
//                 ))}
//               </div>
//             </article>

//             {/* Part 4 */}
//             <article className="space-y-4 pt-2">
//               <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
//                 {cleanPartPrefix(data.part4.heading)}
//               </h2>
//               <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
//                 {data.part4.points.map((point, idx) => (
//                   <p key={idx}>{point}</p>
//                 ))}
//               </div>
//             </article>

//             {/* Part 5 */}
//             <article className="space-y-4 pt-2">
//               <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
//                 {cleanPartPrefix(data.part5.heading)}
//               </h2>
//               <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
//                 {data.part5.points.map((point, idx) => (
//                   <p key={idx}>{point}</p>
//                 ))}
//               </div>
//             </article>

//             {/* Part 6 */}
//             <article className="space-y-4 pt-2">
//               <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
//                 {cleanPartPrefix(data.part6.heading)}
//               </h2>
//               <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
//                 {data.part6.points.map((point, idx) => (
//                   <p key={idx}>{point}</p>
//                 ))}
//               </div>
//             </article>

//             {/* Part 7 */}
//             <article className="space-y-4 pt-2">
//               <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
//                 {cleanPartPrefix(data.part7.heading)}
//               </h2>
//               <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
//                 {data.part7.points.map((point, idx) => (
//                   <p key={idx}>{point}</p>
//                 ))}
//               </div>
//             </article>

//             {/* Part 8 */}
//             <article className="space-y-4 pt-2">
//               <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
//                 {cleanPartPrefix(data.part8.heading)}
//               </h2>
//               <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
//                 {data.part8.points.map((point, idx) => (
//                   <p key={idx}>{point}</p>
//                 ))}
//               </div>
//             </article>
//           </div>

         
//         </div>
//       </section>

//       {/* FAQ */}
//            {/* FAQ + Contact Section - White Background, Centered Heading */}
//       <section
//         aria-labelledby="acne-faq-heading"
//         className="w-full  bg-white py-12 sm:py-16"
//       >
//         <div className="mx-auto max-w-8xl px-6 sm:px-8">
//           {/* Centered Heading */}
//           <div className="mx-auto max-w-2xl text-center">
//             <div className="flex items-center justify-center gap-2.5">
//               <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
//               <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
//                 Patient Guidance
//               </p>
//               <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
//             </div>

//             <h2
//               id="acne-faq-heading"
//               className="mt-2 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold text-[#00583F] sm:text-4xl"
//             >
//               {data.faqSection.heading}
//             </h2>
//           </div>

//           {/* Content Grid */}
//           <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
//             {/* Left: 5 FAQs */}
//             <div className="lg:col-span-7">
//               <div className="space-y-3">
//                 {data.faqSection.items.slice(0, 5).map((faq, index) => {
//                   const isOpen = openFaqIndex === index;
//                   return (
//                     <div
//                       key={faq.question}
//                       className={`rounded-sm border transition-colors ${
//                         isOpen
//                           ? "border-[#D6B65C] bg-white shadow-2xs"
//                           : "border-[#E8DCD0] bg-white hover:border-[#D6B65C]/70"
//                       }`}
//                     >
//                       <button
//                         type="button"
//                         onClick={() => handleToggleFaq(index)}
//                         aria-expanded={isOpen}
//                         className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
//                       >
//                         <span className="text-xs font-bold text-[#00583F] sm:text-sm">
//                           {faq.question}
//                         </span>
//                         <span
//                           aria-hidden="true"
//                           className="text-lg font-bold leading-none text-[#00583F] select-none"
//                         >
//                           {isOpen ? "−" : "+"}
//                         </span>
//                       </button>
//                       {isOpen && (
//                         <div className="border-t border-[#E8DCD0] px-5 pt-3 pb-4">
//                           <p className="text-xs leading-[1.75] text-[#263C32] sm:text-sm">
//                             {faq.answer}
//                           </p>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Right: Image + Fixed Contact Box */}
//             <div className="space-y-5 lg:col-span-5">
//               <div className="overflow-hidden rounded-sm  bg-white p-2.5 shadow-sm">
//                 <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F8F5EF]">
//                   <img
//                     src={data.faqSection.image}
//                     alt={data.faqSection.imageAlt}
//                     className="block h-full w-full select-none object-cover object-center"
//                   />
//                 </div>
//               </div>

            
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Consultation CTA */}
      

//       {/* Footer */}
//       <GetInTouchSection />
//       <Footer/>
//     </main>
//   );
// }


"use client";

import React, { useState } from "react";
import treatmentData from "@/app/data/acne-scar-treatment.json";
import Footer from "../components/Footer";
import GetInTouchSection from "../about/GetInTouchSection";

interface GroupItem {
  title: string;
  points: string[];
}

interface PartPoints {
  heading: string;
  points: string[];
}

interface PartGroups {
  heading: string;
  groups: GroupItem[];
}

interface FaqItem {
  question: string;
  answer: string;
}

interface ContactStrip {
  heading: string;
  subtext: string;
  phoneLabel: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappLabel: string;
  whatsappDisplay: string;
  whatsappHref: string;
  emailLabel: string;
  emailDisplay: string;
  emailHref: string;
  visitLabel: string;
  visitText: string;
  visitHref: string;
}

interface AcneScarTreatmentPageData {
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
  part1: PartPoints;
  part2: PartPoints;
  part3: PartGroups;
  part4: PartPoints;
  part5: PartPoints;
  part6: PartPoints;
  part7: PartPoints;
  part8: PartPoints;
  contactStrip?: ContactStrip;
  faqSection: {
    heading: string;
    image: string;
    imageAlt: string;
    defaultOpenIndex: number;
    items: FaqItem[];
  };
  consultationCtaSection?: {
    heading: string;
    paragraphs: string[];
    ctaText?: string;
    ctaHref?: string;
    image: string;
    imageAlt: string;
    contactHeading?: string;
    contactLines?: string[];
  };
}

const data = treatmentData as AcneScarTreatmentPageData;

function cleanPartPrefix(text: string) {
  return text.replace(/^\s*Part\s*\d+\s*[:\-–—]?\s*/i, "").trim();
}

export default function AcneScarTreatmentPage() {
  const visibleFaqs = (data.faqSection?.items ?? []).slice(0, 5);
  const rawDefault = data.faqSection?.defaultOpenIndex ?? 0;
  const safeDefaultIndex =
    rawDefault >= 0 && rawDefault < visibleFaqs.length ? rawDefault : null;

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(
    safeDefaultIndex
  );

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full text-[#263C32] font-[family-name:var(--font-jakarta),sans-serif]">
      {/* Hero Banner */}
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] sm:min-h-[440px] lg:min-h-[580px]">
        <img
          src={data.hero.image}
          alt={data.hero.imageAlt}
          className="absolute inset-0 block h-full w-full select-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#00583F]/90 via-[#263C32]/75 to-[#263C32]/40"
        />
        <div className="relative z-10 w-full px-6 py-12 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            <h1 className="mt-2.5 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              {data.hero.titlePrefix}{" "}
              <span className="text-[#D6B65C]">{data.hero.titleHighlight}</span>
            </h1>
            <p className="mt-3.5 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm">
              {data.hero.subtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={data.hero.primaryCtaHref}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D6B65C] bg-[#D6B65C] px-5 py-2.5 text-xs font-bold text-[#263C32] transition hover:bg-[#00583F] hover:text-white sm:text-sm"
              >
                <span>{data.hero.primaryCtaText}</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a
                href={data.hero.secondaryCtaHref}
                className="inline-flex items-center rounded-md border border-white/60 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-2xs transition hover:border-[#D6B65C] hover:bg-[#00583F]/80 sm:text-sm"
              >
                {data.hero.secondaryCtaText}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Content */}
      <section className="w-full bg-white py-10 font-sans sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="space-y-9">
            {/* Part 1 */}
            <article className="space-y-4">
              <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
                {cleanPartPrefix(data.part1.heading)}
              </h2>
              <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
                {data.part1.points.map((point, idx) => (
                  <p key={idx}>{point}</p>
                ))}
              </div>
            </article>

            {/* Part 2 */}
            <article className="space-y-4 pt-2">
              <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
                {cleanPartPrefix(data.part2.heading)}
              </h2>
              <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
                {data.part2.points.map((point, idx) => (
                  <p key={idx}>{point}</p>
                ))}
              </div>
            </article>

            {/* Part 3 */}
            <article
              id="advanced-treatments"
              className="scroll-mt-24 space-y-6 pt-2"
            >
              <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
                {cleanPartPrefix(data.part3.heading)}
              </h2>
              <div className="space-y-6">
                {data.part3.groups.map((group) => (
                  <div key={group.title} className="space-y-2.5">
                    <h3 className="text-base font-bold text-[#00583F] sm:text-lg">
                      {cleanPartPrefix(group.title)}
                    </h3>
                    <ul className="list-disc space-y-2 pl-5 text-sm leading-[1.75] text-black sm:text-[15px]">
                      {group.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>

            {/* Part 4 */}
            <article className="space-y-4 pt-2">
              <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
                {cleanPartPrefix(data.part4.heading)}
              </h2>
              <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
                {data.part4.points.map((point, idx) => (
                  <p key={idx}>{point}</p>
                ))}
              </div>
            </article>

            {/* Part 5 */}
            <article className="space-y-4 pt-2">
              <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
                {cleanPartPrefix(data.part5.heading)}
              </h2>
              <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
                {data.part5.points.map((point, idx) => (
                  <p key={idx}>{point}</p>
                ))}
              </div>
            </article>

            {/* Part 6 */}
            <article className="space-y-4 pt-2">
              <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
                {cleanPartPrefix(data.part6.heading)}
              </h2>
              <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
                {data.part6.points.map((point, idx) => (
                  <p key={idx}>{point}</p>
                ))}
              </div>
            </article>

            {/* Part 7 */}
            <article className="space-y-4 pt-2">
              <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
                {cleanPartPrefix(data.part7.heading)}
              </h2>
              <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
                {data.part7.points.map((point, idx) => (
                  <p key={idx}>{point}</p>
                ))}
              </div>
            </article>

            {/* Part 8 */}
            <article className="space-y-4 pt-2">
              <h2 className="text-2xl font-normal leading-snug text-[#00583F] sm:text-3xl">
                {cleanPartPrefix(data.part8.heading)}
              </h2>
              <div className="space-y-4 text-sm leading-[1.75] text-black sm:text-[15px]">
                {data.part8.points.map((point, idx) => (
                  <p key={idx}>{point}</p>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ + Contact Section */}
      <section
        aria-labelledby="acne-faq-heading"
        className="w-full bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          {/* Centered Heading */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-2.5">
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
                Patient Guidance
              </p>
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
            </div>

            <h2
              id="acne-faq-heading"
              className="mt-2 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold text-[#00583F] sm:text-4xl"
            >
              {data.faqSection.heading}
            </h2>
          </div>

          {/* Content Grid */}
          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: 5 FAQs */}
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {visibleFaqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={`${index}-${faq.question}`}
                      className={`rounded-sm border transition-colors ${
                        isOpen
                          ? "border-[#D6B65C] bg-white shadow-2xs"
                          : "border-[#E8DCD0] bg-white hover:border-[#D6B65C]/70"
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

            {/* Right: Image */}
            <div className="space-y-5 lg:col-span-5">
              <div className="overflow-hidden rounded-sm bg-white p-2.5 shadow-sm">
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
        </div>
      </section>

      {/* Footer */}
      <GetInTouchSection />
      <Footer />
    </main>
  );
}