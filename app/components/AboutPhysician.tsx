


// // import Link from "next/link";

// // export default function AboutPhysician() {
// //   return (
// //     <section
// //       id="about-physician"
// //       aria-labelledby="about-physician-heading"
// //       className="w-full  px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
// //     >
// //       <div className="mx-auto max-w-8xl">
// //         {/* Top Centered Heading */}
// //         <div className="mb-4 text-center sm:mb-10">

// //           <h2
// //             id="about-physician-heading"
// //             className="mt-1.5 inline-block font-[family-name:var(--font-cormorant),serif] text-[32px] font-bold leading-[1.15] text-[#00583F] sm:text-[38px] lg:text-[42px]"
// //           >
// //             Best Aesthetic clinic  in{" "}
// //             <span className="text-[#D6B65C]">Delhi</span>
// //           </h2>
// //           <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
// //         </div>

// //         {/* Flex / Grid Layout With Guaranteed Full-Width Text Column */}
// //         <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-start lg:gap-10">
// //           {/* Left Side: Full-Width Paragraphs & CTA */}
// //           <div className="w-full min-w-0 space-y-4 font-[family-name:var(--font-jakarta),sans-serif] text-[14px] leading-[1.78] text-black sm:space-y-5 sm:text-[15px] lg:w-1/2">
// //             <p className="w-full">
// //             La Medix is a well-recognized family and aesthetic clinic in New Delhi, offering advanced solutions for hair restoration, skin rejuvenation, anti-aging, and cosmetic enhancement. With a commitment to personalized care and modern aesthetic treatments, the clinic aims to help individuals look their best and feel more confident
// //             </p>

// //             <p className="w-full">
// //               Specializing in *hair transplant in Delhi, cosmetic dimple creation, and advanced skin care treatments*, La Medix offers a comprehensive range of aesthetic services, including Botox, lip fillers, dermal fillers, laser hair removal, Hydrafacials, and customized pre-wedding beauty packages
// //             </p>

// //             <p className="w-full">
// //               The clinic also focuses on advanced anti-aging treatments, skin tightening, pigmentation management, acne care, and skin rejuvenation procedures to help patients achieve healthy, radiant-looking skin
// //             </p>

// //               <p className="w-full">
// //               At La Medix, every treatment is tailored to individual needs and aesthetic goals. The clinic emphasizes modern technology, professional expertise, personalized consultations, and patient-focused care to deliver natural-looking results
// //             </p>

// //               <p className="w-full">
// //                 Whether you are looking for the best hair transplant clinic in New Delhi, professional dimple creation treatment, or advanced skin care and aesthetic solutions, La Medix strives to provide a comprehensive destination for your beauty and wellness needs
              
// //             </p>


// //             <div className="pt-2">
// //               <Link
// //                 href="/about"
// //                 className="inline-flex items-center gap-2 rounded-sm bg-[#00583F] px-6 py-2.5 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-[14px]"
// //               >
// //                 <span>Read More About Us</span>
// //                 <span aria-hidden="true">&rarr;</span>
// //               </Link>
// //             </div>
// //           </div>

// //           {/* Right Side: Collage Image Box */}
// //           <div className="w-full min-w-0 lg:w-1/2">
// //             <div className="overflow-hidden rounded-sm bg-[#00583F] p-2 shadow-sm sm:p-2.5">
// //               <img
// //                 src="/image/about.png"
// //                 alt="Aesthetic Skin and Laser Treatments in Delhi"
// //                 className="block h-[460px] w-full select-none rounded-lg object-cover object-top sm:h-[540px] lg:h-[600px]"
// //               />
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// import Link from "next/link";

// export default function AboutPhysician() {
//   return (
//     <section
//       id="about-physician"
//       aria-labelledby="about-physician-heading"
//       className="w-full px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
//     >
//       <style>{`
//         /* Pure CSS scroll-driven animation (supported browsers) */
//         @keyframes aboutFromRight {
//           0% {
//             opacity: 0;
//             transform: translateX(70px);
//           }
//           100% {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }
//         @keyframes aboutFromLeft {
//           0% {
//             opacity: 0;
//             transform: translateX(-70px);
//           }
//           100% {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         .about-text-scroll {
//           animation: aboutFromRight linear both;
//           animation-timeline: view();
//           animation-range: entry 0% cover 35%;
//         }
//         .about-image-scroll {
//           animation: aboutFromLeft linear both;
//           animation-timeline: view();
//           animation-range: entry 0% cover 35%;
//         }

//         /* Fallback: agar scroll-timeline support na ho to simple fade-up */
//         @supports not (animation-timeline: view()) {
//           .about-text-scroll {
//             animation: aboutFromRight 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
//           }
//           .about-image-scroll {
//             animation: aboutFromLeft 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
//             animation-delay: 0.15s;
//           }
//         }

//         /* Accessibility: motion kam chahiye to animation band */
//         @media (prefers-reduced-motion: reduce) {
//           .about-text-scroll,
//           .about-image-scroll {
//             animation: none !important;
//             opacity: 1 !important;
//             transform: none !important;
//           }
//         }
//       `}</style>

//       <div className="mx-auto max-w-8xl">
//         {/* Top Centered Heading */}
//         <div className="mb-4 text-center sm:mb-10">
//           <h2
//             id="about-physician-heading"
//             className="mt-1.5 inline-block font-[family-name:var(--font-cormorant),serif] text-[32px] font-bold leading-[1.15] text-[#00583F] sm:text-[38px] lg:text-[42px]"
//           >
//             Best Aesthetic clinic in{" "}
//             <span className="text-[#D6B65C]">Delhi</span>
//           </h2>
//           <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
//         </div>

//         {/* Flex / Grid Layout */}
//         <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-start lg:gap-10">
//           {/* Left Side: RIGHT se aaye */}
//           <div className="about-text-scroll w-full min-w-0 space-y-4 font-[family-name:var(--font-jakarta),sans-serif] text-[14px] leading-[1.78] text-black sm:space-y-5 sm:text-[15px] lg:w-1/2">
//             <p className="w-full">
//               La Medix is a well-recognized family and aesthetic clinic in New
//               Delhi, offering advanced solutions for hair restoration, skin
//               rejuvenation, anti-aging, and cosmetic enhancement. With a
//               commitment to personalized care and modern aesthetic treatments,
//               the clinic aims to help individuals look their best and feel more
//               confident
//             </p>

//             <p className="w-full">
//               Specializing in hair transplant in Delhi, cosmetic dimple
//               creation, and advanced skin care treatments, La Medix offers a
//               comprehensive range of aesthetic services, including Botox, lip
//               fillers, dermal fillers, laser hair removal, Hydrafacials, and
//               customized pre-wedding beauty packages
//             </p>

//             <p className="w-full">
//               The clinic also focuses on advanced anti-aging treatments, skin
//               tightening, pigmentation management, acne care, and skin
//               rejuvenation procedures to help patients achieve healthy,
//               radiant-looking skin
//             </p>

//             <p className="w-full">
//               At La Medix, every treatment is tailored to individual needs and
//               aesthetic goals. The clinic emphasizes modern technology,
//               professional expertise, personalized consultations, and
//               patient-focused care to deliver natural-looking results
//             </p>

//             <p className="w-full">
//               Whether you are looking for the best hair transplant clinic in
//               New Delhi, professional dimple creation treatment, or advanced
//               skin care and aesthetic solutions, La Medix strives to provide a
//               comprehensive destination for your beauty and wellness needs
//             </p>

          
//           </div>
// {/* Right Side: LEFT se aaye */}
// <div className="about-image-scroll w-full min-w-0 lg:w-1/2">
//   <div className="overflow-hidden rounded-lg bg-[#F8F5EF]">
//     <img
//       src="/aboutimageall/hari1.png"
//       alt="Aesthetic Skin and Laser Treatments in Delhi"
//       className="block h-auto w-full select-none object-contain"
//     />
//   </div>
// </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import Link from "next/link";

export default function AboutPhysician() {
  return (
    <section
      id="about-physician"
      aria-labelledby="about-physician-heading"
      className="w-full px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      <style>{`
        @keyframes aboutFromRight {
          0% {
            opacity: 0;
            transform: translateX(70px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes aboutFromLeft {
          0% {
            opacity: 0;
            transform: translateX(-70px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .about-text-scroll {
          animation: aboutFromRight linear both;
          animation-timeline: view();
          animation-range: entry 0% cover 35%;
        }
        .about-image-scroll {
          animation: aboutFromLeft linear both;
          animation-timeline: view();
          animation-range: entry 0% cover 35%;
        }

        @supports not (animation-timeline: view()) {
          .about-text-scroll {
            animation: aboutFromRight 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
          }
          .about-image-scroll {
            animation: aboutFromLeft 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
            animation-delay: 0.15s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-text-scroll,
          .about-image-scroll {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-8xl">
        {/* Top Centered Heading */}
        <div className="mb-4 text-center sm:mb-10">
          <h2
            id="about-physician-heading"
            className="mt-1.5 inline-block font-[family-name:var(--font-cormorant),serif] text-[32px] font-bold leading-[1.15] text-[#00583F] sm:text-[38px] lg:text-[42px]"
          >
            Best Aesthetic clinic in{" "}
            <span className="text-[#D6B65C]">Delhi</span>
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
        </div>

        {/* Flex / Grid Layout */}
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-start lg:gap-10">
          {/* Left Side: RIGHT se aaye */}
          <div className="about-text-scroll w-full min-w-0 space-y-4 font-[family-name:var(--font-jakarta),sans-serif] text-[14px] leading-[1.78] text-black sm:space-y-5 sm:text-[15px] lg:w-1/2">
            <p className="w-full">
              La Medix is a well-recognized family and aesthetic clinic in New
              Delhi, offering advanced solutions for hair restoration, skin
              rejuvenation, anti-aging, and cosmetic enhancement. With a
              commitment to personalized care and modern aesthetic treatments,
              the clinic aims to help individuals look their best and feel more
              confident
            </p>

            <p className="w-full">
              Specializing in hair transplant in Delhi, cosmetic dimple
              creation, and advanced skin care treatments, La Medix offers a
              comprehensive range of aesthetic services, including Botox, lip
              fillers, dermal fillers, laser hair removal, Hydrafacials, and
              customized pre-wedding beauty packages
            </p>

            <p className="w-full">
              The clinic also focuses on advanced anti-aging treatments, skin
              tightening, pigmentation management, acne care, and skin
              rejuvenation procedures to help patients achieve healthy,
              radiant-looking skin
            </p>

            <p className="w-full">
              At La Medix, every treatment is tailored to individual needs and
              aesthetic goals. The clinic emphasizes modern technology,
              professional expertise, personalized consultations, and
              patient-focused care to deliver natural-looking results
            </p>

            <p className="w-full">
              Whether you are looking for the best hair transplant clinic in
              New Delhi, professional dimple creation treatment, or advanced
              skin care and aesthetic solutions, La Medix strives to provide a
              comprehensive destination for your beauty and wellness needs
            </p>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-sm bg-[#00583F] px-6 py-2.5 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-[14px]"
              >
                <span>Read More About Us</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Right Side: Full clean image aligned with section */}
          <div className="about-image-scroll w-full min-w-0 lg:sticky lg:top-24 lg:w-1/2">
            <div className="overflow-hidden">
              <img
                src="/aboutimageall/hari1.png"
                alt="Aesthetic Skin and Laser Treatments in Delhi"
                className="block h-[420px] w-full select-none object-cover object-bottom sm:h-[500px] lg:h-[560px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}