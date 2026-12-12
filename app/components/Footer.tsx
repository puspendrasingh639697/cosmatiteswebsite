import React from 'react'

function Footer() {
  return (
    <footer
      id="sec-footer"
      data-section-name="Footer Section"
      className="relative overflow-hidden bg-[#143628] pt-12 pb-8 text-white"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center gap-3">
              <svg
                className="h-9 w-9 text-[#EBC37A]"
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M24 8C20 15 19 22 24 30C29 22 28 15 24 8Z" />
                <path d="M24 30C17 26 12 20 12 13C18 15 22 20 24 30Z" />
                <path d="M24 30C31 26 36 20 36 13C30 15 26 20 24 30Z" />
                <path d="M24 32C15 31 8 27 6 21C13 21 19 24 24 32Z" />
                <path d="M24 32C33 31 40 27 42 21C35 21 29 24 24 32Z" />
                <path d="M10 36C18 39 30 39 38 36" strokeLinecap="round" />
              </svg>
              <div className="leading-tight">
                <span className="block font-serif text-lg font-semibold tracking-wider text-white">
                  COSMATITES
                </span>
                <span className="block font-serif text-sm tracking-[0.22em] text-[#EBC37A]">
                  CLINIC
                </span>
              </div>
            </div>
            <p className="text-xs text-white/75">Confidence. Care. Beauty.</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5 lg:col-span-2">
            <h4 className="font-sans text-sm font-bold text-white">
              Quick Links
            </h4>
            <ul className="space-y-1.5 text-xs text-white/80">
              <li>
                <a href="#sec-hero" className="transition hover:text-[#EBC37A]">
                  Home
                </a>
              </li>
              <li>
                <a href="#sec-hero" className="transition hover:text-[#EBC37A]">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#sec-specialities"
                  className="transition hover:text-[#EBC37A]"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#sec-testimonials"
                  className="transition hover:text-[#EBC37A]"
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="space-y-2.5 lg:col-span-3">
            <h4 className="font-sans text-sm font-bold text-white">
              Our Services
            </h4>
            <ul className="space-y-1.5 text-xs text-white/80">
              <li>
                <a
                  href="#sec-specialities"
                  className="transition hover:text-[#EBC37A]"
                >
                  Hair Transplant
                </a>
              </li>
              <li>
                <a
                  href="#sec-specialities"
                  className="transition hover:text-[#EBC37A]"
                >
                  Dimple Creation
                </a>
              </li>
              <li>
                <a
                  href="#sec-specialities"
                  className="transition hover:text-[#EBC37A]"
                >
                  Skin Care
                </a>
              </li>
              <li>
                <a
                  href="#sec-specialities"
                  className="transition hover:text-[#EBC37A]"
                >
                  Expert Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="space-y-3 lg:col-span-2">
            <h4 className="font-sans text-sm font-bold text-white">
              Follow Us
            </h4>
            <div className="flex items-center gap-2.5">
              <a
                href="#sec-footer"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBC37A] text-xs font-bold text-[#143628] transition hover:bg-[#dfb362]"
              >
                f
              </a>
              <a
                href="#sec-footer"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBC37A] text-xs font-bold text-[#143628] transition hover:bg-[#dfb362]"
              >
                in
              </a>
              <a
                href="#sec-footer"
                aria-label="YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBC37A] text-xs font-bold text-[#143628] transition hover:bg-[#dfb362]"
              >
                ▶
              </a>
              <a
                href="#sec-footer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBC37A] text-xs font-bold text-[#143628] transition hover:bg-[#dfb362]"
              >
                li
              </a>
            </div>
          </div>
        </div>

        <p className="pt-6 text-center text-xs text-white/75">
          © 2026 Cosmatites Clinic. All rights reserved.
        </p>
      </div>

      {/* Bottom Gold Ribbon Wave Accent */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 h-10 w-full text-[#EBC37A]/80"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,20 Q180,60 360,60 L0,60 Z" fill="currentColor" />
        <path d="M1440,20 Q1260,60 1080,60 L1440,60 Z" fill="currentColor" />
      </svg>
    </footer>
  )
}

export default Footer