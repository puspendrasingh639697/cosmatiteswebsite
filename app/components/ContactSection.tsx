


// "use client";

// import { useState } from "react";

// export default function ContactSection() {
//   const [firstName, setFirstName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [message, setMessage] = useState("");
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!firstName.trim() || !email.trim() || !phone.trim()) return;
//     setSubmitted(true);
//   };

//   return (
//     <section
//       id="contact-section"
//       aria-label="Contact Us"
//       className="w-full border-t border-[#E8DCD0] bg-[#F8F5EF] py-5 px-1 font-[family-name:var(--font-jakarta),sans-serif] sm:py-6 sm:px-2"
//     >
//       <div className="flex w-full flex-col items-stretch gap-3 lg:flex-row lg:gap-4">
//         {/* Left Side: Full Image Matched to Form Height */}
//         <div className="flex h-64 w-full items-center justify-center overflow-hidden border border-[#E8DCD0] bg-white p-2 sm:h-72 lg:h-[395px] lg:w-[45%]">
//           <img
//             src="/image/contactus1.jpg"
//             alt="Hair Wash & Care Steps"
//             className="block h-auto max-h-full w-auto max-w-full select-none object-contain brightness-105 contrast-105"
//           />
//         </div>

//         {/* Right Side: Contact Us Form Matched to Same Height */}
//         <div className="flex w-full flex-col justify-between border border-[#E8DCD0] bg-white p-4 sm:p-5 lg:h-[395px] lg:w-[55%]">
//           <h2 className="mb-2.5 inline-block w-fit border border-[#D6B65C] bg-[#00583F] px-3 py-0.5 font-[family-name:var(--font-cormorant),serif] text-xl font-semibold text-white sm:text-2xl">
//             Contact Us
//           </h2>

//           <form
//             onSubmit={handleSubmit}
//             className="flex flex-1 flex-col justify-between space-y-2"
//           >
//             {/* First Name */}
//             <div>
//               <label
//                 htmlFor="firstName"
//                 className="mb-0.5 block text-xs font-medium text-[#263C32]"
//               >
//                 First Name <span className="text-red-500">*</span>
//               </label>
//               <input
//                 id="firstName"
//                 type="text"
//                 required
//                 value={firstName}
//                 onChange={(e) => {
//                   setFirstName(e.target.value);
//                   setSubmitted(false);
//                 }}
//                 className="w-full border-b border-[#E8DCD0] bg-transparent py-0.5 text-xs text-[#263C32] outline-none transition-colors focus:border-[#D6B65C] sm:text-sm"
//               />
//             </div>

//             {/* Email Address */}
//             <div>
//               <label
//                 htmlFor="email"
//                 className="mb-0.5 block text-xs font-medium text-[#263C32]"
//               >
//                 Email Address <span className="text-red-500">*</span>
//               </label>
//               <input
//                 id="email"
//                 type="email"
//                 required
//                 value={email}
//                 onChange={(e) => {
//                   setEmail(e.target.value);
//                   setSubmitted(false);
//                 }}
//                 className="w-full border-b border-[#E8DCD0] bg-transparent py-0.5 text-xs text-[#263C32] outline-none transition-colors focus:border-[#D6B65C] sm:text-sm"
//               />
//             </div>

//             {/* Phone Number */}
//             <div>
//               <label
//                 htmlFor="phone"
//                 className="mb-0.5 block text-xs font-medium text-[#263C32]"
//               >
//                 Phone Number <span className="text-red-500">*</span>
//               </label>
//               <input
//                 id="phone"
//                 type="tel"
//                 required
//                 maxLength={10}
//                 value={phone}
//                 onChange={(e) => {
//                   const digitsOnly = e.target.value
//                     .replace(/\D/g, "")
//                     .slice(0, 10);
//                   setPhone(digitsOnly);
//                   setSubmitted(false);
//                 }}
//                 className="w-full border-b border-[#E8DCD0] bg-transparent py-0.5 text-xs text-[#263C32] outline-none transition-colors focus:border-[#D6B65C] sm:text-sm"
//               />
//               <div className="text-right text-[10px] text-[#263C32]/75">
//                 {phone.length} / 10
//               </div>
//             </div>

//             {/* Message */}
//             <div>
//               <label
//                 htmlFor="message"
//                 className="mb-0.5 block text-xs font-medium text-[#263C32]"
//               >
//                 Message
//               </label>
//               <textarea
//                 id="message"
//                 rows={1}
//                 maxLength={180}
//                 value={message}
//                 onChange={(e) => {
//                   setMessage(e.target.value.slice(0, 180));
//                   setSubmitted(false);
//                 }}
//                 className="w-full resize-none border-b border-[#E8DCD0] bg-transparent py-0.5 text-xs text-[#263C32] outline-none transition-colors focus:border-[#D6B65C] sm:text-sm"
//               />
//               <div className="text-right text-[10px] text-[#263C32]/75">
//                 {message.length} / 180
//               </div>
//             </div>

//             {/* Submit Button & Confirmation */}
//             <div className="flex flex-wrap items-center gap-3 pt-1">
//               <button
//                 type="submit"
//                 className="cursor-pointer border border-[#D6B65C] bg-[#00583F] px-5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#D6B65C] hover:text-[#263C32]"
//               >
//                 Send Message
//               </button>

//               {submitted && (
//                 <span className="text-xs font-medium text-[#00583F]">
//                   Thank you! Your inquiry has been recorded.
//                 </span>
//               )}
//             </div>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

export default function ContactSection() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact-section"
      aria-label="Contact Us"
      className="w-full border-t border-[#E8DCD0] bg-[#F8F5EF] py-5 px-1 font-[family-name:var(--font-jakarta),sans-serif] sm:py-6 sm:px-2"
    >
      <div className="flex w-full flex-col items-stretch gap-3 lg:flex-row lg:gap-4">
        {/* Left Side: Full Image Matched to Form Height */}
        <div className="flex h-64 w-full items-center justify-center overflow-hidden border border-[#E8DCD0] bg-white p-2 sm:h-72 lg:h-[395px] lg:w-[45%]">
          <img
            src="/image/contactus1.jpg"
            alt="Hair Wash & Care Steps"
            className="block h-auto max-h-full w-auto max-w-full select-none object-contain brightness-105 contrast-105"
          />
        </div>

        {/* Right Side: Contact Us Form Matched to Same Height */}
        <div className="flex w-full flex-col justify-between border border-[#E8DCD0] bg-white p-4 sm:p-5 lg:h-[395px] lg:w-[55%]">
          <h2 className="mb-2.5 inline-block w-fit border border-[#D6B65C] bg-[#00583F] px-3 py-0.5 font-[family-name:var(--font-cormorant),serif] text-xl font-semibold text-white sm:text-2xl">
            Contact Us
          </h2>

          <form
            onSubmit={handleSubmit}
            className="flex flex-1 flex-col justify-between space-y-2"
          >
            {/* First Name */}
            <div>
              <label
                htmlFor="firstName"
                className="mb-0.5 block text-xs font-medium text-[#263C32]"
              >
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                id="firstName"
                type="text"
                required
                value={firstName}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  setFirstName(e.target.value);
                  setSubmitted(false);
                }}
                className="w-full border-b border-[#E8DCD0] bg-transparent py-0.5 text-xs text-[#263C32] outline-none transition-colors focus:border-[#D6B65C] sm:text-sm"
              />
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="mb-0.5 block text-xs font-medium text-[#263C32]"
              >
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  setEmail(e.target.value);
                  setSubmitted(false);
                }}
                className="w-full border-b border-[#E8DCD0] bg-transparent py-0.5 text-xs text-[#263C32] outline-none transition-colors focus:border-[#D6B65C] sm:text-sm"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="phone"
                className="mb-0.5 block text-xs font-medium text-[#263C32]"
              >
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                required
                maxLength={10}
                value={phone}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  const digitsOnly = e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 10);
                  setPhone(digitsOnly);
                  setSubmitted(false);
                }}
                className="w-full border-b border-[#E8DCD0] bg-transparent py-0.5 text-xs text-[#263C32] outline-none transition-colors focus:border-[#D6B65C] sm:text-sm"
              />
              <div className="text-right text-[10px] text-[#263C32]/75">
                {phone.length} / 10
              </div>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-0.5 block text-xs font-medium text-[#263C32]"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={1}
                maxLength={180}
                value={message}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                  setMessage(e.target.value.slice(0, 180));
                  setSubmitted(false);
                }}
                className="w-full resize-none border-b border-[#E8DCD0] bg-transparent py-0.5 text-xs text-[#263C32] outline-none transition-colors focus:border-[#D6B65C] sm:text-sm"
              />
              <div className="text-right text-[10px] text-[#263C32]/75">
                {message.length} / 180
              </div>
            </div>

            {/* Submit Button & Confirmation */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="cursor-pointer border border-[#D6B65C] bg-[#00583F] px-5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#D6B65C] hover:text-[#263C32]"
              >
                Send Message
              </button>

              {submitted && (
                <span className="text-xs font-medium text-[#00583F]">
                  Thank you! Your inquiry has been recorded.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}