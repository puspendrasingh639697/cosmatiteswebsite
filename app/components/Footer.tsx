import Link from "next/link";

const socialLinks = [
  {
    name: "Facebook",
    href: "#sec-footer",
    icon: "/icons/facebook.png",
    external: false,
  },
  {
    name: "Instagram",
    href: "#sec-footer",
    icon: "/icons/instagram.png",
    external: false,
  },
  {
    name: "LinkedIn",
    href: "#sec-footer",
    icon: "/icons/linkedin.png",
    external: false,
  },
  {
    name: "Twitter",
    href: "#sec-footer",
    icon: "/icons/twitter.png",
    external: false,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/918862903624",
    icon: "/icons/whatsapp.png",
    external: true,
  },
];

function Footer() {
  return (
    <footer
      id="sec-footer"
      data-section-name="Footer Section"
      className="w-full bg-[#00583F] pt-12 pb-8 text-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-3 lg:col-span-5">
            <Link href="/" className="inline-block">
              <img
                src="/icons/logo.jpg"
                alt="La Medix Logo"
                className="h-14 w-auto rounded-md border border-[#D6B65C] bg-white object-contain"
              />
            </Link>

            <p className="max-w-sm text-xs leading-relaxed text-white/85">
             Address: Sunder Vihar, 14/468, opp. Meera Bagh, Block 14, Sunder Vihar, Paschim Vihar, Delhi, 110087
            </p>
            <p className="text-xs font-medium text-[#D6B65C]">
              088826 64322
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5 lg:col-span-2">
            <h4 className="text-sm font-bold text-white">Quick Links</h4>
            <ul className="space-y-1.5 text-xs text-white/80">
              <li>
                <Link href="/" className="transition hover:text-[#D6B65C]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="transition hover:text-[#D6B65C]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/skin-treatment"
                  className="transition hover:text-[#D6B65C]"
                >
                  Skin Care
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="transition hover:text-[#D6B65C]"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="space-y-2.5 lg:col-span-3">
            <h4 className="text-sm font-bold text-white">Our Services</h4>
            <ul className="space-y-1.5 text-xs text-white/80">
              <li>
                <Link
                  href="/hair-treatment"
                  className="transition hover:text-[#D6B65C]"
                >
                  Hair Transplant
                </Link>
              </li>
              <li>
                <Link
                  href="/dimple-creation"
                  className="transition hover:text-[#D6B65C]"
                >
                  Dimple Creation
                </Link>
              </li>
              <li>
                <Link
                  href="/skin-treatment"
                  className="transition hover:text-[#D6B65C]"
                >
                  Aesthetic Treatments
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/918862903624"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#D6B65C]"
                >
                  Book Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="space-y-3 lg:col-span-2">
            <h4 className="text-sm font-bold text-white">Follow Us</h4>
            <div className="flex flex-wrap items-center gap-2.5">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-label={item.name}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6B65C]/60 bg-white p-1.5 transition hover:scale-105 hover:border-[#D6B65C]"
                >
                  <img
                    src={item.icon}
                    alt={item.name}
                    className="h-full w-full object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="pt-6 text-center text-xs text-white/80">
          © 2026 La Medix — A Family &amp; Aesthetic Clinic. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;