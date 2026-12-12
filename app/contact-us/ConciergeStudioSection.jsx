"use client";

import React, { useState } from "react";

const CONSULTATION_MODES = {
  inclinic: {
    key: "inclinic",
    label: "In-Clinic Private Suite",
    badge: "3D Scan Included",
    title: "In-Clinic Private Suite Advisory",
    duration: "60 Mins • Private Suite",
    description:
      "One-on-one in-person clinical evaluation with 3D facial/body imaging, skin-layer assessment, and staggered zero-overlap suite arrival.",
    prep: "Arrive 10 minutes prior at your assigned wing; avoid heavy makeup or tinted SPF on evaluation areas if possible.",
    perks:
      "Private entry coordination, 3D diagnostic scan preview, and printed treatment dossier.",
  },
  video: {
    key: "video",
    label: "Encrypted HD Video Call",
    badge: "Global Access",
    title: "Encrypted HD Video Consultation",
    duration: "45 Mins • Remote Session",
    description:
      "Confidential high-definition video advisory for out-of-city and international guests seeking initial anatomical guidance before visiting.",
    prep: "Have front, 45-degree, and profile lighting ready along with any prior clinical notes or questions.",
    perks:
      "Direct specialist dialogue, preliminary pathway mapping, and priority suite scheduling.",
  },
  flyin: {
    key: "flyin",
    label: "International Fly-In Concierge",
    badge: "VIP Chauffeur + Visa",
    title: "International VIP Fly-In Concierge",
    duration: "Multi-Day Curation",
    description:
      "Complete travel, visa, chauffeur, and recovery suite orchestration for international and out-of-city patients visiting our sanctuary clinics.",
    prep: "Share target travel dates and preferred sanctuary city for full itinerary drafting.",
    perks:
      "Airport tarmac pickup, private recovery residence coordination & fit-to-fly clearance.",
  },
};

export default function ConciergeStudioSection() {
  const [selectedModeKey, setSelectedModeKey] = useState("flyin");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState(
    "New Delhi Flagship (Shanti Niketan)"
  );
  const [treatment, setTreatment] = useState("Dimple Creation");
  const [preferredDate, setPreferredDate] = useState("2026-12-13");
  const [timeWindow, setTimeWindow] = useState("10:30 AM – 12:30 PM");
  const [notes, setNotes] = useState("");
  const [discreetEntry, setDiscreetEntry] = useState(true);
  const [dossier, setDossier] = useState(null);

  const activeMode =
    CONSULTATION_MODES[selectedModeKey] || CONSULTATION_MODES.flyin;

  function handleSubmit(e) {
    e.preventDefault();
    const refNumber = `AC-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setDossier({
      refNumber,
      modeTitle: activeMode.title,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      location,
      treatment,
      preferredDate,
      timeWindow,
      notes: notes.trim() || "Standard private triage notes",
      discreetEntry,
    });
  }

  function handleDownloadPass() {
    if (!dossier) return;
    const content = [
      "COSMATITES CLINIC — PRIVATE CONCIERGE DOSSIER PASS",
      `Reference: ${dossier.refNumber}`,
      `Pathway: ${dossier.modeTitle}`,
      `Guest Name: ${dossier.fullName}`,
      `Phone / WhatsApp: ${dossier.phone}`,
      `Email: ${dossier.email}`,
      `Location: ${dossier.location}`,
      `Primary Interest: ${dossier.treatment}`,
      `Preferred Date & Window: ${dossier.preferredDate} | ${dossier.timeWindow}`,
      `Discreet VIP Entry: ${dossier.discreetEntry ? "Enabled" : "Standard"}`,
      `Notes: ${dossier.notes}`,
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${dossier.refNumber}-concierge-pass.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section
      id="contact-concierge"
      aria-labelledby="concierge-studio-heading"
      className="w-full border-b border-[#E6DAC4] bg-[#F3ECE0] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A742E] sm:text-xs">
            BESPOKE SCHEDULING &amp; TRIAGE DESK
          </span>
          <h2
            id="concierge-studio-heading"
            className="mt-1.5 font-serif text-3xl font-bold leading-tight text-[#143628] sm:text-5xl"
          >
            Multi-Channel Concierge &amp; Appointment Studio
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
            Select your preferred consultation pathway below to configure arrival
            instructions, required diagnostics, and instant dossier generation.
          </p>
        </div>

        {/* 12-Col Studio Split */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT 5 COLS: Mode Switcher + Mode Details + Left Concierge Photo */}
          <div className="space-y-6 lg:col-span-5">
            {/* Mode Switcher Card */}
            <div className="space-y-4 rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-md">
              <span className="block text-[11px] font-bold uppercase tracking-widest text-[#9A742E]">
                Step 01 &bull; Select Consultation Pathway
              </span>

              <div
                className="grid grid-cols-1 gap-2"
                role="tablist"
                aria-label="Consultation Mode Switcher"
              >
                {Object.values(CONSULTATION_MODES).map((mode) => {
                  const isActive = mode.key === selectedModeKey;
                  return (
                    <button
                      key={mode.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedModeKey(mode.key)}
                      className={`flex cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-xs transition ${
                        isActive
                          ? "bg-[#143628] font-bold text-[#EBC37A] shadow-sm"
                          : "border border-[#E6DAC4] bg-[#F8F3EA] font-semibold text-[#1A1A1A] hover:border-[#C8A96E]"
                      }`}
                    >
                      <span>{mode.label}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-wider ${
                          isActive
                            ? "bg-[#0d241a] text-[#EBC37A]"
                            : "bg-[#EAE0CE] text-[#4B5563]"
                        }`}
                      >
                        {mode.badge}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Mode Details Panel */}
              <div className="space-y-2.5 rounded-2xl border border-[#E6DAC4] bg-[#F8F3EA] p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="font-serif text-xl font-bold text-[#143628]">
                    {activeMode.title}
                  </strong>
                  <span className="rounded-full bg-[#E6DAC4] px-2.5 py-0.5 text-[11px] font-bold text-[#143628]">
                    {activeMode.duration}
                  </span>
                </div>
                <p className="leading-relaxed text-[#4B5563]">
                  {activeMode.description}
                </p>
                <div className="space-y-1 border-t border-[#E6DAC4] pt-2">
                  <div>
                    <strong className="text-[#143628]">Arrival / Prep:</strong>{" "}
                    <span className="text-[#4B5563]">{activeMode.prep}</span>
                  </div>
                  <div>
                    <strong className="text-[#143628]">Concierge Perks:</strong>{" "}
                    <span className="text-[#4B5563]">{activeMode.perks}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Left Featured Image Card (/contactus/contactus5.png) */}
            <div className="overflow-hidden rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] shadow-lg">
              <div className="relative h-64 w-full overflow-hidden bg-[#143628] sm:h-72">
                <img
                  src="/contactus/contactus5.png"
                  alt="Private concierge suite and patient arrival lounge at Cosmatites Clinic"
                  className="block h-full w-full object-cover object-center"
                />
              </div>

              <div className="flex items-center justify-between border-t border-[#E6DAC4] bg-[#F8F3EA] px-5 py-3.5 text-xs">
                <span className="font-bold text-[#143628]">
                  Private Triage Lounge &bull; Suite A
                </span>
                <span className="text-[11px] font-medium text-[#6B7280]">
                  Sound-Insulated
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: Request Private Consultation or Callback Form */}
          <div className="space-y-6 rounded-3xl border-2 border-[#EBC37A]/60 bg-[#143628] p-6 text-white shadow-2xl sm:p-8 lg:col-span-7 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#EBC37A]">
                  Step 02 &bull; Confidential Reservation Request
                </span>
                <h3 className="mt-0.5 font-serif text-2xl font-bold text-white sm:text-3xl">
                  Request Private Consultation or Callback
                </h3>
              </div>
              <span className="rounded-full border border-[#EBC37A]/50 bg-[#0d241a] px-3 py-1 text-[11px] font-bold text-[#EBC37A]">
                15-Min SLA Response
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="form-fullname"
                    className="mb-1.5 block text-xs font-semibold text-[#F8F3EA]"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="form-fullname"
                    required
                    minLength={2}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs text-white placeholder-white/50 focus:border-[#EBC37A] focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="form-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#F8F3EA]"
                  >
                    Direct Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    id="form-phone"
                    required
                    minLength={8}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98110 77420"
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs text-white placeholder-white/50 focus:border-[#EBC37A] focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="form-email"
                    className="mb-1.5 block text-xs font-semibold text-[#F8F3EA]"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="form-email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs text-white placeholder-white/50 focus:border-[#EBC37A] focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="form-location"
                    className="mb-1.5 block text-xs font-semibold text-[#F8F3EA]"
                  >
                    Preferred Location *
                  </label>
                  <select
                    id="form-location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded-xl border border-[#EBC37A]/45 bg-[#0d241a] px-4 py-2.5 text-xs text-white focus:border-[#EBC37A] focus:outline-none sm:text-sm"
                  >
                    <option value="New Delhi Flagship (Shanti Niketan)">
                      New Delhi Flagship (Shanti Niketan)
                    </option>
                    <option value="Mumbai Sanctuary (Bandra West)">
                      Mumbai Sanctuary (Bandra West)
                    </option>
                    <option value="Bengaluru Atelier (Lavelle Road)">
                      Bengaluru Atelier (Lavelle Road)
                    </option>
                    <option value="Encrypted Video Consultation (Remote)">
                      Encrypted Video Consultation (Remote)
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="form-treatment"
                    className="mb-1.5 block text-xs font-semibold text-[#F8F3EA]"
                  >
                    Primary Treatment Interest *
                  </label>
                  <select
                    id="form-treatment"
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    className="w-full rounded-xl border border-[#EBC37A]/45 bg-[#0d241a] px-4 py-2.5 text-xs font-semibold text-[#EBC37A] focus:border-[#EBC37A] focus:outline-none sm:text-sm"
                  >
                    <option value="Dimple Creation">Dimple Creation</option>
                    <option value="Skin Rejuvenation">Skin Rejuvenation</option>
                    <option value="Skin Treatment">Skin Treatment</option>
                    <option value="Body Treatment">Body Treatment</option>
                    <option value="Full Facial Harmony">
                      Full Facial Harmony
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="form-date"
                    className="mb-1.5 block text-xs font-semibold text-[#F8F3EA]"
                  >
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    id="form-date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs text-white focus:border-[#EBC37A] focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="form-time"
                    className="mb-1.5 block text-xs font-semibold text-[#F8F3EA]"
                  >
                    Time Window *
                  </label>
                  <select
                    id="form-time"
                    value={timeWindow}
                    onChange={(e) => setTimeWindow(e.target.value)}
                    className="w-full rounded-xl border border-white/20 bg-[#0d241a] px-4 py-2.5 text-xs text-white focus:border-[#EBC37A] focus:outline-none sm:text-sm"
                  >
                    <option value="10:30 AM – 12:30 PM">
                      10:30 AM – 12:30 PM
                    </option>
                    <option value="01:00 PM – 03:30 PM">
                      01:00 PM – 03:30 PM
                    </option>
                    <option value="04:00 PM – 06:00 PM">
                      04:00 PM – 06:00 PM
                    </option>
                    <option value="06:15 PM – 07:30 PM (VIP)">
                      06:15 PM – 07:30 PM (VIP)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="form-notes"
                  className="mb-1.5 block text-xs font-semibold text-[#F8F3EA]"
                >
                  Clinical Notes or Aesthetic Goals (Optional)
                </label>
                <textarea
                  id="form-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share preferred procedure timeline, travel dates, or specific specialist request..."
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs text-white placeholder-white/50 focus:border-[#EBC37A] focus:outline-none sm:text-sm"
                />
              </div>

              {/* Discreet Entry Preference Checkbox */}
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#EBC37A]/40 bg-[#0d241a]/90 p-3.5">
                <input
                  type="checkbox"
                  id="form-discreet-entry"
                  checked={discreetEntry}
                  onChange={(e) => setDiscreetEntry(e.target.checked)}
                  className="mt-0.5 h-4 w-4 cursor-pointer rounded accent-[#EBC37A]"
                />
                <span className="text-xs leading-relaxed text-[#F8F3EA]/90">
                  <strong className="text-[#EBC37A]">
                    Discreet VIP Entry Preference:
                  </strong>{" "}
                  Request private elevator access, zero-overlap suite scheduling,
                  and confidential alias registration upon arrival.
                </span>
              </label>

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#EBC37A] px-6 py-3.5 text-xs font-bold text-[#143628] shadow-lg transition hover:bg-[#dfb362] sm:text-sm"
              >
                <span>Confirm Concierge Dossier &amp; Generate Pass</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </form>

            {/* Instant Visual Confirmation Dossier Card */}
            {dossier && (
              <div className="space-y-3 rounded-2xl border-2 border-[#EBC37A] bg-[#0d241a] p-5 text-xs text-[#F8F3EA] sm:text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EBC37A]">
                    Confirmed Private Concierge Dossier
                  </span>
                  <span className="rounded-full border border-[#EBC37A]/60 bg-[#143628] px-3 py-0.5 text-[11px] font-bold text-[#EBC37A]">
                    REF #{dossier.refNumber}
                  </span>
                </div>
                <div className="space-y-1 text-xs">
                  <p>
                    <strong>Guest:</strong> {dossier.fullName} ({dossier.phone})
                  </p>
                  <p>
                    <strong>Pathway &amp; Interest:</strong> {dossier.modeTitle}{" "}
                    &bull; {dossier.treatment}
                  </p>
                  <p>
                    <strong>Sanctuary &amp; Slot:</strong> {dossier.location} (
                    {dossier.preferredDate} &bull; {dossier.timeWindow})
                  </p>
                </div>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleDownloadPass}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#EBC37A] px-4 py-2 text-xs font-bold text-[#143628] shadow transition hover:bg-[#dfb362]"
                  >
                    <span>Download Concierge Pass (.txt)</span>
                    <span aria-hidden="true">&darr;</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}