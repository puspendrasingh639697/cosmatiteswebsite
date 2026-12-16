"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import hifuData from "@/app/data/hifu-treatment.json";
import GetInTouchSection from "../about/GetInTouchSection";
import Footer from "../components/Footer";

interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

interface SessionStepItem {
  step: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface HifuPageData {
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    primaryCtaText: string;
    primaryCtaHref: string;
    secondaryCtaText: string;
    secondaryCtaHref: string;
    image: string;
    imageAlt: string;
  };
  introSection: {
    heading: string;
    paragraphs: string[];
  };
  whatIsSection: {
    heading: string;
    paragraphs: string[];
    layers: string[];
    closing: string;
  };
  howItWorksSection: {
    heading: string;
    paragraphs: string[];
    timelineIntro: string;
    timelineBullets: string[];
    closingParagraphs: string[];
  };
  whyChooseSection: {
    heading: string;
    paragraphs: string[];
    trustedHeading: string;
    trustedBullets: string[];
    closingParagraphs: string[];
  };
  areasSection: {
    heading: string;
    intro: string;
    faceNeckHeading: string;
    faceNeckBullets: string[];
    faceNeckNote: string;
    bodyHeading: string;
    bodyIntro: string;
    bodyBullets: string[];
    bodyNote: string;
  };
  benefitsSection: {
    heading: string;
    intro: string;
    items: BenefitItem[];
    closing: string;
  };
  candidateSection: {
    heading: string;
    idealLabel: string;
    idealBullets: string[];
    notIdealLabel: string;
    notIdealBullets: string[];
    closing: string;
  };
  sessionStepsSection: {
    heading: string;
    intro: string;
    steps: SessionStepItem[];
    closingParagraphs: string[];
  };
  timelineSection: {
    heading: string;
    items: SessionStepItem[];
  };
  costSection: {
    heading: string;
    paragraphs: string[];
    factorsHeading: string;
    factorsBullets: string[];
    closingParagraphs: string[];
  };
  aftercareSection: {
    heading: string;
    intro: string;
    bullets: string[];
    closing: string;
  };
  preventiveSection: {
    heading: string;
    intro: string;
    bullets: string[];
    closing: string;
  };
  appointmentSidebar: {
    formTitle: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    messagePlaceholder: string;
    submitLabel: string;
    successMessage: string;
    clinicLabel: string;
    clinicAddress: string;
    clinicHours: string;
    mapTitle: string;
    mapEmbedUrl: string;
    directionsUrl: string;
  };
  faqSection: {
    heading: string;
    image: string;
    imageAlt: string;
    defaultOpenIndex: number;
    items: FaqItem[];
  };
  consultationCtaSection: {
    heading: string;
    paragraphs: string[];
    ctaText: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
  };
  footerSection: {
    brandName: string;
    brandTagline: string;
    addressTitle: string;
    addressLines: string[];
    phoneTitle: string;
    phoneDisplay: string;
    phoneHref: string;
    hoursNote: string;
    emailTitle: string;
    emailDisplay: string;
    emailHref: string;
    copyrightText: string;
  };
}

const data = hifuData as HifuPageData;


export default function HifuTreatmentPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(
    data.faqSection.defaultOpenIndex
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || mobile.trim().length < 10) return;
    setSubmitted(true);
  };

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-[#F8F5EF] text-[#263C32] font-[family-name:var(--font-jakarta),sans-serif]">
           <section className="relative flex min-h-[380px] w-full items-center overflow-hidden border-b border-[#E8DCD0] bg-[#263C32] sm:min-h-[430px] lg:min-h-[550px]">
        <img
          src={data.hero.image}
          alt={data.hero.imageAlt}
          className="absolute inset-0 block h-full w-full select-none object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#00583F]/90 via-[#263C32]/75 to-[#263C32]/35"
        />

        <div className="relative z-10 w-full px-6 py-10 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
           

            <h1 className="mt-2.5 font-[family-name:var(--font-cormorant),serif] text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[44px]">
              {data.hero.titlePrefix}{" "}
              <span className="text-[#D6B65C]">{data.hero.titleHighlight}</span>
            </h1>

            <p className="mt-3 max-w-xl text-xs leading-relaxed text-white/90 sm:text-sm">
              {data.hero.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={data.hero.primaryCtaHref}
                className="inline-flex items-center rounded-md border border-[#D6B65C] bg-[#D6B65C] px-5 py-2.5 text-xs font-bold text-[#263C32] transition hover:bg-[#00583F] hover:text-white sm:text-sm"
              >
                {data.hero.primaryCtaText}
              </a>

              <a
                href={data.hero.secondaryCtaHref}
                className="inline-flex items-center rounded-md border border-white/70 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-2xs transition hover:border-[#D6B65C] hover:bg-[#00583F]/80 sm:text-sm"
              >
                {data.hero.secondaryCtaText}
              </a>
            </div>
          </div>
        </div>
      </section>


            <section
        id="hifu-overview"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-14"
      >
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-start gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Comprehensive Content Column */}
          <div className="space-y-10 lg:col-span-7">
            {/* 0. HIFU Complete Website Service Guide + Contact */}
            <article className="space-y-4  p-6">
              <h2 className="text-2xl font-bold  text-[#00583F] sm:text-3xl">
                HIFU (High-Intensity Focused Ultrasound) Treatment
              </h2>

              <p className="text-sm font-semibold text-black">
                Complete Website Service Guide: Non-Surgical Skin Lifting, Tightening &amp; Collagen Regeneration for Face, Jawline &amp; Neck
              </p>

              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                Discover firmer, lifted, and naturally youthful-looking skin without incisions, needles, general anesthesia, or recovery downtime. HIFU (High-Intensity Focused Ultrasound) treatment harnesses precision micro-focused ultrasound energy to reach deep structural layers of the skin, triggering your body's own regenerative collagen and elastin response for long-lasting facial and neck contouring.
              </p>

              <h3 className="text-xl font-bold text-[#00583F]">
                What Is HIFU Skin Tightening Treatment?
              </h3>
              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                HIFU stands for High-Intensity Focused Ultrasound, a clinically proven, non-invasive aesthetic treatment engineered to lift, tighten, and rejuvenate mild-to-moderately sagging skin. Unlike topical anti-aging creams that only hydrate the outer epidermis, or traditional laser resurfacing that targets surface pigmentation and texture, HIFU bypasses the skin's surface completely to deliver controlled thermal energy deep beneath the dermis.
              </p>
              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                Historically, achieving a true structural lift required a surgical facelift, where a plastic surgeon manually tightens the SMAS (Superficial Muscular Aponeurotic System)—the foundational fibrous network connecting facial muscles to the dermis. HIFU is the first non-surgical technology capable of targeting this exact 4.5mm SMAS layer with pinpoint precision, offering an effective non-surgical alternative for patients seeking natural lifting without surgical scars or weeks of recovery.
              </p>

              <h3 className="text-xl font-bold text-[#00583F]">
                The Science Behind HIFU: How Ultrasound Lifting Works
              </h3>
              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                During a HIFU session, a specialized handheld transducer focuses harmless ultrasound waves onto microscopic focal points beneath the skin—much like a magnifying glass focuses sunlight onto a single point without warming the surrounding air. At each focal point, tissue temperature briefly reaches 65°C to 70°C, creating microscopic zones known as Thermal Coagulation Points (TCPs) while leaving the outer skin completely intact and cool.
              </p>

              <ul className="space-y-2">
                {[
                  "Immediate Collagen Contraction: The controlled thermal energy causes existing, stretched collagen fibers to contract instantly, creating a subtle initial tightening sensation immediately after the procedure.",
                  "Wound-Healing Cascade & Neocollagenesis: Over the days and weeks following treatment, the body recognizes these microscopic thermal zones and activates fibroblasts to synthesize fresh, strong Type I and Type III collagen alongside new elastin fibers.",
                  "Multi-Depth Layer Customization: Practitioners swap calibrated ultrasound cartridges during a single session to treat superficial fine lines, mid-dermal elasticity, and deep foundational muscle-sheath support simultaneously.",
                  "Zero Surface Disruption: Because ultrasound energy passes cleanly through the epidermis without ablating or puncturing skin cells, patients experience no peeling, open wounds, or increased sun sensitivity.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5  px-3.5 py-2 text-xs font-medium text-black sm:text-sm"
                  >
                   
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Precision Cartridge Depths Table */}
              <h3 className="text-xl font-bold text-[#00583F]">
                Precision Ultrasound Cartridge Depths Explained
              </h3>
              <p className="text-xs leading-[1.8] text-black sm:text-sm">
                Every area of the face and neck varies in skin thickness and anatomical structure. A comprehensive HIFU protocol uses multiple depth transducers to tailor energy delivery to each zone safely.
              </p>

              <div className="overflow-x-auto rounded-sm border border-[#E8DCD0]">
                <table className="w-full border-collapse text-left text-[14px] sm:text-[12]">
                  <thead className="bg-[#00583F] text-white">
                    <tr>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Cartridge Depth</th>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Targeted Anatomical Layer</th>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Primary Aesthetic Action</th>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Best Treatment Zones</th>
                    </tr>
                  </thead>
                  <tbody className="text-black">
                    {[
                      ["1.5 mm", "Superficial Dermis", "Refines skin texture, tightens enlarged pores, and smooths fine etched lines.", "Forehead, crow's feet, under-eye area, upper lip lines."],
                      ["2.0 mm", "Mid-Superficial Dermis (Narrow Tip)", "Delivers delicate, concentrated energy around curved orbital contours and sensitive skin.", "Periorbital wrinkles, brow arch, glabellar frown lines."],
                      ["3.0 mm", "Deep Dermis & Subcutaneous Tissue", "Stimulates dense collagen remodeling, improves skin bounce, and firms lax cheeks.", "Mid-face cheeks, nasolabial folds, marionette lines, neck."],
                      ["4.5 mm", "SMAS Layer (Muscle Aponeurosis)", "Contracts and lifts foundational facial support structures for deep anti-gravity lifting.", "Jawline, lower cheeks, jowls, submental area, neck bands."],
                      ["6.0 mm – 13.0 mm", "Subcutaneous Adipose Layer (Body/Chin)", "Breaks down stubborn localized fat pockets while tightening overlying skin laxity.", "Double chin (submental fat), upper arms, abdomen, flanks."],
                    ].map(([depth, layer, action, zones], i) => (
                      <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                        <td className="px-3 py-2.5 font-semibold text-[#00583F]">{depth}</td>
                        <td className="px-3 py-2.5">{layer}</td>
                        <td className="px-3 py-2.5">{action}</td>
                        <td className="px-3 py-2.5">{zones}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Comprehensive Treatment Areas */}
              <h3 className="text-xl font-bold text-[#00583F]">
                Comprehensive Treatment Areas &amp; Targeted Benefits
              </h3>
              <ul className="space-y-2">
                {[
                  "Full Face & Mid-Face Lifting: As natural collagen declines after age 25, the malar fat pads in the cheeks begin to descend, deepening nasolabial folds (smile lines) and creating a tired appearance. Full-face HIFU lifts drooping cheek tissue upward, restores mid-face support, and softens heavy folds around the nose and mouth without adding artificial volume.",
                  "Brow Lift & Upper Eyelid Opening: Targeted ultrasound pulses along the forehead and brow bone elevate heavy, hooded eyebrows by several millimeters. This subtle elevation opens up the eye area, reduces upper eyelid heaviness, and creates a refreshed, well-rested expression without the frozen look sometimes associated with excessive neuromodulator injections.",
                  "Jawline Sculpting & Jowl Reduction: One of the most popular applications of HIFU is redefining a blurred jawline and lifting early jowls. By tightening the 4.5mm SMAS layer along the mandibular border, HIFU pulls lax lower-face tissue taut, restoring a crisp, youthful V-line contour.",
                  "Double Chin (Submental) Contouring: For patients bothered by fullness or loose skin beneath the chin, specialized submental HIFU cartridges target both superficial laxity and stubborn fat cells under the chin. Over 8 to 12 weeks, the submental profile becomes tighter, sleeker, and better defined.",
                  "Neck & Décolletage Rejuvenation: The skin on the neck and chest is thin and prone to horizontal creasing (\"tech neck\") and crepey texture. Gentle multi-depth HIFU firms loose neck skin, softens horizontal neck rings, and smooths sun-damaged chest creases safely.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-sm border border-[#E8DCD0] bg-[#D6B65C] px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B65C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Key Benefits */}
              <h3 className="text-xl font-bold text-[#00583F]">
                Key Benefits of Choosing HIFU Treatment
              </h3>
              <ul className="space-y-2">
                {[
                  "100% Non-Invasive & Needle-Free: No scalpels, sutures, cannulas, foreign substances, or surgical incisions are involved.",
                  "Zero Social Downtime: Walk out of the clinic and return immediately to work, meetings, social events, or travel.",
                  "Natural, Progressive Enhancement: Results unfold organically over two to three months as your own collagen matures, ensuring friends notice you look refreshed rather than \"done.\"",
                  "Long-Lasting Results: A single comprehensive session delivers visible tightening that lasts 12 to 18 months depending on age, skin quality, and lifestyle.",
                  "Safe for All Skin Tones (Fitzpatrick I–VI): Unlike certain heat-based lasers that risk hyperpigmentation on darker skin tones, ultrasound energy is color-blind and completely safe for melanin-rich Indian and global skin types.",
                  "Single-Session Convenience: Most patients achieve their desired lift with just one 45-to-60-minute session per year.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-sm border border-[#E8DCD0] bg-[#D6B65C] px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00583F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Ideal Candidate */}
              <h3 className="text-xl font-bold text-[#00583F]">
                Who Is an Ideal Candidate for HIFU?
              </h3>
              <p className="text-xs font-bold text-[#00583F] sm:text-sm">Best-Suited Candidates</p>
              <ul className="space-y-2">
                {[
                  "Men and women aged 30 to 65 noticing early-to-moderate skin laxity, lowered brows, softening jawline definition, or loose neck skin.",
                  "Younger individuals in their late 20s or early 30s seeking preventative collagen banking to delay future sagging.",
                  "Patients who have previously undergone a surgical facelift and want to maintain and prolong their surgical results non-invasively.",
                  "Individuals seeking noticeable lifting who are unwilling or medically unable to undergo invasive surgery.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-sm border border-[#E8DCD0] bg-[#D6B65C] px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B65C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs font-bold text-[#00583F] sm:text-sm">
                Contraindications (Who Should Avoid or Postpone HIFU)
              </p>
              <ul className="space-y-2">
                {[
                  "Individuals with severe, heavy skin laxity or extensive excess neck skin, who will achieve far better outcomes with surgical lifting.",
                  "Pregnant or breastfeeding women (as a standard medical precaution).",
                  "Patients with open facial wounds, active cystic acne, cold sores (herpes simplex), or skin infections in the treatment zone.",
                  "Individuals with cardiac pacemakers, defibrillators, or metallic implants directly beneath the targeted facial area (standard dental fillings and implants are generally safe when shielded properly).",
                  "Patients with bleeding disorders or active autoimmune conditions affecting wound healing.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-sm border border-[#E8DCD0] bg-[#D6B65C] px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00583F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Step-by-Step */}
              <h3 className="text-xl font-bold text-[#00583F]">
                Step-by-Step Walkthrough of a HIFU Session
              </h3>
              <ol className="list-decimal space-y-2 pl-5 text-xs leading-[1.8] text-black sm:text-sm">
                <li>
                  <strong>Comprehensive Facial Consultation &amp; Assessment:</strong> A qualified dermatologist or aesthetic physician evaluates your skin thickness, degree of laxity, facial fat distribution, and bone structure to design a customized vector map.
                </li>
                <li>
                  <strong>Cleansing &amp; Baseline Photography:</strong> All makeup, sunscreen, and surface oils are gently cleansed. Standardized front and side-profile photographs are taken so you can accurately track your 90-day collagen transformation.
                </li>
                <li>
                  <strong>Optional Topical Comfort Preparation:</strong> While HIFU is well tolerated, a topical numbing cream may be applied for 20 to 30 minutes beforehand for patients with heightened sensitivity along bony areas like the jawline.
                </li>
                <li>
                  <strong>Grid Mapping &amp; Ultrasound Gel Application:</strong> Your provider draws precise treatment grids on the skin to ensure uniform pulse spacing and protect delicate nerve pathways, followed by a cool conductive ultrasound gel.
                </li>
                <li>
                  <strong>Targeted Ultrasound Pulse Delivery:</strong> The practitioner glides the HIFU handpiece smoothly across each marked zone, delivering disciplined lines of ultrasound pulses at 4.5mm, 3.0mm, and 1.5mm depths. Patients typically feel brief, deep warmth or a mild tingling sensation as energy reaches the underlying tissue.
                </li>
                <li>
                  <strong>Soothing Post-Treatment Finish:</strong> Once all planned lines are completed (typically 30 to 60 minutes), the gel is wiped away, a calming hydrating serum and broad-spectrum SPF 50 sunscreen are applied, and you are free to leave.
                </li>
              </ol>

              {/* Results & Recovery Timeline Table */}
              <h3 className="text-xl font-bold text-[#00583F]">
                Results &amp; Recovery Timeline: What to Expect
              </h3>
              <div className="overflow-x-auto rounded-sm border border-[#E8DCD0]">
                <table className="w-full border-collapse text-left text-[14px] sm:text-[14px]">
                  <thead className="bg-[#00583F] text-white">
                    <tr>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Timeframe</th>
                      <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">What Happens Inside Your Skin &amp; Visible Changes</th>
                    </tr>
                  </thead>
                  <tbody className="text-black">
                    {[
                      ["Immediately Post-Session", "Skin may show mild pinkness or slight flush for 1–2 hours. A subtle initial firmness is often felt due to immediate heat-induced collagen fiber contraction."],
                      ["Days 1 to 7", "Zero downtime; normal skincare and makeup resume right away. Mild tenderness along the jawline or cheekbones when pressed is normal and reflects deep tissue activation."],
                      ["Weeks 4 to 6", "Fibroblasts actively produce fresh collagen and elastin. Skin feels noticeably firmer, smoother, and more elastic, with early softening of fine lines."],
                      ["Weeks 8 to 12 (Peak Results)", "Full structural lifting becomes clearly visible—brows sit higher, cheeks look supported, the jawline appears sharper, and neck laxity is visibly tighter."],
                      ["Months 12 to 18", "Newly formed collagen continues supporting the skin. Most patients schedule a single annual maintenance session to sustain peak lift indefinitely."],
                    ].map(([timeframe, changes], i) => (
                      <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                        <td className="px-3 py-2.5 font-semibold text-[#00583F]">{timeframe}</td>
                        <td className="px-3 py-2.5">{changes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pre-Treatment & Post-Treatment Care */}
              <h3 className="text-xl font-bold text-[#00583F]">
                Pre-Treatment &amp; Post-Treatment Care Guidelines
              </h3>
              <h4 className="text-sm font-bold text-[#00583F]">Before Your Appointment</h4>
              <ul className="space-y-2">
                {[
                  "Discontinue strong topical retinoids, exfoliating acids (glycolic or salicylic acid), and harsh scrubs on the face for 3 to 5 days prior to treatment to keep the skin barrier calm.",
                  "Avoid unprotected sunburn or tanning beds for one week before your session.",
                  "Stay well hydrated by drinking plenty of water during the 48 hours leading up to your appointment, as hydrated tissue responds optimally to ultrasound energy.",
                  "Wait at least 2 weeks after recent Botox or dermal filler injections before undergoing HIFU over the same area.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                   
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h4 className="text-sm font-bold text-[#00583F]">Aftercare Instructions</h4>
              <ul className="space-y-2">
                {[
                  "Protect with Daily Sunscreen: Apply a broad-spectrum SPF 50 PA+++ sunscreen every morning to protect newly forming collagen from UV breakdown.",
                  "Prioritize Gentle Hydration: Use a nourishing moisturizer rich in hyaluronic acid, ceramides, or peptides to support skin recovery.",
                  "Avoid Extreme Heat for 48 Hours: Skip hot saunas, steam rooms, hot tubs, and intense, overheating workouts for 24 to 48 hours after your session.",
                  "Wash with Cool or Lukewarm Water: Avoid very hot showers directly on the face for the first two days.",
                  "Support Collagen Internally: Maintain a balanced diet rich in Vitamin C, lean protein, zinc, and antioxidants to fuel optimal collagen synthesis.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 px-3.5 py-2 text-xs font-medium text-[#263C32] sm:text-sm"
                  >
                    
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

            
            </article>

          



          

          



          </div>

          {/* Right Sticky Sidebar: Form + Contact */}
          <aside
            id="schedule-appointment"
            className="scroll-mt-24 space-y-6 lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="rounded-sm border border-[#D6B65C]/60 bg-[#F8F5EF] p-6 shadow-sm sm:p-7">
              <h2 className="text-center text-2xl font-bold text-[#00583F] sm:text-[28px]">
                {data.appointmentSidebar.formTitle}
              </h2>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    aria-label={data.appointmentSidebar.namePlaceholder}
                    placeholder={data.appointmentSidebar.namePlaceholder}
                    value={name}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    aria-label={data.appointmentSidebar.emailPlaceholder}
                    placeholder={data.appointmentSidebar.emailPlaceholder}
                    value={email}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      setEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    aria-label={data.appointmentSidebar.phonePlaceholder}
                    placeholder={data.appointmentSidebar.phonePlaceholder}
                    value={mobile}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      const digitsOnly = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
                      setMobile(digitsOnly);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>
                <div>
                  <textarea
                    rows={4}
                    aria-label={data.appointmentSidebar.messagePlaceholder}
                    placeholder={data.appointmentSidebar.messagePlaceholder}
                    value={message}
                    onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                      setMessage(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full resize-none rounded-lg border border-[#E8DCD0] bg-white px-4 py-3 text-xs text-[#263C32] placeholder:text-[#263C32]/55 outline-none transition focus:border-[#00583F] sm:text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-lg border border-[#D6B65C] bg-[#00583F] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
                >
                  {data.appointmentSidebar.submitLabel}
                </button>

                {submitted && (
                  <p className="rounded-lg border border-[#00583F]/25 bg-white px-3.5 py-2.5 text-center text-xs font-semibold text-[#00583F]">
                    {data.appointmentSidebar.successMessage}
                  </p>
                )}
              </form>
            </div>

          
          </aside>
        </div>
      </section>

      <section
        aria-labelledby="hifu-faq-heading"
        className="w-full border-t border-[#E8DCD0] bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
           

            <h2
              id="hifu-faq-heading"
              className=" text-3xl font-bold text-[#00583F] sm:text-4xl"
            >
              {data.faqSection.heading}
            </h2>

            <div className="mt-6 space-y-3">
              {data.faqSection.items.map((faq, index) => {
                const isOpen = openFaqIndex === index;

                return (
                  <div
                    key={faq.question}
                    className={`rounded-sm  border transition-colors ${
                      isOpen
                        ? "border-[#D6B65C] bg-white shadow-2xs"
                        : "border-[#E8DCD0] bg-white/80 hover:border-[#D6B65C]/70"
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

          <div className="lg:col-span-5">
            <div className="overflow-hidden  border border-[#E8DCD0] bg-white p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F8F5EF]">
                <img
                  src={data.faqSection.image}
                  alt={data.faqSection.imageAlt}
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Book a Consultation CTA Section (/hifu/hifu3.webp) */}
          {/* Book a Consultation CTA Section */}
      <section className="w-full bg-[#D6B65C] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Image */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden  shadow-xs">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={data.consultationCtaSection.image}
                  alt={data.consultationCtaSection.imageAlt}
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Copy + La Medix Contact */}
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl lg:text-[36px]">
              Book a Consultation for HIFU Treatment
            </h2>

            <div className="space-y-3 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
              <p>
                If you’re noticing early signs of aging and want a non-surgical
                alternative that delivers gradual, natural tightening, HIFU may
                be the right choice.
              </p>
              <p>
                At La Medix Clinic, every treatment starts with a personalized
                consultation. You’ll get honest guidance, realistic
                expectations, and a treatment plan tailored to your skin.
              </p>
              <p>
                If you’ve been looking for high-quality HIFU treatment in
                Paschim Vihar, Delhi, this is your next step.
              </p>
              <p>
                Schedule your appointment today and explore how HIFU treatment
                at La Medix Clinic can help you achieve firmer, more defined
                skin — safely and effectively.
              </p>
            </div>

           

            <div className="pt-2">
              <a
                href="#schedule-appointment"
                className="inline-flex items-center gap-2.5 rounded-md border border-[#D6B65C] bg-[#00583F] px-6 py-3 text-xs font-bold tracking-wider text-white transition hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
              >
                <span>MAKE AN APPOINTMENT</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <GetInTouchSection />
      <Footer/>

      
    </main>
  );
}
