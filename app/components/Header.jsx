import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 shadow-md">
     
      {/* 2. Main Navigation Bar */}
      <div className="bg-[#f2a68d] px-4 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo using Cormorant Garamond */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-[family-name:var(--font-cormorant)] text-3xl font-semibold tracking-[0.16em] text-[#563d33]">
              Puspendra
            </span>
            <span className="text-[8px] font-bold tracking-[0.18em] text-[#563d33] mt-1">
              SKIN, HAIR & LASER CLINIC
            </span>
          </Link>

          {/* Menu Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold tracking-wider text-[#3d2b24] uppercase">
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link>
            <Link href="/skin-treatment" className="hover:text-white transition-colors">Skin Treatment</Link>
            <Link href="/body-treatment" className="hover:text-white transition-colors">Body Treatment</Link>
            <Link href="/hair-treatment" className="hover:text-white transition-colors">Hair Treatment</Link>
            <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link>
          </nav>

          {/* Right Side: Search, Cart, Appointment & Login */}
          <div className="flex items-center gap-3">
           
         

            <Link
              href="/appointment"
              className="bg-[#563d33] text-white px-4 py-2 rounded text-xs font-semibold flex items-center gap-2 hover:bg-[#3e2b24] transition-colors shadow-sm"
            >
              
              <span>Appointment</span>
            </Link>

            <button className="border border-[#563d33] text-[#563d33] hover:bg-[#563d33] hover:text-white px-4 py-1.5 rounded text-xs font-semibold transition-colors hidden sm:block">
              Login
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}