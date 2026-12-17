"use client";

import React, { useState } from "react";
import Footer from "../components/Footer";
import GetInTouchSection from "../about/GetInTouchSection";

export default function PrpTherapyForFacePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-white text-black">
      {/* Hero Banner */}
      <section className="relative flex min-h-[420px] w-full items-center overflow-hidden sm:min-h-[480px] lg:min-h-[540px]">
        <img
          src="/bestfacelift/kallo.png"
          alt="PRP Therapy for Face at La Medix Clinic"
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
                PRP Therapy for Face • La Medix Clinic
              </p>
            </div>
            <h1 className="text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[46px]">
              PRP Therapy for Face — Natural Collagen Boost &amp; Radiant Glow
            </h1>
            <p className="max-w-xl text-sm leading-[1.8] text-white/90 sm:text-base">
              Rejuvenate tired, dull, and aging skin naturally using your
              body&apos;s own concentrated healing proteins at La Medix Clinic.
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
              Regenerative Aesthetic Dermatology &amp; Skin Renewal
            </p>
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
              PRP Therapy for Face — Natural Collagen Boost &amp; Radiant Glow
            </h2>
            <p className="text-sm font-semibold text-[#00583F]">
              Complete Website Service Guide: Autologous Platelet-Rich Plasma (Vampire Facial) for Acne Scars, Fine Lines, Under-Eye Dark Circles, Enlarged Pores &amp; Glass-Skin Luminosity
            </p>
            <p>
              Rejuvenate tired, dull, and aging skin naturally using your
              body&apos;s own concentrated healing proteins. PRP Therapy for Face
              (widely known as the Vampire Facial or autologous skin
              rejuvenation) uses platelet-rich plasma isolated from a small
              sample of your own blood to awaken dermal fibroblasts, rebuild lost
              collagen and elastin, refine acne scars, and restore healthy,
              radiant skin texture—with zero synthetic fillers or foreign
              chemicals.
            </p>
          </div>

          {/* What Is PRP */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              1. What Is PRP Therapy for Face?
            </h3>
            <p>
              Platelet-Rich Plasma (PRP) Facial Therapy is a clinically proven,
              minimally invasive regenerative procedure designed to repair and
              revitalize facial skin from within. Human blood contains red blood
              cells, white blood cells, plasma, and platelets. Platelets are
              rich reservoirs of bioactive healing proteins called growth
              factors.
            </p>
            <p>
              During your session, a small blood sample is spun in a
              medical-grade centrifuge to concentrate platelets to roughly 3 to
              5 times baseline levels. When this golden serum is gently infused
              across the face via medical microneedling or targeted
              micro-injections, it triggers localized cellular regeneration,
              improved microcirculation, and fresh collagen synthesis.
            </p>
          </div>

          {/* Growth Factors */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              2. Key Growth Factors &amp; Skin Benefits
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>TGF-β (Transforming Growth Factor-Beta):</strong> Stimulates Type I and Type III collagen remodeling to thicken thinning skin and smooth fine lines.</li>
              <li><strong>PDGF (Platelet-Derived Growth Factor):</strong> Encourages fibroblast proliferation and repairs damaged dermal tissue inside acne scars.</li>
              <li><strong>VEGF (Vascular Endothelial Growth Factor):</strong> Enhances fresh microvascular blood flow and oxygen delivery for a brighter, healthier complexion.</li>
              <li><strong>EGF (Epidermal Growth Factor):</strong> Accelerates surface cell turnover, refining enlarged pores and rough, uneven skin texture.</li>
              <li><strong>IGF-1 (Insulin-Like Growth Factor-1):</strong> Supports elastin matrix integrity, improving overall skin bounce and firmness.</li>
            </ul>
          </div>

          {/* Concerns Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              3. Facial Skin Concerns Addressed by PRP
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Treatment Target</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Common Skin Concern</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Expected Clinical Outcome</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Full-Face Glow & Texture", "Dull, fatigued complexion, dehydration, rough skin feel, and early sun damage.", "Restores fresh luminosity, smoother tactile softness, and balanced skin tone."],
                    ["Acne Scars & Pores", "Atrophic rolling scars, shallow boxcar scars, and visibly enlarged T-zone pores.", "Microneedling + PRP fills depressed scar tissue gradually with fresh native collagen."],
                    ["Fine Lines & Elasticity", "Early crow's feet, cheek crepiness, fine forehead creases, and smile-line softening.", "Firms the dermal matrix naturally without stiffness or over-filled volume."],
                    ["Under-Eye Rejuvenation", "Thin, crepey tear-trough skin, mild hollowness, and stubborn vascular dark circles.", "Thickens fragile under-eye dermis gently without puffiness risks."],
                    ["Neck & Décolletage", "Horizontal neck lines, crepey chest texture, and photoaging dullness.", "Improves skin resilience and smooths delicate thin skin layers."],
                  ].map(([target, concern, outcome], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{target}</td>
                      <td className="px-3 py-2.5">{concern}</td>
                      <td className="px-3 py-2.5">{outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
              <strong>100% Natural &amp; Biocompatible:</strong> Because facial PRP is derived strictly from your own blood, there is virtually zero risk of allergic reaction, rejection, or foreign-body granulomas—making it ideal for patients seeking organic, chemical-free anti-aging care.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              4. PRP Facial vs. Regular Microneedling vs. Dermal Fillers
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Comparison Factor</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">PRP Therapy for Face</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Plain Microneedling</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Dermal Fillers</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Primary Action", "Biological collagen renewal + accelerated tissue healing", "Mechanical micro-injury to stimulate mild collagen", "Immediate physical volume & structural lifting"],
                    ["Source Material", "Autologous growth factors from your own blood", "No blood draw; optional hyaluronic serum", "Cross-linked hyaluronic acid gel"],
                    ["Recovery Speed", "Faster calming (redness settles in 24–48 hrs)", "Redness typically lasts 2–4 days", "1–3 days mild swelling or bruising"],
                    ["Result Timeline", "Glow in 1–2 weeks; peak collagen at 8–12 weeks", "Gradual over 3–6 sessions", "Immediate; lasts 9–18 months"],
                  ].map(([factor, prp, micro, filler], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{factor}</td>
                      <td className="px-3 py-2.5">{prp}</td>
                      <td className="px-3 py-2.5">{micro}</td>
                      <td className="px-3 py-2.5">{filler}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Step-by-Step */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              5. Step-by-Step Walkthrough of a Facial PRP Session
            </h3>
            <ol className="list-decimal space-y-2 pl-6">
              <li><strong>Dermatological Skin Assessment:</strong> Your specialist evaluates your skin tone, acne scar depth, under-eye delicacy, and aesthetic goals to decide between microneedling infusion, micro-injections, or a combination of both.</li>
              <li><strong>Blood Draw &amp; Sterile Centrifugation:</strong> A small sample of blood (10 mL to 15 mL) is drawn cleanly from your arm and spun in a calibrated centrifuge for 8 to 12 minutes to isolate pure platelet-rich plasma.</li>
              <li><strong>Cleansing &amp; Topical Numbing Cream:</strong> Your face is sanitized, and a medical-grade numbing cream is applied for 20 to 30 minutes to ensure a comfortable experience.</li>
              <li><strong>Precision Application:</strong> Golden PRP is delivered across the face using automated microneedling (Vampire Facial) to create thousands of healing micro-channels, or placed via ultra-fine needles directly beneath under-eyes and deep scars.</li>
              <li><strong>Soothing Recovery Finish:</strong> Remaining PRP is layered as a healing mask across the skin, leaving a calm finish before you head home the same day.</li>
            </ol>
          </div>

          {/* Pre & Post Care */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              6. Pre-Treatment &amp; Post-Treatment Care Guidelines
            </h3>
            <h4 className="font-bold text-[#00583F]">Before Your Appointment</h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Hydrate Well:</strong> Drink plenty of water for 24 to 48 hours prior to ensure smooth blood draw and high plasma yield.</li>
              <li><strong>Avoid Anti-Inflammatory Drugs:</strong> Pause NSAIDs (ibuprofen, aspirin, naproxen) for 3 to 5 days beforehand unless prescribed by a doctor, as they can blunt platelet activation.</li>
              <li><strong>Pause Harsh Actives:</strong> Stop retinoids, exfoliating acids (AHA/BHA), and facial scrubs 3 to 5 days before your session.</li>
            </ul>
            <h4 className="font-bold text-[#00583F]">Aftercare Instructions</h4>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Keep Skin Clean &amp; Bare:</strong> Avoid washing your face for 6 to 8 hours post-session and avoid heavy makeup for at least 24 hours so micro-channels stay clean.</li>
              <li><strong>Protect with Daily Sunscreen:</strong> Apply a gentle broad-spectrum SPF 50 sunscreen starting the next morning and avoid direct midday sun for 3 to 5 days.</li>
              <li><strong>Skip Heat &amp; Heavy Sweating:</strong> Avoid intense workouts, saunas, steam rooms, and swimming pools for 48 hours post-treatment.</li>
              <li><strong>Gentle Hydration Only:</strong> Use mild cleansers and hyaluronic/ceramide moisturizers for 5 days before resuming retinoids or vitamin C acids.</li>
            </ul>
          </div>

          {/* FAQ */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              7. Frequently Asked Questions (Patient FAQ)
            </h3>
            <p>
              <strong>How many PRP facial sessions are recommended?</strong><br />
              Most patients achieve optimal texture refinement, scar softening, and glowing firmness with a series of 3 to 4 sessions spaced 4 weeks apart, followed by a maintenance session every 6 months.
            </p>
            <p>
              <strong>Is PRP therapy for the face painful?</strong><br />
              With topical numbing cream applied beforehand, most patients describe the sensation as mild prickling or gentle vibration—very tolerable across the cheeks, forehead, and under-eyes.
            </p>
            <p>
              <strong>Who should avoid facial PRP therapy?</strong><br />
              PRP is postponed or avoided in patients with active facial skin infections, open cold sores, severe uncontrolled cystic acne, bleeding or platelet disorders, active blood cancers, or during pregnancy and breastfeeding as a standard medical precaution.
            </p>
          </div>

          {/* Delivery Techniques Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              8. Advanced Delivery Techniques: Vampire Facial vs. Micro-Injections vs. PRF
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Technique</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">How It Is Performed</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Best Clinical Use Cases</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Vampire Facial (Microneedling + PRP)", "Automated medical microneedling creates micro-channels across the entire face while pure PRP is brushed and pressed deeply into the dermis.", "Overall dullness, enlarged pores, atrophic acne scars, rough texture, and early fine lines."],
                    ["Direct PRP Micro-Injections (Mesotherapy Style)", "Ultra-fine needles place targeted droplets of concentrated PRP directly beneath the dermis at precise depths.", "Fragile under-eye tear troughs, stubborn deep acne scars, crow's feet, and fine smile lines."],
                    ["PRF (Platelet-Rich Fibrin) (Next-Gen Slow Release)", "Spun at lower speeds without anticoagulants, forming a natural fibrin matrix that releases growth factors slowly over 7 to 10 days.", "Subtle natural volume support under the eyes, deeper tissue repair, and extended collagen stimulation."],
                  ].map(([tech, how, best], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{tech}</td>
                      <td className="px-3 py-2.5">{how}</td>
                      <td className="px-3 py-2.5">{best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Age-wise Guide Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              9. Age-Wise &amp; Zone-by-Zone Facial PRP Guide
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Age Group / Profile</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Typical Skin Concerns</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Recommended PRP Focus &amp; Protocol</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["20s to Early 30s (Preventative & Repair)", "Post-acne scars, enlarged pores, dullness, dehydration, and early dark circles.", "3 sessions of Vampire Facial (Microneedling + PRP) spaced 4 weeks apart to refine texture and protect collagen banks."],
                    ["Mid-30s to Late 40s (Corrective & Firming)", "Fine crow's feet, forehead creases, loss of cheek bounce, and uneven tone.", "3 to 4 sessions combining full-face microneedling with targeted under-eye and smile-line PRP micro-injections."],
                    ["50s and Beyond (Restorative Renewal)", "Thinning skin, deeper static folds, neck crepiness, and slower wound healing.", "4 sessions spaced 4 weeks apart paired with neck/décolletage PRP and complementary energy tightening or fillers."],
                  ].map(([age, concerns, protocol], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{age}</td>
                      <td className="px-3 py-2.5">{concerns}</td>
                      <td className="px-3 py-2.5">{protocol}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Results Timeline Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              10. Session-by-Session Results Timeline
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Timeframe</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Expected Skin Changes &amp; Biological Response</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Days 1 to 3 Post-Session", "Mild pinkness (similar to a light sunburn) and slight tightness settle steadily; skin feels clean and calm by Day 3."],
                    ["Weeks 1 to 2 (Initial Glow)", "Fresh surface cell turnover brings noticeable softness, improved hydration, and a healthy, well-rested radiance."],
                    ["Weeks 4 to 8 (After Sessions 2–3)", "Fibroblasts actively produce new collagen and elastin; pores appear tighter and shallow acne marks soften visibly."],
                    ["Months 3 to 6 (Peak Remodeling)", "Progressive skin thickening, firmer under-eye texture, and smoother overall contour—sustained with a 6-month maintenance booster."],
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

          {/* Combining Treatments */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              11. Combining Facial PRP with Other Aesthetic Treatments
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>PRP + Chemical Peels / Hydrafacial:</strong> Perform a Hydrafacial or gentle peel 1 to 2 weeks before PRP to clear congestion and allow cleaner dermal renewal.</li>
              <li><strong>PRP + Botox / Dermal Fillers:</strong> Space PRP at least 2 weeks apart from injectables so newly placed neuromodulators or fillers remain undisturbed while swelling settles completely.</li>
              <li><strong>PRP + Fractional Laser / RF Microneedling:</strong> Applying PRP immediately after laser or RF microneedling dramatically accelerates calming, reduces redness duration, and amplifies collagen remodeling inside acne scars.</li>
            </ul>
          </div>

         
        </div>
      </section>

      {/* Extended Patient FAQ Section — Gold BG + Right Image */}
      <section
        aria-labelledby="prp-face-extended-faq-heading"
        className="w-full bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: FAQ Accordion */}
          <div className="lg:col-span-7">
            <h2
              id="prp-face-extended-faq-heading"
              className="text-2xl font-bold text-[#1F2937] sm:text-3xl"
            >
              Extended Patient FAQ
            </h2>

            <div className="mt-6 space-y-3">
              {[
                {
                  question: "Can I wear makeup after a PRP facial?",
                  answer:
                    "It is best to stay makeup-free for at least 24 hours (and ideally 48 hours after deeper microneedling for acne scars) so freshly created micro-channels close cleanly without trapping bacteria or pigment.",
                },
                {
                  question:
                    "Is facial PRP safe for melanin-rich Indian skin tones?",
                  answer:
                    "Yes. Because PRP relies on natural healing proteins rather than aggressive heat or bleaching chemicals, it is very safe across Fitzpatrick skin types III–VI with minimal risk of post-inflammatory hyperpigmentation when paired with daily SPF 50.",
                },
                {
                  question:
                    "When should brides or grooms schedule facial PRP before a wedding?",
                  answer:
                    "Begin your series of 3 sessions roughly 3 to 4 months before the wedding, completing your final session at least 2 to 3 weeks ahead of major events so peak collagen glow shines cleanly with zero residual redness.",
                },
                {
                  question: "Is PRP therapy for the face suitable for men?",
                  answer:
                    "Yes. Men commonly choose facial PRP to soften acne scarring, reduce tired under-eye hollows, refine rough skin texture, and achieve subtle rejuvenation without altering natural masculine facial structure.",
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
                  src="/gallery/gallery7.png"
                  alt="PRP Therapy for Face FAQ"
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