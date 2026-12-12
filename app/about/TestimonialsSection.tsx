// "use client";

// import React, { useState } from "react";

// const TESTIMONIALS = [
//   {
//     id: "sneha-r",
//     quote: "Excellent service and amazing results! Highly recommended.",
//     author: "Sneha R., New Delhi",
//     treatment: "HydraFacial & Skin Glow",
//     image:
//       "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
//     fallbackText: "SR",
//     rating: 5,
//   },
//   {
//     id: "rahul-k",
//     quote: "Professional, friendly and truly caring team.",
//     author: "Rahul K., Gurugram",
//     treatment: "Hair Restoration",
//     image:
//       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
//     fallbackText: "RK",
//     rating: 5,
//   },
//   {
//     id: "anjali-m",
//     quote: "A life-changing experience! Thank you Aesthetic Clinic.",
//     author: "Anjali M., South Delhi",
//     treatment: "Laser Hair Reduction",
//     image:
//       "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
//     fallbackText: "AM",
//     rating: 5,
//   },
//   {
//     id: "priya-v",
//     quote: "Very hygienic clinic and honest guidance without any pressure.",
//     author: "Priya V., Noida",
//     treatment: "Chemical Peel & Brightening",
//     image:
//       "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
//     fallbackText: "PV",
//     rating: 5,
//   },
//   {
//     id: "vikram-s",
//     quote: "Natural-looking results and smooth follow-up care from start to finish.",
//     author: "Vikram S., New Delhi",
//     treatment: "Anti-Aging Consultation",
//     image:
//       "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
//     fallbackText: "VS",
//     rating: 5,
//   },
//   {
//     id: "meera-n",
//     quote: "My skin texture improved visibly in just three sessions. Truly grateful!",
//     author: "Meera N., Dwarka",
//     treatment: "Skin Rejuvenation",
//     image:
//       "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
//     fallbackText: "MN",
//     rating: 5,
//   },
// ];

// function PatientAvatar({ item }) {
//   const [imgError, setImgError] = useState(false);

//   if (imgError) {
//     return (
//       <div
//         aria-label={item.author}
//         className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D6B65C] bg-[#00583F] text-xs font-bold tracking-wider text-white"
//       >
//         {item.fallbackText}
//       </div>
//     );
//   }

//   return (
//     <img
//       src={item.image}
//       alt={item.author}
//       onError={() => setImgError(true)}
//       className="h-12 w-12 shrink-0 rounded-full border border-[#D6B65C] object-cover"
//     />
//   );
// }

// function StarIcon({ className = "h-3.5 w-3.5" }) {
//   return (
//     <svg
//       aria-hidden="true"
//       viewBox="0 0 20 20"
//       fill="currentColor"
//       className={`${className} shrink-0 select-none`}
//     >
//       <path d="M10 1.8l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.8l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.8z" />
//     </svg>
//   );
// }

// function ChevronIcon({ direction = "left", className = "h-4 w-4" }) {
//   return (
//     <svg
//       aria-hidden="true"
//       viewBox="0 0 20 20"
//       fill="none"
//       className={`${className} shrink-0 select-none`}
//     >
//       {direction === "left" ? (
//         <path
//           d="M12.5 15L7.5 10L12.5 5"
//           stroke="currentColor"
//           strokeWidth="2"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//       ) : (
//         <path
//           d="M7.5 5L12.5 10L7.5 15"
//           stroke="currentColor"
//           strokeWidth="2"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//       )}
//     </svg>
//   );
// }

// export default function TestimonialsSection() {
//   const [startIndex, setStartIndex] = useState(0);
//   const visibleCount = 3;

//   const handlePrev = () => {
//     setStartIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
//   };

//   const handleNext = () => {
//     setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
//   };

//   const visibleTestimonials = Array.from({ length: visibleCount }, (_, idx) => {
//     return TESTIMONIALS[(startIndex + idx) % TESTIMONIALS.length];
//   });

//   return (
//     <section
//       id="sec-testimonials"
//       aria-labelledby="testimonials-heading"
//       className="relative w-full max-w-none scroll-mt-24 border-t border-[#E8DCD0] bg-[#F8F5EF] px-0 py-10 font-[family-name:var(--font-jakarta),sans-serif] sm:py-12"
//     >
//       <div className="w-full px-6 sm:px-8">
//         {/* Centered Decorative Divider Heading */}
//         <div className="mb-8 text-center sm:mb-9">
//           <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
//             Patient Experiences &bull; Trusted Care
//           </p>
//           <div className="mt-1.5 flex items-center justify-center gap-3 sm:gap-4">
//             <span
//               aria-hidden="true"
//               className="h-[1px] w-10 bg-[#D6B65C] sm:w-24"
//             />
//             <h2
//               id="testimonials-heading"
//               className="text-center font-[family-name:var(--font-cormorant),serif] text-2xl font-bold tracking-tight text-[#00583F] sm:text-3xl lg:text-[34px]"
//             >
//               What Our Patients <span className="text-[#D6B65C]">Say</span>
//             </h2>
//             <span
//               aria-hidden="true"
//               className="h-[1px] w-10 bg-[#D6B65C] sm:w-24"
//             />
//           </div>
//         </div>

//         {/* 6-Card Interactive Slider */}
//         <div className="relative w-full">
//           {/* Desktop Prev Arrow */}
//           <button
//             type="button"
//             onClick={handlePrev}
//             aria-label="Previous testimonials"
//             className="absolute top-1/2 left-2 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] shadow-xs transition-colors hover:bg-[#00583F] hover:text-white sm:flex"
//           >
//             <ChevronIcon direction="left" />
//           </button>

//           {/* Desktop Next Arrow */}
//           <button
//             type="button"
//             onClick={handleNext}
//             aria-label="Next testimonials"
//             className="absolute top-1/2 right-2 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] shadow-xs transition-colors hover:bg-[#00583F] hover:text-white sm:flex"
//           >
//             <ChevronIcon direction="right" />
//           </button>

//           {/* Visible 3 Cards */}
//           <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
//             {visibleTestimonials.map((item) => (
//               <article
//                 key={item.id}
//                 className="flex min-h-[210px] flex-col justify-between rounded-xl border border-[#E8DCD0] bg-white p-5 shadow-2xs transition-all duration-200 hover:border-[#D6B65C] hover:shadow-md"
//               >
//                 <div>
//                   <div className="mb-2 flex items-center justify-between">
//                     <span
//                       aria-hidden="true"
//                       className="font-[family-name:var(--font-cormorant),serif] text-3xl font-bold leading-none text-[#D6B65C]"
//                     >
//                       &ldquo;
//                     </span>

//                     <div
//                       className="flex items-center gap-0.5 text-[#D6B65C]"
//                       aria-label={`${item.rating} out of 5 stars`}
//                     >
//                       {Array.from({ length: item.rating }).map((_, idx) => (
//                         <StarIcon key={idx} className="h-3.5 w-3.5" />
//                       ))}
//                     </div>
//                   </div>

//                   <p className="text-xs leading-[1.7] text-[#263C32] sm:text-sm">
//                     &ldquo;{item.quote}&rdquo;
//                   </p>
//                 </div>

//                 <div className="mt-4 flex items-center gap-3 border-t border-[#E8DCD0] pt-3.5">
//                   <PatientAvatar item={item} />

//                   <div className="min-w-0">
//                     <h3 className="truncate font-[family-name:var(--font-cormorant),serif] text-base font-bold text-[#00583F] sm:text-[17px]">
//                       {item.author}
//                     </h3>
//                     <p className="truncate text-[11px] font-medium text-[#263C32]/75">
//                       {item.treatment}
//                     </p>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {/* Bottom Dots & Mobile Controls */}
//           <div className="mt-6 flex items-center justify-center gap-3">
//             <button
//               type="button"
//               onClick={handlePrev}
//               aria-label="Previous slide"
//               className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] transition hover:bg-[#00583F] hover:text-white sm:hidden"
//             >
//               <ChevronIcon direction="left" className="h-3.5 w-3.5" />
//             </button>

//             <div className="flex items-center gap-2">
//               {TESTIMONIALS.map((item, index) => {
//                 const isActive = startIndex === index;
//                 return (
//                   <button
//                     key={item.id}
//                     type="button"
//                     onClick={() => setStartIndex(index)}
//                     aria-label={`Go to review ${index + 1}`}
//                     className={`h-2 cursor-pointer rounded-full transition-all ${
//                       isActive
//                         ? "w-6 bg-[#00583F]"
//                         : "w-2 bg-[#D6B65C]/50 hover:bg-[#D6B65C]"
//                     }`}
//                   />
//                 );
//               })}
//             </div>

//             <button
//               type="button"
//               onClick={handleNext}
//               aria-label="Next slide"
//               className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] transition hover:bg-[#00583F] hover:text-white sm:hidden"
//             >
//               <ChevronIcon direction="right" className="h-3.5 w-3.5" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import React, { useState } from "react";

interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  treatment: string;
  image: string;
  fallbackText: string;
  rating: number;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "sneha-r",
    quote: "Excellent service and amazing results! Highly recommended.",
    author: "Sneha R., New Delhi",
    treatment: "HydraFacial & Skin Glow",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    fallbackText: "SR",
    rating: 5,
  },
  {
    id: "rahul-k",
    quote: "Professional, friendly and truly caring team.",
    author: "Rahul K., Gurugram",
    treatment: "Hair Restoration",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    fallbackText: "RK",
    rating: 5,
  },
  {
    id: "anjali-m",
    quote: "A life-changing experience! Thank you Aesthetic Clinic.",
    author: "Anjali M., South Delhi",
    treatment: "Laser Hair Reduction",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    fallbackText: "AM",
    rating: 5,
  },
  {
    id: "priya-v",
    quote: "Very hygienic clinic and honest guidance without any pressure.",
    author: "Priya V., Noida",
    treatment: "Chemical Peel & Brightening",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    fallbackText: "PV",
    rating: 5,
  },
  {
    id: "vikram-s",
    quote: "Natural-looking results and smooth follow-up care from start to finish.",
    author: "Vikram S., New Delhi",
    treatment: "Anti-Aging Consultation",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    fallbackText: "VS",
    rating: 5,
  },
  {
    id: "meera-n",
    quote: "My skin texture improved visibly in just three sessions. Truly grateful!",
    author: "Meera N., Dwarka",
    treatment: "Skin Rejuvenation",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    fallbackText: "MN",
    rating: 5,
  },
];

function PatientAvatar({ item }: { item: TestimonialItem }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        aria-label={item.author}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D6B65C] bg-[#00583F] text-xs font-bold tracking-wider text-white"
      >
        {item.fallbackText}
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={item.author}
      onError={() => setImgError(true)}
      className="h-12 w-12 shrink-0 rounded-full border border-[#D6B65C] object-cover"
    />
  );
}

function StarIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`${className} shrink-0 select-none`}
    >
      <path d="M10 1.8l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.8l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.8z" />
    </svg>
  );
}

function ChevronIcon({
  direction = "left",
  className = "h-4 w-4",
}: {
  direction?: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className={`${className} shrink-0 select-none`}
    >
      {direction === "left" ? (
        <path
          d="M12.5 15L7.5 10L12.5 5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M7.5 5L12.5 10L7.5 15"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState<number>(0);
  const visibleCount = 3;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const visibleTestimonials: TestimonialItem[] = Array.from(
    { length: visibleCount },
    (_, idx) => TESTIMONIALS[(startIndex + idx) % TESTIMONIALS.length]
  );

  return (
    <section
      id="sec-testimonials"
      aria-labelledby="testimonials-heading"
      className="relative w-full max-w-none scroll-mt-24 border-t border-[#E8DCD0] bg-[#F8F5EF] px-0 py-10 font-[family-name:var(--font-jakarta),sans-serif] sm:py-12"
    >
      <div className="w-full px-6 sm:px-8">
        {/* Centered Decorative Divider Heading */}
        <div className="mb-8 text-center sm:mb-9">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
            Patient Experiences &bull; Trusted Care
          </p>
          <div className="mt-1.5 flex items-center justify-center gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="h-[1px] w-10 bg-[#D6B65C] sm:w-24"
            />
            <h2
              id="testimonials-heading"
              className="text-center font-[family-name:var(--font-cormorant),serif] text-2xl font-bold tracking-tight text-[#00583F] sm:text-3xl lg:text-[34px]"
            >
              What Our Patients <span className="text-[#D6B65C]">Say</span>
            </h2>
            <span
              aria-hidden="true"
              className="h-[1px] w-10 bg-[#D6B65C] sm:w-24"
            />
          </div>
        </div>

        {/* 6-Card Interactive Slider */}
        <div className="relative w-full">
          {/* Desktop Prev Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonials"
            className="absolute top-1/2 left-2 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] shadow-xs transition-colors hover:bg-[#00583F] hover:text-white sm:flex"
          >
            <ChevronIcon direction="left" />
          </button>

          {/* Desktop Next Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonials"
            className="absolute top-1/2 right-2 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] shadow-xs transition-colors hover:bg-[#00583F] hover:text-white sm:flex"
          >
            <ChevronIcon direction="right" />
          </button>

          {/* Visible 3 Cards */}
          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
            {visibleTestimonials.map((item) => (
              <article
                key={item.id}
                className="flex min-h-[210px] flex-col justify-between rounded-xl border border-[#E8DCD0] bg-white p-5 shadow-2xs transition-all duration-200 hover:border-[#D6B65C] hover:shadow-md"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span
                      aria-hidden="true"
                      className="font-[family-name:var(--font-cormorant),serif] text-3xl font-bold leading-none text-[#D6B65C]"
                    >
                      &ldquo;
                    </span>

                    <div
                      className="flex items-center gap-0.5 text-[#D6B65C]"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <StarIcon key={idx} className="h-3.5 w-3.5" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs leading-[1.7] text-[#263C32] sm:text-sm">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-3 border-t border-[#E8DCD0] pt-3.5">
                  <PatientAvatar item={item} />

                  <div className="min-w-0">
                    <h3 className="truncate font-[family-name:var(--font-cormorant),serif] text-base font-bold text-[#00583F] sm:text-[17px]">
                      {item.author}
                    </h3>
                    <p className="truncate text-[11px] font-medium text-[#263C32]/75">
                      {item.treatment}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Dots & Mobile Controls */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] transition hover:bg-[#00583F] hover:text-white sm:hidden"
            >
              <ChevronIcon direction="left" className="h-3.5 w-3.5" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, index) => {
                const isActive = startIndex === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStartIndex(index)}
                    aria-label={`Go to review ${index + 1}`}
                    className={`h-2 cursor-pointer rounded-full transition-all ${
                      isActive
                        ? "w-6 bg-[#00583F]"
                        : "w-2 bg-[#D6B65C]/50 hover:bg-[#D6B65C]"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] transition hover:bg-[#00583F] hover:text-white sm:hidden"
            >
              <ChevronIcon direction="right" className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}