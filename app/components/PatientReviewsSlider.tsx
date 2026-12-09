"use client";

import Link from "next/link";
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
    avatarBg: "bg-[#8c7a6b]",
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
    avatarBg: "bg-[#6e6b68]",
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
    avatarBg: "bg-[#4f78b8]",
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
    avatarBg: "bg-[#8b6f47]",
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
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center w-6 h-6 text-lg font-bold select-none shrink-0"
    >
      <span className="bg-gradient-to-tr from-[#4285F4] via-[#EA4335] to-[#FBBC05] bg-clip-text text-transparent">
        G
      </span>
    </span>
  );
}

function VerifiedBlueTick() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#3b82f6] text-white text-[10px] font-bold leading-none select-none shrink-0"
    >
      ✓
    </span>
  );
}

export default function PatientReviewsSlider() {
  const [startIndex, setStartIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const visibleCount = 3;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % reviews.length);
  };

  const visibleReviews = Array.from({ length: visibleCount }, (_, idx) => {
    return reviews[(startIndex + idx) % reviews.length];
  });

  return (
    <section className="w-full bg-white border-t border-[#efe4dc]">
      {/* Reviews Slider Area */}
      <div className="max-w-7xl mx-auto py-8 sm:py-10 px-4 sm:px-6 lg:px-10">
        <h2 className="text-center font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#111111] mb-7 sm:mb-8">
          Check What Our Patient Saya About Us
        </h2>

        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
          {/* Left Rating Summary */}
          <div className="w-full lg:w-[200px] shrink-0 flex flex-col items-center justify-center text-center">
            <p className="text-sm sm:text-[15px] font-bold tracking-wider text-[#111111] uppercase">
              EXCELLENT
            </p>

            <div
              aria-label="5 out of 5 stars"
              className="mt-1.5 flex items-center justify-center gap-1 text-[#f5b400] text-lg sm:text-xl leading-none"
            >
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </div>

            <p className="mt-2 text-xs text-[#2b211d]">
              Based on <strong className="font-bold">106 reviews</strong>
            </p>

            <div className="mt-1.5 flex items-center justify-center text-xl sm:text-2xl font-semibold tracking-tight select-none">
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
              className="hidden sm:flex items-center justify-center w-7 h-7 rounded-full bg-white border border-[#e5e5e5] text-[#666666] hover:text-[#111111] hover:border-[#cccccc] shadow-xs absolute -left-3.5 top-1/2 -translate-y-1/2 z-10 transition cursor-pointer"
            >
              ‹
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next patient reviews"
              className="hidden sm:flex items-center justify-center w-7 h-7 rounded-full bg-white border border-[#e5e5e5] text-[#666666] hover:text-[#111111] hover:border-[#cccccc] shadow-xs absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 transition cursor-pointer"
            >
              ›
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {visibleReviews.map((item) => {
                const isExpanded = expandedId === item.id;

                return (
                  <article
                    key={item.id}
                    className="bg-[#f4f4f4] rounded-md px-5 py-6 flex flex-col justify-between min-h-[245px] border border-[#ebebeb]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-full ${item.avatarBg} text-white flex items-center justify-center text-sm font-semibold shrink-0 select-none`}
                          >
                            {item.avatarText}
                          </div>

                          <div className="min-w-0">
                            <h3 className="text-xs sm:text-[13px] font-bold text-[#111111] truncate">
                              {item.name}
                            </h3>
                            <p className="text-[11px] text-[#777777] mt-0.5">
                              {item.timeAgo}
                            </p>
                          </div>
                        </div>

                        <GoogleBadgeIcon />
                      </div>

                      <div className="mt-3.5 flex items-center gap-1.5">
                        <div className="flex items-center gap-0.5 text-[#f5b400] text-sm leading-none">
                          {Array.from({ length: item.rating }).map((_, sIdx) => (
                            <span key={sIdx}>★</span>
                          ))}
                        </div>
                        <VerifiedBlueTick />
                      </div>

                      <p className="mt-3 text-xs sm:text-[13px] text-[#222222] leading-[1.6]">
                        {isExpanded ? item.fullReview : item.excerpt}
                      </p>
                    </div>

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : item.id)
                        }
                        className="text-xs text-[#777777] hover:text-[#222222] transition-colors cursor-pointer"
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Mobile Prev / Next Buttons */}
            <div className="mt-4 flex sm:hidden items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                className="px-3 py-1 text-xs border border-[#dcdcdc] bg-white text-[#222222]"
              >
                ‹ Prev
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="px-3 py-1 text-xs border border-[#dcdcdc] bg-white text-[#222222]"
              >
                Next ›
              </button>
            </div>
          </div>
        </div>
      </div>

     
    </section>
  );
}