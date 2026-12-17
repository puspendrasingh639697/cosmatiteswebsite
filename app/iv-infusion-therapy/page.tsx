"use client";

import React, { useState } from "react";
import Footer from "../components/Footer";

export default function IVInfusionTherapyPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-white text-black">
      {/* Hero Banner */}
      <section className="relative flex min-h-[420px] w-full items-center overflow-hidden sm:min-h-[480px] lg:min-h-[540px]">
        <img
          src="/bestfacelift/iv.png"
          alt="IV Infusion Therapy at La Medix Clinic"
          className="absolute inset-0 block h-full w-full select-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00583F]/90 via-[#00583F]/60 to-transparent"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
          <div className="max-w-2xl space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6B65C]">
                Wellness &amp; Hydration • La Medix Clinic
              </p>
            </div>

            <h1 className="text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[46px]">
              IV Infusion Therapy — Unleash Your Inner Beauty
            </h1>

            <p className="max-w-xl text-sm leading-[1.8] text-white/90 sm:text-base">
              Doctor-supervised IV Infusion Therapy at La Medix Clinic for
              instant hydration, vitamin replenishment, skin glow, and wellness
              recovery.
            </p>

            <div className="space-y-1 text-xs text-white/90 sm:text-sm">
              <p>
                 La Medix Clinic — Sunder Vihar, 14/468, opp. Meera Bagh,
                Block 14, Sunder Vihar, Paschim Vihar, Delhi, 110087
              </p>
              
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#schedule-appointment"
                className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#D6B65C] px-5 py-2.5 text-xs font-bold text-[#263C32] transition hover:bg-[#00583F] hover:text-white sm:text-sm"
              >
                Book Appointment
              </a>
             
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-6xl space-y-8 px-6 sm:px-8 text-sm leading-[1.8] text-black">
          {/* Intro */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00583F]">
              UNLEASH YOUR INNER BEAUTY
            </p>
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
              What is La Medix IV Infusion Therapy?
            </h2>
            <p>
              Intravenous administration of therapeutic ingredients has been the
              base of medical practice around the world for centuries. This is
              a safe, balanced, high-purity mixture of various ingredients like
              electrolytes, vitamins, minerals, and antioxidants. It’s like a
              unique personalized cocktail of ingredients infused into your body
              through an IV line slowly. IV therapy replenishes the body with
              essential fluids, water-electrolyte balance, and necessary
              vitamins and antioxidants. This causes an instant surge in skin
              glow and rejuvenation, turning to energy and happiness. Happy glow
              we call it!!
            </p>
          </div>

          {/* What does it do */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              What does La Medix IV therapy do?
            </h3>
            <p>
              La Medix IV therapy is aimed at providing the deficient nutrients
              directly to your bloodstream, hence the results are faster and
              more effective.
            </p>
            <ol className="list-decimal space-y-2 pl-6">
              <li>For correcting water balance, either too less or too much</li>
              <li>For those who are feeling very tired due to exhaustion</li>
              <li>Adjuvant to hair loss, acne, psoriasis</li>
              <li>To prevent skin tanning and reduce your tendency to get tanned. Ideal prior to beach vacations</li>
              <li>Helps in liver detox and ideal for alcoholics</li>
              <li>Strengthens thyroid gland and good for hypothyroid patients</li>
              <li>Ideal for jet lag to recover soon</li>
              <li>When recovering from illness or intense exercise</li>
              <li>For professional athletes after heavy and intense exercises</li>
              <li>For actors/media people where long work hours are needed</li>
              <li>Any professional where long working hours cause exhaustion</li>
            </ol>
          </div>

          {/* Duration */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              How long does La Medix IV therapy take?
            </h3>
            <p>
              Since the mode of injection is intravenous, the entire infusion
              takes somewhere between 15 to 30 minutes. However, sometimes
              finding a vein can take time, so the max time from start to finish
              is 45 minutes. However, if you are doing any other treatment like
              cleanup, facial, or laser, it can be administered alongside the
              treatment. So it&apos;s time saving as well.
            </p>
          </div>

          {/* Sessions */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              How many sessions to be done and how often?
            </h3>
            <p>
              Intravenous infusions provide vitamins and active substances
              absorption by body by 100%. Meanwhile, when drinking water, drinks
              intended for athletes or energy drinks, or when taking vitamins,
              only 50% of all substances are absorbed from the digestive system.
            </p>
          </div>

          {/* How long effect lasts */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              How long does the effect of IV therapy last?
            </h3>
            <p>
              The results of IV therapy last somewhere between 2 to 7 days.
              Since the administration of actives is directly into the
              bloodstream, the results are instant. However, depending on the
              ingredients and the dose, the results may last longer. On average,
              we repeat the therapy after 1–2 weeks. However, this can also be
              done on a need-to-do basis or just a single therapy.
            </p>
          </div>

          {/* Can it make fair */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Can IV Therapy make me FAIR?
            </h3>
            <p>
              Definitely NOT. IV therapy does not cause localized pigment
              removal and is not recommended for spot correction. For localized
              pigmentation like melasma, freckles, and acne scars, our skin
              color cannot go lighter than the constitutional color (which is
              the covered part of our body). Patchy and uneven skin color can be
              due to many internal and external factors, and that&apos;s why a
              dermatology consultation is very important. Nothing done safely can
              make you fair, and none of that is permanent.
            </p>
          </div>

          {/* Pain */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Is it painful?
            </h3>
            <p>
              Not at all. As we say, it&apos;s a happy drip. Most of the time,
              we administer the drip along with other treatments, so you don&apos;t
              even feel anything. All that you feel is a fresh glow and bundles
              of energy.
            </p>
          </div>

          {/* IV therapies list */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Various IV therapies at La Medix Clinic:
            </h3>
            <p>
              La Medix IV therapy is aimed at providing the deficient nutrients
              directly to your bloodstream, hence the results are faster and
              more effective.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Collagen Drip</strong></li>
              <li><strong>Citrus Shot</strong></li>
              <li><strong>Skin Enhance</strong></li>
              <li><strong>Aqua Flush</strong></li>
              <li><strong>Sun Shield</strong></li>
              <li><strong>Cinderella Drip</strong></li>
            </ul>
            <p>
              Have any other queries about La Medix IV Infusion drips? Do
              contact us!!
            </p>
          </div>

        
        </div>
      </section>

      {/* FAQ Section */}
      <section
        aria-labelledby="iv-faq-heading"
        className="w-full bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white p-2.5 shadow-md">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F8F5EF]">
                <img
                  src="/icons/aboutleftimage.jpg"
                  alt="IV Infusion Therapy at La Medix Clinic"
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right: FAQ Accordion */}
          <div className="lg:col-span-7">
            <h2
              id="iv-faq-heading"
              className="text-3xl font-bold text-[#1F2937] sm:text-4xl"
            >
              Frequently Asked Questions
            </h2>

            <div className="mt-6 space-y-3">
              {[
                {
                  question: "How long does an IV infusion session take?",
                  answer:
                    "Most IV infusion sessions take 15 to 30 minutes, with a maximum of 45 minutes from start to finish depending on vein access.",
                },
                {
                  question: "Is IV infusion painful?",
                  answer:
                    "Not at all. It's a happy drip—most of the time we administer it along with other treatments, so you don't even feel anything. All that you feel is a fresh glow and bundles of energy.",
                },
                {
                  question: "How soon will I feel the effects?",
                  answer:
                    "Results are instant because the administration of actives is directly into the bloodstream, and generally last between 2 to 7 days depending on ingredients and dose.",
                },
                {
                  question: "How often can I get an IV infusion?",
                  answer:
                    "On average, we repeat the therapy after 1–2 weeks. However, this can also be done on a need-to-do basis or just a single therapy.",
                },
                {
                  question: "Can IV Therapy make me FAIR?",
                  answer:
                    "Definitely NOT. IV therapy does not cause localized pigment removal and is not recommended for spot correction. Nothing done safely can make you fair, and none of that is permanent.",
                },
                {
                  question: "Who should avoid IV infusion?",
                  answer:
                    "Patients with kidney or heart conditions, pregnant women without clearance, and those with specific allergies should consult a doctor before infusion.",
                },
              ]
                .slice(0, 6)
                .map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={faq.question}
                      className={`rounded-xl border transition-colors ${
                        isOpen
                          ? "border-[#00583F] bg-white shadow-2xs"
                          : "border-black/10 bg-white/90 hover:border-[#00583F]/50"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleFaq(index)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="text-xs font-bold text-[#1F2937] sm:text-sm">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-lg font-bold leading-none text-[#1F2937] select-none"
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="border-t border-black/10 px-5 pt-3 pb-4">
                          <p className="text-xs leading-[1.75] text-black sm:text-sm">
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

      <Footer/>
    </main>
  );
}