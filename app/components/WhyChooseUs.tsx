// const whyChooseUsItems = [
//   {
//     title: "Experienced Specialists",
//     image: "/image/byused.jpeg",
//     alt: "Experienced Aesthetic Specialists at La Medix",
//     description:
//       "Our certified aesthetic specialists bring years of clinical experience and a deep understanding of modern treatment techniques to deliver safe, reliable, and natural-looking outcomes.",
//   },
//   {
//     title: "Modern Clinic",
//     image: "/image/byused1.jpeg",
//     alt: "Modern Clinic Equipment and Setup at La Medix",
//     description:
//       "La Medix is equipped with advanced, state-of-the-art aesthetic technology and follows updated dermatology standards to ensure safe, comfortable procedures for every patient.",
//   },
//   {
//     title: "Proven Success",
//     image: "/image/byused2.jpeg",
//     alt: "Proven Patient Care Success at La Medix",
//     description:
//       "With a large community of satisfied patients and consistent clinical results, our careful, evidence-based approach has earned lasting trust across skin and hair treatments.",
//   },
//   {
//     title: "Complete Care",
//     image: "/image/byused3.jpeg",
//     alt: "Complete Patient Consultation and Care at La Medix",
//     description:
//       "At La Medix, we believe in end-to-end patient care—offering personalized guidance from your initial skin consultation through treatment and post-procedure follow-ups.",
//   },
// ];

// export default function WhyChooseUs() {
//   return (
//     <section
//       id="why-choose-us"
//       aria-labelledby="why-choose-us-heading"
//       className="w-full px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-16 lg:px-12 lg:pt-12 lg:pb-20"
//     >
//       <div className="mx-auto max-w-7xl">
//         {/* Top Heading & Subtitle */}
//         <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-11">
         
//           <h2
//             id="why-choose-us-heading"
//             className="mt-1.5 text-[30px] font-semibold leading-[1.15] text-[#00583F] sm:text-[36px] lg:text-[40px]"
//           >
//             Why Choose <span className="text-[#D6B65C]">La Medix</span>
//           </h2>
//           <div className="mx-auto mt-2.5 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
//           <p className="mt-3 text-[13px] leading-relaxed text-black sm:text-[14px]">
//             Choosing the right clinic matters when opting for aesthetic and
//             skin care treatments. Here is why patients trust La Medix for
//             safe, personalized results:
//           </p>
//         </div>

//         {/* 4-Column Cards Grid */}
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
//           {whyChooseUsItems.map((item) => (
//             <article
//               key={item.title}
//               className="flex flex-col overflow-hidden rounded-sm border border-[#E8DCD0] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E8DCD0] hover:shadow-md"
//             >
//               {/* Top Image */}
//               <div className="h-44 w-full overflow-hidden bg-[#E8DCD0]/40 sm:h-48">
//                 <img
//                   src={item.image}
//                   alt={item.alt}
//                   className="block h-full w-full select-none object-cover object-top"
//                 />
//               </div>

//               {/* Card Body */}
//               <div className="flex flex-1 flex-col p-5 text-center">
//                 <h3 className="mb-2 text-[20px] font-bold leading-snug text-[#00583F] sm:text-[22px]">
//                   {item.title}
//                 </h3>
//                 <p className="text-[13px] leading-[1.7] text-black">
//                   {item.description}
//                 </p>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

const whyChooseUsItems = [
  {
    title: "Experienced Specialists",
    image: "/image/byused.jpeg",
    alt: "Experienced Aesthetic Specialists at La Medix",
    description:
      "Our certified aesthetic specialists bring years of clinical experience and a deep understanding of modern treatment techniques to deliver safe, reliable, and natural-looking outcomes.",
  },
  {
    title: "Modern Clinic",
    image: "/image/byused1.jpeg",
    alt: "Modern Clinic Equipment and Setup at La Medix",
    description:
      "La Medix is equipped with advanced, state-of-the-art aesthetic technology and follows updated dermatology standards to ensure safe, comfortable procedures for every patient.",
  },
  {
    title: "Proven Success",
    image: "/image/byused2.jpeg",
    alt: "Proven Patient Care Success at La Medix",
    description:
      "With a large community of satisfied patients and consistent clinical results, our careful, evidence-based approach has earned lasting trust across skin and hair treatments.",
  },
  {
    title: "Complete Care",
    image: "/image/byused3.jpeg",
    alt: "Complete Patient Consultation and Care at La Medix",
    description:
      "At La Medix, we believe in end-to-end patient care—offering personalized guidance from your initial skin consultation through treatment and post-procedure follow-ups.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="w-full px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-16 lg:px-12 lg:pt-12 lg:pb-20"
    >
      <style>{`
        @keyframes whyCardUp {
          0% {
            opacity: 0;
            transform: translateY(50px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Scroll-driven (modern browsers) */
        .why-card {
          animation: whyCardUp linear both;
          animation-timeline: view();
          animation-range: entry 0% cover 35%;
        }
        .why-card-1 { animation-delay: 0s; }
        .why-card-2 { animation-delay: 0.1s; }
        .why-card-3 { animation-delay: 0.2s; }
        .why-card-4 { animation-delay: 0.3s; }

        /* Fallback agar scroll-timeline support na ho */
        @supports not (animation-timeline: view()) {
          .why-card {
            animation: whyCardUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
          }
          .why-card-1 { animation-delay: 0.05s; }
          .why-card-2 { animation-delay: 0.15s; }
          .why-card-3 { animation-delay: 0.25s; }
          .why-card-4 { animation-delay: 0.35s; }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .why-card {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl">
        {/* Top Heading & Subtitle */}
        <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-11">
          <h2
            id="why-choose-us-heading"
            className="mt-1.5 text-[30px] font-semibold leading-[1.15] text-[#00583F] sm:text-[36px] lg:text-[40px]"
          >
            Why Choose <span className="text-[#D6B65C]">La Medix</span>
          </h2>
          <div className="mx-auto mt-2.5 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
          <p className="mt-3 text-[13px] leading-relaxed text-black sm:text-[14px]">
            Choosing the right clinic matters when opting for aesthetic and
            skin care treatments. Here is why patients trust La Medix for
            safe, personalized results:
          </p>
        </div>

        {/* 4-Column Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {whyChooseUsItems.map((item, index) => (
            <article
              key={item.title}
              className={`why-card why-card-${index + 1} flex flex-col overflow-hidden rounded-sm border border-[#E8DCD0] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E8DCD0] hover:shadow-md`}
            >
              {/* Top Image */}
              <div className="h-44 w-full overflow-hidden bg-[#E8DCD0]/40 sm:h-48">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="block h-full w-full select-none object-cover object-top"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5 text-center">
                <h3 className="mb-2 text-[20px] font-bold leading-snug text-[#00583F] sm:text-[22px]">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-[1.7] text-black">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}