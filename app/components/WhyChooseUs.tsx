const whyChooseUsItems = [
  {
    title: "Experienced Physician",
    image: "/image/byused.jpeg",
    alt: "Experienced Aesthetic Physician",
    description:
      "Dr. Neha is a certified Aesthetic physician with years of experience. She is professional and has a deep understanding of treatments techniques to give the best results. Their expertise ensures patient safety and natural-looking outcomes.",
  },
  {
    title: "Modern Clinic",
    image: "/image/byused1.jpeg",
    alt: "Modern Clinic Equipment and Setup",
    description:
      "Dr. Neha's clinic is equipped with advanced and state-of-the-art technology. They are able to provide safe techniques for all kinds of aesthetic procedures. Our equipment and clinic are up-to-date with the latest dermatology standards.",
  },
  {
    title: "Proven Success",
    image: "/image/byused2.jpeg",
    alt: "Proven Patient Care Success",
    description:
      "We have a wide number of satisfied patients with proven success. Dr. Neha holds a record of consistent results. Her careful approach and effective treatments have won the trust of patients across treatments.",
  },
  {
    title: "Complete Care",
    image: "/image/byused3.jpeg",
    alt: "Complete Patient Consultation and Care",
    description:
      "Dr. Neha believes in providing complete care to the patient. Get guidance from the initial consultation to the post-procedure follow-ups. Our team is supportive and dedicated to giving full care at every step.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="w-full scroll-mt-24 border-t border-b border-[#E8DCD0] bg-[#F8F5EF] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading & Subtitle */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00583F]">
            Clinical Standards &bull; Patient Trust
          </p>
          <h2
            id="why-choose-us-heading"
            className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-[32px] font-semibold leading-[1.15] text-[#00583F] sm:text-[38px] lg:text-[42px]"
          >
            Why Choose <span className="text-[#D6B65C]">Us</span>
          </h2>
          <div className="mx-auto mt-2.5 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
          <p className="mt-3.5 font-[family-name:var(--font-jakarta),sans-serif] text-[13px] leading-relaxed text-[#263C32] sm:text-[14px]">
            Choosing a good doctor is necessary when opting for Aesthetic
            treatments. Here are the reasons why Dr. Neha Batra is the best:
          </p>
        </div>

        {/* 4-Column Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {whyChooseUsItems.map((item) => (
            <article
              key={item.title}
              className="flex flex-col overflow-hidden rounded-lg border border-[#E8DCD0] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6B65C] hover:shadow-md"
            >
              {/* Top Image */}
              <div className="h-44 w-full overflow-hidden bg-[#E8DCD0]/40 sm:h-48">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="block h-full w-full select-none object-cover object-top"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5 text-center">
                <h3 className="mb-2.5  text-[18px] font-semibold leading-snug text-[#00583F] sm:text-[24px]">
                  {item.title}
                </h3>
                <p className="font-[family-name:var(--font-jakarta),sans-serif] text-[13px] leading-[1.7] text-[#263C32] sm:text-[13.5px]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}