"use client";

import React from "react";

const DIRECTORS = [
  {
    id: "kavita-sengupta",
    role: "HEAD OF PATIENT CONCIERGE",
    name: "Kavita Sengupta",
    bio: "Oversees VIP zero-overlap scheduling, private elevator arrivals, and bespoke multi-procedure suite coordination across New Delhi and Mumbai.",
    languages: "English, Hindi, Bengali, French",
    extension: "+91 11 4890 7701 (Ext. 101)",
    deskLabel: "VIP Desk • GK & Shanti Niketan",
    image: "/contactus/contactus6.png",
  },
  {
    id: "rohan-deshmukh",
    role: "INTERNATIONAL MEDICAL LIAISON",
    name: "Rohan Deshmukh",
    bio: "Coordinates cross-border HD video consultations, e-Medical visa invitations, airport tarmac transfers, and 5-star recovery residences for global guests.",
    languages: "English, Hindi, Arabic, German",
    extension: "+91 11 4890 7702 (Ext. 108)",
    deskLabel: "Global Fly-In Desk",
    image: "/contactus/contactus7.png",
  },
  {
    id: "nandini-iyer",
    role: "CLINICAL TRIAGE COORDINATOR",
    name: "Nandini Iyer, BSN",
    bio: "Registered aesthetic nurse specialist guiding pre-procedure preparation, VISIA/3D scan readiness, and 24/7 post-procedure healing telemetry.",
    languages: "English, Hindi, Tamil, Kannada",
    extension: "+91 11 4890 7703 (Ext. 114)",
    deskLabel: "Clinical Triage & Post-Op",
    image: "/contactus/contactus9.png",
  },
];

export default function ConciergeDirectorsSection() {
  function handleCallbackRequest(directorName) {
    const nameInput = document.getElementById("form-fullname");
    const notesInput = document.getElementById("form-notes");
    const formEl = document.getElementById("contact-concierge");

    if (notesInput) {
      notesInput.value = `Direct callback requested with ${directorName}.`;
      notesInput.dispatchEvent(new Event("input", { bubbles: true }));
    }

    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (nameInput) {
      setTimeout(() => nameInput.focus(), 350);
    }
  }

  return (
    <section
      id="sec-concierge-directors"
      aria-labelledby="concierge-directors-heading"
      className="w-full border-b border-[#E6DAC4] bg-[#F8F3EA] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Heading & Subtext */}
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A742E]">
            DEDICATED HUMAN CONTINUITY
          </span>
          <h2
            id="concierge-directors-heading"
            className="mt-1 font-serif text-3xl font-bold leading-tight text-[#143628] sm:text-5xl"
          >
            Private Concierge &amp; Patient Relations Directors
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
            From your initial inquiry through post-procedure follow-up, a single
            dedicated coordinator oversees your privacy, scheduling, and clinical
            briefings.
          </p>
        </div>

        {/* 3 Director Cards */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {DIRECTORS.map((director) => (
            <article
              key={director.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E6DAC4] bg-[#FCFBF7] shadow-xl transition hover:shadow-2xl"
            >
              <div>
                {/* Portrait Image */}
                <div className="relative h-72 w-full overflow-hidden bg-[#EAE2D3]">
                  <img
                    src={director.image}
                    alt={`Portrait of ${director.name}`}
                    className="block h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>

                {/* Details */}
                <div className="space-y-2.5 p-6">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#9A742E]">
                    {director.role}
                  </span>

                  <h3 className="font-serif text-2xl font-bold text-[#143628] sm:text-3xl">
                    {director.name}
                  </h3>

                  <p className="text-xs leading-relaxed text-[#4B5563]">
                    {director.bio}
                  </p>

                  <div className="space-y-1 rounded-2xl border border-[#E6DAC4] bg-[#F8F3EA] p-3 text-[11px]">
                    <div>
                      <strong className="text-[#143628]">Languages:</strong>{" "}
                      <span className="text-[#4B5563]">
                        {director.languages}
                      </span>
                    </div>
                    <div>
                      <strong className="text-[#143628]">
                        Direct Extension:
                      </strong>{" "}
                      <span className="text-[#4B5563]">
                        {director.extension}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex items-center justify-between gap-2 border-t border-[#E6DAC4] px-6 pt-3 pb-6">
                <span className="text-[11px] font-bold text-[#143628]">
                  {director.deskLabel}
                </span>

                <button
                  type="button"
                  onClick={() => handleCallbackRequest(director.name)}
                  className="cursor-pointer rounded-full bg-[#143628] px-4 py-2 text-xs font-bold text-[#EBC37A] transition hover:bg-[#1E4B38]"
                >
                  Request Direct Callback &rarr;
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}