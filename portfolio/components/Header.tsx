"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference text-[var(--text-color)]">
      <div className="font-display text-2xl font-bold tracking-widest uppercase hoverable">
        <Link href="/">JASGFX</Link>
      </div>

      <nav className="hidden md:flex gap-8 font-sans text-sm tracking-wide uppercase relative">
        <Link href="/about" className="hover:text-[var(--accent)] transition-colors">About</Link>
        
        <div 
          className="relative group"
          onMouseEnter={() => setIsServicesOpen(true)}
          onMouseLeave={() => setIsServicesOpen(false)}
        >
          <Link href="/services" className="hover:text-[var(--accent)] transition-colors">
            Services
          </Link>
          
          {/* Dropdown Menu */}
          <div className={`absolute top-full left-0 mt-2 bg-black border border-white/10 rounded overflow-hidden flex flex-col min-w-[200px] transition-all duration-300 origin-top ${isServicesOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'}`}>
            <Link href="/services/graphic-design" className="px-4 py-3 hover:bg-white/10 transition-colors">Graphic Design</Link>
            <Link href="/services/branding" className="px-4 py-3 hover:bg-white/10 transition-colors">Branding</Link>
            <Link href="/services/film-poster" className="px-4 py-3 hover:bg-white/10 transition-colors">Film Poster Design</Link>
            <Link href="/services/poster" className="px-4 py-3 hover:bg-white/10 transition-colors">Poster Design</Link>
          </div>
        </div>

        <Link href="/contact" className="hover:text-[var(--accent)] transition-colors">Contact Us</Link>
      </nav>
    </header>
  );
}
