"use client";
import Link from "next/link";
import { Mail } from "lucide-react"; 

export default function Footer() {
  return (
    <footer className="relative bg-black text-[var(--text-color)] pt-24 pb-12 overflow-hidden border-t border-[var(--secondary)]">
      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Section 1: Quick Links */}
        <div>
          <h3 className="font-display text-xl mb-6 text-[var(--accent)]">Quick Links</h3>
          <ul className="space-y-4 font-sans text-sm uppercase tracking-wider">
            <li><Link href="/" className="hover:text-[var(--accent)] transition-colors">Home</Link></li>
            <li><Link href="/services" className="hover:text-[var(--accent)] transition-colors">Works</Link></li>
            <li><Link href="/about" className="hover:text-[var(--accent)] transition-colors">About</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--accent)] transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Section 2: Follow Us */}
        <div>
          <h3 className="font-display text-xl mb-6 text-[var(--accent)]">Follow Us</h3>
          <div className="flex gap-4 font-bold font-sans text-xs">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[var(--primary)] hover:border-[var(--primary)] transition-all">
              IG
            </a>
            <a href="https://behance.net" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[var(--primary)] hover:border-[var(--primary)] transition-all">
              BE
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[var(--primary)] hover:border-[var(--primary)] transition-all">
              IN
            </a>
          </div>
        </div>

        {/* Section 3: Contact Us */}
        <div>
          <h3 className="font-display text-xl mb-6 text-[var(--accent)]">Contact Us</h3>
          <div className="flex gap-4 font-bold font-sans text-xs">
            <a href="mailto:contact@jasgfx.com" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[var(--primary)] hover:border-[var(--primary)] transition-all">
              <Mail className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[var(--primary)] hover:border-[var(--primary)] transition-all">
              IG
            </a>
          </div>
        </div>

        {/* Section 4: Newsletter / Ideas */}
        <div>
          <h3 className="font-display text-xl mb-6 text-[var(--accent)]">Drop your idea here</h3>
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="What's your idea?" 
              className="bg-transparent border-b border-white/20 py-2 outline-none focus:border-[var(--accent)] transition-colors font-sans text-sm"
            />
            <button type="submit" className="self-start text-sm uppercase tracking-widest font-bold bg-[var(--accent)] text-black px-6 py-2 rounded-full hover:scale-105 transition-transform">
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Section 5: Background Graphic */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0 overflow-hidden">
        <h1 className="font-display text-[25vw] text-white/[0.03] font-bold leading-none select-none translate-y-20">
          JASGFX
        </h1>
      </div>
    </footer>
  );
}
