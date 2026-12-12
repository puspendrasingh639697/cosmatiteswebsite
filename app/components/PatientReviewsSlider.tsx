// "use client";

// import { useState } from "react";

// const reviews = [
//   {
//     id: 1,
//     name: "Kajal Singh",
//     avatarText: "K",
//     avatarBg: "bg-[#00583F]",
//     timeAgo: "2 years ago",
//     rating: 5,
//     excerpt:
//       "I am taking the laser hair removal treatment from Dr. Neha Batra. Her services are top-notch with the best an...",
//     fullReview:
//       "I am taking the laser hair removal treatment from Dr. Neha Batra. Her services are top-notch with the best and safest equipment, hygienic environment, and clear guidance at every visit.",
//   },
//   {
//     id: 2,
//     name: "Rahul Kurmi",
//     avatarText: "R",
//     avatarBg: "bg-[#263C32]",
//     timeAgo: "2 years ago",
//     rating: 5,
//     excerpt:
//       "Excellent services by the clinic. I liked the healthy atmosphere of the clinic. The price of the Cosmelan Peel...",
//     fullReview:
//       "Excellent services by the clinic. I liked the healthy atmosphere of the clinic. The price of the Cosmelan Peel is very reasonable and the results on pigmentation have been great.",
//   },
//   {
//     id: 3,
//     name: "PALLAVI NAGAM",
//     avatarText: "✦",
//     avatarBg: "bg-[#00583F]",
//     timeAgo: "2 years ago",
//     rating: 5,
//     excerpt:
//       "I got the Best Laser Hair Removal Treatment in Delhi. I didn't experience any discomfort or pain during...",
//     fullReview:
//       "I got the Best Laser Hair Removal Treatment in Delhi. I didn't experience any discomfort or pain during the sessions and my skin feels much smoother.",
//   },
//   {
//     id: 4,
//     name: "Ananya Verma",
//     avatarText: "A",
//     avatarBg: "bg-[#263C32]",
//     timeAgo: "1 year ago",
//     rating: 5,
//     excerpt:
//       "Very warm and professional experience. Dr. Neha explained every step clearly before starting my HydraFacial...",
//     fullReview:
//       "Very warm and professional experience. Dr. Neha explained every step clearly before starting my HydraFacial session and my skin looked glowing right away.",
//   },
// ];

// function GoogleBadgeIcon() {
//   return (
//     <svg
//       aria-hidden="true"
//       viewBox="0 0 24 24"
//       className="h-5 w-5 shrink-0 select-none"
//     >
//       <path
//         fill="#4285F4"
//         d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
//       />
//       <path
//         fill="#34A853"
//         d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.1C3.23 21.3 7.31 24 12 24z"
//       />
//       <path
//         fill="#FBBC05"
//         d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.62H1.26A11.97 11.97 0 0 0 0 12c0 1.93.46 3.76 1.26 5.38l4.02-3.1z"
//       />
//       <path
//         fill="#EA4335"
//         d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.7 1.26 6.62l4.02 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
//       />
//     </svg>
//   );
// }

// function VerifiedBlueTick() {
//   return (
//     <span
//       aria-hidden="true"
//       className="inline-flex h-4 w-4 shrink-0 select-none items-center justify-center rounded-full bg-[#3b82f6] text-white"
//     >
//       <svg viewBox="0 0 16 16" fill="none" className="h-2.5 w-2.5">
//         <path
//           d="M3.5 8.5L6.5 11.5L12.5 4.5"
//           stroke="currentColor"
//           strokeWidth="2.2"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//       </svg>
//     </span>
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

// export default function PatientReviewsSlider() {
//   const [startIndex, setStartIndex] = useState(0);
//   const [expandedId, setExpandedId] = useState(null);

//   const visibleCount = 3;

//   const handlePrev = () => {
//     setStartIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
//   };

//   const handleNext = () => {
//     setStartIndex((prev) => (prev + 1) % reviews.length);
//   };

//   const visibleReviews = Array.from({ length: visibleCount }, (_, idx) => {
//     return reviews[(startIndex + idx) % reviews.length];
//   });

//   return (
//     <section
//       id="patient-reviews"
//       aria-labelledby="patient-reviews-heading"
//       className="w-full scroll-mt-24 border-t border-[#E8DCD0] bg-[#F8F5EF] font-[family-name:var(--font-jakarta),sans-serif]"
//     >
//       {/* Reviews Slider Area */}
//       <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
//         <div className="mb-8 text-center sm:mb-10">
//           <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
//             Verified Patient Stories
//           </p>
//           <h2
//             id="patient-reviews-heading"
//             className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-2xl font-semibold leading-[1.15] text-[#00583F] sm:text-3xl lg:text-[36px]"
//           >
//             Check What Our Patients{" "}
//             <span className="text-[#D6B65C]">Say About Us</span>
//           </h2>
//           <div className="mx-auto mt-2.5 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
//         </div>

//         <div className="flex flex-col items-center gap-6 lg:flex-row lg:gap-8">
//           {/* Left Rating Summary */}
//           <div className="flex w-full shrink-0 flex-col items-center justify-center rounded-lg border border-[#E8DCD0] bg-white px-4 py-6 text-center shadow-xs lg:w-[215px]">
//             <p className="text-sm font-bold uppercase tracking-wider text-[#00583F] sm:text-[15px]">
//               EXCELLENT
//             </p>

//             <div
//               aria-label="5 out of 5 stars"
//               className="mt-1.5 flex items-center justify-center gap-1 leading-none text-[#D6B65C]"
//             >
//               <StarIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
//               <StarIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
//               <StarIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
//               <StarIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
//               <StarIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
//             </div>

//             <p className="mt-2 text-xs text-[#263C32]">
//               Based on{" "}
//               <strong className="font-bold text-[#00583F]">106 reviews</strong>
//             </p>

//             <div className="mt-2 flex select-none items-center justify-center text-xl font-semibold tracking-tight sm:text-2xl">
//               <span className="text-[#4285F4]">G</span>
//               <span className="text-[#EA4335]">o</span>
//               <span className="text-[#FBBC05]">o</span>
//               <span className="text-[#4285F4]">g</span>
//               <span className="text-[#34A853]">l</span>
//               <span className="text-[#EA4335]">e</span>
//             </div>
//           </div>

//           {/* Right 3 Review Cards + Slider Controls */}
//           <div className="relative w-full flex-1">
//             {/* Previous Button */}
//             <button
//               type="button"
//               onClick={handlePrev}
//               aria-label="Previous patient reviews"
//               className="absolute top-1/2 -left-3.5 z-10 hidden h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] shadow-xs transition hover:bg-[#00583F] hover:text-white sm:flex"
//             >
//               <ChevronIcon direction="left" />
//             </button>

//             {/* Next Button */}
//             <button
//               type="button"
//               onClick={handleNext}
//               aria-label="Next patient reviews"
//               className="absolute top-1/2 -right-3.5 z-10 hidden h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] shadow-xs transition hover:bg-[#00583F] hover:text-white sm:flex"
//             >
//               <ChevronIcon direction="right" />
//             </button>

//             <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
//               {visibleReviews.map((item) => {
//                 const isExpanded = expandedId === item.id;

//                 return (
//                   <article
//                     key={item.id}
//                     className="flex min-h-[245px] flex-col justify-between rounded-lg border border-[#E8DCD0] bg-white px-5 py-6 shadow-xs transition-all duration-200 hover:border-[#D6B65C] hover:shadow-md"
//                   >
//                     <div>
//                       <div className="flex items-start justify-between gap-2">
//                         <div className="flex min-w-0 items-center gap-3">
//                           <div
//                             className={`flex h-10 w-10 shrink-0 select-none items-center justify-center rounded-full border border-[#D6B65C] ${item.avatarBg} text-sm font-semibold text-white`}
//                           >
//                             {item.avatarText}
//                           </div>

//                           <div className="min-w-0">
//                             <h3 className="truncate font-[family-name:var(--font-cormorant),serif] text-base font-semibold text-[#00583F] sm:text-lg">
//                               {item.name}
//                             </h3>
//                             <p className="mt-0.5 text-[11px] text-[#263C32]/70">
//                               {item.timeAgo}
//                             </p>
//                           </div>
//                         </div>

//                         <GoogleBadgeIcon />
//                       </div>

//                       <div className="mt-3.5 flex items-center gap-1.5">
//                         <div className="flex items-center gap-0.5 leading-none text-[#D6B65C]">
//                           {Array.from({ length: item.rating }).map((_, sIdx) => (
//                             <StarIcon key={sIdx} className="h-3.5 w-3.5" />
//                           ))}
//                         </div>
//                         <VerifiedBlueTick />
//                       </div>

//                       <p className="mt-3 text-xs leading-[1.65] text-[#263C32] sm:text-[13px]">
//                         {isExpanded ? item.fullReview : item.excerpt}
//                       </p>
//                     </div>

//                     <div className="mt-4">
//                       <button
//                         type="button"
//                         onClick={() =>
//                           setExpandedId(isExpanded ? null : item.id)
//                         }
//                         className="cursor-pointer text-xs font-semibold text-[#00583F] transition-colors hover:text-[#D6B65C]"
//                       >
//                         {isExpanded ? "Show less" : "Read more"}
//                       </button>
//                     </div>
//                   </article>
//                 );
//               })}
//             </div>

//             {/* Mobile Prev / Next Buttons */}
//             <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
//               <button
//                 type="button"
//                 onClick={handlePrev}
//                 className="inline-flex items-center gap-1 rounded border border-[#D6B65C] bg-white px-3 py-1 text-xs font-medium text-[#00583F]"
//               >
//                 <ChevronIcon direction="left" className="h-3.5 w-3.5" />
//                 <span>Prev</span>
//               </button>
//               <button
//                 type="button"
//                 onClick={handleNext}
//                 className="inline-flex items-center gap-1 rounded border border-[#D6B65C] bg-white px-3 py-1 text-xs font-medium text-[#00583F]"
//               >
//                 <span>Next</span>
//                 <ChevronIcon direction="right" className="h-3.5 w-3.5" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import { useState } from "react";

interface ReviewItem {
  id: number;
  name: string;
  avatarText: string;
  avatarBg: string;
  timeAgo: string;
  rating: number;
  excerpt: string;
  fullReview: string;
}

const reviews: ReviewItem[] = [
  {
    id: 1,
    name: "Kajal Singh",
    avatarText: "K",
    avatarBg: "bg-[#00583F]",
    timeAgo: "2 years ago",
    rating: 5,
    excerpt:
      "I am taking the laser hair removal treatment from Dr. Neha Batra. Her services are top-notch with the best an...",
    fullReview:
      "I am taking the laser hair removal treatment from Dr. Neha Batra. Her services are top-notch with the best and safest equipment, hygienic environment, and clear guidance at every visit.",
  },
  {
    id: 2,
    name: "Rahul Kurmi",
    avatarText: "R",
    avatarBg: "bg-[#263C32]",
    timeAgo: "2 years ago",
    rating: 5,
    excerpt:
      "Excellent services by the clinic. I liked the healthy atmosphere of the clinic. The price of the Cosmelan Peel...",
    fullReview:
      "Excellent services by the clinic. I liked the healthy atmosphere of the clinic. The price of the Cosmelan Peel is very reasonable and the results on pigmentation have been great.",
  },
  {
    id: 3,
    name: "PALLAVI NAGAM",
    avatarText: "✦",
    avatarBg: "bg-[#00583F]",
    timeAgo: "2 years ago",
    rating: 5,
    excerpt:
      "I got the Best Laser Hair Removal Treatment in Delhi. I didn't experience any discomfort or pain during...",
    fullReview:
      "I got the Best Laser Hair Removal Treatment in Delhi. I didn't experience any discomfort or pain during the sessions and my skin feels much smoother.",
  },
  {
    id: 4,
    name: "Ananya Verma",
    avatarText: "A",
    avatarBg: "bg-[#263C32]",
    timeAgo: "1 year ago",
    rating: 5,
    excerpt:
      "Very warm and professional experience. Dr. Neha explained every step clearly before starting my HydraFacial...",
    fullReview:
      "Very warm and professional experience. Dr. Neha explained every step clearly before starting my HydraFacial session and my skin looked glowing right away.",
  },
];

function GoogleBadgeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 select-none"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.1C3.23 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.62H1.26A11.97 11.97 0 0 0 0 12c0 1.93.46 3.76 1.26 5.38l4.02-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.7 1.26 6.62l4.02 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
      />
    </svg>
  );
}

function VerifiedBlueTick() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-4 w-4 shrink-0 select-none items-center justify-center rounded-full bg-[#3b82f6] text-white"
    >
      <svg viewBox="0 0 16 16" fill="none" className="h-2.5 w-2.5">
        <path
          d="M3.5 8.5L6.5 11.5L12.5 4.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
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

export default function PatientReviewsSlider() {
  const [startIndex, setStartIndex] = useState<number>(0);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const visibleCount = 3;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % reviews.length);
  };

  const visibleReviews: ReviewItem[] = Array.from(
    { length: visibleCount },
    (_, idx) => reviews[(startIndex + idx) % reviews.length]
  );

  return (
    <section
      id="patient-reviews"
      aria-labelledby="patient-reviews-heading"
      className="w-full scroll-mt-24 border-t border-[#E8DCD0] bg-[#F8F5EF] font-[family-name:var(--font-jakarta),sans-serif]"
    >
      {/* Reviews Slider Area */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
            Verified Patient Stories
          </p>
          <h2
            id="patient-reviews-heading"
            className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-2xl font-semibold leading-[1.15] text-[#00583F] sm:text-3xl lg:text-[36px]"
          >
            Check What Our Patients{" "}
            <span className="text-[#D6B65C]">Say About Us</span>
          </h2>
          <div className="mx-auto mt-2.5 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
        </div>

        <div className="flex flex-col items-center gap-6 lg:flex-row lg:gap-8">
          {/* Left Rating Summary */}
          <div className="flex w-full shrink-0 flex-col items-center justify-center rounded-lg border border-[#E8DCD0] bg-white px-4 py-6 text-center shadow-xs lg:w-[215px]">
            <p className="text-sm font-bold uppercase tracking-wider text-[#00583F] sm:text-[15px]">
              EXCELLENT
            </p>

            <div
              aria-label="5 out of 5 stars"
              className="mt-1.5 flex items-center justify-center gap-1 leading-none text-[#D6B65C]"
            >
              <StarIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              <StarIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              <StarIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              <StarIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              <StarIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </div>

            <p className="mt-2 text-xs text-[#263C32]">
              Based on{" "}
              <strong className="font-bold text-[#00583F]">106 reviews</strong>
            </p>

            <div className="mt-2 flex select-none items-center justify-center text-xl font-semibold tracking-tight sm:text-2xl">
              <span className="text-[#4285F4]">G</span>
              <span className="text-[#EA4335]">o</span>
              <span className="text-[#FBBC05]">o</span>
              <span className="text-[#4285F4]">g</span>
              <span className="text-[#34A853]">l</span>
              <span className="text-[#EA4335]">e</span>
            </div>
          </div>

          {/* Right 3 Review Cards + Slider Controls */}
          <div className="relative w-full flex-1">
            {/* Previous Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous patient reviews"
              className="absolute top-1/2 -left-3.5 z-10 hidden h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] shadow-xs transition hover:bg-[#00583F] hover:text-white sm:flex"
            >
              <ChevronIcon direction="left" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next patient reviews"
              className="absolute top-1/2 -right-3.5 z-10 hidden h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#D6B65C] bg-white text-[#00583F] shadow-xs transition hover:bg-[#00583F] hover:text-white sm:flex"
            >
              <ChevronIcon direction="right" />
            </button>

            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
              {visibleReviews.map((item) => {
                const isExpanded = expandedId === item.id;

                return (
                  <article
                    key={item.id}
                    className="flex min-h-[245px] flex-col justify-between rounded-lg border border-[#E8DCD0] bg-white px-5 py-6 shadow-xs transition-all duration-200 hover:border-[#D6B65C] hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 select-none items-center justify-center rounded-full border border-[#D6B65C] ${item.avatarBg} text-sm font-semibold text-white`}
                          >
                            {item.avatarText}
                          </div>

                          <div className="min-w-0">
                            <h3 className="truncate font-[family-name:var(--font-cormorant),serif] text-base font-semibold text-[#00583F] sm:text-lg">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 text-[11px] text-[#263C32]/70">
                              {item.timeAgo}
                            </p>
                          </div>
                        </div>

                        <GoogleBadgeIcon />
                      </div>

                      <div className="mt-3.5 flex items-center gap-1.5">
                        <div className="flex items-center gap-0.5 leading-none text-[#D6B65C]">
                          {Array.from({ length: item.rating }).map((_, sIdx) => (
                            <StarIcon key={sIdx} className="h-3.5 w-3.5" />
                          ))}
                        </div>
                        <VerifiedBlueTick />
                      </div>

                      <p className="mt-3 text-xs leading-[1.65] text-[#263C32] sm:text-[13px]">
                        {isExpanded ? item.fullReview : item.excerpt}
                      </p>
                    </div>

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : item.id)
                        }
                        className="cursor-pointer text-xs font-semibold text-[#00583F] transition-colors hover:text-[#D6B65C]"
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Mobile Prev / Next Buttons */}
            <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1 rounded border border-[#D6B65C] bg-white px-3 py-1 text-xs font-medium text-[#00583F]"
              >
                <ChevronIcon direction="left" className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1 rounded border border-[#D6B65C] bg-white px-3 py-1 text-xs font-medium text-[#00583F]"
              >
                <span>Next</span>
                <ChevronIcon direction="right" className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}