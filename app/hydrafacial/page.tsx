"use client";

import React, { useState } from "react";
import GetInTouchSection from "../about/GetInTouchSection";
import Footer from "../components/Footer";

export default function HydrafacialPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-white text-black">
      {/* Hero Banner */}
      <section className="relative flex min-h-[420px] w-full items-center overflow-hidden sm:min-h-[480px] lg:min-h-[540px]">
        <img
          src="/bestfacelift/kalo.png"
          alt="Hydrafacial Treatment at La Medix Clinic"
          className="absolute inset-0 block h-full w-full select-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00583F]/95 via-[#00583F]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
          <div className="max-w-2xl space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-[2px] w-8 bg-[#D6B65C]" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6B65C]">
                Hydrafacial • La Medix Clinic
              </p>
            </div>
            <h1 className="text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[46px]">
              Best Hydrafacial Treatment — Instant Glow, Deep Detox &amp; Hydration
            </h1>
            <p className="max-w-xl text-sm leading-[1.8] text-white/90 sm:text-base">
              Experience clinically advanced Hydrafacial treatment at La Medix
              Clinic for deeply cleansed, hydrated, and glowing skin—with zero
              downtime and instant visible results.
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
           
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
              Best Hydrafacial Treatment — Instant Glow, Deep Detox &amp; Hydration
            </h2>
            <p className="text-sm font-semibold text-[#00583F]">
              Complete Website Service Guide: Patented Vortex-Fusion Technology for Pore Cleansing, Blackhead Extraction, Brightening &amp; Glass-Skin Radiance
            </p>
            <p>
              Achieve immediately brighter, smoother, and deeply hydrated skin in
              just 30 to 45 minutes with zero irritation or downtime. Hydrafacial
              Treatment is a medical-grade, non-invasive hydradermabrasion
              procedure that combines cleansing, gentle exfoliation, painless
              vortex extraction, and antioxidant infusion in one seamless
              session—suitable for virtually every skin type and tone.
            </p>
          </div>

          {/* What Is Hydrafacial */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              1. What Is Hydrafacial Treatment?
            </h3>
            <p>
              A Hydrafacial is a multi-step clinical facial performed using
              specialized Vortex-Fusion delivery technology. Unlike traditional
              microdermabrasion that scrapes dry skin with gritty crystals, or
              manual spa facials that rely on painful metal extractors and
              steam, Hydrafacial uses spiral-designed hydro-peel tips paired
              with controlled vacuum suction and active serums.
            </p>
            <p>
              As the handpiece glides smoothly across the skin, it
              simultaneously loosens dead surface cells, painlessly vacuums out
              blackheads, excess sebum, and environmental debris from deep
              inside the pores, and bathes freshly revealed skin in hydrating
              hyaluronic acid, peptides, and botanical antioxidants.
            </p>
          </div>

          {/* 4-Step Process */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              2. The Signature 4-Step Hydrafacial Process
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Cleanse &amp; Exfoliate:</strong> A gentle resurfacing serum removes dead skin cells and surface buildup, revealing a smoother, more receptive skin layer.</li>
              <li><strong>Gentle Acid Peel:</strong> A non-irritating blend of glycolic and salicylic acids loosens stubborn dirt and hardened oil plugs deep within the pores without causing post-treatment peeling or stinging.</li>
              <li><strong>Painless Vortex Extraction:</strong> Automated spiral suction clears blackheads, whiteheads, and congestion effortlessly from the nose, chin, and forehead while keeping the skin calm and hydrated.</li>
              <li><strong>Fuse &amp; Protect (Antioxidant Infusion):</strong> Concentrated serums packed with hyaluronic acid, peptides, and antioxidants are infused into the skin to lock in moisture, restore plumpness, and protect against daily environmental stress.</li>
            </ul>
          </div>

          {/* Optional Upgrades */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              3. Optional Upgrades: Lymphatic Drainage, Boosters &amp; LED Therapy
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Lymphatic Drainage:</strong> Gentle suction strokes stimulate facial lymph flow to reduce puffiness, calm inflammation, and sculpt a refreshed contour before cleansing begins.</li>
              <li><strong>Targeted Clinical Boosters:</strong> Customized concentrated serums tailored to your exact skin concern—such as Vitamin C/alpha-arbutin for pigmentation, niacinamide for oil control, or peptide complexes for fine lines.</li>
              <li><strong>LED Light Therapy:</strong> Blue LED light helps calm acne-causing bacteria and active breakouts, while Red LED light supports collagen synthesis, redness reduction, and skin recovery.</li>
            </ul>
          </div>

          {/* Hydrafacial vs Traditional Facial Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              4. Hydrafacial vs. Traditional Spa Facial
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Comparison Factor</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Medical Hydrafacial</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Traditional Manual Facial</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Extraction Method", "Painless, automated vortex vacuum suction.", "Manual squeezing or metal comedone extractors."],
                    ["Redness & Downtime", "Zero downtime; immediate luminous glow.", "Often leaves temporary redness or blotchiness for 1–2 days."],
                    ["Consistency", "Standardized medical-grade serums & calibrated tips.", "Results vary widely by therapist pressure and product line."],
                    ["Skin Hydration", "Simultaneous deep infusion of hyaluronic acid & peptides.", "Primarily surface-level masks and creams."],
                  ].map(([factor, hydro, trad], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{factor}</td>
                      <td className="px-3 py-2.5">{hydro}</td>
                      <td className="px-3 py-2.5">{trad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
              <strong>Event-Ready Glow:</strong> Because Hydrafacial causes no flaking or irritation, it is one of the most popular treatments 1 to 3 days before weddings, photoshoots, and major social events for smooth makeup application and glass-skin radiance.
            </p>
          </div>

          {/* Key Skin Concerns */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              5. Key Skin Concerns Addressed
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Congested Pores &amp; Blackheads:</strong> Deeply clears trapped oil, sunscreen, and pollution particles from the T-zone.</li>
              <li><strong>Dull, Dehydrated Skin:</strong> Restores instant luminosity, softness, and plump moisture balance.</li>
              <li><strong>Uneven Skin Tone &amp; Mild Tanning:</strong> Gently lifts dull pigmented surface cells for a brighter, clearer complexion.</li>
              <li><strong>Fine Lines &amp; Early Loss of Elasticity:</strong> Peptide and antioxidant infusion visibly smooths dehydration lines.</li>
              <li><strong>Oily &amp; Acne-Prone Skin:</strong> Salicylic infusion and suction calm excess sebum and reduce breakout congestion.</li>
            </ul>
          </div>

          {/* Pre & Post Care */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              6. Pre-Treatment &amp; Post-Treatment Care Guidelines
            </h3>
            <h4 className="font-bold text-[#00583F]">Before Your Session</h4>
            <ul className="list-disc space-y-2 pl-6">
              <li>Pause strong topical retinoids, exfoliating acids (AHA/BHA), and harsh scrubs for 2 to 3 days before your appointment.</li>
              <li>Avoid waxing, threading, or direct unprotected sunburn on the face for 48 hours prior.</li>
            </ul>
            <h4 className="font-bold text-[#00583F]">Aftercare Instructions</h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Let Your Skin Breathe:</strong> Avoid heavy makeup and harsh active serums (retinol, vitamin C acids) for at least 24 hours post-treatment.</li>
              <li><strong>Skip Heat &amp; Heavy Sweating:</strong> Avoid saunas, steam rooms, and intense workouts for 24 hours so freshly cleared pores remain calm.</li>
              <li><strong>Daily Sun Protection:</strong> Apply a gentle broad-spectrum SPF 50 sunscreen every morning to maintain your glow.</li>
            </ul>
          </div>

          {/* FAQ */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              7. Frequently Asked Questions (Patient FAQ)
            </h3>
            <p>
              <strong>How often should I get a Hydrafacial?</strong><br />
              For sustained pore clarity, hydration, and glowing skin, dermatologists generally recommend one session every 4 weeks as part of a consistent monthly skin-health routine.
            </p>
            <p>
              <strong>Is Hydrafacial safe for sensitive skin?</strong><br />
              Yes. Suction pressure and serum strength are fully customizable, making Hydrafacial safe and soothing for sensitive, dry, oily, and melanin-rich skin tones. Inform your provider if you have active rosacea flares, sunburn, or severe cystic acne.
            </p>
            <p>
              <strong>Are there any side effects?</strong><br />
              Most patients experience zero side effects—only clean, hydrated, radiant skin. Mild temporary pinkness may appear immediately after extraction and typically fades within 30 to 60 minutes.
            </p>
          </div>

          {/* Protocol Tiers Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              8. Hydrafacial Protocol Tiers: Signature vs. Deluxe vs. Platinum
            </h3>
            <p>
              Clinics typically offer three structured Hydrafacial tiers so patients can match session duration, targeted boosters, and therapeutic add-ons to their exact skin goals and schedule.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Protocol Tier</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Typical Duration</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Included Steps &amp; Add-Ons</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Best Suited For</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Signature Hydrafacial", "30 minutes", "Cleanse, gentle acid peel, painless vortex extraction, and antioxidant/peptide infusion.", "Monthly maintenance, first-time patients, busy schedules, instant refresh."],
                    ["Deluxe Hydrafacial", "45 minutes", "All Signature steps plus a customized targeted booster serum and medical LED light therapy (Red or Blue).", "Pigmentation, acne congestion, fine lines, uneven tone, pre-event prep."],
                    ["Platinum Hydrafacial", "60 minutes", "Lymphatic drainage detoxification, all Signature steps, targeted booster, LED light therapy, and soothing recovery mask.", "Bridal/event radiance, puffy/stressed skin, comprehensive anti-aging reset."],
                  ].map(([tier, dur, steps, best], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{tier}</td>
                      <td className="px-3 py-2.5">{dur}</td>
                      <td className="px-3 py-2.5">{steps}</td>
                      <td className="px-3 py-2.5">{best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Targeted Booster Serum Matrix */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              9. Targeted Booster Serum Matrix
            </h3>
            <p>
              One of the biggest advantages of medical Hydrafacial is the ability to infuse concentrated, dermatologist-selected booster serums directly into freshly cleared pores when absorption is at its peak.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Brightening &amp; Pigment Boosters (Alpha-Arbutin, Vitamin C, Kojic Acid):</strong> Help break up dull surface discoloration, sun tan, and post-acne dark marks for a visibly clearer, more luminous tone.</li>
              <li><strong>Anti-Aging &amp; Firming Boosters (Peptides, Growth Factor Mimetics, Niacinamide):</strong> Support collagen vitality, improve skin bounce, and soften early fine lines around the eyes, forehead, and smile folds.</li>
              <li><strong>Clarifying &amp; Oil-Control Boosters (Salicylic Acid, Azelaic Acid, Tea Tree Extracts):</strong> Help calm excess sebum production, refine enlarged pores, and reduce breakout frequency in oily or acne-prone skin.</li>
              <li><strong>Barrier-Calming &amp; Hydration Boosters (Multi-Weight Hyaluronic Acid, Ceramides, Centella Asiatica):</strong> Replenish deep moisture reserves and soothe reactive, dry, or wind-stressed skin barriers.</li>
            </ul>
          </div>

          {/* Customization by Skin Type */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              10. Customization by Skin Type &amp; Melanin Safety
            </h3>
            <p>
              Hydrafacial works safely across Fitzpatrick skin types I through VI—including melanin-rich Indian and global skin tones—because it relies on gentle hydro-exfoliation rather than heat, harsh friction, or deep ablative injury.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Oily &amp; Acne-Prone Skin:</strong> Uses slightly higher extraction suction across the T-zone, salicylic-rich exfoliation, and calming Blue LED light to target acne-causing bacteria without over-drying.</li>
              <li><strong>Dry &amp; Dehydrated Skin:</strong> Prioritizes lower suction, mild lactic/glucosamine resurfacing, and rich multi-molecular hyaluronic acid infusion to restore supple smoothness.</li>
              <li><strong>Sensitive &amp; Redness-Prone Skin:</strong> Customizes gentle peel concentrations, skips aggressive extraction over inflamed areas, and finishes with soothing Red LED light and barrier-repair hydration.</li>
              <li><strong>Mature &amp; Photoaged Skin:</strong> Pairs lymphatic drainage with peptide boosters and Red LED therapy to support firmness, elasticity, and a brighter, rested appearance.</li>
            </ul>
          </div>

          {/* Beyond Face */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              11. Beyond the Face: Neck, Lip, Eye &amp; Body Hydrafacial
            </h3>
            <p>
              While the face is the most popular zone, specialized tips and gentle serums allow Hydrafacial to refresh several delicate and body areas safely:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Neck &amp; Décolletage:</strong> Smooths crepey texture, sun dullness, and clogged pores along the jawline, neck, and upper chest.</li>
              <li><strong>Hydrafacial Lip Perk:</strong> Lightly exfoliates dry flaky lips and infuses peppermint oil, peony extract, and hyaluronic acid for softly plumped, hydrated lips.</li>
              <li><strong>Hydrafacial Eye Perk:</strong> Gently refreshes tired under-eye skin using soothing botanical antioxidants to reduce mild puffiness and soften fine dehydration lines.</li>
              <li><strong>Back &amp; Shoulder Hydrafacial (Clarifying Back Treatment):</strong> Ideal for back acne (&ldquo;bacne&rdquo;), trapped sweat, clogged follicles, and uneven texture before summer or special occasions.</li>
            </ul>
          </div>

          {/* Combining with Other Treatments */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              12. Combining Hydrafacial with Other Aesthetic Treatments
            </h3>
            <p>
              Hydrafacial pairs seamlessly with other clinical skin procedures when properly sequenced by your dermatologist:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Hydrafacial + Botox / Dermal Fillers:</strong> Perform Hydrafacial before injectables on the same day or wait at least 2 weeks after injectables so fresh product is never massaged or shifted by suction.</li>
              <li><strong>Hydrafacial + Laser Toning / Q-Switched Laser:</strong> Many clinics alternate monthly Hydrafacial sessions with gentle laser toning to clear surface congestion while targeting deeper pigmentation.</li>
              <li><strong>Hydrafacial + Microneedling / RF Microneedling:</strong> Space sessions at least 2 to 4 weeks apart so the skin barrier has ample time to calm and regenerate between treatments.</li>
            </ul>
          </div>

          {/* Results Timeline Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              13. Results Timeline &amp; Session Frequency
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Timeframe</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Expected Skin Changes &amp; Maintenance Guidance</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Immediately Post-Session", "Skin feels noticeably softer, cleaner, and deeply hydrated with a fresh luminous glow. Any mild pinkness fades within 30 to 60 minutes."],
                    ["Days 2 to 7", "Makeup glides on smoothly, T-zone pores look visibly refined, and skin retains plump moisture balance—ideal timing before major events."],
                    ["Weeks 2 to 4", "Normal cell turnover and daily oil production gradually resume; scheduling a follow-up session around Week 4 maintains peak clarity."],
                    ["3 to 6 Monthly Sessions", "Consistent monthly care improves stubborn congestion, dullness, uneven tone, and dehydration fine lines cumulatively."],
                  ].map(([time, changes], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{time}</td>
                      <td className="px-3 py-2.5">{changes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Contraindications */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              14. Contraindications &amp; Safety Precautions
            </h3>
            <p>
              Although Hydrafacial is remarkably gentle, certain conditions require postponing or modifying the session:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Active sunburn, open cuts, severe cystic acne flares, or active cold sores (herpes simplex) in the treatment area.</li>
              <li>Use of oral isotretinoin within the past 6 months (confirm clearance with your dermatologist).</li>
              <li>Known severe allergies to specific peel or serum ingredients such as aspirin/salicylates or shellfish-derived components.</li>
              <li>Pregnancy or breastfeeding: Certain acid peels (like high-strength salicylic acid) are typically omitted or swapped for pregnancy-safe gentle hydration protocols under medical guidance.</li>
            </ul>
          </div>

        
        </div>
      </section>

      {/* Extended Patient FAQ Section — Gold BG + Right Image */}
      <section
        aria-labelledby="hydrafacial-extended-faq-heading"
        className="w-full bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: FAQ Accordion */}
          <div className="lg:col-span-7">
            <h2
              id="hydrafacial-extended-faq-heading"
              className="text-2xl font-bold text-[#1F2937] sm:text-3xl"
            >
              Extended Patient FAQ
            </h2>

            <div className="mt-6 space-y-3">
              {[
                {
                  question: "Can I wear makeup right after a Hydrafacial?",
                  answer:
                    "It is best to let your skin breathe makeup-free for at least 12 to 24 hours so the infused antioxidants and hyaluronic acid absorb cleanly and freshly cleared pores stay calm.",
                },
                {
                  question:
                    "Does Hydrafacial cause skin purging or breakouts afterward?",
                  answer:
                    "Most patients experience clearer skin immediately. Occasionally, patients with deeply congested pores may notice a tiny, brief breakout over the first 2 to 4 days as trapped impurities surface; this resolves quickly with gentle cleansing.",
                },
                {
                  question:
                    "How is Hydrafacial different from microdermabrasion?",
                  answer:
                    "Traditional microdermabrasion sands dry skin using abrasive crystals or a diamond tip, which can irritate sensitive skin. Hydrafacial uses fluid-based vortex hydro-exfoliation that removes dead cells gently while simultaneously hydrating and nourishing the skin.",
                },
                {
                  question: "Is Hydrafacial suitable for men?",
                  answer:
                    "Yes. Men frequently choose Hydrafacial to clear heavy oil congestion, blackheads, ingrown facial hairs, and rough shaving irritation with zero downtime or visible redness.",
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
            <div className="overflow-hidden  p-2.5 shadow-md">
              <div className="aspect-[4/3] w-full overflow-hidden ">
                <img
                  src="/lip/threadlift.png"
                  alt="Hydrafacial Treatment FAQ"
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