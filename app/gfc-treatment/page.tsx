"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import gfcData from "@/app/data/gfc-treatment.json";
import GetInTouchSection from "../about/GetInTouchSection";
import Footer from "../components/Footer";

interface StepItem {
  step: string;
  description: string;
}

interface ComparisonColumnItem {
  title: string;
  bullets: string[];
}

interface FeatureCardItem {
  title: string;
  description: string;
}

interface ResultStageItem {
  title: string;
  bullets: string[];
}

interface FaqItem {
  question: string;
  answer: string;
}

interface GfcPageData {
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
  };
  howItWorksSection: {
    heading: string;
    intro: string;
    steps: StepItem[];
    closing: string;
  };
  comparisonSection: {
    heading: string;
    intro: string;
    columns: ComparisonColumnItem[];
    closing: string;
  };
  benefitsSection: {
    heading: string;
    intro: string;
    items: FeatureCardItem[];
    closing: string;
  };
  candidateSection: {
    heading: string;
    lead: string;
    intro: string;
    bullets: string[];
    closing: string;
  };
  whyChooseSection: {
    heading: string;
    intro: string;
    items: FeatureCardItem[];
    closing: string;
  };
  resultsSection: {
    heading: string;
    intro: string;
    stages: ResultStageItem[];
    sessionsNote: string;
    closing: string;
  };
  costSection: {
    heading: string;
    intro: string;
    bullets: string[];
    closingParagraphs: string[];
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

const data = gfcData as GfcPageData;


export default function GfcTreatmentPage() {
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
    <main className="w-full bg-[#F8F5EF] text-[#263C32] sans-serif]">
      {/* Full-Bleed Overlay Banner (/lip/bestgfc.png) */}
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
           

            <h1 className="mt-2.5  text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[44px]">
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

            {/* GFC Complete Guide Section */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 text-black sm:px-8">
          {/* Intro */}
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00583F]">
            Next-Generation Regenerative Trichology &amp; Aesthetic Dermatology
          </p>

          <h2 className="mt-2 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Best GFC (Growth Factor Concentrate) Treatment — Advanced Hair Regrowth &amp; Skin Renewal
          </h2>

          <p className="mt-2 text-sm font-semibold text-[#00583F]">
            Complete Website Service Guide: Pure Acellular Growth Factor Therapy for Hair Fall Control, Follicle Thickening, Facial Rejuvenation &amp; Acne Scar Repair
          </p>

          <p className="mt-4 text-sm leading-[1.8] text-black">
            Experience next-generation hair restoration and skin rejuvenation
            powered entirely by your body&apos;s own purified regenerative
            proteins. GFC (Growth Factor Concentrate) Treatment is a clinically
            advanced, 100% autologous, acellular therapy engineered to deliver
            high concentrations of pure growth factors directly to weakened hair
            follicles and aging skin tissue—achieving superior comfort, minimal
            post-procedure inflammation, and visible results in fewer sessions
            than conventional therapies.
          </p>

          {/* What Is GFC */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            What Is GFC (Growth Factor Concentrate) Treatment?
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            Growth Factor Concentrate (GFC) is a specialized regenerative
            treatment prepared from a small sample of the patient&apos;s own
            peripheral blood using a proprietary, sterile, medical-grade
            activation kit. Unlike traditional Platelet-Rich Plasma (PRP), where
            whole platelets, residual red blood cells, and white blood cells are
            injected together into the scalp or skin, GFC isolates and extracts
            only the pure, ready-to-act growth factors stored inside your
            platelets.
          </p>
          <p className="mt-3 text-sm leading-[1.8] text-black">
            During preparation, specialized platelet-activating agents inside
            the GFC collection tubes trigger platelets to release their full
            reservoir of regenerative proteins into the surrounding fluid. After
            precision centrifugation, the resulting golden, cell-free
            supernatant is completely free of red blood cells, neutrophils, and
            cellular debris—meaning zero unnecessary inflammatory stinging and
            immediate bioavailability at the hair root or dermal layer.
          </p>

          {/* Science / Growth Factors */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            The Science of GFC: Core Growth Factors &amp; Cellular Action
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            Each milliliter of purified GFC delivers a synergistic blend of
            naturally occurring human growth factors that communicate directly
            with hair follicle stem cells and dermal fibroblasts:
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>PDGF (Platelet-Derived Growth Factor):</strong> Stimulates mesenchymal stem cell proliferation around the hair bulb, promotes dermal papilla renewal, and encourages new blood vessel formation (angiogenesis).</li>
            <li><strong>VEGF (Vascular Endothelial Growth Factor):</strong> Increases nutrient-rich microvascular blood supply to miniaturized hair follicles, reviving dormant roots and strengthening anchoring.</li>
            <li><strong>IGF-1 (Insulin-Like Growth Factor-1):</strong> Extends the active growth phase (anagen phase) of the hair cycle while increasing individual hair shaft diameter and luster.</li>
            <li><strong>EGF (Epidermal Growth Factor):</strong> Accelerates basal keratinocyte and fibroblast renewal, repairing damaged scalp barriers, smoothing fine facial lines, and refining skin texture.</li>
            <li><strong>TGF-β (Transforming Growth Factor-Beta):</strong> Regulates balanced Type I and Type III collagen remodeling in facial skin and scarred tissue without triggering excessive fibrosis.</li>
          </ul>

          {/* GFC vs PRP Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            GFC Treatment vs. Traditional PRP Therapy
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-black">
            While both GFC and PRP use your own blood to stimulate natural
            regeneration, GFC represents a significant technological refinement
            in purity, consistency, and patient comfort.
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Comparison Factor</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">GFC (Growth Factor Concentrate)</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Traditional PRP (Platelet-Rich Plasma)</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["Composition & Purity", "100% acellular, pure growth factor solution free of red blood cells and white blood cells.", "Contains concentrated platelets along with variable amounts of WBCs and RBCs."],
                  ["Growth Factor Release", "Pre-activated inside specialized sterile tubes so 100% of growth factors are immediately bioavailable.", "Relies on in-vivo platelet activation after injection, leading to variable release rates."],
                  ["Pain & Post-Session Swelling", "Significantly less stinging, minimal redness, and lower post-procedure soreness due to absence of inflammatory cells.", "Mild-to-moderate stinging and temporary scalp heaviness from leukocyte and RBC presence."],
                  ["Consistency & Standardization", "Standardized medical kit protocol ensures uniform, repeatable potency every session.", "Potency varies based on manual preparation technique and centrifuge settings."],
                  ["Sessions Required", "Typically 3 to 4 sessions spaced 4 weeks apart for visible density improvement.", "Typically 4 to 6 sessions spaced 3 to 4 weeks apart."],
                ].map(([factor, gfc, prp], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{factor}</td>
                    <td className="px-3 py-2.5">{gfc}</td>
                    <td className="px-3 py-2.5">{prp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Clinical Applications */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Clinical Applications of GFC Treatment
          </h2>

          <h3 className="mt-4 text-xl font-bold text-[#00583F]">
            1. GFC Hair Restoration (Androgenetic Alopecia &amp; Chronic Hair Fall)
          </h3>
          <p className="mt-2 text-sm leading-[1.8] text-black">
            GFC therapy is widely recognized as one of the most effective
            non-surgical interventions for early-to-moderate male pattern
            baldness, female pattern hair thinning, telogen effluvium
            (post-stress, post-illness, or postpartum shedding), and diffuse
            scalp thinning. By nourishing miniaturized follicles at the dermal
            papilla level, GFC halts excessive shedding, thickens fine vellus
            hairs into stronger terminal strands, and visibly improves scalp
            coverage.
          </p>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">
            2. Hair Transplant Pre- &amp; Post-Operative Support
          </h3>
          <p className="mt-2 text-sm leading-[1.8] text-black">
            Performing GFC before or after a FUE/FUT hair transplant primes the
            recipient scalp with enhanced blood circulation, accelerates graft
            survival, reduces post-surgical crusting, and supports existing
            non-transplanted native hair against progressive thinning.
          </p>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">
            3. GFC Facial Rejuvenation &amp; Anti-Aging
          </h3>
          <p className="mt-2 text-sm leading-[1.8] text-black">
            When delivered across facial skin via micro-injections or medical
            microneedling, GFC stimulates fresh collagen and elastin synthesis.
            It improves dull, uneven complexion, softens fine lines around the
            eyes and mouth, tightens enlarged pores, and restores youthful
            elasticity naturally without synthetic fillers.
          </p>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">
            4. Acne Scar Remodeling &amp; Under-Eye Renewal
          </h3>
          <p className="mt-2 text-sm leading-[1.8] text-black">
            Paired with microneedling or fractional laser treatments, GFC
            accelerates tissue remodeling inside atrophic acne scars, helping
            depressed scars fill in smoothly. In the delicate under-eye area,
            gentle GFC micro-infusions thicken crepey skin and improve dark
            hollows naturally.
          </p>

          <p className="mt-4 rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
            <strong>Zero Risk of Allergy or Rejection:</strong> Because GFC is prepared solely from your own blood in single-use, pyrogen-free sterile tubes, it is 100% biocompatible with no risk of allergic reactions or foreign-body complications.
          </p>

          {/* Step-by-Step */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Step-by-Step Walkthrough of a GFC Session
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-[1.8] text-black">
            <li><strong>Trichoscopy &amp; Dermatological Assessment:</strong> A certified dermatologist or trichologist evaluates your scalp follicle health using magnified trichoscopy (or assesses facial skin texture), reviews your medical history, and establishes baseline photographs.</li>
            <li><strong>Sterile Blood Collection:</strong> Approximately 15 mL to 16 mL of venous blood is drawn comfortably from your arm and distributed equally into four specialized, pre-coated GFC activation tubes.</li>
            <li><strong>Controlled Activation &amp; Inversion:</strong> The tubes are gently inverted 6 to 10 times to mix the blood with the proprietary platelet-activating agent and allowed to stand for 30 minutes so platelets release their full growth factor payload.</li>
            <li><strong>Precision Centrifugation:</strong> The tubes are spun in a calibrated centrifuge at 3,400 RPM for 10 minutes, cleanly separating cellular components below a gel barrier while isolating pure, golden GFC at the top.</li>
            <li><strong>Area Cleansing &amp; Topical Numbing:</strong> The scalp or face is cleansed with medical antiseptic, and a topical numbing cream or local comfort measure is applied for 20 to 30 minutes.</li>
            <li><strong>Targeted Micro-Delivery:</strong> Using ultra-fine 30G–32G insulin-grade needles, the practitioner administers precise micro-deposits of pure GFC across thinning scalp zones or facial treatment areas over 15 to 20 minutes.</li>
          </ol>

          {/* Candidates & Contraindications */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Ideal Candidates &amp; Contraindications
          </h2>

          <h3 className="mt-4 text-xl font-bold text-[#00583F]">
            Who Is an Ideal Candidate for GFC?
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li>Men and women in early-to-moderate stages of hair thinning (Norwood Grades I–IV or Ludwig Grades I–II) with active, viable hair follicles.</li>
            <li>Individuals experiencing sudden hair shedding following stress, nutritional recovery, or hormonal shifts.</li>
            <li>Patients seeking natural skin brightening, fine-line softening, or acne scar improvement with minimal downtime.</li>
            <li>Patients who found traditional PRP uncomfortable or want faster, cleaner results in fewer clinic visits.</li>
          </ul>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">
            Who Should Avoid or Postpone GFC?
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li>Individuals with completely bald, shiny scalp zones where hair follicles have permanently scarred over (where hair transplantation is recommended).</li>
            <li>Patients with active scalp infections, psoriasis flares, open wounds, or severe seborrheic dermatitis until treated.</li>
            <li>Individuals with platelet dysfunction syndromes, severe thrombocytopenia (low platelet count), bleeding disorders, or active systemic infections.</li>
            <li>Pregnant or breastfeeding women as a standard clinical precaution.</li>
          </ul>

          {/* Results Timeline Table */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Results Timeline: What to Expect Month by Month
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E8DCD0]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#F8F5EF] text-[#00583F]">
                <tr>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Treatment Milestone</th>
                  <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Expected Biological Response &amp; Visible Changes</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {[
                  ["Session 1 (Week 0)", "Growth factors immediately bathe hair follicles and dermal cells, calming follicular micro-inflammation and initiating blood vessel renewal."],
                  ["Session 2 (Week 4)", "Noticeable reduction in daily hair fall during combing and washing; scalp feels healthier and less oily or irritated."],
                  ["Session 3 (Week 8)", "Dormant follicles enter the active growth phase; fine baby hairs begin emerging along the hairline and crown, and existing strands feel thicker."],
                  ["Months 3 to 6 (Peak Results)", "Visible improvement in hair volume, shaft thickness, and scalp coverage; for facial GFC, skin appears firmer, brighter, and smoother."],
                  ["Maintenance Phase", "A single booster session every 4 to 6 months sustains optimal growth factor levels and preserves long-term hair density."],
                ].map(([milestone, changes], i) => (
                  <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                    <td className="px-3 py-2.5 font-semibold text-[#00583F]">{milestone}</td>
                    <td className="px-3 py-2.5">{changes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pre & Post Care */}
          <h2 className="mt-10 text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
            Pre-Treatment &amp; Post-Treatment Care Guidelines
          </h2>

          <h3 className="mt-4 text-xl font-bold text-[#00583F]">Before Your GFC Session</h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Stay Well Hydrated:</strong> Drink 2 to 3 liters of water during the 24 hours before your appointment to support easy blood draw and optimal plasma volume.</li>
            <li><strong>Pause Anti-Inflammatory Drugs:</strong> Avoid NSAIDs (ibuprofen, aspirin, diclofenac) for 3 to 5 days prior unless prescribed by your physician, as they can interfere with platelet activation.</li>
            <li><strong>Wash Hair on Treatment Morning:</strong> Shampoo your hair cleanly on the day of your session and avoid applying hair oils, serums, sprays, or camouflage fibers.</li>
          </ul>

          <h3 className="mt-6 text-xl font-bold text-[#00583F]">After Your GFC Session</h3>
          <ul className="mt-3 space-y-2 text-sm leading-[1.8] text-black">
            <li><strong>Delay Hair Washing for 24 Hours:</strong> Avoid shampooing, wetting, or applying topical minoxidil/serums to the scalp for at least 12 to 24 hours so growth factors absorb fully.</li>
            <li><strong>Avoid Heat, Sweating &amp; Swimming:</strong> Skip intense gym workouts, saunas, steam rooms, and chlorinated pools for 48 hours post-procedure.</li>
            <li><strong>No Chemical Treatments:</strong> Avoid hair coloring, perming, keratin treatments, or harsh facial exfoliants for at least 5 to 7 days.</li>
            <li><strong>Sun &amp; Scalp Protection:</strong> Wear a clean, loose cap in direct harsh sunlight for the first two days, and apply broad-spectrum SPF 50 daily after facial GFC.</li>
          </ul>

        </div>
      </section>

           {/* GFC FAQ Section with Image */}
      <section
        aria-labelledby="gfc-faq-heading"
        className="w-full  bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Image only */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden ">
                <img
                  src={data.faqSection.image}
                  alt={data.faqSection.imageAlt}
                  className="block h-full w-full select-none object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right: 5 GFC FAQ items */}
          <div className="lg:col-span-7">
           

            <h2
              id="gfc-faq-heading"
              className="mt-2 text-3xl font-bold text-[#00583F] sm:text-4xl"
            >
              Frequently Asked Questions
            </h2>

            <div className="mt-6 space-y-3">
              {[
                {
                  q: "1. Is GFC treatment painful?",
                  a: "GFC is noticeably more comfortable than conventional PRP because it contains no red blood cells or inflammatory white blood cells that cause post-injection burning. Combined with topical numbing cream and ultra-fine needles, most patients rate discomfort as mild and brief.",
                },
                {
                  q: "2. How many GFC sessions are needed for hair regrowth?",
                  a: "Most patients achieve optimal hair fall control and regrowth with 3 to 4 monthly sessions, followed by one maintenance booster session every 4 to 6 months depending on genetics and underlying hair loss triggers.",
                },
                {
                  q: "3. Are there any side effects of GFC treatment?",
                  a: "Because GFC is derived from your own blood, serious side effects are exceedingly rare. Temporary pinpoint redness, mild scalp tenderness, or slight fullness resolves naturally within 12 to 24 hours.",
                },
                {
                  q: "4. Can GFC be combined with Minoxidil, Finasteride, or Low-Level Laser Therapy?",
                  a: "Yes. Dermatologists routinely combine GFC with evidence-based topical treatments, nutritional supplements (biotin, iron, zinc, Vitamin D), and low-level laser therapy (LLLT) to maximize follicle stimulation from multiple pathways.",
                },
                {
                  q: "5. Is GFC suitable for both men and women?",
                  a: "Absolutely. GFC is equally effective and safe for men experiencing receding hairlines or crown thinning and women experiencing widening hair parts, diffuse thinning, or postpartum hair fall.",
                },
              ].map((item, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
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
                        {item.q}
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
                          {item.a}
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

          {/* Book Your Consultation Today CTA Section */}
      <section className="w-full  bg-[#D6B65C] py-12 sm:py-16">
        <div className="mx-auto grid max-w-8xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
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
              Book Your Consultation Today
            </h2>

            <div className="space-y-3 text-xs leading-[1.8] text-[#263C32] sm:text-sm">
              <p>
                If you&apos;re experiencing hair fall or thinning, now is the
                right time to act with advanced GFC Treatment at La Medix
                Clinic, a safe and non-surgical solution for natural hair
                regrowth.
              </p>
              <p>
                At La Medix Clinic, Meera Bagh, Paschim Vihar, Delhi-87, your
                treatment begins with a personalized consultation to assess your
                scalp and hair condition.
              </p>
              <p>
                Early intervention helps achieve faster and more effective
                results with GFC Hair Treatment. Don&apos;t wait for the problem
                to worsen – take the first step toward thicker, healthier hair
                today. Book your consultation now and regain your confidence.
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
