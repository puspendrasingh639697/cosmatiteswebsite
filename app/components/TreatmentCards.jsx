"use client";

import { useEffect, useRef, useState } from "react";

const treatments = [
  {
    title: "Facial & Skin Rejuvenation",
    href: "/skin-treatment",
    image: "/image/treatment.png",
    objectPosition: "object-[50%_15%]",
    description:
      "Targeted skincare and rejuvenation sessions designed to refresh texture, improve glow, and support healthy skin.",
  },
  {
    title: "Radiance & Glow Therapy",
    href: "/body-treatment",
    image: "/image/treatment1.png",
    objectPosition: "object-[50%_35%]",
    description:
      "Gentle aesthetic care focused on hydration, smoothness, and a natural, balanced look.",
  },
  {
    title: "Custom Beauty Treatment",
    href: "/hair-treatment",
    image: "/image/treatment2.png",
    objectPosition: "object-[50%_25%]",
    description:
      "Personalized treatment plans tailored to skin needs with clean, comfortable care.",
  },
];

export default function TreatmentCards() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let triggered = false;

    const checkScroll = () => {
      if (triggered) return;

      const rect = el.getBoundingClientRect();
      const windowHeight =
        window.innerHeight || document.documentElement.clientHeight;

      const hasScrolled = window.scrollY > 100;

      if (
        hasScrolled &&
        rect.top < windowHeight * 0.85 &&
        rect.top > windowHeight * 0.25 &&
        rect.bottom > 0
      ) {
        triggered = true;
        setInView(true);
        window.removeEventListener("scroll", checkScroll);
      }
    };

    window.addEventListener("scroll", checkScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", checkScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-x-hidden bg-[#F8F5EF] py-10 px-5 font-[family-name:var(--font-jakarta),sans-serif]"
    >
      <style>{`
        @keyframes cardFromLeft {
          0% {
            opacity: 0;
            transform: translateX(-80px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes cardFromRight {
          0% {
            opacity: 0;
            transform: translateX(80px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .treatment-card {
          opacity: 0;
        }
        .treatment-card-1 {
          transform: translateX(-80px);
        }
        .treatment-card-2 {
          transform: translateX(80px);
        }
        .treatment-card-3 {
          transform: translateX(-80px);
        }

        .cards-in-view .treatment-card-1 {
          animation: cardFromLeft 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cards-in-view .treatment-card-2 {
          animation: cardFromRight 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 0.15s;
        }
        .cards-in-view .treatment-card-3 {
          animation: cardFromLeft 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 0.3s;
        }

        @media (prefers-reduced-motion: reduce) {
          .treatment-card {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div
        className={`max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 ${
          inView ? "cards-in-view" : ""
        }`}
      >
        {treatments.map((item, index) => (
          <div
            key={item.title}
            className={`treatment-card treatment-card-${index + 1} group flex flex-col bg-[#00583F] p-4 border border-[#E8DCD0] hover:border-[#D6B65C] shadow-sm hover:shadow-md transition`}
          >
            <div className="w-full h-60 overflow-hidden bg-[#F8F5EF] border border-[#E8DCD0]">
              <img
                src={item.image}
                alt={item.title}
                className={`w-full h-full object-cover ${item.objectPosition} block transition-transform duration-300 group-hover:scale-105`}
              />
            </div>

            <h3 className="mt-5 mb-2.5 text-center text-[22px] font-semibold text-white group-hover:text-[#D6B65C] transition-colors">
              {item.title}
            </h3>

            <p className="m-0 text-center text-sm leading-relaxed text-white">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}