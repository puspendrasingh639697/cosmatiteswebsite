// const procedureSteps = [
//   {
//     step: "01",
//     title: "Consultation & Skin Analysis",
//     image: "/image/treatment5.jpg",
//     alt: "Consultation and Skin Analysis at La Medix",
//     objectClass: "object-[50%_20%]",
//     description:
//       "Visit La Medix for a detailed skin and aesthetic evaluation where our specialists understand your concerns and craft a customized care plan.",
//   },
//   {
//     step: "02",
//     title: "Precision Aesthetic Care",
//     image: "/image/treatment4.jpg",
//     alt: "Precision Aesthetic Treatment at La Medix",
//     objectClass: "object-[50%_35%]",
//     description:
//       "Every session at La Medix is carried out using US-FDA approved technology and gentle clinical protocols for safe, comfortable results.",
//   },
//   {
//     step: "03",
//     title: "Guided Recovery & Follow-Up",
//     image: "/image/treatment3.jpg",
//     alt: "Guided Recovery and Aftercare at La Medix",
//     objectClass: "object-[50%_20%]",
//     description:
//       "Our clinic team provides clear post-treatment skincare guidance and follow-up support to help you maintain healthy, long-lasting radiance.",
//   },
// ];

// export default function TreatmentProcedure() {
//   return (
//     <section
//       id="treatment-procedure"
//       aria-labelledby="treatment-procedure-heading"
//       className="w-full scroll-mt-24 bg-white px-5 pt-12 pb-12 sm:px-8 sm:pt-14 sm:pb-14 lg:px-12 lg:pt-16 lg:pb-16"
//     >
//       <div className="mx-auto max-w-8xl">
//         {/* Section Header */}
//         <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
         
//           <h2
//             id="treatment-procedure-heading"
//             className="mt-1.5 text-[30px] font-semibold leading-[1.15] text-[#00583F] sm:text-[36px] lg:text-[40px]"
//           >
//             How Care Works at{" "}
//             <span className="text-[#D6B65C]">La Medix</span>
//           </h2>
//           <div className="mx-auto mt-2.5 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
//           <p className="mt-3 text-[13px] leading-[1.65] text-[#263C32] sm:text-[14px]">
//             Meera Bagh, Paschim Vihar, Delhi La Medix delivers
//             personalized skin, hair, and aesthetic care through a transparent
//             three-step clinical process:
//           </p>
//         </div>

//         {/* 3 Equal Compact Cards */}
//         <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
//           {procedureSteps.map((item) => (
//             <div
//               key={item.title}
//               className="flex flex-col items-center rounded-lg border border-[#E8DCD0] bg-white p-3.5 shadow-xs transition-all duration-200 hover:border-[#D6B65C] hover:shadow-md sm:p-4"
//             >
//               <div className="h-[185px] w-full overflow-hidden rounded-md border border-[#E8DCD0] bg-[#F8F5EF] sm:h-[200px] lg:h-[210px]">
//                 <img
//                   src={item.image}
//                   alt={item.alt}
//                   className={`block h-full w-full select-none object-cover ${item.objectClass} brightness-105 contrast-105`}
//                 />
//               </div>

//               <h3 className="mt-3 mb-1.5 text-center text-[20px] font-semibold leading-snug text-[#00583F] sm:text-[22px]">
//                 {item.title}
//               </h3>

//               <p className="m-0 px-1 text-center text-[12.5px] leading-[1.6] text-[#263C32] sm:text-[13px]">
//                 {item.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


const procedureSteps = [
  {
    step: "01",
    title: "Consultation & Skin Analysis",
    image: "/image/treatment5.jpg",
    alt: "Consultation and Skin Analysis at La Medix",
    objectClass: "object-[50%_20%]",
    description:
      "Visit La Medix for a detailed skin and aesthetic evaluation where our specialists understand your concerns and craft a customized care plan.",
  },
  {
    step: "02",
    title: "Precision Aesthetic Care",
    image: "/image/treatment4.jpg",
    alt: "Precision Aesthetic Treatment at La Medix",
    objectClass: "object-[50%_35%]",
    description:
      "Every session at La Medix is carried out using US-FDA approved technology and gentle clinical protocols for safe, comfortable results.",
  },
  {
    step: "03",
    title: "Guided Recovery & Follow-Up",
    image: "/image/treatment3.jpg",
    alt: "Guided Recovery and Aftercare at La Medix",
    objectClass: "object-[50%_20%]",
    description:
      "Our clinic team provides clear post-treatment skincare guidance and follow-up support to help you maintain healthy, long-lasting radiance.",
  },
];

export default function TreatmentProcedure() {
  return (
    <section
      id="treatment-procedure"
      aria-labelledby="treatment-procedure-heading"
      className="w-full scroll-mt-24 bg-white px-5 pt-12 pb-12 sm:px-8 sm:pt-14 sm:pb-14 lg:px-12 lg:pt-16 lg:pb-16"
    >
      <style>{`
        @keyframes procFromLeft {
          0% {
            opacity: 0;
            transform: translateX(-70px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes procFromRight {
          0% {
            opacity: 0;
            transform: translateX(70px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Scroll-driven (modern browsers) */
        .proc-card {
          animation: linear both;
          animation-timeline: view();
          animation-range: entry 0% cover 35%;
        }
        .proc-card-1 {
          animation-name: procFromLeft;
        }
        .proc-card-2 {
          animation-name: procFromRight;
        }
        .proc-card-3 {
          animation-name: procFromLeft;
        }

        /* Fallback agar scroll-timeline support na ho */
        @supports not (animation-timeline: view()) {
          .proc-card {
            animation-duration: 0.8s;
            animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
          }
          .proc-card-1 { animation-delay: 0.05s; }
          .proc-card-2 { animation-delay: 0.15s; }
          .proc-card-3 { animation-delay: 0.25s; }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .proc-card {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-8xl">
        {/* Section Header */}
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <h2
            id="treatment-procedure-heading"
            className="mt-1.5 text-[30px] font-semibold leading-[1.15] text-[#00583F] sm:text-[36px] lg:text-[40px]"
          >
            How Care Works at{" "}
            <span className="text-[#D6B65C]">La Medix</span>
          </h2>
          <div className="mx-auto mt-2.5 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
          <p className="mt-3 text-[13px] leading-[1.65] text-[#263C32] sm:text-[14px]">
            Meera Bagh, Paschim Vihar, Delhi La Medix delivers personalized
            skin, hair, and aesthetic care through a transparent three-step
            clinical process:
          </p>
        </div>

        {/* 3 Equal Compact Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {procedureSteps.map((item, index) => (
            <div
              key={item.title}
              className={`proc-card proc-card-${index + 1} flex flex-col items-center rounded-lg border border-[#E8DCD0] bg-white p-3.5 shadow-xs transition-all duration-200 hover:border-[#D6B65C] hover:shadow-md sm:p-4`}
            >
              <div className="h-[185px] w-full overflow-hidden rounded-md border border-[#E8DCD0] bg-[#F8F5EF] sm:h-[200px] lg:h-[210px]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className={`block h-full w-full select-none object-cover ${item.objectClass} brightness-105 contrast-105`}
                />
              </div>

              <h3 className="mt-3 mb-1.5 text-center text-[20px] font-semibold leading-snug text-[#00583F] sm:text-[22px]">
                {item.title}
              </h3>

              <p className="m-0 px-1 text-center text-[12.5px] leading-[1.6] text-[#263C32] sm:text-[13px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}