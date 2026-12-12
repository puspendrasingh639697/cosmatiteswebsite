"use client";

import React, { useState } from "react";
import Link from "next/link";

const DIRECTORY_LINKS = [
  { label: "Hair Transplant", href: "/hair-transplant" },
  { label: "Dimple Creation", href: "/dimple-creation" },
  { label: "Skin Care", href: "/skin-care" },
  { label: "Body Treatment", href: "/body-treatment" },
  { label: "Expert Consultation", href: "/expert-consultation" },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact-us", active: true },
];

export default function ContactEditorialFooter() {
  const [copiedHotline, setCopiedHotline] = useState(false);

  async function handleCopyHotline() {
    const hotlineNumber = "+91 98110 99112";
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(hotlineNumber);
      }
      setCopiedHotline(true);
      setTimeout(() => setCopiedHotline(false), 2500);
    } catch {
      setCopiedHotline(true);
      setTimeout(() => setCopiedHotline(false), 2500);
    }
  }

  return (
    <footer
      id="sec-contact-footer"
      className="w-full border-t-2 border-[#EBC37A]/50 bg-[#0D231A] px-4 py-14 text-xs text-[#F8F3EA]/85"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Top Row: Brand Crest + 24/7 Emergency Post-Op Hotline Card */}
        <div className="grid grid-cols-1 items-center gap-6 border-b border-white/15 pb-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-7">
            <span className="font-serif text-2xl font-bold text-white">
              COSMATITES CLINIC
            </span>
            <p className="max-w-xl text-xs leading-relaxed text-[#F8F3EA]/75">
              Architectural Aesthetic Surgery, Clinical Dermatology, Dimpleplasty,
              Hair Restoration &amp; Non-Invasive Body Contouring with private
              concierge care.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-[#EBC37A]">
              <span className="rounded-full border border-[#EBC37A]/40 bg-[#143628] px-3 py-1">
                Clinical Sterile Suites
              </span>
              <span className="rounded-full border border-[#EBC37A]/40 bg-[#143628] px-3 py-1">
                3D Anatomical Mapping
              </span>
              <span className="rounded-full border border-[#EBC37A]/40 bg-[#143628] px-3 py-1">
                Confidential Patient Care
              </span>
            </div>
          </div>

          {/* 24/7 Emergency Post-Op Hotline Card */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#EBC37A]/55 bg-[#1B4332] p-5 sm:flex-row sm:items-center lg:col-span-5">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-[#EBC37A]">
                24/7 EMERGENCY POST-OP CLINICAL HOTLINE
              </span>
              <strong className="mt-0.5 block font-serif text-2xl font-bold text-white">
                +91 98110 99112
              </strong>
              <span className="text-[11px] text-[#F8F3EA]/75">
                Direct on-call medical triage support
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyHotline}
              className="shrink-0 cursor-pointer rounded-full bg-[#EBC37A] px-4 py-2.5 text-xs font-bold text-[#143628] transition hover:bg-[#dfb362]"
            >
              {copiedHotline ? "Copied Hotline" : "Copy Hotline"}
            </button>
          </div>
        </div>

        {/* Complete Clinic Directory Links */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/15 pb-6 font-semibold text-[#F8F3EA]/90">
          {DIRECTORY_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`transition hover:text-[#EBC37A] ${
                item.active ? "text-[#EBC37A]" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Bottom Copyright Strip */}
        <div className="flex flex-col items-start justify-between gap-3 text-[11px] text-[#F8F3EA]/65 md:flex-row md:items-center">
          <p>
            &copy; {new Date().getFullYear()} Cosmatites Clinic &bull; Private
            Concierge &amp; Patient Relations. All consultations are strictly
            confidential.
          </p>
          <span className="shrink-0 font-semibold text-[#EBC37A]">
            Private Appointments &bull; Dedicated Care
          </span>
        </div>
      </div>
    </footer>
  );
}