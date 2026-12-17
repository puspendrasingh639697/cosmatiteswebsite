"use client";

import React, { useState } from "react";
import Footer from "../components/Footer";
import GetInTouchSection from "../about/GetInTouchSection";

export default function LaserHairReductionPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

const handleToggleFaq = (index: number) => {
  setOpenFaqIndex((prev) => (prev === index ? null : index));
};
  return (
    <main className="w-full bg-white text-black">
      {/* Hero Banner */}
      <section className="relative flex min-h-[420px] w-full items-center overflow-hidden sm:min-h-[480px] lg:min-h-[540px]">
        <img
          src="/hifu/hifu4.png"
          alt="Laser Hair Reduction Treatment at La Medix Clinic"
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
                Laser Hair Reduction • La Medix Clinic
              </p>
            </div>
            <h1 className="text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[46px]">
              Advanced Laser Hair Reduction — Smooth, Long-Lasting Results
            </h1>
            <p className="max-w-xl text-sm leading-[1.8] text-white/90 sm:text-base">
              Experience safe, clinically guided laser hair reduction at La
              Medix Clinic for smooth, lasting results with minimal downtime.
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
           
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
              Best Laser Hair Reduction — Smooth, Hair-Free Skin Long Term
            </h2>
            <p className="text-sm font-semibold text-[#00583F]">
              Complete Website Service Guide: US-FDA Cleared Diode, Alexandrite &amp; Nd:YAG Laser Technology for Safe, Effective Full-Body &amp; Facial Hair Reduction
            </p>
            <p>
              Say goodbye to painful waxing, daily shaving, razor bumps, and
              stubborn ingrown hairs. Laser Hair Reduction (LHR) is a safe,
              clinically proven dermatological procedure that uses concentrated
              light energy to selectively disable hair follicles at the
              root—delivering smooth, refined skin with long-lasting hair
              reduction across the face and body.
            </p>
          </div>

          {/* What Is Laser Hair Reduction */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              1. What Is Laser Hair Reduction?
            </h3>
            <p>
              Laser Hair Reduction works on the medical principle of selective
              photothermolysis. During a session, a calibrated laser beam emits
              a specific wavelength of light that is absorbed exclusively by the
              dark pigment (melanin) inside the hair shaft. This light energy
              converts gently into heat, traveling down to the hair bulb and
              stem cells to inhibit future hair regrowth while leaving
              surrounding skin completely unharmed.
            </p>
            <p>
              Unlike temporary surface methods like shaving or depilatory
              creams—or waxing that rips out hair without preventing
              regrowth—medical laser hair reduction progressively thins,
              softens, and reduces hair density with each session.
            </p>
          </div>

          {/* Laser Wavelengths Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              2. Laser Wavelengths &amp; Skin Tone Safety
            </h3>
            <p>
              Choosing the right laser wavelength is essential for both safety
              and results, especially across diverse Indian and global skin
              tones.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Laser Wavelength</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Best Skin Types</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Key Advantage &amp; Hair Target</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Diode (808 nm / 810 nm)", "Light to Medium-Dark (Fitzpatrick II–V)", "The gold-standard balance of deep penetration and melanin absorption; ideal for coarse and medium body/facial hair."],
                    ["Nd:YAG (1064 nm)", "Medium-Dark to Deep (Fitzpatrick IV–VI)", "Bypasses surface skin pigment safely to target deep hair follicles—ideal for tanned or melanin-rich Indian skin tones."],
                    ["Alexandrite (755 nm)", "Fair to Light-Olive (Fitzpatrick I–III)", "Strong melanin absorption for fine-to-medium hair in lighter skin tones with rapid pulse coverage."],
                    ["Triple-Wavelength Hybrid", "All Skin Types (Fitzpatrick I–VI)", "Combines 755 nm, 808 nm, and 1064 nm simultaneously to treat different hair depths and thicknesses in a single pass."],
                  ].map(([wavelength, skin, adv], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{wavelength}</td>
                      <td className="px-3 py-2.5">{skin}</td>
                      <td className="px-3 py-2.5">{adv}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Popular Treatment Areas */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              3. Popular Treatment Areas for Men &amp; Women
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Face &amp; Neck:</strong> Upper lip, chin, sidelocks, jawline, beard shaping, and neck borders.</li>
              <li><strong>Underarms &amp; Arms:</strong> Full arms, half arms, and underarms for smooth, odor-free, bump-free skin.</li>
              <li><strong>Legs &amp; Body:</strong> Full legs, half legs, back, chest, abdomen, shoulders, and buttocks.</li>
              <li><strong>Bikini &amp; Brazilian Areas:</strong> Precise, hygienic reduction designed to eliminate painful ingrown hairs and folliculitis.</li>
            </ul>
          </div>

          {/* Why Multiple Sessions */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              4. Why Multiple Sessions Are Needed: The Hair Growth Cycle
            </h3>
            <p>
              Hair grows in three distinct phases—Anagen (active growth),
              Catagen (transitional), and Telogen (resting). Laser energy can
              only effectively disable follicles that are in the active Anagen
              phase, when the hair is firmly attached to its bulb. Because only
              about 15% to 20% of hair is in the Anagen phase at any given
              time, a structured series of sessions is required:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Typical Session Count:</strong> 6 to 8 sessions for most body areas (8 to 10 sessions for hormonally influenced facial hair).</li>
              <li><strong>Spacing Between Sessions:</strong> Every 4 to 6 weeks for the face/underarms and 6 to 8 weeks for the legs, back, and chest.</li>
              <li><strong>Maintenance:</strong> Occasional touch-up sessions once or twice a year keep results consistently smooth.</li>
            </ul>
            <p className="rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
              <strong>Built-In Ice Cooling Comfort:</strong> Modern medical diode and triple-wavelength systems feature continuous sapphire ice-cooling tips that soothe the skin surface during every pulse, making sessions quick, comfortable, and virtually painless.
            </p>
          </div>

          {/* Step-by-Step Session */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              5. Step-by-Step Walkthrough of a Session
            </h3>
            <ol className="list-decimal space-y-2 pl-6">
              <li><strong>Dermatological Consultation &amp; Patch Test:</strong> Your specialist evaluates your skin tone, hair thickness, and hormonal history (such as PCOS if relevant), selects the right wavelength, and performs a test pulse if needed.</li>
              <li><strong>Cleansing &amp; Shaving Check:</strong> The treatment area is cleansed of lotions, deodorants, and makeup. Hair should be cleanly shaved 24 hours before the session so energy travels directly to the root rather than burning surface hair.</li>
              <li><strong>Cooling Gel &amp; Eye Protection:</strong> Protective laser eyewear is provided, and a thin layer of cooling ultrasound gel is applied to guide smooth handpiece gliding.</li>
              <li><strong>Precision Laser Delivery:</strong> Rapid, controlled laser pulses are delivered across the marked zone. Most sessions take 10 to 15 minutes for small areas (upper lip/underarms) and 45 to 60 minutes for full-body treatments.</li>
              <li><strong>Soothing Post-Care Finish:</strong> Gel is wiped away, calming aloe/barrier lotion and broad-spectrum SPF 50 are applied, and you resume normal activities immediately.</li>
            </ol>
          </div>

          {/* Pre & Post Care */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              6. Pre-Treatment &amp; Post-Treatment Care Guidelines
            </h3>
            <h4 className="font-bold text-[#00583F]">Before Your Session</h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Shave, Do Not Wax or Pluck:</strong> Avoid waxing, threading, tweezing, or epilating for 3 to 4 weeks prior—the root must remain intact for the laser to target it. Shave smoothly 24 hours before your visit.</li>
              <li><strong>Avoid Sunburn &amp; Active Tanning:</strong> Protect the area from harsh sun exposure for 1 to 2 weeks beforehand.</li>
              <li><strong>Pause Harsh Actives:</strong> Stop strong retinoids, glycolic/salicylic acids, and bleaching creams on the target zone 3 to 5 days prior.</li>
            </ul>
            <h4 className="font-bold text-[#00583F]">Aftercare Rules</h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Protect with Daily SPF:</strong> Apply broad-spectrum SPF 50 sunscreen to exposed treated areas every morning and avoid direct sun for 48 hours.</li>
              <li><strong>Skip Heat &amp; Friction for 24–48 Hours:</strong> Avoid hot showers, saunas, steam rooms, swimming pools, tight clothing, and heavy workouts.</li>
              <li><strong>Gentle Skincare Only:</strong> Use mild cleansers and soothing moisturizer; avoid scrubbing, waxing, or harsh exfoliants between sessions.</li>
            </ul>
          </div>

          {/* FAQ */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              7. Frequently Asked Questions (Patient FAQ)
            </h3>
            <p>
              <strong>Is laser hair reduction permanent?</strong><br />
              Medical lasers achieve permanent hair reduction—meaning a dramatic long-term decrease in hair density, thickness, and growth speed. Most patients enjoy 70% to 90% reduction after completing their recommended course, with any remaining regrowth appearing much finer and lighter.
            </p>
            <p>
              <strong>Does laser hair reduction hurt?</strong><br />
              Most patients describe the sensation as a mild, brief warm snap (like a light rubber band flick), eased significantly by built-in sapphire ice-cooling tips.
            </p>
            <p>
              <strong>Can laser treat grey, white, or very blonde hair?</strong><br />
              No. Because lasers rely on dark melanin pigment to absorb heat, grey, white, red, and very light blonde hairs do not respond well to standard laser hair reduction.
            </p>
            <p>
              <strong>Is laser hair reduction safe for PCOS or hormonal hair growth?</strong><br />
              Yes. Women with PCOS or hormonal excess often see excellent cosmetic improvement and smoother skin, though additional sessions and ongoing maintenance may be needed alongside medical management.
            </p>
          </div>

          {/* LHR vs Traditional Methods Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              8. Laser Hair Reduction vs. Traditional Hair Removal Methods
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Method</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">How It Works</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Result Duration</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Ingrown Hair Risk</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Long-Term Value</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Laser Hair Reduction", "Disables follicle root via targeted melanin light absorption", "Long-term reduction (70%–90% after full course)", "Dramatically reduces ingrowns & bumps", "High (eliminates years of salon visits)"],
                    ["Waxing / Sugaring", "Physically pulls hair shaft out from the follicle", "2 to 4 weeks", "High (causes folliculitis & dark marks)", "Ongoing lifelong monthly expense"],
                    ["Shaving", "Cuts hair bluntly at the skin surface", "1 to 3 days", "High (razor burn, nicks & stubble)", "Ongoing razor & cream expense"],
                    ["Depilatory Creams", "Chemically dissolves hair protein above the skin", "3 to 5 days", "Moderate (risk of chemical irritation)", "Ongoing product expense"],
                    ["Electrolysis", "Destroys individual follicles one by one with electrical current", "Permanent per treated hair", "Low", "Best only for tiny areas or grey/white hairs"],
                  ].map(([method, how, dur, risk, value], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{method}</td>
                      <td className="px-3 py-2.5">{how}</td>
                      <td className="px-3 py-2.5">{dur}</td>
                      <td className="px-3 py-2.5">{risk}</td>
                      <td className="px-3 py-2.5">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Area-by-Area Guide Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              9. Area-by-Area Treatment Guide &amp; Typical Session Duration
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Treatment Area</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Session Duration</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Recommended Sessions</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Session Spacing</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Comfort Level</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Upper Lip & Chin", "5 to 10 minutes", "8 to 10 sessions", "Every 4 weeks", "Very tolerable"],
                    ["Full Face & Neck", "15 to 20 minutes", "8 to 10 sessions", "Every 4 weeks", "Mild warmth"],
                    ["Underarms", "10 to 15 minutes", "6 to 8 sessions", "Every 4 to 6 weeks", "Quick & mild"],
                    ["Full Arms", "20 to 30 minutes", "6 to 8 sessions", "Every 6 weeks", "Very comfortable"],
                    ["Full Legs", "35 to 45 minutes", "6 to 8 sessions", "Every 6 to 8 weeks", "Comfortable"],
                    ["Bikini / Brazilian", "15 to 25 minutes", "6 to 8 sessions", "Every 4 to 6 weeks", "Mild brief snap"],
                    ["Back / Chest & Abdomen", "30 to 45 minutes", "6 to 8 sessions", "Every 6 to 8 weeks", "Comfortable"],
                  ].map(([area, dur, sessions, spacing, comfort], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{area}</td>
                      <td className="px-3 py-2.5">{dur}</td>
                      <td className="px-3 py-2.5">{sessions}</td>
                      <td className="px-3 py-2.5">{spacing}</td>
                      <td className="px-3 py-2.5">{comfort}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Men's LHR */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              10. Specialized Laser Hair Reduction for Men
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Beard Shaping &amp; Cheek/Neck Lines:</strong> Permanently cleans up stray hairs along the upper cheeks and lower neck so your beard line stays crisp without daily razor burn or painful pseudofolliculitis barbae (ingrown beard bumps).</li>
              <li><strong>Back &amp; Shoulder Hair Reduction:</strong> Removes thick, hard-to-reach hair smoothly across the upper back and shoulders, keeping skin cleaner and cooler during summer workouts.</li>
              <li><strong>Chest &amp; Abdomen Contouring:</strong> Patients can choose complete hair reduction or simple density thinning (2 to 3 sessions) for a neat, natural athletic look.</li>
              <li><strong>Ear &amp; Back-of-Neck Cleanup:</strong> Quick 5-minute sessions keep hairlines sharp between salon haircuts.</li>
            </ul>
          </div>

          {/* Women's LHR */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              11. Laser Hair Reduction for Women &amp; Bridal Planning
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Eliminating &ldquo;Strawberry Legs&rdquo; &amp; Ingrowns:</strong> By shrinking coarse hair bulbs beneath the skin, laser therapy resolves dark follicular dots, bumpy shins, and hyperpigmentation triggered by repetitive plucking.</li>
              <li><strong>Dark Underarm Improvement:</strong> Stopping abrasive waxing and daily shaving irritation often allows chronically darkened underarm skin to brighten visibly over the course of treatment.</li>
              <li><strong>Bridal &amp; Pre-Event Timeline:</strong> Brides and grooms should ideally begin laser hair reduction 6 to 9 months before the wedding so 5 to 6 sessions are complete ahead of major celebrations, leaving skin smooth and radiant for events and honeymoons.</li>
            </ul>
          </div>

          {/* Results Timeline Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              12. Session-by-Session Results &amp; Shedding Timeline
            </h3>
            <p>
              Laser hair reduction is a progressive journey. Understanding what
              happens between visits ensures realistic expectations and helps
              you track steady improvement.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Milestone</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">What Happens in Your Skin &amp; Visible Hair Changes</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Days 1 to 3 Post-Session", "Hair may appear as tiny stubble inside pores; skin stays smooth with minimal or zero redness."],
                    ["Days 7 to 14 (The Shedding Phase)", "Treated hairs loosely detach from disabled bulbs and fall out naturally during gentle showering—do not tug or wax them."],
                    ["After Sessions 2 to 3", "Noticeable patchy hair-free zones appear; regrowth becomes visibly slower, softer, and finer."],
                    ["After Sessions 4 to 5", "Roughly 50% to 70% reduction in overall density; shaving frequency drops dramatically and ingrown bumps resolve."],
                    ["After Sessions 6 to 8 (Course Complete)", "Smooth, refined skin with 70% to 90% long-term hair reduction; occasional yearly touch-ups maintain results effortlessly."],
                  ].map(([milestone, changes], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{milestone}</td>
                      <td className="px-3 py-2.5">{changes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Contraindications & Side Effects */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              13. Contraindications, Safety &amp; Temporary Side Effects
            </h3>
            <p>
              When performed by trained medical staff using calibrated, US-FDA
              cleared laser devices, laser hair reduction has an outstanding
              safety record. Minor temporary responses include:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Perifollicular Edema &amp; Erythema:</strong> Tiny pinkness or goosebump-like swelling around hair follicles right after treatment—a positive clinical sign that the follicle absorbed energy effectively. It usually fades within 2 to 6 hours.</li>
              <li><strong>Mild Warmth or Sunburn Sensation:</strong> Easily soothed with cool aloe vera gel or gentle barrier moisturizer.</li>
            </ul>
            <h4 className="font-bold text-[#00583F]">Who Should Postpone or Avoid Treatment?</h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Pregnancy:</strong> As a standard medical precaution, elective laser hair reduction is deferred until after delivery.</li>
              <li><strong>Active Skin Infections or Open Wounds:</strong> Postpone treatment over active herpes simplex (cold sores), severe cystic acne flares, eczema patches, or sunburns.</li>
              <li><strong>Photosensitizing Medications:</strong> Inform your dermatologist if you take oral isotretinoin, certain antibiotics, or light-sensitive medications.</li>
              <li><strong>Tattoos &amp; Dark Moles:</strong> Laser beams are strictly avoided over tattooed skin and heavily pigmented moles to prevent pigment distortion or thermal burns; technicians carefully shield or bypass these areas.</li>
            </ul>
          </div>

          {/* How to Choose Clinic */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              14. How to Choose a Safe &amp; Effective Laser Clinic
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Verify US-FDA Cleared Technology:</strong> Authentic diode, Nd:YAG, or triple-wavelength medical platforms deliver consistent pulse energy and genuine sapphire cooling—unlike low-cost salon IPL machines.</li>
              <li><strong>Dermatologist Supervision:</strong> A certified doctor should evaluate your skin tone, hair thickness, and hormonal background before customizing wavelength and fluence settings.</li>
              <li><strong>Strict Hygiene &amp; Eye Protection:</strong> Every session must include clean single-use razors if needed, fresh ultrasound gel, sanitized sapphire tips, and wavelength-specific protective goggles for both patient and technician.</li>
            </ul>
          </div>

         
        </div>
      </section>


            {/* Laser Hair Reduction FAQ Section — Gold BG + Right Image */}
      <section
        aria-labelledby="laser-hair-faq-heading"
        className="w-full bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: FAQ Accordion (5 Q) */}
          <div className="lg:col-span-7">
            <h2
              id="laser-hair-faq-heading"
              className="text-2xl font-bold text-[#1F2937] sm:text-3xl"
            >
              Frequently Asked Questions (Patient FAQ)
            </h2>

            <div className="mt-6 space-y-3">
              {[
                {
                  question: "Can I shave between laser sessions?",
                  answer:
                    "Yes. Shaving is the only recommended hair removal method between sessions because it trims hair at the surface without removing the pigment-rich root needed for your next laser pulse.",
                },
                {
                  question:
                    "Why does hair look like it is still growing 5 days after treatment?",
                  answer:
                    "This is normal \u201cshedding\u201d rather than new growth. The laser disables the root below the skin, and over 7 to 14 days the dead hair shaft slowly pushes out and falls away naturally.",
                },
                {
                  question:
                    "Is laser hair reduction safe during Indian summers?",
                  answer:
                    "Yes, provided you protect treated areas with broad-spectrum SPF 50 sunscreen, avoid direct sunburn before and after appointments, and treat with an appropriate skin-safe wavelength such as 1064 nm Nd:YAG or cooled 808 nm Diode.",
                },
                {
                  question: "Can teenagers get laser hair reduction?",
                  answer:
                    "Generally, dermatologists advise waiting until late adolescence (around age 16\u201318) when hormone patterns stabilize, with parental consent and medical evaluation for excessive or distressing hair growth.",
                },
                {
                  question: "Will laser make my hair grow back thicker?",
                  answer:
                    "No. Properly calibrated medical laser energy destroys active follicles and makes remaining regrowth progressively finer, softer, and sparser. On rare occasions, very fine vellus cheek hair may require expert energy calibration, which is why dermatologist supervision matters.",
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
              <div className="aspect-[4/3] w-full overflow-hidden ">
                <img
                  src="/skincare/hydrafacial.webp"
                  alt="Laser Hair Reduction FAQ"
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