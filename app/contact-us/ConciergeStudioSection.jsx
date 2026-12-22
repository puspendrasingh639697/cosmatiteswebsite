// "use client";

// import React, { useState } from "react";

// const GOOGLE_SHEETS_WEB_APP_URL =
//   "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";

// export default function ConciergeStudioSection() {
//   const [fullName, setFullName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [email, setEmail] = useState("");
//   const [location, setLocation] = useState("");
//   const [treatment, setTreatment] = useState("General Inquiry");
//   const [preferredDate, setPreferredDate] = useState("");
//   const [timeWindow, setTimeWindow] = useState("10:30 AM – 12:30 PM");
//   const [notes, setNotes] = useState("");
//   const [discreetEntry, setDiscreetEntry] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [submitted, setSubmitted] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   async function handleSubmit(e) {
//     e.preventDefault();
//     if (!fullName.trim() || !phone.trim() || !email.trim()) return;

//     setSubmitting(true);
//     setSubmitted(false);
//     setErrorMsg("");

//     const payload = {
//       fullName: fullName.trim(),
//       phone: phone.trim(),
//       email: email.trim(),
//       location: location.trim(),
//       treatment,
//       preferredDate,
//       timeWindow,
//       notes: notes.trim(),
//       discreetEntry,
//       source: "lamedix.in/contact-us",
//     };

//     try {
//       await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
//         method: "POST",
//         mode: "no-cors",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       setSubmitted(true);
//       setPhone("");
//       setEmail("");
//       setLocation("");
//       setTreatment("General Inquiry");
//       setPreferredDate("");
//       setTimeWindow("10:30 AM – 12:30 PM");
//       setNotes("");
//       setDiscreetEntry(false);
//     } catch (err) {
//       console.error("Consultation submit failed:", err);
//       setErrorMsg("Submission failed. Please try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   return (
//     <section id="contact-concierge" className="w-full bg-white py-12 sm:py-16">
//       <div className="mx-auto max-w-3xl px-6 sm:px-8">
//         <h2 className="text-2xl font-bold text-[#00583F] sm:text-3xl">
//           Request a Consultation
//         </h2>
//         <p className="mt-2 text-sm text-black">
//           Fill in your details and our team will get back to you shortly.
//         </p>

//         <form onSubmit={handleSubmit} autoComplete="off" className="mt-6 space-y-4">
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div>
//               <label className="mb-1.5 block text-xs font-semibold text-black">
//                 Full Name *
//               </label>
//               <input
//                 type="text"
//                 name="fname_field"
//                 autoComplete="new-password"
//                 required
//                 value={fullName}
//                 onChange={(e) => {
//                   setFullName(e.target.value);
//                   setSubmitted(false);
//                   setErrorMsg("");
//                 }}
//                 className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
//               />
//             </div>
//             <div>
//               <label className="mb-1.5 block text-xs font-semibold text-black">
//                 Phone / WhatsApp *
//               </label>
//               <input
//                 type="tel"
//                 name="tel_field"
//                 autoComplete="new-password"
//                 required
//                 value={phone}
//                 onChange={(e) => {
//                   setPhone(e.target.value);
//                   setSubmitted(false);
//                   setErrorMsg("");
//                 }}
//                 className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <div>
//               <label className="mb-1.5 block text-xs font-semibold text-black">
//                 Email Address *
//               </label>
//               <input
//                 type="email"
//                 name="mail_field"
//                 autoComplete="new-password"
//                 required
//                 value={email}
//                 onChange={(e) => {
//                   setEmail(e.target.value);
//                   setSubmitted(false);
//                   setErrorMsg("");
//                 }}
//                 className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
//               />
//             </div>
//             <div>
//               <label className="mb-1.5 block text-xs font-semibold text-black">
//                 Location
//               </label>
//               <input
//                 type="text"
//                 name="area_field"
//                 autoComplete="new-password"
//                 value={location}
//                 onChange={(e) => setLocation(e.target.value)}
//                 className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//             <div>
//               <label className="mb-1.5 block text-xs font-semibold text-black">
//                 Treatment Interest
//               </label>
//               <select
//                 value={treatment}
//                 onChange={(e) => setTreatment(e.target.value)}
//                 className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
//               >
//                 <option value="General Inquiry">General Inquiry</option>
//                 <option value="Dimple Creation">Dimple Creation</option>
//                 <option value="Skin Rejuvenation">Skin Rejuvenation</option>
//                 <option value="Hair Transplant">Hair Transplant</option>
//                 <option value="Aesthetic Treatment">Aesthetic Treatment</option>
//                 <option value="Dental Services">Dental Services</option>
//               </select>
//             </div>
//             <div>
//               <label className="mb-1.5 block text-xs font-semibold text-black">
//                 Preferred Date
//               </label>
//               <input
//                 type="date"
//                 autoComplete="off"
//                 value={preferredDate}
//                 onChange={(e) => setPreferredDate(e.target.value)}
//                 className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
//               />
//             </div>
//             <div>
//               <label className="mb-1.5 block text-xs font-semibold text-black">
//                 Time Window
//               </label>
//               <select
//                 value={timeWindow}
//                 onChange={(e) => setTimeWindow(e.target.value)}
//                 className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
//               >
//                 <option value="10:30 AM – 12:30 PM">10:30 AM – 12:30 PM</option>
//                 <option value="01:00 PM – 03:30 PM">01:00 PM – 03:30 PM</option>
//                 <option value="04:00 PM – 06:00 PM">04:00 PM – 06:00 PM</option>
//                 <option value="06:15 PM – 07:30 PM (VIP)">
//                   06:15 PM – 07:30 PM (VIP)
//                 </option>
//               </select>
//             </div>
//           </div>

//           <div>
//             <label className="mb-1.5 block text-xs font-semibold text-black">
//               Notes (Optional)
//             </label>
//             <textarea
//               rows={3}
//               autoComplete="off"
//               value={notes}
//               onChange={(e) => setNotes(e.target.value)}
//               className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] px-4 py-2.5 text-sm text-black focus:border-[#00583F] focus:outline-none"
//             />
//           </div>

//           <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] p-3">
//             <input
//               type="checkbox"
//               checked={discreetEntry}
//               onChange={(e) => setDiscreetEntry(e.target.checked)}
//               className="mt-0.5 h-4 w-4 accent-[#00583F]"
//             />
//             <span className="text-xs text-black">
//               Request discreet VIP entry &amp; private suite scheduling.
//             </span>
//           </label>

//           <button
//             type="submit"
//             disabled={submitting}
//             className="w-full cursor-pointer rounded-lg border border-[#D6B65C] bg-[#00583F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#D6B65C] hover:text-[#263C32] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {submitting ? "Submitting..." : "Submit Request"}
//           </button>

//           {errorMsg && (
//             <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-700">
//               {errorMsg}
//             </p>
//           )}

//           {submitted && (
//             <p className="rounded-lg border border-[#00583F]/25 bg-[#F8F5EF] px-4 py-3 text-center text-sm font-semibold text-[#00583F]">
//               Thank you, {fullName}! Your consultation request has been received.
//             </p>
//           )}
//         </form>
//       </div>
//     </section>
//   );
// }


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
  const [submittedName, setSubmittedName] = useState("");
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

      setSubmittedName(fullName.trim());
      setSubmitted(true);
      setFullName("");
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

  // Reusable input classes for consistent active & focus states
  const inputClasses =
    "w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] py-2.5 pl-10 pr-4 text-sm text-black placeholder:text-gray-400 transition-all duration-200 hover:border-[#00583F]/50 focus:border-[#00583F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00583F]/20 active:border-[#00583F]";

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
          {/* Row 1: Full Name & Phone */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Full Name *
              </label>
              <div className="group relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-[#00583F]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
                <input
                  type="text"
                  name="fname_field"
                  autoComplete="new-password"
                  placeholder="Enter your full name"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setSubmitted(false);
                    setErrorMsg("");
                  }}
                  className={inputClasses}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Phone / WhatsApp *
              </label>
              <div className="group relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-[#00583F]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <input
                  type="tel"
                  name="tel_field"
                  autoComplete="new-password"
                  placeholder="+91 98765 43210"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setSubmitted(false);
                    setErrorMsg("");
                  }}
                  className={inputClasses}
                />
              </div>
            </div>
          </div>

          {/* Row 2: Email & Location */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Email Address *
              </label>
              <div className="group relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-[#00583F]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <input
                  type="email"
                  name="mail_field"
                  autoComplete="new-password"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubmitted(false);
                    setErrorMsg("");
                  }}
                  className={inputClasses}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Location
              </label>
              <div className="group relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-[#00583F]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <input
                  type="text"
                  name="area_field"
                  autoComplete="new-password"
                  placeholder="City / Area"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={inputClasses}
                />
              </div>
            </div>
          </div>

          {/* Row 3: Treatment, Date & Time */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Treatment Interest
              </label>
              <div className="group relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-[#00583F]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </span>
                <select
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  className={`${inputClasses} cursor-pointer appearance-none pr-9`}
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Dimple Creation">Dimple Creation</option>
                  <option value="Skin Rejuvenation">Skin Rejuvenation</option>
                  <option value="Hair Transplant">Hair Transplant</option>
                  <option value="Aesthetic Treatment">Aesthetic Treatment</option>
                  <option value="Dental Services">Dental Services</option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Preferred Date
              </label>
              <div className="group relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-[#00583F]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </span>
                <input
                  type="date"
                  autoComplete="off"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className={`${inputClasses} cursor-pointer`}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-black">
                Time Window
              </label>
              <div className="group relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 transition-colors group-focus-within:text-[#00583F]">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <select
                  value={timeWindow}
                  onChange={(e) => setTimeWindow(e.target.value)}
                  className={`${inputClasses} cursor-pointer appearance-none pr-9`}
                >
                  <option value="10:30 AM – 12:30 PM">10:30 AM – 12:30 PM</option>
                  <option value="01:00 PM – 03:30 PM">01:00 PM – 03:30 PM</option>
                  <option value="04:00 PM – 06:00 PM">04:00 PM – 06:00 PM</option>
                  <option value="06:15 PM – 07:30 PM (VIP)">
                    06:15 PM – 07:30 PM (VIP)
                  </option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-black">
              Notes (Optional)
            </label>
            <div className="group relative">
              <span className="pointer-events-none absolute left-3.5 top-3 text-gray-500 transition-colors group-focus-within:text-[#00583F]">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </span>
              <textarea
                rows={3}
                autoComplete="off"
                placeholder="Any specific concerns or preferred callback instructions..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#F8F5EF] py-2.5 pl-10 pr-4 text-sm text-black placeholder:text-gray-400 transition-all duration-200 hover:border-[#00583F]/50 focus:border-[#00583F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00583F]/20 active:border-[#00583F]"
              />
            </div>
          </div>

          {/* Discreet VIP Entry Checkbox */}
          <label
            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all duration-200 ${
              discreetEntry
                ? "border-[#00583F] bg-[#00583F]/5 ring-1 ring-[#00583F]/20"
                : "border-[#E8DCD0] bg-[#F8F5EF] hover:border-[#00583F]/40"
            }`}
          >
            <input
              type="checkbox"
              checked={discreetEntry}
              onChange={(e) => setDiscreetEntry(e.target.checked)}
              className="mt-0.5 h-4 w-4 cursor-pointer accent-[#00583F]"
            />
            <span className="flex items-center gap-2 text-xs font-medium text-black">
              <svg
                className={`h-4 w-4 shrink-0 transition-colors ${
                  discreetEntry ? "text-[#00583F]" : "text-gray-500"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              Request discreet VIP entry &amp; private suite scheduling.
            </span>
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D6B65C] bg-[#00583F] px-5 py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-[#D6B65C] hover:text-[#263C32] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Submitting...
              </>
            ) : (
              <>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Submit Request
              </>
            )}
          </button>

          {errorMsg && (
            <p className="flex items-center justify-center gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-700">
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {errorMsg}
            </p>
          )}

          {submitted && (
            <p className="flex items-center justify-center gap-2 rounded-lg border border-[#00583F]/25 bg-[#F8F5EF] px-4 py-3 text-center text-sm font-semibold text-[#00583F]">
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Thank you, {submittedName}! Your consultation request has been received.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}