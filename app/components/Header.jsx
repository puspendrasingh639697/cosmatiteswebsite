// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";

// const ALL_SERVICES = [
 
  
//   { label: "Skin Care", href: "/skin-care" },
//   { label: "Expert Consultation", href: "/expert-consultation" },
//     { label: "Acne-scar-treatment", href: "/acne-scar-treatment" },
//     { label: "Lip-enhancement-treatment", href: "/lip-enhancement-treatment" },
//     { label: "Lip-pigmentation-laser-treatment", href: "/lip-pigmentation-laser-treatment" },
//     { label: "Chin-filler-treatment", href: "/chin-filler-treatment" },
//     { label: "Hifu-treatment", href: "/hifu-treatment" },
//      { label: "Facelift-surgery", href: "/facelift-surgery" },
//      { label: "Prp-hair-treatment", href: "/prp-hair-treatment" },
//      { label: "Tox-treatment-for-face", href: "/tox-treatment-for-face" },
//      { label: "Gfc-treatment", href: "/gfc-treatment" },
//       { label: "Thread-lift-treatment", href: "/thread-lift-treatment" },
//        { label: "Chemical-peel-treatment", href: "/chemical-peel-treatment" },
//         { label: "Lip-augmentation-and-reduction", href: "/lip-augmentation-and-reduction" },
//          { label: "Facial-injury-treatment", href: "facial-injury-treatment" },
//          { label: "Hydrafacial", href: "/hydrafacial" },
//          { label: "Laser-hair-reduction", href: "/laser-hair-reduction" },
//           { label: "Plastic-and-cosmetic-surgery", href: "/plastic-and-cosmetic-surgery" },
//            { label: "Prp-therapy-for-face", href: "/prp-therapy-for-face" },
//            { label: "Rhinoplasty", href: "/rhinoplasty" },
//             { label: "Scar-revision", href: "/scar-revision" },
//              { label: "Iv-infusion-therapy", href: "iv-infusion-therapy" },
 
// ];

// const NAV_LINKS = [
//   { label: "Home", href: "/" },
//   { label: "About Us", href: "/about" },
//   { label: "Hair Transplant", href: "/hair-transplant" },
//   { label: "Dimple Creation", href: "/dimple-creation" },
  
//   { label: "Contact Us", href: "/contact-us" },
// ];

// export default function Header() {
//   const pathname = usePathname();
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);
//   const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

//   return (
//     <header
//       id="sec-header"
//       data-section-name="Header Navigation"
//       className="sticky top-0 z-50 relative border-b border-[#EBC37A]/20 bg-[#143628] text-white shadow-md"
//     >
//       <div className="mx-auto flex max-w-8xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
//        {/* Brand Logo */}
// {/* Brand Logo */}
// <Link href="/" className="flex shrink-0 items-center">
//   <img
//     src="/icons/logo1.jpg"
//     alt="Dr. Ritesh Aesthetics Logo"
//     className="h-11 w-auto max-w-[190px]  object-contain sm:h-12"
//   />
// </Link>

//         {/* Desktop Navigation Links */}
//         <nav
//           aria-label="Main Navigation"
//           className="hidden items-center gap-5 text-xs font-medium text-white/90 xl:flex xl:gap-6 xl:text-sm"
//         >
//           {NAV_LINKS.slice(0, 3).map((item) => {
//             const isActive = pathname === item.href;
//             return (
//               <Link
//                 key={item.label}
//                 href={item.href}
//                 className={`whitespace-nowrap transition ${
//                   isActive
//                     ? "font-semibold text-[#EBC37A]"
//                     : "hover:text-[#EBC37A]"
//                 }`}
//               >
//                 {item.label}
//               </Link>
//             );
//           })}

//           {/* our treatment  Dropdown */}
//           <div
//             className="relative"
//             onMouseEnter={() => setServicesOpen(true)}
//             onMouseLeave={() => setServicesOpen(false)}
//           >
//             <button
//               type="button"
//               onClick={() => setServicesOpen((prev) => !prev)}
//               aria-expanded={servicesOpen}
//               className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap py-1 text-white/90 transition hover:text-[#EBC37A]"
//             >
//               <span>our treatment </span>
//               <svg
//                 className={`h-3.5 w-3.5 transition-transform ${
//                   servicesOpen ? "rotate-180 text-[#EBC37A]" : ""
//                 }`}
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth={2.2}
//                 viewBox="0 0 24 24"
//                 aria-hidden="true"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M19 9l-7 7-7-7"
//                 />
//               </svg>
//             </button>

//             {servicesOpen && (
//               <div className="absolute left-0 top-full z-50 mt-1 w-60 rounded-xl border border-[#EBC37A]/30 bg-[#102c20] p-2 shadow-xl">
//                 {ALL_SERVICES.map((service) => (
//                   <Link
//                     key={service.label}
//                     href={service.href}
//                     onClick={() => setServicesOpen(false)}
//                     className="block rounded-lg px-3 py-2 text-xs font-medium text-white/90 transition hover:bg-white/10 hover:text-[#EBC37A]"
//                   >
//                     {service.label}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>

//           {NAV_LINKS.slice(3).map((item) => {
//             const isActive = pathname === item.href;
//             return (
//               <Link
//                 key={item.label}
//                 href={item.href}
//                 className={`whitespace-nowrap transition ${
//                   isActive
//                     ? "font-semibold text-[#EBC37A]"
//                     : "hover:text-[#EBC37A]"
//                 }`}
//               >
//                 {item.label}
//               </Link>
//             );
//           })}
//         </nav>

//         {/* Right Actions: Appointment, Login & Mobile Toggle */}
//         <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
//           <Link
//             href="/appointment"
//             className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md bg-[#EBC37A] px-3.5 py-2 text-xs font-bold text-[#143628] shadow-sm transition hover:bg-[#dfb362] sm:px-4 sm:py-2.5 sm:text-sm"
//           >
//             <span>Appointment</span>
            
//           </Link>

          

//           <button
//             type="button"
//             onClick={() => setMobileOpen((prev) => !prev)}
//             aria-label="Toggle Menu"
//             aria-expanded={mobileOpen}
//             className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/20 p-2 text-white hover:bg-white/10 xl:hidden"
//           >
//             {mobileOpen ? (
//               <svg
//                 className="h-5 w-5"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth={2}
//                 viewBox="0 0 24 24"
//                 aria-hidden="true"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             ) : (
//               <svg
//                 className="h-5 w-5"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth={2}
//                 viewBox="0 0 24 24"
//                 aria-hidden="true"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M4 6h16M4 12h16M4 18h16"
//                 />
//               </svg>
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Mobile & Tablet Dropdown Menu */}
//       {mobileOpen && (
//         <div className="max-h-[80vh] overflow-y-auto border-t border-[#EBC37A]/20 bg-[#143628] px-4 pt-3 pb-5 xl:hidden">
//           <nav className="flex flex-col space-y-1.5 text-sm font-medium text-white/90">
//             {NAV_LINKS.slice(0, 3).map((item) => {
//               const isActive = pathname === item.href;
//               return (
//                 <Link
//                   key={item.label}
//                   href={item.href}
//                   onClick={() => setMobileOpen(false)}
//                   className={`rounded-lg px-3 py-2 transition ${
//                     isActive
//                       ? "bg-white/10 font-semibold text-[#EBC37A]"
//                       : "hover:bg-white/5 hover:text-[#EBC37A]"
//                   }`}
//                 >
//                   {item.label}
//                 </Link>
//               );
//             })}

//             {/* Mobile Accordion for our treatment  */}
//             <div className="rounded-lg border border-white/10 bg-[#0e271c]/60">
//               <button
//                 type="button"
//                 onClick={() => setMobileServicesOpen((prev) => !prev)}
//                 aria-expanded={mobileServicesOpen}
//                 className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-semibold text-[#EBC37A]"
//               >
//                 <span>our treatment  ({ALL_SERVICES.length})</span>
//                 <span aria-hidden="true">{mobileServicesOpen ? "−" : "+"}</span>
//               </button>

//               {mobileServicesOpen && (
//                 <div className="flex flex-col space-y-1 border-t border-white/10 px-2 py-2">
//                   {ALL_SERVICES.map((service) => (
//                     <Link
//                       key={service.label}
//                       href={service.href}
//                       onClick={() => setMobileOpen(false)}
//                       className="rounded-md px-3 py-1.5 text-xs text-white/85 transition hover:bg-white/10 hover:text-[#EBC37A]"
//                     >
//                       {service.label}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {NAV_LINKS.slice(3).map((item) => {
//               const isActive = pathname === item.href;
//               return (
//                 <Link
//                   key={item.label}
//                   href={item.href}
//                   onClick={() => setMobileOpen(false)}
//                   className={`rounded-lg px-3 py-2 transition ${
//                     isActive
//                       ? "bg-white/10 font-semibold text-[#EBC37A]"
//                       : "hover:bg-white/5 hover:text-[#EBC37A]"
//                   }`}
//                 >
//                   {item.label}
//                 </Link>
//               );
//             })}

//             <div className="flex items-center gap-2.5 pt-2">
//               <Link
//                 href="/appointment"
//                 onClick={() => setMobileOpen(false)}
//                 className="flex-1 rounded-full bg-[#EBC37A] px-4 py-2.5 text-center text-xs font-bold text-[#143628]"
//               >
//                 Appointment &rarr;
//               </Link>
//               <Link
//                 href="/login"
//                 onClick={() => setMobileOpen(false)}
//                 className="rounded-full border border-[#EBC37A]/50 px-4 py-2.5 text-center text-xs font-semibold text-white"
//               >
//                 Login
//               </Link>
//             </div>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }


"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ALL_SERVICES = [
  { label: "Skin Care", href: "/skin-care" },
  { label: "Expert Consultation", href: "/expert-consultation" },
  { label: "Acne-scar-treatment", href: "/acne-scar-treatment" },
  { label: "Lip-enhancement-treatment", href: "/lip-enhancement-treatment" },
  { label: "Lip-pigmentation-laser-treatment", href: "/lip-pigmentation-laser-treatment" },
  { label: "Chin-filler-treatment", href: "/chin-filler-treatment" },
  { label: "Hifu-treatment", href: "/hifu-treatment" },
  { label: "Facelift-surgery", href: "/facelift-surgery" },
  { label: "Prp-hair-treatment", href: "/prp-hair-treatment" },
  { label: "Tox-treatment-for-face", href: "/tox-treatment-for-face" },
  { label: "Gfc-treatment", href: "/gfc-treatment" },
  { label: "Thread-lift-treatment", href: "/thread-lift-treatment" },
  { label: "Chemical-peel-treatment", href: "/chemical-peel-treatment" },
  { label: "Lip-augmentation-and-reduction", href: "/lip-augmentation-and-reduction" },
  { label: "Facial-injury-treatment", href: "/facial-injury-treatment" },
  { label: "Hydrafacial", href: "/hydrafacial" },
  { label: "Laser-hair-reduction", href: "/laser-hair-reduction" },
  { label: "Plastic-and-cosmetic-surgery", href: "/plastic-and-cosmetic-surgery" },
  { label: "Prp-therapy-for-face", href: "/prp-therapy-for-face" },
  { label: "Rhinoplasty", href: "/rhinoplasty" },
  { label: "Scar-revision", href: "/scar-revision" },
  { label: "Iv-infusion-therapy", href: "/iv-infusion-therapy" },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Hair Transplant", href: "/hair-transplant" },
  { label: "Dimple Creation", href: "/dimple-creation" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <header
      id="sec-header"
      data-section-name="Header Navigation"
      className="sticky top-0 z-50 border-b border-[#EBC37A]/20 bg-[#143628] text-white shadow-md"
    >
      <div className="mx-auto flex max-w-8xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <img
            src="/icons/logo1.jpg"
            alt="La Medix Clinic Logo"
            className="h-11 w-auto max-w-[190px] object-contain sm:h-12"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden items-center gap-5 text-xs font-medium text-white/90 xl:flex xl:gap-6 xl:text-sm"
        >
          {NAV_LINKS.slice(0, 3).map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`whitespace-nowrap transition ${
                  isActive
                    ? "font-semibold text-[#EBC37A]"
                    : "hover:text-[#EBC37A]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* our treatment Dropdown (Hover + Multi-column) */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap py-1 text-white/90 transition hover:text-[#EBC37A]"
            >
              <span>our treatment</span>
              <svg
                className={`h-3.5 w-3.5 transition-transform ${
                  servicesOpen ? "rotate-180 text-[#EBC37A]" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full z-50 mt-1 w-[560px] rounded-xl border border-[#EBC37A]/30 bg-[#102c20] p-3 shadow-xl">
                <div className="grid grid-cols-2 gap-1">
                  {ALL_SERVICES.map((service) => (
                    <Link
                      key={service.label}
                      href={service.href}
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-lg px-3 py-2 text-xs font-medium text-white/90 transition hover:bg-white/10 hover:text-[#EBC37A]"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.slice(3).map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`whitespace-nowrap transition ${
                  isActive
                    ? "font-semibold text-[#EBC37A]"
                    : "hover:text-[#EBC37A]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <Link
            href="/appointment"
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md bg-[#EBC37A] px-3.5 py-2 text-xs font-bold text-[#143628] shadow-sm transition hover:bg-[#dfb362] sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <span>Appointment</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/20 p-2 text-white hover:bg-white/10 xl:hidden"
          >
            {mobileOpen ? (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-[#EBC37A]/20 bg-[#143628] px-4 pt-3 pb-5 xl:hidden">
          <nav className="flex flex-col space-y-1.5 text-sm font-medium text-white/90">
            {NAV_LINKS.slice(0, 3).map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 transition ${
                    isActive
                      ? "bg-white/10 font-semibold text-[#EBC37A]"
                      : "hover:bg-white/5 hover:text-[#EBC37A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Mobile Accordion */}
            <div className="rounded-lg border border-white/10 bg-[#0e271c]/60">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-semibold text-[#EBC37A]"
              >
                <span>our treatment ({ALL_SERVICES.length})</span>
                <span aria-hidden="true">{mobileServicesOpen ? "−" : "+"}</span>
              </button>

              {mobileServicesOpen && (
                <div className="flex flex-col space-y-1 border-t border-white/10 px-2 py-2">
                  {ALL_SERVICES.map((service) => (
                    <Link
                      key={service.label}
                      href={service.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-md px-3 py-1.5 text-xs text-white/85 transition hover:bg-white/10 hover:text-[#EBC37A]"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {NAV_LINKS.slice(3).map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 transition ${
                    isActive
                      ? "bg-white/10 font-semibold text-[#EBC37A]"
                      : "hover:bg-white/5 hover:text-[#EBC37A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="flex items-center gap-2.5 pt-2">
              <Link
                href="/appointment"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-[#EBC37A] px-4 py-2.5 text-center text-xs font-bold text-[#143628]"
              >
                Appointment &rarr;
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-[#EBC37A]/50 px-4 py-2.5 text-center text-xs font-semibold text-white"
              >
                Login
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}