"use client";

import { useState } from "react";

interface ReviewItem {
  id: number;
  name: string;
  avatarText: string;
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
    timeAgo: "2 years ago",
    rating: 5,
    excerpt:
      "Visiting La Medix Clinic in Sunder Vihar, Paschim Vihar, Delhi for laser hair reduction has been a great experience...",
    fullReview:
      "Visiting La Medix Clinic in Sunder Vihar, Paschim Vihar, Delhi for laser hair reduction has been a great experience. The clinic maintains high hygiene standards, modern equipment, and clear guidance at every visit.",
  },
  {
    id: 2,
    name: "Rahul Kurmi",
    avatarText: "R",
    timeAgo: "2 years ago",
    rating: 5,
    excerpt:
      "Excellent services by La Medix Clinic in Paschim Vihar. Really liked the calm and clean atmosphere at the clinic...",
    fullReview:
      "Excellent services by La Medix Clinic in Paschim Vihar. Really liked the calm and clean atmosphere at the clinic, transparent pricing, and noticeable improvement in skin clarity.",
  },
  {
    id: 3,
    name: "Pallavi Nagam",
    avatarText: "P",
    timeAgo: "2 years ago",
    rating: 5,
    excerpt:
      "Had a very comfortable skin session at La Medix Clinic, Sunder Vihar, Paschim Vihar, Delhi. Everything felt smooth and well-managed...",
    fullReview:
      "Had a very comfortable skin session at La Medix Clinic, Sunder Vihar, Paschim Vihar, Delhi. Everything felt smooth and well-managed from appointment to aftercare, leaving my skin refreshed.",
  },
  {
    id: 4,
    name: "Ananya Verma",
    avatarText: "A",
    timeAgo: "1 year ago",
    rating: 5,
    excerpt:
      "Warm and professional care at La Medix Clinic in Paschim Vihar, Delhi. My HydraFacial session was gentle and gave an instant glow...",
    fullReview:
      "Warm and professional care at La Medix Clinic in Paschim Vihar, Delhi. My HydraFacial session was gentle, relaxing, and gave an instant, healthy glow without any irritation.",
  },
];

function StarImageRow({ count = 5 }: { count?: number }) {
  return (
    <div
      aria-label={`${count} out of 5 stars`}
      className="flex items-center gap-1 leading-none"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <img
          key={idx}
          src="/icons/star.png"
          alt="Star"
          className="h-4 w-4 shrink-0 select-none object-contain"
        />
      ))}
    </div>
  );
}

function VerifiedTickBadge() {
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

export default function PatientReviewsSlider() {
  const [startIndex, setStartIndex] = useState<number>(0);
  const [activeCardId, setActiveCardId] = useState<number>(reviews[0].id);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const visibleCount = 3;

  const handlePrev = () => {
    const nextStart = (startIndex - 1 + reviews.length) % reviews.length;
    setStartIndex(nextStart);
    setActiveCardId(reviews[nextStart].id);
  };

  const handleNext = () => {
    const nextStart = (startIndex + 1) % reviews.length;
    setStartIndex(nextStart);
    setActiveCardId(reviews[nextStart].id);
  };

  const visibleReviews: ReviewItem[] = Array.from(
    { length: visibleCount },
    (_, idx) => reviews[(startIndex + idx) % reviews.length]
  );

  return (
    <section
      id="patient-reviews"
      aria-labelledby="patient-reviews-heading"
      className="w-full scroll-mt-24 bg-white py-6 sm:py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <h2
          id="patient-reviews-heading"
          className="mb-5 text-center font-[family-name:var(--font-cormorant),serif] text-2xl font-semibold text-[#111827] sm:mb-6 sm:text-3xl lg:text-[34px]"
        >
          Check What Our Patients Say About Us
        </h2>

        <div className="flex flex-col items-center gap-6 lg:flex-row lg:gap-8">
          {/* Left Rating Summary */}
          <div className="flex w-full shrink-0 flex-col items-center justify-center text-center lg:w-[190px]">
            <p className="text-sm font-bold tracking-wide text-[#111827] sm:text-[15px]">
              EXCELLENT
            </p>

            <div className="mt-1.5 flex justify-center">
              <StarImageRow count={5} />
            </div>

            <p className="mt-1.5 text-xs text-[#374151]">
              Based on{" "}
              <strong className="font-bold text-[#111827]">301 reviews</strong>
            </p>

            <img
              src="/icons/google.png"
              alt="Google"
              className="mt-2 h-7 w-auto select-none object-contain"
            />
          </div>

          {/* Right 3 Cards + Left/Right Slider Arrows */}
          <div className="relative w-full flex-1">
            {/* Left Arrow — Dark Green */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="absolute top-1/2 -left-3.5 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#00583F] bg-[#00583F] text-white shadow-md transition hover:bg-[#D6B65C] hover:text-[#00583F] active:scale-95 sm:flex"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Right Arrow — Dark Green */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className="absolute top-1/2 -right-3.5 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#00583F] bg-[#00583F] text-white shadow-md transition hover:bg-[#D6B65C] hover:text-[#00583F] active:scale-95 sm:flex"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {visibleReviews.map((item) => {
                const isActive = activeCardId === item.id;
                const isExpanded = expandedId === item.id;

                return (
                  <article
                    key={item.id}
                    onClick={() => setActiveCardId(item.id)}
                    className={`flex min-h-[235px] cursor-pointer flex-col justify-between rounded-xl px-5 py-5 transition-all duration-200 ${
                      isActive
                        ? "bg-[#EEF1F5] ring-1 ring-[#00583F]/30"
                        : "bg-[#F5F6F8] hover:bg-[#EEF1F5]"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 select-none items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                              isActive
                                ? "bg-[#00583F] text-white"
                                : "bg-gray-300 text-gray-700"
                            }`}
                          >
                            {item.avatarText}
                          </div>

                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-bold text-[#111827] sm:text-[15px]">
                              {item.name}
                            </h3>
                            <p className="text-[11px] text-gray-500">
                              {item.timeAgo}
                            </p>
                          </div>
                        </div>

                        <img
                          src="/icons/google.png"
                          alt="Google"
                          className="h-5 w-5 shrink-0 select-none object-contain"
                        />
                      </div>

                      <div className="mt-3 flex items-center gap-1.5">
                        <StarImageRow count={item.rating} />
                        <VerifiedTickBadge />
                      </div>

                      <p className="mt-2.5 text-xs leading-[1.65] text-[#1F2937] sm:text-[13px]">
                        {isExpanded ? item.fullReview : item.excerpt}
                      </p>
                    </div>

                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveCardId(item.id);
                          setExpandedId(isExpanded ? null : item.id);
                        }}
                        className="cursor-pointer text-xs font-medium text-gray-500 transition-colors hover:text-[#00583F]"
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Mobile Prev / Next Buttons — Dark Green */}
            <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
              <button
                type="button"
                onClick={handlePrev}
                className="rounded-full border border-[#00583F] bg-[#00583F] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#D6B65C] hover:text-[#00583F]"
              >
                &lsaquo; Prev
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full border border-[#00583F] bg-[#00583F] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#D6B65C] hover:text-[#00583F]"
              >
                Next &rsaquo;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}