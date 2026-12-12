import React from "react";

export default function GetInTouchSection() {
  return (
    <section
      id="sec-contact"
      aria-labelledby="get-in-touch-heading"
      className="relative w-full scroll-mt-24 border-t border-[#E8DCD0] bg-[#F8F5EF] py-10 font-[family-name:var(--font-jakarta),sans-serif] sm:py-12"
    >
      <div className="mx-auto max-w-8xl px-5 sm:px-8 lg:px-10">
        <div className="relative rounded-2xl border border-[#D6B65C]/60 bg-[#00583F] p-6 text-white shadow-lg sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Contact Details */}
            <div className="space-y-4 lg:col-span-6 lg:border-r lg:border-[#D6B65C]/30 lg:pr-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6B65C]">
                Direct Clinic Desk
              </p>

              <h2
                id="get-in-touch-heading"
                className="font-[family-name:var(--font-cormorant),serif] text-2xl font-bold text-white sm:text-3xl lg:text-[34px]"
              >
                Get in <span className="text-[#D6B65C]">Touch</span>
              </h2>

              <p className="text-xs leading-relaxed text-[#F8F5EF]/85 sm:text-sm">
                We&rsquo;re here to answer your questions and help you on your
                journey to natural skin confidence.
              </p>

              <ul className="space-y-3 pt-1 text-xs text-[#F8F5EF] sm:text-sm">
                <li className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6B65C]/50 bg-[#263C32] text-[#D6B65C]">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </span>
                  <a
                    href="tel:+919876543210"
                    className="transition-colors hover:text-[#D6B65C]"
                  >
                    +91 98765 43210
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6B65C]/50 bg-[#263C32] text-[#D6B65C]">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </span>
                  <a
                    href="mailto:hello@aestheticclinic.com"
                    className="transition-colors hover:text-[#D6B65C]"
                  >
                    hello@aestheticclinic.com
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6B65C]/50 bg-[#263C32] text-[#D6B65C]">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                      />
                      <circle cx="12" cy="11" r="3" />
                    </svg>
                  </span>
                  <span>MG Road, New Delhi &ndash; 110001</span>
                </li>

                <li className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6B65C]/50 bg-[#263C32] text-[#D6B65C]">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 7v5l3 3"
                      />
                    </svg>
                  </span>
                  <span>Mon &ndash; Sat: 9 AM &ndash; 7 PM</span>
                </li>
              </ul>
            </div>

            {/* Right Styled Map Preview Card */}
            <div className="lg:col-span-6">
              <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl border border-[#D6B65C]/50 bg-[#F8F5EF] shadow-inner sm:h-52">
                <svg
                  className="absolute inset-0 h-full w-full"
                  viewBox="0 0 500 240"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <rect width="500" height="240" fill="#F8F5EF" />
                  <path
                    d="M0,45 L500,85 M0,160 L500,125 M120,0 L165,240 M340,0 L300,240"
                    stroke="#FFFFFF"
                    strokeWidth="8"
                  />
                  <path
                    d="M40,0 L95,240 M230,0 L250,240 M420,0 L450,240 M0,110 L500,190"
                    stroke="#E8DCD0"
                    strokeWidth="3"
                  />
                  <rect
                    x="65"
                    y="15"
                    width="45"
                    height="25"
                    rx="4"
                    fill="#E8DCD0"
                  />
                  <rect
                    x="365"
                    y="140"
                    width="60"
                    height="35"
                    rx="4"
                    fill="#E8DCD0"
                  />
                  <rect
                    x="180"
                    y="30"
                    width="40"
                    height="28"
                    rx="4"
                    fill="#E8DCD0"
                  />
                </svg>

                {/* Location Pin & Label */}
                <div className="relative z-10 flex items-center gap-3 rounded-xl border border-[#D6B65C] bg-white px-4 py-2.5 shadow-md">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#00583F] text-[#D6B65C] shadow-xs">
                    <svg
                      className="h-4 w-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-cormorant),serif] text-sm font-bold text-[#00583F] sm:text-base">
                      Cosmatites Clinic
                    </p>
                    <p className="text-[11px] font-medium text-[#263C32]">
                      MG Road, New Delhi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}