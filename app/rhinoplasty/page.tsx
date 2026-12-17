"use client";

import React, { useState } from "react";
import Footer from "../components/Footer";
import GetInTouchSection from "../about/GetInTouchSection";

export default function RhinoplastyPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-white text-black">
      {/* Hero Banner */}
      <section className="relative flex min-h-[420px] w-full items-center overflow-hidden sm:min-h-[480px] lg:min-h-[540px]">
        <img
          src="/skincare/modiji.png"
          alt="Rhinoplasty Treatment at La Medix Clinic"
          className="absolute inset-0 block h-full w-full select-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00583F]/90 via-[#00583F]/60 to-transparent"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
          <div className="max-w-2xl space-y-5">
           
            <h1 className="text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[46px]">
              Best Rhinoplasty Surgery — Balanced Profile &amp; Natural Breathing
            </h1>
            <p className="max-w-xl text-sm leading-[1.8] text-white/90 sm:text-base">
              Experience expert-led rhinoplasty at La Medix Clinic for natural
              nose reshaping, improved breathing, and a balanced facial profile.
            </p>
            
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
              Facial Plastic &amp; Reconstructive Surgery
            </p>
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
              Best Rhinoplasty Surgery — Balanced Profile &amp; Natural Breathing
            </h2>
            <p className="text-sm font-semibold text-[#00583F]">
              Complete Website Service Guide: Cosmetic &amp; Functional Nose Reshaping, Open vs. Closed vs. Preservation Rhinoplasty, Septorhinoplasty &amp; Recovery
            </p>
            <p>
              As the central feature of the face, the nose defines overall
              facial harmony, profile balance, and effortless breathing.
              Rhinoplasty (commonly known as nose reshaping surgery) is one of
              the most refined procedures in facial plastic surgery—tailored to
              reshape the nasal bridge, tip, nostrils, or internal septum while
              preserving natural ethnic character and strong structural airway
              support.
            </p>
          </div>

          {/* What Is Rhinoplasty */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              1. What Is Rhinoplasty?
            </h3>
            <p>
              Rhinoplasty is a surgical procedure that modifies the bone,
              cartilage, and soft tissue framework of the nose. Modern
              rhinoplasty has shifted far away from the &ldquo;cookie-cutter&rdquo;
              pinched noses of the past. Today, board-certified plastic surgeons
              and facial plastic surgeons utilize structural and preservation
              techniques to craft a nose that looks naturally suited to your
              eyes, chin, cheekbones, and overall facial proportions.
            </p>
            <p>
              Depending on your goals, rhinoplasty can be performed for purely
              aesthetic refinement, to restore clear nasal breathing, or both
              simultaneously:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Cosmetic Rhinoplasty:</strong> Smooths a dorsal hump, refines a bulbous or drooping nasal tip, narrows wide nasal bones, balances asymmetrical nostrils, or builds projection on a flat bridge.</li>
              <li><strong>Functional Rhinoplasty (Septorhinoplasty):</strong> Straightens a deviated nasal septum, opens collapsed internal nasal valves, and reduces enlarged turbinates to relieve chronic nasal blockage, mouth breathing, and snoring.</li>
              <li><strong>Reconstructive &amp; Revision Rhinoplasty:</strong> Repairs nasal deformities caused by sports injuries, accidents, congenital differences (such as cleft nose), or previous unsatisfactory nose surgeries.</li>
            </ul>
          </div>

          {/* Surgical Techniques Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              2. Surgical Techniques: Open vs. Closed vs. Preservation Rhinoplasty
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Technique</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Incision Placement</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Best Suited For</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Key Advantage</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Open Rhinoplasty", "Internal incisions plus a tiny 3–4 mm incision across the columella (strip between nostrils).", "Complex tip reshaping, severe asymmetry, revision surgery, or structural grafting.", "Direct 3D visualization of nasal cartilage for maximum precision."],
                    ["Closed Rhinoplasty (Endonasal)", "100% hidden inside the nostrils; zero external skin incisions.", "Mild dorsal humps, subtle tip refinement, and straightforward bridge adjustments.", "No external scar and slightly faster initial tip swelling resolution."],
                    ["Preservation Rhinoplasty", "Open or closed access that preserves natural dorsal bone/cartilage lines and ligaments.", "Patients with a straight dorsal hump seeking ultra-natural bridge contours.", "Minimizes disruption of natural soft tissue and speeds recovery."],
                    ["Ultrasonic (Piezo) Rhinoplasty", "Uses micro-vibrating ultrasonic instruments instead of traditional hammers and chisels.", "Patients seeking precise nasal bone sculpting with minimal bruising.", "Protects surrounding soft tissue and blood vessels for cleaner healing."],
                  ].map(([tech, incision, suited, adv], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{tech}</td>
                      <td className="px-3 py-2.5">{incision}</td>
                      <td className="px-3 py-2.5">{suited}</td>
                      <td className="px-3 py-2.5">{adv}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Common Nasal Concerns */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              3. Common Nasal Concerns Addressed
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Dorsal Hump or Bump:</strong> Smooths a prominent bridge bump into a clean, straight, or gently sloped profile line.</li>
              <li><strong>Bulbous, Droopy, or Wide Tip:</strong> Refines cartilage definition and adds subtle upward support so the tip does not droop when smiling.</li>
              <li><strong>Flat or Low Nasal Bridge (Augmentation):</strong> Builds natural bridge height using the patient&apos;s own septal, ear, or rib cartilage rather than synthetic implants whenever possible.</li>
              <li><strong>Wide Nostrils (Alar Base Reduction):</strong> Gently narrows flared nostrils using discreet incisions tucked inside the natural nostril crease.</li>
              <li><strong>Crooked Nose &amp; Deviated Septum:</strong> Realigns both the external nasal pyramid and internal breathing pathway simultaneously.</li>
              <li><strong>Liquid Rhinoplasty Alternative:</strong> For patients seeking minor, temporary profile smoothing (such as camouflaging a small bridge bump) without surgery, injectable hyaluronic acid filler offers a 15-minute non-surgical option lasting 9 to 12 months. Note that fillers cannot make a nose smaller or fix a deviated septum.</li>
            </ul>
          </div>

          {/* Step-by-Step Journey */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              4. Step-by-Step Rhinoplasty Journey
            </h3>
            <ol className="list-decimal space-y-2 pl-6">
              <li><strong>3D Facial Consultation &amp; Airway Exam:</strong> Your surgeon evaluates skin thickness, cartilage strength, internal septal alignment, and chin projection to design a customized surgical blueprint.</li>
              <li><strong>Pre-Operative Clearance:</strong> Routine blood tests and anesthesia evaluation ensure complete medical readiness ahead of surgery.</li>
              <li><strong>Procedure (2 to 3.5 Hours):</strong> Performed comfortably under general anesthesia. Bone and cartilage are precisely sculpted, repositioned, or reinforced using tiny absorbable internal sutures.</li>
              <li><strong>Splint Placement &amp; Same-Day or Overnight Stay:</strong> A lightweight protective external splint is placed over the bridge to guard new contours during the first week of healing.</li>
            </ol>
          </div>

          {/* Recovery Timeline Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              5. Recovery Timeline: What to Expect After Surgery
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Recovery Milestone</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Expected Healing Progress &amp; Visible Changes</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Days 1 to 5 (Initial Healing)", "Peak swelling and mild under-eye bruising occur around 48–72 hours. Sleep with your head elevated on two pillows, breathe gently through the mouth if congested, and apply cool compresses softly to the cheeks (never directly on the splint)."],
                    ["Day 7 (Splint Removal)", "The external nasal splint and any fine surface stitches are removed cleanly. You see the new shape immediately, though the nose remains slightly swollen."],
                    ["Weeks 2 to 4 (Social Recovery)", "Under-eye bruising fades completely; most patients comfortably return to desk work, college, and social outings. Light walking is encouraged."],
                    ["Months 2 to 6 (Refinement Phase)", "Roughly 80% of swelling resolves, revealing crisp bridge contours and improved tip definition."],
                    ["Months 6 to 12+ (Final Result)", "Subtle residual swelling in the nasal tip settles completely—especially in thicker-skinned patients—revealing the final sculpted, natural outcome."],
                  ].map(([milestone, progress], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{milestone}</td>
                      <td className="px-3 py-2.5">{progress}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pre & Post Care */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              6. Pre-Operative Preparation &amp; Post-Operative Care Rules
            </h3>
            <h4 className="font-bold text-[#00583F]">Before Your Surgery</h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Stop Nicotine &amp; Blood Thinners:</strong> Avoid smoking, vaping, aspirin, ibuprofen, naproxen, Vitamin E, and fish oil for 2 to 3 weeks beforehand to optimize blood supply and minimize bruising.</li>
              <li><strong>Plan Rest &amp; Support:</strong> Arrange 7 to 10 days off work/college and someone to accompany you home safely after anesthesia.</li>
            </ul>
            <h4 className="font-bold text-[#00583F]">Aftercare Essentials</h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Do Not Blow Your Nose:</strong> Avoid nose blowing for at least 2 to 3 weeks; sneeze with your mouth open to prevent pressure on healing internal structures.</li>
              <li><strong>No Heavy Glasses on the Bridge:</strong> Avoid resting heavy spectacles or sunglasses directly on the nasal bridge for 4 to 6 weeks (use contact lenses or cheek-supported frames).</li>
              <li><strong>Skip Intense Exercise &amp; Sun:</strong> Avoid gym workouts, bending over, hot showers, and harsh sun exposure for 3 to 4 weeks; apply broad-spectrum SPF 50 daily afterward.</li>
            </ul>
          </div>

         
        </div>
      </section>

      {/* FAQ Section */}
      <section
        aria-labelledby="rhinoplasty-faq-heading"
        className="w-full bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: FAQ Accordion (4 Q) */}
          <div className="lg:col-span-7">
            <h2
              id="rhinoplasty-faq-heading"
              className="text-2xl font-bold text-[#00583F] sm:text-3xl"
            >
              Frequently Asked Questions (Patient FAQ)
            </h2>

            <div className="mt-6 space-y-3">
              {[
                {
                  question: "Is rhinoplasty painful?",
                  answer:
                    "Most patients are pleasantly surprised by how little pain they experience. Rather than sharp pain, rhinoplasty typically causes mild-to-moderate nasal stuffiness and pressure—similar to a bad head cold—easily managed with prescribed medication during the first few days.",
                },
                {
                  question: "Will there be a visible scar after open rhinoplasty?",
                  answer:
                    "The tiny 3–4 mm incision on the underside of the nose between the nostrils heals neatly along a natural shadow line and typically fades into a barely perceptible mark within a few months.",
                },
                {
                  question: "Are rhinoplasty results permanent?",
                  answer:
                    "Yes. Once the reshaped bone and cartilage framework fully heals, the structural results of rhinoplasty are permanent—continuing to age naturally with the rest of your face.",
                },
                {
                  question: "Who is a good candidate for rhinoplasty?",
                  answer:
                    "Healthy individuals whose facial growth is complete (typically age 16–17 for girls and 17–18 for boys) with realistic expectations who wish to improve nasal shape, facial balance, or chronic breathing obstruction.",
                },
              ].map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-sm border transition-colors ${
                      isOpen
                        ? "border-[#D6B65C] bg-white shadow-2xs"
                        : "border-[#E8DCD0] bg-[#F8F5EF] hover:border-[#D6B65C]/70"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleFaq(index)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-xs font-bold text-[#00583F] sm:text-sm">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-lg font-bold leading-none text-[#00583F] select-none"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E8DCD0] px-5 pt-3 pb-4">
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

          {/* Right: Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden ">
                <img
                  src="/gallery/chin-filler.png"
                  alt="Rhinoplasty FAQ"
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