

const procedureSteps = [
  {
    step: "01",
    title: "Consultation",
    image: "/image/treatment5.jpg",
    alt: "Consultation",
    objectClass: "object-[50%_20%]",
    description:
      "Dr Neha will talk with you to understand your goals and make a personalized plan.",
  },
  {
    step: "02",
    title: "Treatment",
    image: "/image/treatment4.jpg",
    alt: "Treatment",
    objectClass: "object-[50%_35%]",
    description:
      "Using advanced techniques, we perform the procedure with care.",
  },
  {
    step: "03",
    title: "Aftercare",
    image: "/image/treatment3.jpg",
    alt: "Aftercare",
    objectClass: "object-[50%_20%]",
    description:
      "We guide you on how to recover quickly and get the best results.",
  },
];

export default function TreatmentProcedure() {
  return (
    <section
      id="treatment-procedure"
      aria-labelledby="treatment-procedure-heading"
      className="w-full scroll-mt-24  bg-[#F8F5EF] px-5 pt-12 pb-12 sm:px-8 sm:pt-14 sm:pb-14 lg:px-12 lg:pt-16 lg:pb-16 font-[family-name:var(--font-jakarta),sans-serif]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
         
          <h2
            id="treatment-procedure-heading"
            className="mt-1.5 font-[family-name:var(--font-cormorant),serif] text-[30px] font-semibold leading-[1.15] text-[#00583F] sm:text-[36px] lg:text-[40px]"
          >
            Our Aesthetic Treatment{" "}
            <span className="text-[#D6B65C]">Procedure</span>
          </h2>
          <div className="mx-auto mt-2.5 h-[2px] w-16 rounded-full bg-[#D6B65C]" />
          <p className="mt-3 text-[13px] leading-[1.65] text-[#263C32] sm:text-[14px]">
            Dr. Neha&apos;s Clinic is one of the leading aesthetic treatment
            centers in Delhi. We make the process easy for you with just three
            simple steps:
          </p>
        </div>

        {/* 3 Equal Compact Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {procedureSteps.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center rounded-lg border border-[#E8DCD0] bg-white p-3.5 sm:p-4 shadow-xs transition-all duration-200 hover:border-[#D6B65C] hover:shadow-md"
            >
              <div className="h-[185px] w-full overflow-hidden rounded-md border border-[#E8DCD0] bg-[#F8F5EF] sm:h-[200px] lg:h-[210px]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className={`block h-full w-full select-none object-cover ${item.objectClass} brightness-105 contrast-105`}
                />
              </div>

              

              <h3 className="mt-0.5 mb-1.5 text-center font-[family-name:var(--font-cormorant),serif] text-[20px] font-semibold leading-snug text-[#00583F] sm:text-[22px]">
                {item.title}
              </h3>

              <p className="m-0 px-1 text-center text-[12.5px] leading-[1.6] text-[#263C32] sm:text-[13px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}