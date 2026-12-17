"use client";

import React, { useState } from "react";
import GetInTouchSection from "../about/GetInTouchSection";
import Footer from "../components/Footer";

export default function PlasticAndCosmeticSurgeryPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-white text-black">
      {/* Hero Banner */}
      <section className="relative flex min-h-[420px] w-full items-center overflow-hidden sm:min-h-[480px] lg:min-h-[540px]">
        <img
          src="/hifu/plastic.png"
          alt="Plastic & Cosmetic Surgery at La Medix Clinic"
          className="absolute inset-0 block h-full w-full select-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00583F]/90 via-[#00583F]/60 to-transparent"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
          <div className="max-w-2xl space-y-5">
           
            <h1 className="text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[46px]">
              Advanced Plastic &amp; Cosmetic Surgery — Natural, Balanced Results
            </h1>
            <p className="max-w-xl text-sm leading-[1.8] text-white/90 sm:text-base">
              Experience expert-led plastic and cosmetic surgery at La Medix
              Clinic for natural, balanced, and confidence-boosting results with
              personalized care.
            </p>
          
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#schedule-appointment"
                className="inline-flex items-center gap-2 rounded-md border border-[#D6B65C] bg-[#D6B65C] px-5 py-2.5 text-xs font-bold text-[#263C32] transition hover:bg-[#00583F] hover:text-white sm:text-sm"
              >
                Book Appointment
              </a>
              <a
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-md border border-white/60 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-xs transition hover:border-[#D6B65C] hover:bg-[#00583F]/80 sm:text-sm"
              >
                Contact Us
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
              Aesthetic &amp; Reconstructive Surgical Excellence
            </p>
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
              Plastic and Cosmetic Surgery — Complete Website Guide
            </h2>
            <p className="text-sm font-semibold text-[#00583F]">
              Precision Facial, Breast, Body Contouring &amp; Reconstructive Surgery Designed for Natural Proportion, Functional Restoration &amp; Patient Safety
            </p>
            <p>
              Plastic and Cosmetic Surgery combines surgical precision, deep
              anatomical expertise, and refined aesthetic judgment to enhance
              natural appearance and restore form and function. Whether you are
              seeking subtle facial rejuvenation, sculpted body contours, breast
              refinement, or reconstructive repair following trauma or medical
              conditions, modern surgical techniques prioritize natural-looking
              results, hidden incisions, and safe recovery.
            </p>
          </div>

          {/* 1. Plastic vs Cosmetic */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              1. Understanding Plastic vs. Cosmetic Surgery
            </h3>
            <p>
              While the terms are often used together, they represent two
              complementary pillars of specialized surgical care:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Cosmetic (Aesthetic) Surgery:</strong> Focuses on enhancing symmetry, proportion, and aesthetic appeal across the face, neck, breast, and body in healthy individuals. Common goals include lifting sagging contours, reshaping features, and restoring youthful vitality.</li>
              <li><strong>Reconstructive Plastic Surgery:</strong> Addresses congenital differences, traumatic injuries, burns, scars, post-oncologic defects, or functional impairments to restore normal anatomy, movement, breathing, and appearance.</li>
            </ul>
          </div>

          {/* 2. Facial Cosmetic Surgery Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              2. Facial Cosmetic Surgery Procedures
            </h3>
            <p>
              Facial plastic surgery requires meticulous respect for facial
              proportions, nerve pathways, and natural expression so results
              look refreshed rather than overdone.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Procedure</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Primary Goal &amp; Concerns Addressed</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Key Surgical Approach</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Rhinoplasty (Nose Reshaping)", "Refines nasal bridge, tip shape, nostril symmetry, and corrects deviated septum for easier breathing.", "Open or closed structural approach using discreet internal or columellar incisions."],
                    ["Facelift & Neck Lift (Rhytidectomy)", "Lifts sagging cheeks, jowls, deep smile lines, and loose vertical neck bands.", "Repositions the deeper SMAS layer and platysma muscle for long-lasting, natural lift."],
                    ["Blepharoplasty (Eyelid Surgery)", "Removes excess upper-lid hooding and softens puffy under-eye bags for an alert gaze.", "Fine incisions hidden in natural upper eyelid creases or inside the lower eyelid."],
                    ["Otoplasty & Chin Surgery (Genioplasty)", "Balances prominent ears or strengthens a weak chin to sharpen side-profile harmony.", "Cartilage reshaping behind the ear or chin bone/implant contouring via hidden incisions."],
                    ["Lip Lift & Lip Reduction", "Shortens a long upper lip for youthful tooth show or reduces overly heavy lips.", "Precision mucosal or sub-nasal incisions designed to heal discreetly."],
                  ].map(([proc, goal, approach], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{proc}</td>
                      <td className="px-3 py-2.5">{goal}</td>
                      <td className="px-3 py-2.5">{approach}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Body Contouring */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              3. Body Contouring &amp; Sculpting Procedures
            </h3>
            <p>
              Body contouring procedures refine silhouette proportions by
              addressing stubborn localized fat deposits and loose skin that
              resist diet and exercise.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Liposuction (High-Definition &amp; Traditional):</strong> Removes targeted pockets of stubborn fat from the abdomen, flanks (love handles), thighs, arms, back, and double chin using fine cannulas through tiny keyhole incisions.</li>
              <li><strong>Abdominoplasty (Tummy Tuck):</strong> Removes excess loose abdominal skin and repairs separated abdominal muscles (diastasis recti)—commonly sought after pregnancy or major weight loss—for a firmer, flatter midsection.</li>
              <li><strong>Arm Lift &amp; Thigh Lift (Brachioplasty / Thighplasty):</strong> Tightens sagging skin along the upper arms and inner thighs following significant weight reduction.</li>
              <li><strong>Mommy Makeover:</strong> A customized combination plan (often pairing tummy tuck, liposuction, and breast contouring) designed to restore pre-pregnancy body proportions safely in a staged or single operative session.</li>
            </ul>
          </div>

          {/* 4. Breast Surgery Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              4. Breast Plastic &amp; Aesthetic Surgery
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Procedure</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Who It Helps</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Overview of Benefits</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Breast Augmentation", "Women seeking enhanced volume, upper-pole fullness, or improved breast symmetry.", "Uses FDA-approved silicone implants or autologous fat grafting for natural feel and proportion."],
                    ["Breast Lift (Mastopexy)", "Patients experiencing sagging after pregnancy, breastfeeding, aging, or weight loss.", "Elevates breast tissue and repositions the areola for a firmer, youthful contour."],
                    ["Breast Reduction", "Individuals with overly large breasts causing neck, shoulder, or back discomfort.", "Reduces excess weight and reshapes the bust for improved posture and lasting comfort."],
                    ["Gynecomastia Surgery", "Men with enlarged glandular breast tissue or stubborn chest fullness.", "Combines targeted liposuction and gland removal through tiny discreet incisions for a flatter chest."],
                  ].map(([proc, helps, benefits], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{proc}</td>
                      <td className="px-3 py-2.5">{helps}</td>
                      <td className="px-3 py-2.5">{benefits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 5. Reconstructive & Scar Care */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              5. Reconstructive Plastic Surgery &amp; Scar Care
            </h3>
            <p>
              Beyond cosmetic enhancement, our plastic surgery division provides
              specialized reconstructive care focused on healing, mobility, and
              confidence:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Facial &amp; Body Trauma Reconstruction:</strong> Precision repair of soft-tissue lacerations, facial bone fractures, and complex wounds to restore symmetry and function.</li>
              <li><strong>Scar Revision Surgery:</strong> Refines thickened (hypertrophic), keloid, widened, or tight contracture scars using surgical realignment, Z-plasty, laser resurfacing, or silicone therapy.</li>
              <li><strong>Burn Reconstruction:</strong> Releases restrictive burn contractures and restores soft, flexible skin coverage using advanced grafting and flap techniques.</li>
              <li><strong>Microsurgery &amp; Hand Reconstruction:</strong> Delicate repair of nerves, tendons, and soft-tissue defects to preserve dexterity and sensation.</li>
            </ul>
            <p className="rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
              <strong>Safety First — Board-Certified Expertise:</strong> Choosing a qualified, board-certified Plastic &amp; Reconstructive Surgeon operating inside an accredited medical facility ensures sterile surgical standards, expert anesthesia care, and structured post-operative follow-up.
            </p>
          </div>

          {/* 6. Surgical Journey */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              6. Your Surgical Journey: Step by Step
            </h3>
            <ol className="list-decimal space-y-2 pl-6">
              <li><strong>In-Depth Consultation:</strong> Your surgeon reviews your medical history, evaluates your anatomy, discusses realistic goals, and recommends the safest surgical or non-surgical plan tailored to you.</li>
              <li><strong>Pre-Operative Planning &amp; Medical Clearance:</strong> Standard blood tests, imaging if needed, and clear medication guidelines prepare your body for optimal healing.</li>
              <li><strong>Anesthesia &amp; Precision Surgery:</strong> Performed under local anesthesia, IV sedation, or general anesthesia depending on the procedure, prioritizing comfort and anatomical balance.</li>
              <li><strong>Monitored Recovery &amp; Follow-Up:</strong> Dedicated post-operative instructions, compression garments where appropriate, and scheduled follow-up visits support smooth healing and refined final contours.</li>
            </ol>
          </div>

          {/* 7. Pre-Op & Recovery */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              7. Pre-Operative Preparation &amp; Recovery Guidelines
            </h3>
            <h4 className="font-bold text-[#00583F]">Before Surgery</h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Stop Nicotine &amp; Smoking:</strong> Avoid smoking, vaping, and nicotine products for at least 3 to 4 weeks before and after surgery, as nicotine constricts blood flow and impairs wound healing.</li>
              <li><strong>Medication Review:</strong> Pause blood-thinning medications, aspirin, ibuprofen, and herbal supplements (like Vitamin E or fish oil) strictly as directed by your surgeon.</li>
              <li><strong>Arrange Home Support:</strong> Plan transportation home and a comfortable recovery space with a trusted friend or family member for the first 24 to 48 hours after general anesthesia.</li>
            </ul>
            <h4 className="font-bold text-[#00583F]">Post-Operative Care Essentials</h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Follow Compression &amp; Dressing Care:</strong> Wear prescribed compression garments after liposuction, tummy tuck, or breast surgery to minimize swelling and support smooth contouring.</li>
              <li><strong>Gentle Activity &amp; Rest:</strong> Begin light indoor walking early to support circulation, while avoiding heavy lifting and strenuous workouts until cleared (typically 4 to 6 weeks for major body procedures).</li>
              <li><strong>Protect Healing Scars from Sun:</strong> Once incisions close completely, apply daily broad-spectrum SPF 50 sunscreen and recommended silicone gel to help scars fade neatly.</li>
            </ul>
          </div>

         
        </div>
      </section>

      {/* Gold FAQ Section + Right Image */}
      <section
        aria-labelledby="plastic-surgery-faq-heading"
        className="w-full bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: FAQ Accordion */}
          <div className="lg:col-span-7">
            <h2
              id="plastic-surgery-faq-heading"
              className="text-2xl font-bold text-[#1F2937] sm:text-3xl"
            >
              Frequently Asked Questions 
            </h2>

            <div className="mt-6 space-y-3">
              {[
                {
                  question: "Will my results look natural after plastic surgery?",
                  answer:
                    "Yes. Modern plastic surgery prioritizes anatomical harmony, deep structural support, and conservative refinement rather than extreme changes—ensuring you look refreshed, balanced, and authentically like yourself.",
                },
                {
                  question: "Are scars completely invisible after surgery?",
                  answer:
                    "Any surgical incision creates a scar, but experienced plastic surgeons conceal incisions inside natural creases, hairlines, nostrils, or undergarments and use fine layered closures so scars typically mature into thin, pale lines over 6 to 12 months.",
                },
                {
                  question:
                    "Can cosmetic surgery be combined with non-surgical treatments?",
                  answer:
                    "Absolutely. Many patients maintain and complement surgical results with non-surgical care such as laser skin resurfacing, chemical peels, Hydrafacial, Botox, or dermal fillers to keep skin quality vibrant alongside sculpted contours.",
                },
                {
                  question: "How long does full recovery take?",
                  answer:
                    "Most patients resume light desk work within 1 to 2 weeks depending on the procedure. While initial swelling subsides over the first month, final refined contours settle gradually over 3 to 6 months (and up to 12 months for rhinoplasty).",
                },
              ].map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="rounded-sm border border-black/10 bg-white/90"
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

          {/* Right: Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden p-2.5 shadow-md">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/lip/plastic.webp"
                  alt="Plastic & Cosmetic Surgery FAQ"
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <GetInTouchSection />
      <Footer/>
    </main>
  );
}