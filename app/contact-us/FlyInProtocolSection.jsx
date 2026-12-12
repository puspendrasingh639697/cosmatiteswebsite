"use client";

import React, { useState } from "react";

const FLYIN_STEPS = [
  {
    step: "STEP 01",
    title: "Encrypted Digital Pre-Assessment",
    description:
      "Submit encrypted clinical photographs and medical history for a 45-minute HD video blueprint with your lead surgeon prior to booking flights.",
  },
  {
    step: "STEP 02",
    title: "Visa, Chauffeur & Partner Hotel Curation",
    description:
      "Our aviation and hospitality desk arranges e-Medical visa invitations, tarmac-to-villa chauffeur transfers, and 5-star partner suites.",
  },
  {
    step: "STEP 03",
    title: "Private Suite Procedure & Recovery",
    description:
      "Dedicated ISO Class-5 surgical bay, private post-op recovery lounge, and customized anti-inflammatory botanical nutrition during your stay.",
  },
  {
    step: "STEP 04",
    title: "Post-Care Telemetry & Follow-Up",
    description:
      "Fit-to-fly medical clearance certificate, curated home-recovery pharmaceutical kit, and scheduled 30/90-day video follow-ups once home.",
  },
];

export default function FlyInProtocolSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  function handleRequestFlyIn() {
    const conciergeEl = document.getElementById("contact-concierge");
    if (conciergeEl) {
      conciergeEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleCopyEmail() {
    const deskEmail = "flyin@cosmatitesclinic.example";
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(deskEmail);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  }

  return (
    <section
      id="sec-flyin-protocol"
      aria-labelledby="flyin-protocol-heading"
      className="w-full border-b-2 border-[#EBC37A]/55 bg-[#143628] py-16 text-white lg:py-20"
    >
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EBC37A]">
              GLOBAL CONCIERGE &amp; MEDICAL HOSPITALITY
            </span>
            <h2
              id="flyin-protocol-heading"
              className="mt-1 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl"
            >
              International Patient &amp; Discreet VIP Fly-In Protocol
            </h2>
          </div>

          <span className="self-start rounded-full border border-[#EBC37A]/50 bg-[#1B4332] px-4 py-2 text-xs font-bold text-[#EBC37A] md:self-auto">
            End-to-End Chauffeur, Hotel &amp; Recovery Curation
          </span>
        </div>

        {/* 4-Step Horizontal Timeline */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FLYIN_STEPS.map((item) => (
            <div
              key={item.step}
              className="space-y-3 rounded-3xl border border-[#EBC37A]/50 bg-[#0D231A] p-6"
            >
              <span className="inline-block rounded-full bg-[#EBC37A] px-3 py-1 text-[11px] font-extrabold text-[#143628]">
                {item.step}
              </span>
              <h3 className="font-serif text-2xl font-bold leading-snug text-white">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#F8F3EA]/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* 2 Hospitality Image Cards (/contactus/contactus1.png & /contactus/contactus2.png) */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {/* Card 1: /contactus/contactus1.png */}
          <div className="overflow-hidden rounded-3xl border border-[#EBC37A]/55 bg-[#1B4332] shadow-xl">
            <div className="relative h-72 w-full overflow-hidden bg-[#0D231A]">
              <img
                src="/contactus/contactus1.png"
                alt="Partner 5-star sanctuary recovery residence suite for international patients"
                className="block h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 p-5 text-xs">
              <div>
                <strong className="block text-sm text-[#EBC37A]">
                  Partner 5-Star Recovery Residences
                </strong>
                <span className="text-[#F8F3EA]/80">
                  In-suite nurse visits &amp; cryo-recovery concierge included
                </span>
              </div>

              <button
                type="button"
                onClick={handleRequestFlyIn}
                className="cursor-pointer rounded-full bg-[#EBC37A] px-4 py-2 font-bold text-[#143628] transition hover:bg-[#dfb362]"
              >
                Request Fly-In Dossier &rarr;
              </button>
            </div>
          </div>

          {/* Card 2: /contactus/contactus2.png */}
          <div className="overflow-hidden rounded-3xl border border-[#EBC37A]/55 bg-[#1B4332] shadow-xl">
            <div className="relative h-72 w-full overflow-hidden bg-[#0D231A]">
              <img
                src="/contactus/contactus2.png"
                alt="Private sanctuary accommodation and travel concierge for fly-in patients"
                className="block h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 p-5 text-xs">
              <div>
                <strong className="block text-sm text-[#EBC37A]">
                  Chauffeur &amp; Visa Documentation Desk
                </strong>
                <span className="text-[#F8F3EA]/80">
                  Seamless arrival across New Delhi, Mumbai &amp; Bengaluru
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="cursor-pointer rounded-full border border-[#EBC37A]/45 bg-white/10 px-4 py-2 font-bold text-[#EBC37A] transition hover:bg-white/20"
              >
                {copiedEmail ? "Copied Fly-In Email" : "Copy Fly-In Email"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}