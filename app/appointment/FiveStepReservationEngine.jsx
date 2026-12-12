"use client";

import React, { useState } from "react";

const PILLARS = {
  dimple: {
    key: "dimple",
    label: "Dimple Creation",
    feeBadge: "Consult Fee: \u20b93,500 (100% Adjustable)",
    duration: "45 Mins",
    fee: "\u20b93,500",
    subProcedures: [
      "Scarless Intraoral Cheek Dimple Mapping",
      "Bilateral / Unilateral Smile Dimple Design",
      "Perioral & Cheek Symmetry Refinement",
    ],
  },
  rejuvenation: {
    key: "rejuvenation",
    label: "Skin Rejuvenation",
    feeBadge: "Consult Fee: \u20b94,000 (100% Adjustable)",
    duration: "60 Mins",
    fee: "\u20b94,000",
    subProcedures: [
      "Picosecond Laser & Glow Protocol",
      "Exosome & Collagen Barrier Renewal",
      "Under-Eye & Fine-Line Remodeling",
    ],
  },
  skintreatment: {
    key: "skintreatment",
    label: "Skin Treatment",
    feeBadge: "Consult Fee: \u20b93,000 (100% Adjustable)",
    duration: "45 Mins",
    fee: "\u20b93,000",
    subProcedures: [
      "Acne Scar & Texture Resurfacing",
      "Pigmentation & Melasma Calibration",
      "Sensitive Barrier & Rosacea Care",
    ],
  },
  body: {
    key: "body",
    label: "Body Treatment",
    feeBadge: "Consult Fee: \u20b94,500 (100% Adjustable)",
    duration: "60 Mins",
    fee: "\u20b94,500",
    subProcedures: [
      "3D Volumetric Body & Fat Sculpting",
      "Submental & Neck Contour Tightening",
      "HIFEM Core & Dermal Firming Plan",
    ],
  },
  consultation: {
    key: "consultation",
    label: "Expert Consultation",
    feeBadge: "Consult Fee: \u20b94,000 (100% Adjustable)",
    duration: "60 Mins",
    fee: "\u20b94,000",
    subProcedures: [
      "Multi-Board Facial & Body Harmony Audit",
      "Pre-Bridal 90-Day Aesthetic Masterplan",
      "Second-Opinion Surgical & Laser Review",
      "International Fly-In Medical Blueprint",
    ],
  },
};

const SPECIALISTS = [
  {
    key: "ananya",
    role: "FACIAL PLASTIC & DIMPLEPLASTY",
    name: "Dr. Ananya Rao",
    subtitle: "18+ Yrs \u2022 Scarless Intraoral Dimple & Facial Symmetry",
    image: "/hairimage/hairimage7.png",
  },
  {
    key: "vikramaditya",
    role: "AESTHETIC SURGERY & CONTOURING",
    name: "Dr. Vikramaditya Sen",
    subtitle: "MCh Plastic \u2022 3D Volumetric Body & Submental Sculpting",
    image: "/gallery/gallery2.png",
  },
  {
    key: "meera",
    role: "CLINICAL DERMATOLOGY & LASER",
    name: "Dr. Meera Krishnan",
    subtitle: "MD Derm \u2022 PicoSure Pro, Exosome & Barrier Rejuvenation",
    image: "/gallery/gallery3.png",
  },
];

const BOOKING_MODES = [
  {
    name: "In-Clinic Private Suite",
    tag: "Recommended",
    desc: "3D VISIA scan + private lift arrival",
  },
  {
    name: "Encrypted HD Video Assessment",
    tag: "Remote HD",
    desc: "40-min specialist virtual blueprint",
  },
  {
    name: "International Fly-In VIP",
    tag: "Global VIP",
    desc: "Chauffeur, visa & recovery suite",
  },
];

const SANCTUARY_BRANCHES = [
  {
    name: "New Delhi \u2014 Chanakyapuri",
    desc: "Diplomatic Enclave Flagship \u2022 ISO Class-5",
  },
  {
    name: "Mumbai \u2014 Altamount Rd",
    desc: "Cumballa Hill Penthouse Sanctuary",
  },
  {
    name: "Bengaluru \u2014 Lavelle Rd",
    desc: "Botanical Garden Wing & Laser Bay",
  },
];

const CALENDAR_DAYS = [
  { iso: "2026-12-12", day: "Sat", num: "12", month: "Dec", label: "Sat, Dec 12, 2026" },
  { iso: "2026-12-13", day: "Sun", num: "13", month: "Dec", label: "Sun, Dec 13, 2026" },
  { iso: "2026-12-14", day: "Mon", num: "14", month: "Dec", label: "Mon, Dec 14, 2026" },
  { iso: "2026-12-15", day: "Tue", num: "15", month: "Dec", label: "Tue, Dec 15, 2026" },
  { iso: "2026-12-16", day: "Wed", num: "16", month: "Dec", label: "Wed, Dec 16, 2026" },
  { iso: "2026-12-17", day: "Thu", num: "17", month: "Dec", label: "Thu, Dec 17, 2026" },
  { iso: "2026-12-18", day: "Fri", num: "18", month: "Dec", label: "Fri, Dec 18, 2026" },
  { iso: "2026-12-19", day: "Sat", num: "19", month: "Dec", label: "Sat, Dec 19, 2026" },
  { iso: "2026-12-20", day: "Sun", num: "20", month: "Dec", label: "Sun, Dec 20, 2026" },
  { iso: "2026-12-21", day: "Mon", num: "21", month: "Dec", label: "Mon, Dec 21, 2026" },
  { iso: "2026-12-22", day: "Tue", num: "22", month: "Dec", label: "Tue, Dec 22, 2026" },
  { iso: "2026-12-23", day: "Wed", num: "23", month: "Dec", label: "Wed, Dec 23, 2026" },
  { iso: "2026-12-24", day: "Thu", num: "24", month: "Dec", label: "Thu, Dec 24, 2026" },
  { iso: "2026-12-25", day: "Fri", num: "25", month: "Dec", label: "Fri, Dec 25, 2026" },
];

const MORNING_SLOTS = [
  { time: "10:30 AM", status: "Available" },
  { time: "11:30 AM", status: "Open" },
  { time: "12:30 PM", status: "1 Left" },
];

const AFTERNOON_SLOTS = [
  { time: "02:15 PM", status: "Open" },
  { time: "03:30 PM", status: "Open" },
  { time: "04:45 PM", status: "1 Left" },
];

const EVENING_SLOTS = [
  { time: "06:00 PM", status: "VIP Open" },
  { time: "07:00 PM", status: "1 Left" },
];

export default function FiveStepReservationEngine() {
  const [pillarKey, setPillarKey] = useState("consultation");
  const [subProcedure, setSubProcedure] = useState(
    PILLARS.consultation.subProcedures[0]
  );
  const [selectedSpecialistKey, setSelectedSpecialistKey] = useState("first");
  const [bookingMode, setBookingMode] = useState(BOOKING_MODES[2].name);
  const [branch, setBranch] = useState(SANCTUARY_BRANCHES[1].name);
  const [selectedDay, setSelectedDay] = useState(CALENDAR_DAYS[0]);
  const [selectedTime, setSelectedTime] = useState("10:30 AM");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [medicalNotes, setMedicalNotes] = useState("");
  const [discreetVipEntry, setDiscreetVipEntry] = useState(true);
  const [confirmedPass, setConfirmedPass] = useState(null);

  const activePillar = PILLARS[pillarKey] || PILLARS.consultation;

  const specialistSummary =
    selectedSpecialistKey === "first"
      ? {
          title: "First Available Board Specialist",
          sub: "Senior MD / MCh Faculty Assignment",
        }
      : (() => {
          const found = SPECIALISTS.find((s) => s.key === selectedSpecialistKey);
          return found
            ? { title: found.name, sub: found.role }
            : {
                title: "First Available Board Specialist",
                sub: "Senior MD / MCh Faculty Assignment",
              };
        })();

  function handleSelectPillar(nextKey) {
    setPillarKey(nextKey);
    const nextPillar = PILLARS[nextKey];
    if (nextPillar && nextPillar.subProcedures.length > 0) {
      setSubProcedure(nextPillar.subProcedures[0]);
    }
  }

  function handleConfirmReservation(e) {
    e.preventDefault();
    const passId = `APT-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setConfirmedPass({
      passId,
      guestName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      pillar: activePillar.label,
      subProcedure,
      specialist: specialistSummary.title,
      branch,
      bookingMode,
      slot: `${selectedDay.label.replace(", 2026", "")} \u2022 ${selectedTime}`,
      duration: activePillar.duration,
      fee: activePillar.fee,
      discreetVipEntry,
      medicalNotes: medicalNotes.trim() || "None specified",
    });
  }

  return (
    <section
      id="reservation-builder"
      aria-labelledby="reservation-engine-heading"
      className="w-full border-b border-[#E6DAC4] bg-[#F8F3EA] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Section Title & Step Progress Indicator */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E6DAC4] pb-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A742E]">
              BESPOKE CLINICAL CONFIGURATOR &bull; REAL-TIME DOSSIER
            </span>
            <h2
              id="reservation-engine-heading"
              className="mt-1 font-serif text-3xl font-bold text-[#143628] sm:text-5xl"
            >
              5-Step Private Appointment Reservation
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
            <a
              href="#step-1-pillar"
              className="rounded-full bg-[#143628] px-3 py-1.5 text-[#EBC37A]"
            >
              01 Pillar
            </a>
            <a
              href="#step-2-specialist"
              className="rounded-full border border-[#E6DAC4] bg-[#F3ECE0] px-3 py-1.5 text-[#143628] hover:border-[#C8A96E]"
            >
              02 Specialist
            </a>
            <a
              href="#step-3-branch"
              className="rounded-full border border-[#E6DAC4] bg-[#F3ECE0] px-3 py-1.5 text-[#143628] hover:border-[#C8A96E]"
            >
              03 Sanctuary
            </a>
            <a
              href="#step-4-datetime"
              className="rounded-full border border-[#E6DAC4] bg-[#F3ECE0] px-3 py-1.5 text-[#143628] hover:border-[#C8A96E]"
            >
              04 Date &amp; Time
            </a>
            <a
              href="#step-5-patient"
              className="rounded-full border border-[#E6DAC4] bg-[#F3ECE0] px-3 py-1.5 text-[#143628] hover:border-[#C8A96E]"
            >
              05 Dossier
            </a>
          </div>
        </div>

        {/* 12-Col Master Grid: Left 8 Cols (Steps 1–5) + Right 4 Cols (Live Summary & Fee Dossier) */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT 8 COLUMNS: STEPS 1 TO 5 */}
          <div className="space-y-8 lg:col-span-8">
            {/* STEP 1: SELECT CLINICAL PILLAR / TREATMENT CATEGORY */}
            <div
              id="step-1-pillar"
              className="space-y-5 rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-md sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DAC4] pb-3.5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A742E]">
                    Step 01 of 05
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#143628] sm:text-3xl">
                    Select Clinical Pillar &amp; Sub-Procedure
                  </h3>
                </div>
                <span className="rounded-full bg-[#E8EFEA] px-3.5 py-1 text-xs font-bold text-[#143628]">
                  {activePillar.feeBadge}
                </span>
              </div>

              {/* 5 Clinical Pillar Pills */}
              <div
                className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
                role="tablist"
                aria-label="Clinical Pillar Selector"
              >
                {Object.values(PILLARS).map((item) => {
                  const isActive = item.key === pillarKey;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectPillar(item.key)}
                      className={`cursor-pointer rounded-2xl px-3 py-2.5 text-xs transition ${
                        isActive
                          ? "bg-[#143628] font-bold text-[#EBC37A] shadow-sm"
                          : "border border-[#E6DAC4] bg-[#F3ECE0] font-semibold text-[#1A1A1A] hover:border-[#C8A96E]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Sub-Procedure Selector & Clinical Spec Box */}
              <div className="grid grid-cols-1 items-center gap-4 rounded-2xl border border-[#E6DAC4] bg-[#F8F3EA] p-4 sm:grid-cols-12">
                <div className="space-y-1.5 sm:col-span-7">
                  <label
                    htmlFor="sub-procedure-select"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#143628]"
                  >
                    Specific Sub-Procedure / Diagnostic Focus
                  </label>
                  <select
                    id="sub-procedure-select"
                    value={subProcedure}
                    onChange={(e) => setSubProcedure(e.target.value)}
                    className="w-full rounded-xl border border-[#E6DAC4] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#1A1A1A] focus:border-[#143628] focus:outline-none sm:text-sm"
                  >
                    {activePillar.subProcedures.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs sm:col-span-5">
                  <div className="rounded-xl border border-[#E6DAC4] bg-white p-3">
                    <span className="block text-[10px] font-bold uppercase text-[#6B7280]">
                      Suite Duration
                    </span>
                    <strong className="text-sm font-bold text-[#143628]">
                      {activePillar.duration}
                    </strong>
                  </div>
                  <div className="rounded-xl border border-[#E6DAC4] bg-white p-3">
                    <span className="block text-[10px] font-bold uppercase text-[#6B7280]">
                      Consult Credit
                    </span>
                    <strong className="text-sm font-bold text-[#143628]">
                      {activePillar.fee}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 2: CHOOSE PREFERRED BOARD SPECIALIST */}
            <div
              id="step-2-specialist"
              className="space-y-5 rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-md sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DAC4] pb-3.5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A742E]">
                    Step 02 of 05
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#143628] sm:text-3xl">
                    Choose Preferred Board Specialist
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSpecialistKey("first")}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    selectedSpecialistKey === "first"
                      ? "bg-[#143628] text-[#EBC37A] shadow-xs"
                      : "border border-[#E6DAC4] bg-[#F3ECE0] text-[#143628] hover:border-[#C8A96E]"
                  }`}
                >
                  {selectedSpecialistKey === "first"
                    ? "First Available Specialist Assigned \u2713"
                    : "First Available Specialist"}
                </button>
              </div>

              {/* 3 Specialist Portrait Cards */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {SPECIALISTS.map((doc) => {
                  const isSelected = selectedSpecialistKey === doc.key;
                  return (
                    <div
                      key={doc.key}
                      className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white shadow-xs transition ${
                        isSelected
                          ? "border-2 border-[#143628]"
                          : "border-[#E6DAC4]"
                      }`}
                    >
                      <div>
                        <div className="relative h-56 w-full overflow-hidden bg-[#EAE2D3]">
                          <img
                            src={doc.image}
                            alt={`${doc.name}, ${doc.role}`}
                            className="block h-full w-full object-cover object-top"
                          />
                        </div>

                        <div className="space-y-1 p-4">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9A742E]">
                            {doc.role}
                          </span>
                          <h4 className="font-serif text-xl font-bold text-[#143628]">
                            {doc.name}
                          </h4>
                          <p className="text-[11px] text-[#4B5563]">
                            {doc.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="px-4 pb-4">
                        <button
                          type="button"
                          onClick={() => setSelectedSpecialistKey(doc.key)}
                          className={`w-full cursor-pointer rounded-full py-2 text-xs font-bold transition ${
                            isSelected
                              ? "bg-[#143628] text-[#EBC37A]"
                              : "bg-[#F3ECE0] text-[#143628] hover:bg-[#EBC37A]"
                          }`}
                        >
                          {isSelected ? "Selected \u2713" : "Select Specialist"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: SELECT SANCTUARY BRANCH & CONSULTATION MODE */}
            <div
              id="step-3-branch"
              className="space-y-5 rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-md sm:p-8"
            >
              <div className="border-b border-[#E6DAC4] pb-3.5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A742E]">
                  Step 03 of 05
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#143628] sm:text-3xl">
                  Select Sanctuary Branch &amp; Consultation Mode
                </h3>
              </div>

              {/* Consultation Mode Cards */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-[#1A1A1A]">
                  Consultation Format
                </span>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {BOOKING_MODES.map((m) => {
                    const isSelected = bookingMode === m.name;
                    return (
                      <button
                        key={m.name}
                        type="button"
                        onClick={() => setBookingMode(m.name)}
                        className={`cursor-pointer space-y-1 rounded-2xl border p-4 text-left transition ${
                          isSelected
                            ? "border-2 border-[#143628] bg-[#143628] text-white shadow-sm"
                            : "border-[#E6DAC4] bg-[#F8F3EA] text-[#1A1A1A] hover:border-[#C8A96E]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-[10px] font-bold uppercase ${
                              isSelected ? "text-[#EBC37A]" : "text-[#6B7280]"
                            }`}
                          >
                            {m.tag}
                          </span>
                        </div>
                        <strong className="block text-xs sm:text-sm">
                          {m.name}
                        </strong>
                        <span
                          className={`block text-[11px] ${
                            isSelected ? "text-white/80" : "text-[#4B5563]"
                          }`}
                        >
                          {m.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3 Sanctuary Branch Pills */}
              <div className="space-y-2 pt-1">
                <span className="block text-xs font-bold text-[#1A1A1A]">
                  Sanctuary Branch
                </span>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {SANCTUARY_BRANCHES.map((b) => {
                    const isSelected = branch === b.name;
                    return (
                      <button
                        key={b.name}
                        type="button"
                        onClick={() => setBranch(b.name)}
                        className={`cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                          isSelected
                            ? "border-2 border-[#143628] bg-[#E8EFEA] text-[#143628]"
                            : "border-[#E6DAC4] bg-white text-[#1A1A1A] hover:border-[#C8A96E]"
                        }`}
                      >
                        <strong className="block text-xs font-bold sm:text-sm">
                          {b.name}
                        </strong>
                        <span className="mt-0.5 block text-[11px] text-[#4B5563]">
                          {b.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* STEP 4: INTERACTIVE 14-DAY DATE & REAL-TIME TIME-SLOT MATRIX */}
            <div
              id="step-4-datetime"
              className="space-y-5 rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-md sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DAC4] pb-3.5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A742E]">
                    Step 04 of 05
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#143628] sm:text-3xl">
                    Select Date &amp; Private Suite Time Window
                  </h3>
                </div>
                <span className="rounded-full bg-[#E8EFEA] px-3 py-1 text-xs font-semibold text-[#143628]">
                  IST (UTC +5:30) &bull; Zero-Overlap Slots
                </span>
              </div>

              {/* Dynamic 14-Day Date Strip Starting Dec 2026 */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-[#1A1A1A]">
                  14-Day Sanctuary Calendar (December 2026)
                </span>
                <div
                  className="flex gap-2.5 overflow-x-auto pb-2"
                  role="listbox"
                  aria-label="14-Day Appointment Date Selector"
                >
                  {CALENDAR_DAYS.map((d) => {
                    const isSelected = selectedDay.iso === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setSelectedDay(d)}
                        className={`w-24 shrink-0 cursor-pointer rounded-2xl px-2 py-3 text-center transition ${
                          isSelected
                            ? "border-2 border-[#143628] bg-[#143628] text-[#EBC37A] shadow-sm"
                            : "border border-[#E6DAC4] bg-[#F8F3EA] text-[#1A1A1A] hover:border-[#C8A96E]"
                        }`}
                      >
                        <span className="block text-[10px] uppercase tracking-wider opacity-80">
                          {d.day}
                        </span>
                        <strong className="block font-serif text-2xl font-bold leading-tight">
                          {d.num}
                        </strong>
                        <span className="block text-[10px] font-semibold">
                          {d.month}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Morning Suites */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#143628]">
                    MORNING SUITES
                  </span>
                  <span className="text-[11px] text-[#6B7280]">
                    Ideal for fasting bloodwork &amp; VISIA baseline scans
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {MORNING_SLOTS.map((slot) => {
                    const isSelected = selectedTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedTime(slot.time)}
                        className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-xs font-bold transition ${
                          isSelected
                            ? "border-[#143628] bg-[#143628] text-[#EBC37A]"
                            : "border-[#E6DAC4] bg-[#F8F3EA] text-[#143628] hover:border-[#C8A96E]"
                        }`}
                      >
                        <span>{slot.time}</span>
                        <span className="text-[11px]">{slot.status}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Afternoon Suites */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#143628]">
                    AFTERNOON SUITES
                  </span>
                  <span className="text-[11px] text-[#6B7280]">
                    Surgical &amp; Laser Atelier window
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {AFTERNOON_SLOTS.map((slot) => {
                    const isSelected = selectedTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedTime(slot.time)}
                        className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-xs font-bold transition ${
                          isSelected
                            ? "border-[#143628] bg-[#143628] text-[#EBC37A]"
                            : "border-[#E6DAC4] bg-[#F8F3EA] text-[#143628] hover:border-[#C8A96E]"
                        }`}
                      >
                        <span>{slot.time}</span>
                        <span className="text-[11px]">{slot.status}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Evening Private VIP Suites */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#143628]">
                    EVENING PRIVATE VIP SUITES
                  </span>
                  <span className="text-[11px] text-[#6B7280]">
                    After-hours private elevator access
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {EVENING_SLOTS.map((slot) => {
                    const isSelected = selectedTime === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedTime(slot.time)}
                        className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-xs font-bold transition ${
                          isSelected
                            ? "border-[#143628] bg-[#143628] text-[#EBC37A]"
                            : "border-[#E6DAC4] bg-[#F8F3EA] text-[#143628] hover:border-[#C8A96E]"
                        }`}
                      >
                        <span>{slot.time}</span>
                        <span className="text-[11px]">{slot.status}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* STEP 5: PATIENT DOSSIER & CONFIDENTIAL REGISTRATION */}
            <div
              id="step-5-patient"
              className="space-y-5 rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] p-6 shadow-md sm:p-8"
            >
              <div className="border-b border-[#E6DAC4] pb-3.5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#9A742E]">
                  Step 05 of 05
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#143628] sm:text-3xl">
                  Patient Dossier &amp; Confidential Registration
                </h3>
              </div>

              <form onSubmit={handleConfirmReservation} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="dossier-fullname"
                      className="mb-1.5 block text-xs font-semibold text-[#143628]"
                    >
                      Full Name (or Confidential Alias) *
                    </label>
                    <input
                      id="dossier-fullname"
                      type="text"
                      required
                      minLength={2}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-[#D8CBB3] bg-white px-4 py-2.5 text-xs text-[#1A1A1A] placeholder-[#9CA3AF] focus:border-[#143628] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dossier-phone"
                      className="mb-1.5 block text-xs font-semibold text-[#143628]"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="dossier-phone"
                      type="tel"
                      required
                      minLength={8}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98110 77420"
                      className="w-full rounded-xl border border-[#D8CBB3] bg-white px-4 py-2.5 text-xs text-[#1A1A1A] placeholder-[#9CA3AF] focus:border-[#143628] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dossier-email"
                    className="mb-1.5 block text-xs font-semibold text-[#143628]"
                  >
                    Email Address (For Encrypted Pass &amp; .ICS Invite) *
                  </label>
                  <input
                    id="dossier-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#D8CBB3] bg-white px-4 py-2.5 text-xs text-[#1A1A1A] placeholder-[#9CA3AF] focus:border-[#143628] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dossier-notes"
                    className="mb-1.5 block text-xs font-semibold text-[#143628]"
                  >
                    Medical Notes, Prior Procedures or Aesthetic Goals
                    (Optional)
                  </label>
                  <textarea
                    id="dossier-notes"
                    rows={3}
                    value={medicalNotes}
                    onChange={(e) => setMedicalNotes(e.target.value)}
                    placeholder="Share desired dimple symmetry, skin concerns, target event date, or travel itinerary..."
                    className="w-full rounded-xl border border-[#D8CBB3] bg-white px-4 py-2.5 text-xs text-[#1A1A1A] placeholder-[#9CA3AF] focus:border-[#143628] focus:outline-none sm:text-sm"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#E6DAC4] bg-[#F8F3EA] p-4">
                  <input
                    type="checkbox"
                    checked={discreetVipEntry}
                    onChange={(e) => setDiscreetVipEntry(e.target.checked)}
                    className="mt-0.5 h-4 w-4 cursor-pointer rounded accent-[#143628]"
                  />
                  <span className="text-xs leading-relaxed text-[#4B5563]">
                    <strong className="text-[#143628]">
                      Discreet VIP Entrance &amp; Private Lift Protocol:
                    </strong>{" "}
                    Request subterranean valet arrival, zero-overlap waiting
                    suite, and confidential alias registration.
                  </span>
                </label>

                <button
                  type="submit"
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#143628] px-6 py-3.5 text-xs font-bold text-[#EBC37A] shadow-md transition hover:bg-[#1d4b38] sm:text-sm"
                >
                  <span>Confirm Private Appointment &amp; Issue Pass</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </form>

              {confirmedPass && (
                <div className="space-y-1.5 rounded-2xl border border-[#EBC37A] bg-[#143628] p-5 text-xs text-white sm:text-sm">
                  <p className="font-bold uppercase tracking-wider text-[#EBC37A]">
                    Confirmed Pass &bull; {confirmedPass.passId}
                  </p>
                  <p>
                    <strong>Patient:</strong> {confirmedPass.guestName} (
                    {confirmedPass.phone})
                  </p>
                  <p>
                    <strong>Pillar &amp; Procedure:</strong>{" "}
                    {confirmedPass.pillar} &mdash;{" "}
                    {confirmedPass.subProcedure}
                  </p>
                  <p>
                    <strong>Specialist &amp; Sanctuary:</strong>{" "}
                    {confirmedPass.specialist} &bull; {confirmedPass.branch}
                  </p>
                  <p>
                    <strong>Format &amp; Slot:</strong>{" "}
                    {confirmedPass.bookingMode} &bull; {confirmedPass.slot} (
                    {confirmedPass.duration})
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT 4 COLUMNS: STICKY LIVE RESERVATION DOSSIER */}
          <aside className="space-y-5 rounded-3xl border border-[#EBC37A]/55 bg-[#143628] p-6 text-white shadow-2xl lg:sticky lg:top-6 lg:col-span-4">
            <div className="flex items-start justify-between gap-2 border-b border-white/15 pb-4">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-[#EBC37A]">
                  LIVE RESERVATION DOSSIER
                </span>
                <h3 className="mt-0.5 font-serif text-2xl font-bold text-white sm:text-3xl">
                  Summary &amp; Fee Credit
                </h3>
              </div>
              <span className="rounded-full border border-[#EBC37A]/40 bg-[#0D231A] px-3 py-1 text-[10px] font-bold text-[#EBC37A]">
                ISO Class-5
              </span>
            </div>

            {/* Pillar & Sub-Procedure Box */}
            <div className="rounded-2xl border border-white/15 bg-[#1B4332] p-4">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#EBC37A]">
                CLINICAL PILLAR &amp; PROCEDURE
              </span>
              <strong className="mt-1 block text-sm font-bold text-white">
                {activePillar.label}
              </strong>
              <span className="mt-0.5 block text-xs text-white/75">
                {subProcedure}
              </span>
            </div>

            {/* Assigned Specialist Box */}
            <div className="rounded-2xl border border-white/15 bg-[#1B4332] p-4">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#EBC37A]">
                ASSIGNED BOARD SPECIALIST
              </span>
              <strong className="mt-1 block text-sm font-bold text-white">
                {specialistSummary.title}
              </strong>
              <span className="mt-0.5 block text-xs text-white/75">
                {specialistSummary.sub}
              </span>
            </div>

            {/* Sanctuary & Format Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/15 bg-[#1B4332] p-3.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#EBC37A]">
                  SANCTUARY
                </span>
                <strong className="mt-1 block text-xs font-bold leading-snug text-white">
                  {branch}
                </strong>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#1B4332] p-3.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#EBC37A]">
                  FORMAT
                </span>
                <strong className="mt-1 block text-xs font-bold leading-snug text-white">
                  {bookingMode}
                </strong>
              </div>
            </div>

            {/* Scheduled Slot Box */}
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#1B4332] p-4">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#EBC37A]">
                  SCHEDULED SLOT
                </span>
                <strong className="mt-1 block text-sm font-bold text-white">
                  {selectedDay.label.replace(", 2026", "")} &bull;{" "}
                  {selectedTime}
                </strong>
              </div>
              <span className="rounded-full bg-[#0D231A] px-3 py-1 text-[11px] font-bold text-[#EBC37A]">
                {activePillar.duration}
              </span>
            </div>

            {/* Diagnostics, Discretion & Fee Summary */}
            <div className="space-y-2.5 border-t border-white/15 pt-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-white/80">3D VISIA / Biometric Scan</span>
                <span className="font-bold text-[#EBC37A]">Complimentary</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/80">Discreet VIP Entry</span>
                <span className="font-bold text-white">
                  {discreetVipEntry ? "Enabled (Private Lift)" : "Standard"}
                </span>
              </div>
              <div className="flex items-baseline justify-between pt-1">
                <div>
                  <span className="block text-sm font-bold text-white">
                    Consultation Fee
                  </span>
                  <span className="text-[11px] text-[#EBC37A]">
                    100% credited toward treatment
                  </span>
                </div>
                <strong className="font-serif text-3xl font-bold text-[#EBC37A]">
                  {activePillar.fee}
                </strong>
              </div>
            </div>

            <a
              href="#step-5-patient"
              className="flex w-full items-center justify-center rounded-full bg-[#EBC37A] px-5 py-3 text-xs font-bold text-[#143628] shadow transition hover:bg-[#dfb362] sm:text-sm"
            >
              Complete Patient Details
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}