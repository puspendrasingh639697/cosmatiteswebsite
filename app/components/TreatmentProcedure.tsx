export default function TreatmentProcedure() {
  return (
    <section className="w-full bg-white py-12 sm:py-14 px-0 border-t border-[#efe4dc]">
      <div className="w-full px-0">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center px-3 mb-8 sm:mb-10">
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#a89046] leading-tight">
            Our Aesthetic Treatment Procedure
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm md:text-[15px] text-[#3d312c] leading-[1.7]">
            Dr. Neha&apos;s Clinic is one of the leading aesthetic treatment
            centers in Delhi. We make the process easy for you with just three
            simple steps:
          </p>
        </div>

        {/* 3 Equal Columns with Balanced Aspect Ratio & Zero Side Margin */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 px-0">
          {/* Step 1: Consultation */}
          <div className="flex flex-col items-center">
            <div className="w-full aspect-[16/10] overflow-hidden bg-[#f8f3ef] border border-[#ece5dd]">
              <img
                src="/image/treatment5.jpg"
                alt="Consultation"
                className="w-full h-full object-cover object-[50%_20%] brightness-105 contrast-105 block select-none"
              />
            </div>
            <h3 className="mt-4 mb-1.5 text-center font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-semibold text-[#a89046]">
              Consultation
            </h3>
            <p className="m-0 px-2 text-center text-xs sm:text-[14px] leading-[1.65] text-[#3d312c]">
              Dr Neha will talk with you to understand your goals and make a
              personalized plan.
            </p>
          </div>

          {/* Step 2: Treatment */}
          <div className="flex flex-col items-center">
            <div className="w-full aspect-[16/10] overflow-hidden bg-[#f8f3ef] border border-[#ece5dd]">
              <img
                src="/image/treatment4.jpg"
                alt="Treatment"
                className="w-full h-full object-cover object-[50%_35%] brightness-105 contrast-105 block select-none"
              />
            </div>
            <h3 className="mt-4 mb-1.5 text-center font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-semibold text-[#a89046]">
              Treatment
            </h3>
            <p className="m-0 px-2 text-center text-xs sm:text-[14px] leading-[1.65] text-[#3d312c]">
              Using advanced techniques, we perform the procedure with care.
            </p>
          </div>

          {/* Step 3: Aftercare */}
          <div className="flex flex-col items-center">
            <div className="w-full aspect-[16/10] overflow-hidden bg-[#f8f3ef] border border-[#ece5dd]">
              <img
                src="/image/treatment3.jpg"
                alt="Aftercare"
                className="w-full h-full object-cover object-[50%_20%] brightness-105 contrast-105 block select-none"
              />
            </div>
            <h3 className="mt-4 mb-1.5 text-center font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-semibold text-[#a89046]">
              Aftercare
            </h3>
            <p className="m-0 px-2 text-center text-xs sm:text-[14px] leading-[1.65] text-[#3d312c]">
              We guide you on how to recover quickly and get the best results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}