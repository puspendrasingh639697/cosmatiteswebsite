"use client";

import React, { useState } from "react";
import Footer from '../components/Footer'

const TREATMENTS = [
  "Skin Care",
  "Expert Consultation",
  "Hair Transplant",
  "Dimple Creation",
  "Hydrafacial",
  "Laser Hair Reduction",
  "Acne Scar Treatment",
  "Lip Enhancement Treatment",
  "HIFU Treatment",
  "PRP Hair Treatment",
  "Rhinoplasty",
  "Other",
];

const TIME_SLOTS = [
  "10:30 AM",
  "11:30 AM",
  "12:30 PM",
  "01:30 PM",
  "02:30 PM",
  "03:30 PM",
  "04:30 PM",
  "05:30 PM",
  "06:30 PM",
  "07:30 PM",
];

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  email: "",
  treatment: TREATMENTS[0],
  otherTreatment: "",
  date: "",
  timeSlot: "",
  notes: "",
};

/* ---------- Inline Icons ---------- */
const IconSparkle = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z"
      fill="currentColor"
    />
    <path
      d="M19 14l.9 2.6L22 17.5l-2.1.9L19 21l-.9-2.6L16 17.5l2.1-.9L19 14z"
      fill="currentColor"
      opacity="0.7"
    />
  </svg>
);

const inputClass =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-[#1A1A1A] outline-none transition focus:border-[#143628] focus:ring-2 focus:ring-[#143628]/15";

export default function AppointmentPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "treatment" && value !== "Other"
        ? { otherTreatment: "" }
        : {}),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectedTreatment =
    formData.treatment === "Other"
      ? formData.otherTreatment.trim() || "Other"
      : formData.treatment;

  return (
  <>
    <div className="min-h-screen w-full bg-white text-[#1A1A1A]">
      <style>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(235,195,122,0.45); }
          50% { box-shadow: 0 0 0 8px rgba(235,195,122,0); }
        }
        .fade-up { animation: fadeUp 0.7s ease both; }
        .d1 { animation-delay: 0.05s; }
        .d2 { animation-delay: 0.15s; }
        .glow-pulse { animation: pulseGlow 2.4s ease-in-out infinite; }
      `}</style>

      {/* 1. Top Image Banner Section */}
      <section className="relative h-[300px] w-full overflow-hidden bg-[#143628] sm:h-[380px] lg:h-[430px]">
        <img
          src="/expertconsultation/expert14.avif"
          alt="La Medix Clinic Appointment Banner"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Shadow / Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent"
        />

        <div className="relative z-20 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-4 text-center sm:px-6">
         

          <h1 className="fade-up d2 mt-4 font-serif text-3xl font-bold tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-6xl">
            Book Your{" "}
            <span className="italic text-[#EBC37A] drop-shadow-[0_4px_20px_rgba(235,195,122,0.8)]">
              Appointment
            </span>
          </h1>
        </div>
      </section>

      {/* 2. White Background Form Section */}
      <main
        id="booking-form"
        className="w-full bg-white px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto max-w-xl rounded-md border border-[#143628]/15 bg-white p-6 shadow-[0_20px_60px_-15px_rgba(20,54,40,0.35),0_8px_24px_-8px_rgba(20,54,40,0.25)] sm:p-8">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#143628] sm:text-3xl">
              Booking Details
            </h2>
            <p className="mt-1 text-sm text-[#1A1A1A]/70">
              Fill your details and confirm your slot.
            </p>
          </div>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-[#143628]/20 bg-[#F8F3EA] p-5 shadow-[0_10px_30px_-10px_rgba(20,54,40,0.35)]">
              <p className="font-semibold text-[#143628]">
                Appointment request submitted
              </p>
              <p className="mt-1 text-sm text-[#1A1A1A]/80">
                {formData.fullName} — {selectedTreatment} on {formData.date}{" "}
                {formData.timeSlot ? `(${formData.timeSlot})` : ""}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData(INITIAL_FORM);
                }}
                className="mt-4 cursor-pointer rounded-lg bg-[#143628] px-4 py-2 text-sm font-semibold text-[#EBC37A] shadow-[0_8px_20px_-6px_rgba(20,54,40,0.5)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(20,54,40,0.65)] active:translate-y-0"
              >
                Book Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#143628]">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-[#143628]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#143628]">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#143628]">
                  Treatment *
                </label>
                <select
                  name="treatment"
                  value={formData.treatment}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {TREATMENTS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {formData.treatment === "Other" && (
                <div>
                  <label className="block text-sm font-medium text-[#143628]">
                    Specify Treatment *
                  </label>
                  <input
                    type="text"
                    name="otherTreatment"
                    required
                    value={formData.otherTreatment}
                    onChange={handleChange}
                    placeholder="Enter treatment name"
                    className={inputClass}
                  />
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-[#143628]">
                    Select Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#143628]">
                    Available On *
                  </label>
                  <select
                    name="timeSlot"
                    required
                    value={formData.timeSlot}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Available On
                    </option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#143628]">
                  Message
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Describe your requirement"
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full cursor-pointer rounded-xl bg-[#143628] px-5 py-3 text-sm font-bold text-[#EBC37A] shadow-[0_12px_30px_-8px_rgba(20,54,40,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1b4332] hover:shadow-[0_18px_40px_-8px_rgba(20,54,40,0.8)] active:translate-y-0 active:scale-[0.99]"
              >
                Confirm Appointment
              </button>
            </form>
          )}
        </div>
      </main>
      
    </div>

    <Footer/>
  
  </>
  );
}