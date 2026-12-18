// import Link from "next/link";

// const treatments = [
//   {
//     title: "Facial & Skin Rejuvenation",
//     href: "/skin-treatment",
//     image: "/image/treatment.png",
//     objectPosition: "object-[50%_15%]",
//     description:
//       "Targeted skincare and rejuvenation sessions designed to refresh texture, improve glow, and support healthy skin.",
//   },
//   {
//     title: "Radiance & Glow Therapy",
//     href: "/body-treatment",
//     image: "/image/treatment1.png",
//     objectPosition: "object-[50%_35%]",
//     description:
//       "Gentle aesthetic care focused on hydration, smoothness, and a natural, balanced look.",
//   },
//   {
//     title: "Custom Beauty Treatment",
//     href: "/hair-treatment",
//     image: "/image/treatment2.png",
//     objectPosition: "object-[50%_25%]",
//     description:
//       "Personalized treatment plans tailored to skin needs with clean, comfortable care.",
//   },
// ];

// export default function TreatmentCards() {
//   return (
//     <section className="w-full bg-[#F8F5EF] py-14 px-5 font-[family-name:var(--font-jakarta),sans-serif]">
//       <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
//         {treatments.map((item) => (
//           <Link
//             key={item.title}
//             href={item.href}
//             className="group flex flex-col bg-[#00583F] p-4 border border-[#E8DCD0] hover:border-[#D6B65C] shadow-sm hover:shadow-md transition no-underline"
//           >
//             <div className="w-full h-60 overflow-hidden bg-[#F8F5EF] border border-[#E8DCD0]">
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className={`w-full h-full object-cover ${item.objectPosition} block transition-transform duration-300 group-hover:scale-105`}
//               />
//             </div>

//             <h3 className="mt-5 mb-2.5 text-center  text-[22px] font-semibold text-white group-hover:text-[#D6B65C] transition-colors">
//               {item.title}
//             </h3>

//             <p className="m-0 text-center text-sm leading-relaxed text-white">
//               {item.description}
//             </p>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// }


const treatments = [
  {
    title: "Facial & Skin Rejuvenation",
    href: "/skin-treatment",
    image: "/image/treatment.png",
    objectPosition: "object-[50%_15%]",
    description:
      "Targeted skincare and rejuvenation sessions designed to refresh texture, improve glow, and support healthy skin.",
  },
  {
    title: "Radiance & Glow Therapy",
    href: "/body-treatment",
    image: "/image/treatment1.png",
    objectPosition: "object-[50%_35%]",
    description:
      "Gentle aesthetic care focused on hydration, smoothness, and a natural, balanced look.",
  },
  {
    title: "Custom Beauty Treatment",
    href: "/hair-treatment",
    image: "/image/treatment2.png",
    objectPosition: "object-[50%_25%]",
    description:
      "Personalized treatment plans tailored to skin needs with clean, comfortable care.",
  },
];

export default function TreatmentCards() {
  return (
    <section className="w-full bg-[#F8F5EF] py-14 px-5 font-[family-name:var(--font-jakarta),sans-serif]">
      <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        {treatments.map((item) => (
          <div
            key={item.title}
            className="group flex flex-col bg-[#00583F] p-4 border border-[#E8DCD0] hover:border-[#D6B65C] shadow-sm hover:shadow-md transition"
          >
            <div className="w-full h-60 overflow-hidden bg-[#F8F5EF] border border-[#E8DCD0]">
              <img
                src={item.image}
                alt={item.title}
                className={`w-full h-full object-cover ${item.objectPosition} block transition-transform duration-300 group-hover:scale-105`}
              />
            </div>

            <h3 className="mt-5 mb-2.5 text-center text-[22px] font-semibold text-white group-hover:text-[#D6B65C] transition-colors">
              {item.title}
            </h3>

            <p className="m-0 text-center text-sm leading-relaxed text-white">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}