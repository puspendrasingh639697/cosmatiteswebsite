import Link from "next/link";

const serviceLinks = [
  { label: "Best Botox Treatment in Delhi", href: "/skin-treatment" },
  { label: "Lip Filler Treatments in Delhi", href: "/skin-treatment" },
  { label: "Dermal Fillers Treatment in Delhi", href: "/skin-treatment" },
  { label: "Laser Hair Removal in Delhi", href: "/hair-treatment" },
  { label: "Best Hydrafacial Treatment in Delhi", href: "/skin-treatment" },
  {
    label: "Full Body Laser Hair Removal Cost Delhi",
    href: "/hair-treatment",
  },
];

export default function Footer() {
  return (
    <footer className="w-full">
      {/* Main 3-Column Dark Footer */}
      <div className="w-full bg-[#242424] text-white py-12 sm:py-14 px-4 sm:px-6 lg:px-10 border-t border-[#333333]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 text-center">
          {/* Column 1: ABOUT */}
          <div className="flex flex-col items-center">
            <h2 className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-medium tracking-[0.14em] uppercase text-white">
              ABOUT
            </h2>
            <span
              aria-hidden="true"
              className="mt-2 mb-6 block w-12 h-[1.5px] bg-[#b8923f]"
            />

            <p className="max-w-xs text-xs sm:text-[13.5px] text-[#e5e2dc] leading-[1.8]">
              Dr Neha Batra is a well known Cosmetic and Aesthetic physician
              based in New Delhi, India
            </p>

            <div className="mt-6">
              <Link
                href="/about"
                className="inline-block border border-[#8e7437] px-6 py-2.5 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase text-white hover:bg-[#b8923f] hover:text-[#181818] hover:border-[#b8923f] transition-colors"
              >
                KNOW MORE
              </Link>
            </div>
          </div>

          {/* Column 2: CONTACT US */}
          <div className="flex flex-col items-center">
            <h2 className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-medium tracking-[0.14em] uppercase text-white">
              CONTACT US
            </h2>
            <span
              aria-hidden="true"
              className="mt-2 mb-6 block w-12 h-[1.5px] bg-[#b8923f]"
            />

            <address className="not-italic text-xs sm:text-[13.5px] text-[#e5e2dc] leading-[1.85] space-y-0.5">
              <p>Q-4, Lower Ground Floor,</p>
              <p>Rajouri Garden</p>
              <p>New Delhi-110027</p>
              <p className="pt-1">
                <span className="text-[#a8a29e]">Tel: </span>
                <a
                  href="tel:9810015077"
                  className="text-white hover:text-[#c69d46] transition-colors"
                >
                  9810015077
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@drnehabatra.com"
                  className="text-[#c69d46] hover:underline transition-colors"
                >
                  info@drnehabatra.com
                </a>
              </p>
            </address>
          </div>

          {/* Column 3: Services */}
          <div className="flex flex-col items-center">
            <h2 className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-medium tracking-[0.14em] uppercase text-white">
              Services
            </h2>
            <span
              aria-hidden="true"
              className="mt-2 mb-6 block w-12 h-[1.5px] bg-[#b8923f]"
            />

            <ul className="space-y-2.5 text-xs sm:text-[13.5px] text-[#e5e2dc]">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[#c69d46] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom White Legal & Copyright Bar */}
      <div className="w-full bg-white text-[#181818] py-3.5 px-4 sm:px-6 lg:px-10 border-t border-[#e8e8e8]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs">
          <p className="m-0 text-[#181818]">
            Designed by Spettro Vision Pvt. Ltd © 2026 All Rights Reserved
          </p>

          <nav
            aria-label="Legal links"
            className="flex items-center flex-wrap justify-center gap-1.5 text-[#a89046]"
          >
            <Link href="/privacy-policy" className="hover:underline">
              Privacy Policy
            </Link>
            <span className="text-[#999999]">/</span>
            <Link href="/disclaimer" className="hover:underline">
              Disclaimer
            </Link>
            <span className="text-[#999999]">/</span>
            <Link href="/terms-and-conditions" className="hover:underline">
              Terms and Conditions
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}