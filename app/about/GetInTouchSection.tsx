

// import React from "react";
// import Image from "next/image";
// import Link from "next/link";

// export default function GetInTouchSection() {
//   return (
//     <section
//       id="get-in-touch"
//       aria-labelledby="get-in-touch-heading"
//       className="w-full scroll-mt-24 border-t border-[#E8DCD0] bg-[#D6B65C] py-12 sm:py-16 lg:py-20"
//     >
//       <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
//         <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
//           {/* LEFT COLUMN: Clinic Name, Address, Phone & Email */}
//           <div className="space-y-5 lg:col-span-6">
//             <div>
//               <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1F2937]">
//                 Contact Us
//               </p>
//               <h2
//                 id="get-in-touch-heading"
//                 className="mt-1.5 text-3xl font-semibold leading-tight text-[#1F2937] sm:text-4xl"
//               >
//                 La Medix <span className="text-[#00583F]">Clinic</span>
//               </h2>
//               <div className="mt-2.5 h-[2px] w-14 rounded-full bg-[#00583F]" />
//             </div>

//             <div className="space-y-3.5 text-sm text-[#1F2937]">
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#00583F]">
//                   Address
//                 </p>
//                 <p className="mt-0.5 leading-relaxed">
//                   Sunder Vihar, 14/468, opp. Meera Bagh, Block 14, Sunder
//                   Vihar, Paschim Vihar, Delhi, 110087
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#00583F]">
//                   Phone / WhatsApp
//                 </p>
//                 <p className="mt-0.5">
//                   <a
//                     href="https://wa.me/918882664322"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="font-semibold text-[#1F2937] underline-offset-4 hover:text-[#00583F] hover:underline"
//                   >
//                     088826 64322
//                   </a>
//                 </p>
//               </div>

//               <div>
//                 <p className="text-xs font-bold uppercase tracking-wider text-[#00583F]">
//                   Email
//                 </p>
//                 <p className="mt-0.5">
//                   <a
//                     href="mailto:lamedixclinic@gmail.com"
//                     className="font-semibold text-[#1F2937] underline-offset-4 hover:text-[#00583F] hover:underline"
//                   >
//                     lamedixclinic@gmail.com
//                   </a>
//                 </p>
//               </div>
//             </div>

//             <div className="pt-2">
//               <Link
//                 href="/contact-us"
//                 className="inline-flex items-center gap-2 rounded-md border border-[#00583F] bg-[#00583F] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#00583F] sm:text-sm"
//               >
//                 <span>Book Appointment</span>
//                 <span aria-hidden="true">&rarr;</span>
//               </Link>
//             </div>
//           </div>

//           {/* RIGHT COLUMN: Map Image */}
//           <div className="lg:col-span-6">
//             <div className="relative h-[300px] w-full overflow-hidden  border border-[#00583F]/20 bg-white shadow-xs sm:h-[360px] lg:h-[400px]">
//               <Image
//                 src="/image/googlemap.jpg"
//                 alt="La Medix Clinic location map"
//                 fill
//                 sizes="(max-width: 1024px) 100vw, 50vw"
//                 className="object-cover object-center"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function GetInTouchSection() {
  return (
    <section
      id="get-in-touch"
      aria-labelledby="get-in-touch-heading"
      className="w-full scroll-mt-24 overflow-x-hidden border-t border-[#E8DCD0] bg-[#D6B65C] py-10 sm:py-14 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Clinic Name, Address, Phone & Email */}
          <div className="space-y-5 lg:col-span-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1F2937] sm:text-xs">
                Contact Us
              </p>
              <h2
                id="get-in-touch-heading"
                className="mt-1.5 text-2xl font-semibold leading-tight text-[#1F2937] sm:text-3xl lg:text-4xl"
              >
                La Medix <span className="text-[#00583F]">Clinic</span>
              </h2>
              <div className="mt-2.5 h-[2px] w-14 rounded-full bg-[#00583F]" />
            </div>

            <div className="space-y-3.5 text-[13px] text-[#1F2937] sm:text-sm">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#00583F] sm:text-xs">
                  Address
                </p>
                <p className="mt-0.5 leading-relaxed break-words">
                  Sunder Vihar, 14/468, opp. Meera Bagh, Block 14, Sunder
                  Vihar, Paschim Vihar, Delhi, 110087
                </p>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#00583F] sm:text-xs">
                  Phone / WhatsApp
                </p>
                <p className="mt-0.5">
                  <a
                    href="https://wa.me/918882664322"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1F2937] underline-offset-4 hover:text-[#00583F] hover:underline"
                  >
                    088826 64322
                  </a>
                </p>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#00583F] sm:text-xs">
                  Email
                </p>
                <p className="mt-0.5">
                  <a
                    href="mailto:lamedixclinic@gmail.com"
                    className="font-semibold text-[#1F2937] underline-offset-4 hover:text-[#00583F] hover:underline break-all"
                  >
                    lamedixclinic@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#00583F] bg-[#00583F] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#00583F] sm:w-auto sm:text-sm"
              >
                <span>Book Appointment</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Map Image */}
          <div className="lg:col-span-6">
            <div className="relative h-[240px] w-full overflow-hidden border border-[#00583F]/20 bg-white shadow-xs sm:h-[340px] lg:h-[400px]">
              <Image
                src="/image/googlemap.jpg"
                alt="La Medix Clinic location map"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}