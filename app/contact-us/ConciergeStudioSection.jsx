"use client";

import React, { useState } from "react";

export default function ConciergeStudioSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState(
    "Sunder Vihar, 14/468, opp. Meera Bagh, Block 14, Sunder Vihar, Paschim Vihar, Delhi, 110087"
  );
  const [treatment, setTreatment] = useState("General Inquiry");
  const [preferredDate, setPreferredDate] = useState("");
  const [timeWindow, setTimeWindow] = useState("10:30 AM – 12:30 PM");
  const [notes, setNotes] = useState("");
  const [discreetEntry, setDiscreetEntry] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section id="contact-concierge" className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <h2 className="text-2xl font-bold text-[#00583F] sm:text-3xl">
          Request a Consultation
        </h2>
        <p className="mt-2 text-sm text-black">
          Fill in your details and our team will get back to you shortly.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black placeholder-black/50 focus:border-[#00583F] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="088826 64322"
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black placeholder-black/50 focus:border-[#00583F] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black placeholder-black/50 focus:border-[#00583F] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Treatment Interest
              </label>
              <select
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Dimple Creation">Dimple Creation</option>
                <option value="Skin Rejuvenation">Skin Rejuvenation</option>
                <option value="Hair Transplant">Hair Transplant</option>
                <option value="Aesthetic Treatment">Aesthetic Treatment</option>
                <option value="Dental Services">Dental Services</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Preferred Date
              </label>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Time Window
              </label>
              <select
                value={timeWindow}
                onChange={(e) => setTimeWindow(e.target.value)}
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
              >
                <option value="10:30 AM – 12:30 PM">10:30 AM – 12:30 PM</option>
                <option value="01:00 PM – 03:30 PM">01:00 PM – 03:30 PM</option>
                <option value="04:00 PM – 06:00 PM">04:00 PM – 06:00 PM</option>
                <option value="06:15 PM – 07:30 PM (VIP)">
                  06:15 PM – 07:30 PM (VIP)
                </option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-black">
              Notes (Optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share your concerns or questions..."
              className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black placeholder-black/50 focus:border-[#00583F] focus:outline-none"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] p-3">
            <input
              type="checkbox"
              checked={discreetEntry}
              onChange={(e) => setDiscreetEntry(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#00583F]"
            />
            <span className="text-xs text-black">
              Request discreet VIP entry &amp; private suite scheduling.
            </span>
          </label>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg border border-[#D6B65C] bg-[#00583F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#D6B65C] hover:text-[#263C32]"
          >
            Submit Request
          </button>

          {submitted && (
            <p className="rounded-lg border border-[#00583F]/25 bg-[#F8F5EF] px-4 py-3 text-center text-sm font-semibold text-[#00583F]">
              Thank you, {fullName}! Your consultation request has been received.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}