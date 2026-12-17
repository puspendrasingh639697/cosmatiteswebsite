// "use client";

// import React, { useState, type ChangeEvent, type FormEvent } from "react";
// import lipData from "@/app/data/lip-augmentation-and-reduction.json";
// import Footer from "../components/Footer";
// import GetInTouchSection from "../about/GetInTouchSection";

// interface TechniqueItem {
//   title: string;
//   description: string;
// }

// interface ProcedureStepItem {
//   title: string;
//   description: string;
// }

// interface RecoveryBulletItem {
//   title: string;
//   description: string;
// }

// interface FaqItem {
//   question: string;
//   answer: string;
// }

// interface LipAugmentationPageData {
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
//   overviewSection: {
//     heading: string;
//     subHeading: string;
//     description: string;
//     augmentationHeading: string;
//     augmentationIntro: string;
//     augmentationTechniques: TechniqueItem[];
//     reductionHeading: string;
//     reductionDescription: string;
//     procedureHeading: string;
//     procedureSteps: ProcedureStepItem[];
//   };
//   recoverySection: {
//     image: string;
//     imageAlt: string;
//     heading: string;
//     bullets: RecoveryBulletItem[];
//     ctaText: string;
//     ctaHref: string;
//   };
//   appointmentSidebar: {
//     formTitle: string;
//     namePlaceholder: string;
//     emailPlaceholder: string;
//     phonePlaceholder: string;
//     messagePlaceholder: string;
//     submitLabel: string;
//     successMessage: string;
//     clinicLabel: string;
//     clinicAddress: string;
//     clinicHours: string;
//     mapTitle: string;
//     mapEmbedUrl: string;
//     directionsUrl: string;
//   };
//   faqSection: {
//     heading: string;
//     defaultOpenIndex: number;
//     items: FaqItem[];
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

// const data = lipData as LipAugmentationPageData;



// export default function LipAugmentationAndReductionPage() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [message, setMessage] = useState("");
//   const [submitted, setSubmitted] = useState(false);
//   const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(
//     data.faqSection.defaultOpenIndex
//   );

//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (!name.trim() || !email.trim() || mobile.trim().length < 10) return;
//     setSubmitted(true);
//   };

//   const handleToggleFaq = (index: number) => {
//     setOpenFaqIndex((prev) => (prev === index ? null : index));
//   };

//   return (
//     <main className="w-full bg-[#F8F5EF] text-[#263C32] font-[family-name:var(--font-jakarta),sans-serif]">
//       {/* Full-Bleed Overlay Banner (/lip/threadlift3.png) */}
//       <section className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] sm:min-h-[430px] lg:min-h-[570px]">
//         <img
//           src={data.hero.image}
//           alt={data.hero.imageAlt}
//           className="absolute inset-0 block h-full w-full select-none object-cover object-center"
//         />

//         <div
//           aria-hidden="true"
//           className="absolute inset-0 bg-gradient-to-r from-[#00583F]/90 via-[#263C32]/75 to-[#263C32]/35"
//         />

//         <div className="relative z-10 w-full px-6 py-10 sm:px-10 lg:px-16">
//           <div className="max-w-2xl">
           

//             <h1 className="mt-2.5 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[44px]">
//               {data.hero.titlePrefix}{" "}
//               <span className="text-[#D6B65C]">{data.hero.titleHighlight}</span>
//             </h1>

//             <p className="mt-3 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm">
//               {data.hero.subtitle}
//             </p>

//             <div className="mt-6 flex flex-wrap items-center gap-3">
//               <a
//                 href={data.hero.primaryCtaHref}
//                 className="inline-flex items-center rounded-md border border-[#D6B65C] bg-[#D6B65C] px-5 py-2.5 text-xs font-bold text-[#263C32] transition hover:bg-[#00583F] hover:text-white sm:text-sm"
//               >
//                 {data.hero.primaryCtaText}
//               </a>

//               <a
//                 href={data.hero.secondaryCtaHref}
//                 className="inline-flex items-center rounded-md border border-white/70 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-2xs transition hover:border-[#D6B65C] hover:bg-[#00583F]/80 sm:text-sm"
//               >
//                 {data.hero.secondaryCtaText}
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>


//             {/* Lip Augmentation & Reduction Complete Guide Section */}
//       <section
//         id="lip-overview"
//         className="w-full scroll-mt-24 bg-white py-10 sm:py-14"
//       >
//         <div className="mx-auto max-w-7xl px-6 text-black sm:px-8">
//           {/* Intro */}
//           <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00583F]">
//             Lip Augmentation and Reduction — Complete Website Guide
//           </p>

//           <p className="mt-4 text-sm leading-[1.8] text-black">
//             The lips are a central focal point of facial harmony, expression,
//             and aesthetic balance. Whether you wish to enhance thin,
//             asymmetrical lips with natural fullness or refine overly prominent
//             lips for sleeker proportions, modern Lip Augmentation and Reduction
//             procedures offer safe, tailored solutions designed around your
//             unique facial anatomy.
//           </p>

//           {/* What Is Lip Augmentation */}
//           <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
//             What Is Lip Augmentation?
//           </h2>
//           <p className="mt-4 text-sm leading-[1.8] text-black">
//             Lip Augmentation is a cosmetic procedure that increases lip volume,
//             refines border definition (the vermilion border), enhances
//             Cupid&apos;s bow symmetry, and restores age-related moisture and
//             fullness. Depending on your goals and desired longevity, lip
//             augmentation can be performed non-surgically with injectable dermal
//             fillers or surgically through fat grafting or a lip lift.
//           </p>
//           <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
//             <li><strong>Hyaluronic Acid (HA) Lip Fillers:</strong> Soft, flexible biocompatible gels placed with micro-needles or cannulas for immediate, customizable volume lasting 6 to 12 months. Fully reversible with hyaluronidase.</li>
//             <li><strong>Lip Flip (Neuromodulator):</strong> Micro-doses of Botulinum Toxin Type A placed along the upper lip border to gently relax the orbicularis oris muscle, rolling the upper lip slightly outward for subtle fullness without adding volume.</li>
//             <li><strong>Autologous Fat Grafting:</strong> Transfers a small amount of purified fat from the patient&apos;s own body into the lips for longer-lasting natural enhancement.</li>
//             <li><strong>Surgical Bullhorn Lip Lift:</strong> Removes a thin strip of skin beneath the base of the nose to permanently shorten the upper philtrum, lifting the upper lip and increasing natural pink lip show.</li>
//           </ul>

//           {/* What Is Lip Reduction */}
//           <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
//             What Is Lip Reduction (Cheiloplasty)?
//           </h2>
//           <p className="mt-4 text-sm leading-[1.8] text-black">
//             Lip Reduction Surgery (Cheiloplasty) is a refined minor surgical
//             procedure performed to decrease the size, thickness, or forward
//             projection of overly large, heavy, or asymmetrical lips. It is ideal
//             for individuals who feel their upper lip, lower lip, or both appear
//             disproportionate relative to the rest of their facial features, or
//             those experiencing functional discomfort with lip closure.
//           </p>
//           <p className="mt-3 text-sm leading-[1.8] text-black">
//             During the procedure, the surgeon makes a discreet horizontal
//             incision strictly along the inner wet-line mucosa inside the mouth.
//             A carefully measured wedge of excess submucosal tissue and minor
//             salivary glands is removed, and the edges are closed with fine
//             dissolvable sutures. Because all incisions lie inside the mouth,
//             there are no visible external scars.
//           </p>

//           {/* Comparison Table */}
//           <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
//             Lip Augmentation vs. Lip Reduction: Quick Comparison
//           </h2>
//           <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
//             <table className="w-full border-collapse text-left text-xs sm:text-sm">
//               <thead className="bg-[#F8F5EF] text-[#00583F]">
//                 <tr>
//                   <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Comparison Factor</th>
//                   <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Lip Augmentation (HA Fillers)</th>
//                   <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Lip Reduction (Cheiloplasty)</th>
//                 </tr>
//               </thead>
//               <tbody className="text-black">
//                 {[
//                   ["Primary Goal", "Add volume, define borders, hydrate, and balance thin or asymmetrical lips.", "Decrease excess lip fullness, heaviness, or protrusion for balanced proportions."],
//                   ["Procedure & Anesthesia", "20–30 minute in-clinic injections with topical numbing cream and lidocaine gel.", "45–60 minute minor outpatient surgery under local anesthesia."],
//                   ["Scarring", "No incisions and zero scarring.", "Incision hidden strictly inside the mouth; zero external scars."],
//                   ["Downtime & Swelling", "Mild swelling for 2–4 days; normal activities resume immediately.", "Swelling for 7–14 days; soft diet advised for the first week."],
//                   ["Longevity", "Temporary (6 to 12 months); adjustable or reversible at any time.", "Permanent structural refinement once fully healed."],
//                 ].map(([factor, aug, red], i) => (
//                   <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
//                     <td className="px-3 py-2.5 font-semibold text-[#00583F]">{factor}</td>
//                     <td className="px-3 py-2.5">{aug}</td>
//                     <td className="px-3 py-2.5">{red}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Step-by-Step Procedure */}
//           <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
//             Step-by-Step Procedure Walkthrough
//           </h2>

//           <h3 className="mt-4 text-xl font-bold text-[#00583F]">
//             Non-Surgical Lip Augmentation
//           </h3>
//           <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-[1.8] text-black">
//             <li><strong>Facial Proportion Assessment:</strong> Your specialist evaluates lip-to-chin ratios, tooth show, and symmetry to plan exact filler placement.</li>
//             <li><strong>Cleansing &amp; Numbing:</strong> The lips are sanitized and a medical-grade topical anesthetic cream is applied for 15–20 minutes.</li>
//             <li><strong>Precision Micro-Injection:</strong> Soft HA filler is gently layered into the lip body and border to build smooth, natural contours without stiffness or lumps.</li>
//             <li><strong>Immediate Result &amp; Settling:</strong> Shape improvement is immediate, while swelling settles fully over 10 to 14 days.</li>
//           </ol>

//           <h3 className="mt-6 text-xl font-bold text-[#00583F]">
//             Surgical Lip Reduction
//           </h3>
//           <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-[1.8] text-black">
//             <li><strong>Precision Marking:</strong> While you are seated upright, the surgeon marks the exact amount of inner mucosal tissue to remove for symmetric upper and lower lip balance.</li>
//             <li><strong>Local Anesthesia:</strong> Gentle numbing injections ensure the entire procedure is completely comfortable and pain-free.</li>
//             <li><strong>Tissue Sculpting &amp; Closure:</strong> Excess inner lip tissue is removed cleanly, and the incision is sutured with fine absorbable stitches that dissolve on their own within 7–14 days.</li>
//             <li><strong>Healing &amp; Final Contour:</strong> Initial swelling subsides over 2 weeks, while final soft, natural lip contours settle over 6 to 12 weeks.</li>
//           </ol>

//           <p className="mt-4 rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
//             <strong>Focus on Natural Facial Harmony:</strong> Whether enhancing thin lips or reducing excess fullness, the goal of modern lip aesthetics is balanced proportion—preserving natural lip movement, soft texture, and authentic expression rather than over-correcting.
//           </p>

//           {/* Pre & Post Care */}
//           <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
//             Pre-Treatment &amp; Post-Treatment Care Guidelines
//           </h2>

//           <h3 className="mt-4 text-xl font-bold text-[#00583F]">Before Your Procedure</h3>
//           <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
//             <li>Avoid alcohol, aspirin, ibuprofen, naproxen, fish oil, and Vitamin E supplements for 3–5 days prior (unless medically prescribed) to minimize bruising and bleeding.</li>
//             <li>Inform your specialist if you have a history of cold sores (herpes simplex), as preventive antiviral medication may be advised before lip procedures.</li>
//             <li>Postpone treatment if you have active lip sores, cracked infections, or recent dental procedures within two weeks.</li>
//           </ul>

//           <h3 className="mt-6 text-xl font-bold text-[#00583F]">Aftercare Instructions</h3>
//           <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
//             <li><strong>Cold Compress:</strong> Gently apply a wrapped ice pack for 10 minutes at a time during the first 24–48 hours to manage swelling.</li>
//             <li><strong>Diet &amp; Oral Hygiene (For Lip Reduction):</strong> Stick to cool, soft foods for the first 5–7 days; avoid spicy, salty, hot, or crunchy foods. Rinse gently with prescribed antiseptic mouthwash after meals.</li>
//             <li><strong>Avoid Pressure &amp; Heat:</strong> Skip strenuous exercise, hot saunas, straws, smoking, and heavy lip makeup for at least 48 hours after fillers (and 1–2 weeks after reduction surgery).</li>
//             <li><strong>Do Not Pick or Massage:</strong> Avoid rubbing freshly injected lips or pulling at dissolving stitches inside the mouth.</li>
//           </ul>

         
//         </div>
//       </section>
//       {/* Lip FAQ Section with Left Image + Contact */}
//       <section
//         aria-labelledby="lip-faq-heading"
//         className="w-full  bg-[#D6B65C] py-12 sm:py-16"
//       >
//         <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
//           {/* Left: Image */}
//           <div className="lg:col-span-5">
//             <div className="overflow-hidden  p-2.5 shadow-sm">
//               <div className="aspect-[4/3] w-full overflow-hidden ">
//                 <img
//                   src="/lip/threadlift3.png"
//                   alt="Lip Augmentation and Reduction at La Medix Clinic"
//                   className="block h-full w-full select-none object-cover object-center"
//                 />
//               </div>
//             </div>

          
//           </div>

//           {/* Right: FAQ Accordion (4 new Qs) */}
//           <div className="lg:col-span-7">
          

//             <h2
//               id="lip-faq-heading"
//               className="mt-2 text-3xl font-bold text-[#00583F] sm:text-4xl"
//             >
//               Frequently Asked Questions 
//             </h2>

//             <div className="mt-6 space-y-3">
//               {[
//                 {
//                   question:
//                     "Will lip augmentation make my lips look unnatural or overfilled?",
//                   answer:
//                     "No. Using soft, flexible hyaluronic acid fillers in conservative increments (typically 0.5 mL to 1.0 mL per session) creates subtle, hydrated fullness tailored to your facial structure without a stiff or \"duck lip\" appearance.",
//                 },
//                 {
//                   question: "Is lip reduction surgery permanent?",
//                   answer:
//                     "Yes. Once the inner mucosal tissue is carefully removed and healed, the refined lip size and shape are permanent.",
//                 },
//                 {
//                   question:
//                     "Can lip augmentation be reversed if I change my mind?",
//                   answer:
//                     "Yes. Hyaluronic acid lip fillers can be safely and quickly dissolved using an enzyme called hyaluronidase if desired.",
//                 },
//                 {
//                   question:
//                     "Who is the ideal candidate for lip augmentation or reduction?",
//                   answer:
//                     "Healthy adults with realistic expectations who are bothered by thin, asymmetrical, or age-deflated lips make great candidates for augmentation, while those with congenitally thick, heavy, or protruding lips benefit most from surgical lip reduction.",
//                 },
//               ].map((faq, index) => {
//                 const isOpen = openFaqIndex === index;

//                 return (
//                   <div
//                     key={faq.question}
//                     className={`rounded-sm border transition-colors ${
//                       isOpen
//                         ? "border-[#D6B65C] bg-white shadow-2xs"
//                         : "border-[#E8DCD0] bg-white/80 hover:border-[#D6B65C]/70"
//                     }`}
//                   >
//                     <button
//                       type="button"
//                       onClick={() => handleToggleFaq(index)}
//                       aria-expanded={isOpen}
//                       className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
//                     >
//                       <span className="text-xs font-bold text-[#00583F] sm:text-sm">
//                         {faq.question}
//                       </span>
//                       <span
//                         aria-hidden="true"
//                         className="text-lg font-bold leading-none text-[#00583F] select-none"
//                       >
//                         {isOpen ? "−" : "+"}
//                       </span>
//                     </button>

//                     {isOpen && (
//                       <div className="border-t border-[#E8DCD0] px-5 pt-3 pb-4">
//                         <p className="text-xs leading-[1.75] text-[#263C32] sm:text-sm">
//                           {faq.answer}
//                         </p>
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//             {/* Lip Treatment — Image + Paragraph Contact Section */}
//       <section className="w-full bg-[#D6B65C] py-12 sm:py-16">
//         <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
//           {/* Left: Image */}
//           <div className="lg:col-span-5">
//             <div className="overflow-hidden  p-2.5 shadow-sm">
//                            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#D6B65C]">
//                 <img
//                   src="/lip/threadlift5.webp"
//                   alt="Lip Augmentation and Reduction Treatment at La Medix Clinic"
//                   className="block h-full w-full select-none object-cover object-center"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Right: Paragraph Contact + Buttons */}
//           <div className="space-y-4 lg:col-span-7">
//             <div className="flex items-center gap-2.5">
//               <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
//               <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
//                 La Medix Clinic — Contact Details
//               </p>
//             </div>

//             <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
//               Connect With Us for Personalized Lip Care
//             </h2>

//             {/* Paragraph-style Contact */}
//             <div className="space-y-3  p-5 text-xs leading-[1.8] text-black sm:text-sm">
//               <p>
//                 <strong>La Medix Clinic — A Family &amp; Aesthetic Clinic</strong>{" "}
//                 offers expert Lip Augmentation &amp; Reduction treatments along
//                 with Skin, Hair, Aesthetic, and Dental Care. We are located at
//                 Meera Bagh, Paschim Vihar, Delhi-87, and open 7 days a week from
//                 10:00 AM to 8:00 PM.
//               </p>
//               <p>
//                 Our treatments use US FDA-approved hyaluronic acid fillers and
//                 advanced surgical protocols, ensuring natural-looking results
//                 with minimal downtime. Whether you are looking for subtle lip
//                 enhancement or balanced lip reduction, every plan is customized
//                 to your facial structure.
//               </p>
            
//             </div>

//           </div>
//         </div>
//       </section>

//       <GetInTouchSection />
//       <Footer/>
     

      
//     </main>
//   );
// }



"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import lipData from "@/app/data/lip-augmentation-and-reduction.json";
import Footer from "../components/Footer";
import GetInTouchSection from "../about/GetInTouchSection";

interface TechniqueItem {
  title: string;
  description: string;
}

interface ProcedureStepItem {
  title: string;
  description: string;
}

interface RecoveryBulletItem {
  title: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface LipAugmentationPageData {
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
  overviewSection: {
    heading: string;
    subHeading: string;
    description: string;
    augmentationHeading: string;
    augmentationIntro: string;
    augmentationTechniques: TechniqueItem[];
    reductionHeading: string;
    reductionDescription: string;
    procedureHeading: string;
    procedureSteps: ProcedureStepItem[];
  };
  recoverySection: {
    image: string;
    imageAlt: string;
    heading: string;
    bullets: RecoveryBulletItem[];
    ctaText: string;
    ctaHref: string;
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

const data = lipData as LipAugmentationPageData;

export default function LipAugmentationAndReductionPage() {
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
      <section className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] sm:min-h-[430px] lg:min-h-[570px]">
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
            <h1 className="mt-2.5 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[44px]">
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

      {/* Lip Augmentation & Reduction Complete Guide Section */}
      <section
        id="lip-overview"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-6 text-black sm:px-8">
          {/* Intro */}
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00583F]">
            Lip Augmentation and Reduction — Complete Website Guide
          </p>

          <p className="mt-4 text-sm leading-[1.8] text-black">
            The lips are a central focal point of facial harmony, expression,
            and aesthetic balance. Whether you wish to enhance thin,
            asymmetrical lips with natural fullness or refine overly prominent
            lips for sleeker proportions, modern Lip Augmentation and Reduction
            procedures offer safe, tailored solutions designed around your
            unique facial anatomy.
          </p>

          {/* What Is Lip Augmentation */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            What Is Lip Augmentation?
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            Lip Augmentation is a cosmetic procedure that increases lip volume,
            refines border definition (the vermilion border), enhances
            Cupid&apos;s bow symmetry, and restores age-related moisture and
            fullness. Depending on your goals and desired longevity, lip
            augmentation can be performed non-surgically with injectable dermal
            fillers or surgically through fat grafting or a lip lift.
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Hyaluronic Acid (HA) Lip Fillers:</strong> Soft, flexible biocompatible gels placed with micro-needles or cannulas for immediate, customizable volume lasting 6 to 12 months. Fully reversible with hyaluronidase.</li>
            <li><strong>Lip Flip (Neuromodulator):</strong> Micro-doses of Botulinum Toxin Type A placed along the upper lip border to gently relax the orbicularis oris muscle, rolling the upper lip slightly outward for subtle fullness without adding volume.</li>
            <li><strong>Autologous Fat Grafting:</strong> Transfers a small amount of purified fat from the patient&apos;s own body into the lips for longer-lasting natural enhancement.</li>
            <li><strong>Surgical Bullhorn Lip Lift:</strong> Removes a thin strip of skin beneath the base of the nose to permanently shorten the upper philtrum, lifting the upper lip and increasing natural pink lip show.</li>
          </ul>

          {/* What Is Lip Reduction */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            What Is Lip Reduction (Cheiloplasty)?
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            Lip Reduction Surgery (Cheiloplasty) is a refined minor surgical
            procedure performed to decrease the size, thickness, or forward
            projection of overly large, heavy, or asymmetrical lips. It is ideal
            for individuals who feel their upper lip, lower lip, or both appear
            disproportionate relative to the rest of their facial features, or
            those experiencing functional discomfort with lip closure.
          </p>
          <p className="mt-3 text-sm leading-[1.8] text-black">
            During the procedure, the surgeon makes a discreet horizontal
            incision strictly along the inner wet-line mucosa inside the mouth.
            A carefully measured wedge of excess submucosal tissue and minor
            salivary glands is removed, and the edges are closed with fine
            dissolvable sutures. Because all incisions lie inside the mouth,
            there are no visible external scars.
          </p>

          {/* Comparison Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Lip Augmentation vs. Lip Reduction: Quick Comparison
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Comparison Factor</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Lip Augmentation (HA Fillers)</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Lip Reduction (Cheiloplasty)</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["Primary Goal", "Add volume, define borders, hydrate, and balance thin or asymmetrical lips.", "Decrease excess lip fullness, heaviness, or protrusion for balanced proportions."],
                  ["Procedure & Anesthesia", "20–30 minute in-clinic injections with topical numbing cream and lidocaine gel.", "45–60 minute minor outpatient surgery under local anesthesia."],
                  ["Scarring", "No incisions and zero scarring.", "Incision hidden strictly inside the mouth; zero external scars."],
                  ["Downtime & Swelling", "Mild swelling for 2–4 days; normal activities resume immediately.", "Swelling for 7–14 days; soft diet advised for the first week."],
                  ["Longevity", "Temporary (6 to 12 months); adjustable or reversible at any time.", "Permanent structural refinement once fully healed."],
                ].map(([factor, aug, red], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{factor}</td>
                    <td className="px-3 py-2.5">{aug}</td>
                    <td className="px-3 py-2.5">{red}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Step-by-Step Procedure */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Step-by-Step Procedure Walkthrough
          </h2>

          <h3 className="mt-4 text-xl font-bold text-[#00583F]">
            Non-Surgical Lip Augmentation
          </h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-[1.8] text-black">
            <li><strong>Facial Proportion Assessment:</strong> Your specialist evaluates lip-to-chin ratios, tooth show, and symmetry to plan exact filler placement.</li>
            <li><strong>Cleansing &amp; Numbing:</strong> The lips are sanitized and a medical-grade topical anesthetic cream is applied for 15–20 minutes.</li>
            <li><strong>Precision Micro-Injection:</strong> Soft HA filler is gently layered into the lip body and border to build smooth, natural contours without stiffness or lumps.</li>
            <li><strong>Immediate Result &amp; Settling:</strong> Shape improvement is immediate, while swelling settles fully over 10 to 14 days.</li>
          </ol>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">
            Surgical Lip Reduction
          </h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-[1.8] text-black">
            <li><strong>Precision Marking:</strong> While you are seated upright, the surgeon marks the exact amount of inner mucosal tissue to remove for symmetric upper and lower lip balance.</li>
            <li><strong>Local Anesthesia:</strong> Gentle numbing injections ensure the entire procedure is completely comfortable and pain-free.</li>
            <li><strong>Tissue Sculpting &amp; Closure:</strong> Excess inner lip tissue is removed cleanly, and the incision is sutured with fine absorbable stitches that dissolve on their own within 7–14 days.</li>
            <li><strong>Healing &amp; Final Contour:</strong> Initial swelling subsides over 2 weeks, while final soft, natural lip contours settle over 6 to 12 weeks.</li>
          </ol>

          <p className="mt-4 rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
            <strong>Focus on Natural Facial Harmony:</strong> Whether enhancing thin lips or reducing excess fullness, the goal of modern lip aesthetics is balanced proportion—preserving natural lip movement, soft texture, and authentic expression rather than over-correcting.
          </p>

          {/* Pre & Post Care */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Pre-Treatment &amp; Post-Treatment Care Guidelines
          </h2>

          <h3 className="mt-4 text-xl font-bold text-[#00583F]">Before Your Procedure</h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li>Avoid alcohol, aspirin, ibuprofen, naproxen, fish oil, and Vitamin E supplements for 3–5 days prior (unless medically prescribed) to minimize bruising and bleeding.</li>
            <li>Inform your specialist if you have a history of cold sores (herpes simplex), as preventive antiviral medication may be advised before lip procedures.</li>
            <li>Postpone treatment if you have active lip sores, cracked infections, or recent dental procedures within two weeks.</li>
          </ul>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">Aftercare Instructions</h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Cold Compress:</strong> Gently apply a wrapped ice pack for 10 minutes at a time during the first 24–48 hours to manage swelling.</li>
            <li><strong>Diet &amp; Oral Hygiene (For Lip Reduction):</strong> Stick to cool, soft foods for the first 5–7 days; avoid spicy, salty, hot, or crunchy foods. Rinse gently with prescribed antiseptic mouthwash after meals.</li>
            <li><strong>Avoid Pressure &amp; Heat:</strong> Skip strenuous exercise, hot saunas, straws, smoking, and heavy lip makeup for at least 48 hours after fillers (and 1–2 weeks after reduction surgery).</li>
            <li><strong>Do Not Pick or Massage:</strong> Avoid rubbing freshly injected lips or pulling at dissolving stitches inside the mouth.</li>
          </ul>
        </div>
      </section>

      {/* Gold FAQ Section + Left Image */}
      <section
        aria-labelledby="lip-faq-heading"
        className="w-full bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/lip/threadlift3.png"
                  alt="Lip Augmentation and Reduction at La Medix Clinic"
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right: FAQ Accordion */}
          <div className="lg:col-span-7">
            <h2
              id="lip-faq-heading"
              className="mt-2 text-3xl font-bold text-[#00583F] sm:text-4xl"
            >
              Frequently Asked Questions
            </h2>

            <div className="mt-6 space-y-3">
              {[
                {
                  question:
                    "Will lip augmentation make my lips look unnatural or overfilled?",
                  answer:
                    "No. Using soft, flexible hyaluronic acid fillers in conservative increments (typically 0.5 mL to 1.0 mL per session) creates subtle, hydrated fullness tailored to your facial structure without a stiff or \"duck lip\" appearance.",
                },
                {
                  question: "Is lip reduction surgery permanent?",
                  answer:
                    "Yes. Once the inner mucosal tissue is carefully removed and healed, the refined lip size and shape are permanent.",
                },
                {
                  question:
                    "Can lip augmentation be reversed if I change my mind?",
                  answer:
                    "Yes. Hyaluronic acid lip fillers can be safely and quickly dissolved using an enzyme called hyaluronidase if desired.",
                },
                {
                  question:
                    "Who is the ideal candidate for lip augmentation or reduction?",
                  answer:
                    "Healthy adults with realistic expectations who are bothered by thin, asymmetrical, or age-deflated lips make great candidates for augmentation, while those with congenitally thick, heavy, or protruding lips benefit most from surgical lip reduction.",
                },
              ].map((faq, index) => {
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
        </div>
      </section>

      {/* Contact Section */}
      <section className="w-full bg-[#D6B65C] py-12 sm:py-16">
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#D6B65C]">
                <img
                  src="/lip/threadlift5.webp"
                  alt="Lip Augmentation and Reduction Treatment at La Medix Clinic"
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right: Paragraph Contact + Buttons */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
                La Medix Clinic — Contact Details
              </p>
            </div>

            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
              Connect With Us for Personalized Lip Care
            </h2>

            {/* Paragraph-style Contact */}
            <div className="space-y-3 p-5 text-xs leading-[1.8] text-black sm:text-sm">
              <p>
                <strong>La Medix Clinic — A Family &amp; Aesthetic Clinic</strong>{" "}
                offers expert Lip Augmentation &amp; Reduction treatments along
                with Skin, Hair, Aesthetic, and Dental Care. We are located at
                Sunder Vihar, 14/468, opp. Meera Bagh, Block 14, Sunder Vihar,
                Paschim Vihar, Delhi, 110087, and open 7 days a week from 10:00
                AM to 8:00 PM.
              </p>
              <p>
                Our treatments use US FDA-approved hyaluronic acid fillers and
                advanced surgical protocols, ensuring natural-looking results
                with minimal downtime. Whether you are looking for subtle lip
                enhancement or balanced lip reduction, every plan is customized
                to your facial structure.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GetInTouchSection />
      <Footer />
    </main>
  );
}