"use client";

import React, { useState } from "react";

const GOOGLE_SHEETS_WEB_APP_URL =
  "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";

export default function ConciergeStudioSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [treatment, setTreatment] = useState("General Inquiry");
  const [preferredDate, setPreferredDate] = useState("");
  const [timeWindow, setTimeWindow] = useState("10:30 AM – 12:30 PM");
  const [notes, setNotes] = useState("");
  const [discreetEntry, setDiscreetEntry] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) return;

    setSubmitting(true);
    setSubmitted(false);
    setErrorMsg("");

    const payload = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      location: location.trim(),
      treatment,
      preferredDate,
      timeWindow,
      notes: notes.trim(),
      discreetEntry,
      source: "lamedix.in/contact-us",
    };

    try {
      await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      setSubmitted(true);
      setPhone("");
      setEmail("");
      setLocation("");
      setTreatment("General Inquiry");
      setPreferredDate("");
      setTimeWindow("10:30 AM – 12:30 PM");
      setNotes("");
      setDiscreetEntry(false);
    } catch (err) {
      console.error("Consultation submit failed:", err);
      setErrorMsg("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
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

        <form onSubmit={handleSubmit} autoComplete="off" className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Full Name *
              </label>
              <input
                type="text"
                name="fname_field"
                autoComplete="new-password"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setSubmitted(false);
                  setErrorMsg("");
                }}
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                name="tel_field"
                autoComplete="new-password"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setSubmitted(false);
                  setErrorMsg("");
                }}
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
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
                name="mail_field"
                autoComplete="new-password"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubmitted(false);
                  setErrorMsg("");
                }}
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Location
              </label>
              <input
                type="text"
                name="area_field"
                autoComplete="new-password"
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
                autoComplete="off"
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
              autoComplete="off"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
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
            disabled={submitting}
            className="w-full cursor-pointer rounded-lg border border-[#D6B65C] bg-[#00583F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#D6B65C] hover:text-[#263C32] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Request"}
          </button>

          {errorMsg && (
            <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-700">
              {errorMsg}
            </p>
          )}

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