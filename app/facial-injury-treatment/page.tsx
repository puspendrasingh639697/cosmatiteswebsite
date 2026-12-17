"use client";

import React, { useState } from "react";
import Footer from "../components/Footer";
import GetInTouchSection from "../about/GetInTouchSection";

export default function FacialInjuryTreatmentPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="w-full bg-white text-black">
      {/* Hero Banner */}
      <section className="relative flex min-h-[420px] w-full items-center overflow-hidden bg-[#F8F5EF] sm:min-h-[480px] lg:min-h-[540px]">
        <img
          src="/bestfacelift/bestfacs.png"
          alt="Facial Injury Treatment at La Medix Clinic"
          className="absolute inset-0 block h-full w-full select-none object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#00583F] via-[#00583F]/85 to-transparent"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
          <div className="max-w-xl space-y-5">
            <h1 className="text-3xl font-bold leading-[1.15] text-[#D6B65C] sm:text-4xl lg:text-[46px]">
              Best Facial Injury Treatment for Your Skin Health
            </h1>
            <p className="max-w-md text-sm leading-[1.8] text-black sm:text-base">
              Discover expert facial injury care, scar revision, and trusted
              skin restoration solutions tailored to give you healthy, smooth,
              and confident skin every day.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#schedule-appointment"
                className="inline-flex items-center rounded-md border border-[#00583F] bg-[#00583F] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#D6B65C] hover:text-[#263C32] sm:text-sm"
              >
                Book Appointment
              </a>
             
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-8 px-6 sm:px-8 text-sm leading-[1.8] text-black">
          {/* Intro */}
          <div className="space-y-3">
            <h2 className="text-2xl font-bold leading-snug text-[#00583F] sm:text-3xl">
              Facial Injury Treatment
            </h2>
            <p>
              Facial injuries require a delicate balance of emergency medical
              precision, structural restoration, and aesthetic craftsmanship.
              Because the face houses vital sensory organs—including the eyes,
              nose, mouth, and airway—alongside intricate nerves and expressive
              musculature, prompt evaluation and specialized Facial Injury
              Treatment are essential to restore both natural function and
              balanced facial appearance.
            </p>
          </div>

          {/* Understanding Facial Trauma */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Understanding Facial Trauma &amp; Injury Care
            </h3>
            <p>
              Facial trauma encompasses any physical injury to the soft tissues
              (skin, fat, muscles, nerves, tear ducts, and salivary ducts),
              underlying skeletal framework (facial bones), or dentoalveolar
              structures (teeth and gums). Common causes include road traffic
              accidents, sports collisions, workplace incidents, accidental
              falls, interpersonal trauma, and animal bites.
            </p>
            <p>
              Modern maxillofacial and reconstructive care focuses on three core
              pillars: life-saving stabilization (securing the airway,
              controlling bleeding, and ruling out head or cervical spine
              injury), functional restoration (realigning bite occlusion, nasal
              breathing, vision, and facial nerve movement), and aesthetic
              preservation (minimizing visible scarring through fine layered
              closure and hidden incisions).
            </p>
          </div>

          {/* Immediate Emergency First Aid */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Immediate Emergency First Aid &amp; When to Seek Urgent Care
            </h3>
            <p>
              If a facial injury occurs, immediate emergency evaluation at a
              hospital trauma center is critical whenever any of the following
              warning signs are present:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Breathing or Airway Difficulty:</strong> Trouble breathing through the nose or mouth, noisy breathing, or heavy bleeding pooling inside the throat.</li>
              <li><strong>Uncontrolled Bleeding:</strong> Profuse or pulsating bleeding that does not slow after 10 to 15 minutes of firm, direct pressure with clean sterile gauze.</li>
              <li><strong>Vision Changes:</strong> Double vision (diplopia), blurred sight, severe eye pain, or inability to move either eye smoothly.</li>
              <li><strong>Head or Neck Injury Signs:</strong> Loss of consciousness, dizziness, vomiting, confusion, or tenderness along the neck and spine.</li>
              <li><strong>Clear Fluid Leakage:</strong> Watery, clear fluid draining from the nose or ear, which can signal a skull-base fracture.</li>
              <li><strong>Bite Misalignment or Facial Asymmetry:</strong> Teeth that no longer meet evenly, a loose jaw, or a visibly flattened cheekbone or crooked nose.</li>
            </ul>
            <p className="rounded-xl border border-[#D6B65C]/40 bg-[#F8F5EF]/70 p-4 text-xs font-medium leading-[1.75] text-black sm:text-sm">
              <strong>Critical First-Aid Rule:</strong> Never attempt to push a
              displaced facial bone or nose back into place yourself, and do
              not remove deeply embedded foreign objects before medical imaging.
              Apply gentle cold compresses wrapped in a clean cloth to limit
              swelling while seeking prompt care.
            </p>
          </div>

          {/* Classification of Soft-Tissue Facial Injuries Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Classification of Soft-Tissue Facial Injuries
            </h3>
            <p>
              Soft-tissue trauma is the most frequent category of facial injury.
              Because facial skin has a rich blood supply, wounds generally heal
              rapidly—but they also demand meticulous layered repair to prevent
              noticeable scarring, contractures, or distortion of the eyelids,
              lips, and nostrils.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Injury Type</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Clinical Description</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Standard Medical Treatment</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Abrasions (Road Rash / Scrapes)", "Superficial loss of the outer epidermis exposing raw dermis; often contains embedded dirt or gravel.", "Thorough irrigation, gentle debridement to prevent traumatic tattooing, antibiotic ointment, and moist dressing."],
                    ["Contusions & Hematomas", "Blunt trauma causing bruising, swelling, or localized blood pooling beneath the skin without breaking the surface.", "Cold compresses, head elevation, observation; large septal or ear hematomas require urgent drainage to protect cartilage."],
                    ["Lacerations (Cuts & Tears)", "Clean or jagged tears extending through the skin and possibly deeper muscle or mucosa.", "Layered closure with fine absorbable deep sutures and ultra-fine surface sutures (or tissue adhesive for select minor cuts)."],
                    ["Puncture & Bite Wounds", "Deep narrow injuries from sharp objects or animal/human bites with high bacterial infection risk.", "Copious antiseptic lavage, tetanus prophylaxis, targeted antibiotics, and careful loose or delayed closure when indicated."],
                    ["Avulsion Injuries", "Partial or complete tearing away of skin, cartilage, or soft tissue segments.", "Immediate tissue preservation (cool, damp gauze), surgical repositioning, local flaps, or skin grafting."],
                  ].map(([type, desc, treat], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{type}</td>
                      <td className="px-3 py-2.5">{desc}</td>
                      <td className="px-3 py-2.5">{treat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Specialized Soft-Tissue Zones */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Specialized Soft-Tissue Zones Requiring Precision Repair
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Eyelids &amp; Tear Ducts (Lacrimal System):</strong> Injuries crossing the eyelid margin or inner corner of the eye require exact anatomical realignment to protect the cornea and prevent chronic tearing (epiphora).</li>
              <li><strong>Lips &amp; Vermilion Border:</strong> Even a 1-millimeter step-off along the border where the pink lip meets surrounding skin becomes visually noticeable. Reconstructive surgeons align the vermilion border first before closing deeper orbicularis oris muscle fibers.</li>
              <li><strong>Nose &amp; Ear Cartilage:</strong> Lacerations involving nasal alae or ear cartilage must be repaired promptly to protect cartilage blood supply and prevent deformity such as cauliflower ear.</li>
              <li><strong>Facial Nerve &amp; Parotid Duct:</strong> Deep cheek cuts require microscopic evaluation to rule out facial nerve branch injury (affecting smiling or eye closure) or salivary duct disruption.</li>
            </ul>
          </div>

          {/* Facial Bone Fractures Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Facial Bone Fractures: Diagnosis &amp; Treatment Options
            </h3>
            <p>
              When blunt or high-velocity impact fractures the facial skeleton,
              restoring exact three-dimensional bone alignment is vital for
              chewing, breathing, eye support, and natural facial symmetry.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Fracture Site</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Common Symptoms</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Treatment Approach</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Nasal Bone Fracture", "Crooked nose, nosebleed, nasal blockage, swelling, and bruising around the eyes.", "Closed reduction (gentle realignment) within 7–14 days once swelling settles, or open septorhinoplasty for complex deformities."],
                    ["Orbital Floor / Blowout Fracture", "Double vision when looking up, sunken eye appearance, cheek numbness, eyelid bruising.", "Observation for small non-displaced cracks; surgical reconstruction with titanium mesh or porous implants if muscle entrapment or globe sinking occurs."],
                    ["Zygomatic (Cheekbone) Fracture", "Flattened cheek contour, difficulty opening the mouth fully, under-eye step-off.", "Open reduction and internal fixation (ORIF) using tiny, hidden incisions and biocompatible titanium microplates."],
                    ["Mandible (Lower Jaw) Fracture", "Severe jaw pain, inability to chew, crooked bite, loose teeth, chin numbness.", "Realignment of bite occlusion followed by titanium miniplates inside the mouth or brief intermaxillary fixation (jaw wiring/elastics)."],
                    ["Maxilla (Upper Jaw / Le Fort)", "Mid-face swelling, elongated facial profile, severe malocclusion, nasal bleeding.", "Urgent airway stabilization and surgical microplate fixation restoring upper jaw alignment to the skull base."],
                  ].map(([site, sym, treat], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{site}</td>
                      <td className="px-3 py-2.5">{sym}</td>
                      <td className="px-3 py-2.5">{treat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dental & Oral Cavity Trauma */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Dental &amp; Oral Cavity Trauma
            </h3>
            <p>
              Facial impacts frequently affect the teeth, gums, and alveolar
              bone. Prompt dental or maxillofacial intervention significantly
              improves tooth survival:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Knocked-Out (Avulsed) Permanent Tooth:</strong> Handle only by the crown (never the root), rinse gently without scrubbing, and attempt gentle reinsertion or store in cold milk or saline. Seek emergency dental care within 30 to 60 minutes for the best chance of saving the tooth.</li>
              <li><strong>Loose or Displaced (Luxated) Teeth:</strong> Stabilized back into position using flexible dental splints for 1 to 2 weeks.</li>
              <li><strong>Chipped or Fractured Teeth:</strong> Minor enamel chips are smoothed or bonded; deeper fractures exposing the nerve require protective pulp therapy or root canal care.</li>
              <li><strong>Intraoral Lacerations:</strong> Cuts inside the cheeks, gums, or tongue are checked for hidden tooth fragments before closing with soft dissolvable sutures.</li>
            </ul>
          </div>

          {/* Diagnostic Evaluation */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Diagnostic Evaluation &amp; Imaging Protocols
            </h3>
            <p>
              Accurate diagnosis prevents missed fractures and guides minimally
              invasive surgical planning. During your evaluation, your
              specialist will perform:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Primary Trauma Survey:</strong> Checking airway patency, breathing, circulation, neurological status, and cervical spine clearance.</li>
              <li><strong>Targeted Facial Examination:</strong> Palpating orbital rims, nasal bones, cheekbones, and jaw borders; checking eye tracking, pupil response, facial nerve motion, skin sensation, and bite alignment.</li>
              <li><strong>High-Resolution 3D CT Scan:</strong> The gold standard for visualizing complex facial bone fractures, orbital floor defects, and sinus involvement with pinpoint millimeter accuracy.</li>
              <li><strong>Dental Panoramic X-Ray (OPG):</strong> Rapid imaging used to assess jaw fractures, tooth root injuries, and alveolar bone alignment.</li>
            </ul>
          </div>

          {/* Surgical Repair */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Surgical Repair, Reconstruction &amp; Scar Minimization
            </h3>
            <p>
              When surgical intervention is required, maxillofacial and facial
              plastic surgeons utilize specialized techniques designed to
              conceal incisions and maximize healing:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Hidden Incision Placement:</strong> Approaches are frequently placed inside the mouth (intraoral), along the inner lower eyelid (transconjunctival), within natural skin creases, or along the hairline so external scars remain minimal or invisible.</li>
              <li><strong>Biocompatible Titanium Miniplates:</strong> Ultra-thin, low-profile medical titanium plates and micro-screws hold fractured bones rigidly in place during healing without requiring routine removal.</li>
              <li><strong>Fine Layered Soft-Tissue Closure:</strong> Closing deep muscle and subcutaneous layers first eliminates tension on the skin surface, allowing ultra-fine outer sutures to produce thin, flat scars.</li>
            </ul>
          </div>

          {/* Recovery Timeline Table */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Recovery Timeline &amp; Post-Injury Care Guidelines
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[#E8DCD0]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#F8F5EF] text-[#00583F]">
                  <tr>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">Healing Phase</th>
                    <th className="border-b border-[#E8DCD0] px-3 py-2.5 font-bold">What to Expect &amp; Essential Care Milestones</th>
                  </tr>
                </thead>
                <tbody className="text-black">
                  {[
                    ["Days 1 to 5 (Acute Phase)", "Peak swelling and bruising occur around 48–72 hours. Sleep with your head elevated on two pillows, apply wrapped cold compresses gently, take prescribed antibiotics or pain relief, and keep wounds clean."],
                    ["Days 5 to 14 (Suture Removal)", "Surface facial sutures are typically removed around Day 5 to 7 to prevent stitch marks. Bruising fades from purple to yellow, and soft-diet precautions continue for jaw injuries."],
                    ["Weeks 3 to 6 (Structural Healing)", "Early bone stability develops and residual swelling steadily resolves. Begin gentle scar massage or silicone gel sheets once incisions are fully closed and cleared by your doctor."],
                    ["Months 3 to 12 (Scar Maturation)", "Scars soften, flatten, and fade toward natural skin tone. Strict daily broad-spectrum SPF 50 sun protection prevents permanent scar darkening."],
                  ].map(([phase, care], i) => (
                    <tr key={i} className="border-b border-[#E8DCD0] last:border-b-0 odd:bg-white even:bg-[#F8F5EF]/50">
                      <td className="px-3 py-2.5 font-semibold text-[#00583F]">{phase}</td>
                      <td className="px-3 py-2.5">{care}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Nutrition & Oral Hygiene */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Nutrition, Oral Hygiene &amp; Daily Aftercare Rules
            </h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Soft or Liquid Diet (For Jaw/Dental Injuries):</strong> Choose nutrient-dense smoothies, soups, yogurt, scrambled eggs, mashed vegetables, and soft proteins while avoiding crunchy, hard, or chewy foods until cleared.</li>
              <li><strong>Gentle Oral Hygiene:</strong> Use a soft-bristle toothbrush and rinse gently with prescribed antiseptic mouthwash or warm salt water after meals to keep intraoral wounds free of food debris.</li>
              <li><strong>No Nose Blowing:</strong> After nasal or orbital fractures, avoid blowing your nose for 2 to 3 weeks to prevent air from entering the eyelid or surrounding tissue (orbital emphysema).</li>
              <li><strong>Avoid Smoking &amp; Alcohol:</strong> Nicotine constricts tiny blood vessels and significantly delays wound healing, bone union, and scar quality.</li>
            </ul>
          </div>

          {/* Secondary Scar Revision */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-[#00583F]">
              Secondary Scar Revision &amp; Reconstructive Follow-Up
            </h3>
            <p>
              Even well-repaired trauma wounds occasionally heal with thickened
              (hypertrophic), widened, depressed, or darkened scars. Once a
              scar has matured sufficiently (usually after 6 to 12 months),
              specialists offer targeted revision options:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong>Medical Silicone Therapy:</strong> Daily silicone gel or sheets soften raised collagen bands and reduce redness.</li>
              <li><strong>Laser Resurfacing &amp; Microneedling:</strong> Smooths uneven scar texture, stimulates balanced dermal remodeling, and blends discoloration into surrounding skin.</li>
              <li><strong>Corticosteroid Micro-Injections:</strong> Flattens raised hypertrophic or keloid scars safely over a series of sessions.</li>
              <li><strong>Surgical Scar Revision:</strong> Re-excises poorly aligned scars or releases tight contractures using Z-plasty or W-plasty techniques to align healing with natural facial tension lines.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ Section — Gold BG + Right Image */}
      <section
        aria-labelledby="facial-injury-faq-heading"
        className="w-full bg-[#D6B65C] py-12 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: FAQ Accordion (5 Q) */}
          <div className="lg:col-span-7">
            <h2
              id="facial-injury-faq-heading"
              className="text-2xl font-bold text-[#1F2937] sm:text-3xl"
            >
              Frequently Asked Questions 
            </h2>

            <div className="mt-6 space-y-3">
              {[
                {
                  question: "How quickly should a facial laceration be stitched?",
                  answer:
                    "Most facial lacerations should be evaluated and repaired within 6 to 12 hours to lower infection risk and optimize scar appearance. Because of the face's rich blood supply, select clean wounds may still be repaired carefully up to 24 hours after injury.",
                },
                {
                  question:
                    "Will I have a permanent visible scar after a facial injury?",
                  answer:
                    "Any cut penetrating deeper than the epidermis heals with a scar, but prompt layered repair by an experienced specialist, timely suture removal, daily silicone gel, and strict SPF 50 sun protection help most facial scars fade into fine, barely noticeable lines over 6 to 12 months.",
                },
                {
                  question:
                    "Do titanium plates used for facial fractures set off airport security?",
                  answer:
                    "No. Titanium miniplates and micro-screws used in facial fracture repair are extremely small, lightweight, MRI-safe, and do not trigger airport metal detectors.",
                },
                {
                  question: "When can I return to sports or heavy exercise?",
                  answer:
                    "Avoid strenuous workouts for 1 to 2 weeks after soft-tissue repair and typically 6 to 8 weeks after facial bone fractures—especially contact sports, where a protective face shield may be advised upon return.",
                },
                {
                  question: "Can a crooked nose from an old injury still be fixed?",
                  answer:
                    "Yes. While acute closed reduction must be performed within the first 7 to 14 days, older healed nasal fractures can be effectively corrected with structural septorhinoplasty to restore both breathing and external straightness.",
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
                  src="/lip/lipimage.webp"
                  alt="Facial Injury Treatment FAQ"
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