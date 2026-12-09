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
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-t border-[#efe4dc]">
      <div className="max-w-7xl mx-auto">
        {/* Heading & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#a89046]">
            Why Choose Us
          </h2>
          <p className="text-xs sm:text-sm text-[#4f3d35] mt-3 leading-relaxed">
            Choosing a good doctor is necessary when opting for Aesthetic treatments.
            Here are the reasons why Dr. Neha Batra is the best:
          </p>
        </div>

        {/* 4-Column Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {whyChooseUsItems.map((item) => (
            <article
              key={item.title}
              className="bg-white rounded-md overflow-hidden border border-[#eee7e0] shadow-xs hover:shadow-md transition-shadow flex flex-col"
            >
              {/* Top Image */}
              <div className="w-full h-44 sm:h-48 overflow-hidden bg-[#f8f3ef]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover object-top block"
                />
              </div>

              {/* Card Body */}
              <div className="p-5 text-center flex-1 flex flex-col">
                <h3 className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-semibold text-[#a89046] mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#3d312c] leading-[1.7]">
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