import RevealText from "./RevealText";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import React from "react";

interface ServicePageProps {
  title: string;
  description: string;
  listItems: string[];
  children?: React.ReactNode;
}

export default function ServicePageTemplate({ title, description, listItems, children }: ServicePageProps) {
  return (
    <div className="min-h-screen pt-32 px-6 max-w-7xl mx-auto flex flex-col gap-24 pb-32">
      <div className="flex flex-col items-center text-center">
        <RevealText 
          text={title} 
          type="word" 
          className="font-display text-5xl md:text-7xl font-bold text-[var(--accent)] justify-center uppercase mb-8" 
        />
        <div className="max-w-3xl">
          <RevealText 
            text={description}
            type="letter"
            className="font-sans text-xl md:text-2xl text-[var(--text-color)] font-light leading-relaxed justify-center"
            delay={0.5}
          />
        </div>
      </div>

      <div className="bg-[var(--secondary)] p-12 rounded-3xl max-w-4xl mx-auto w-full">
        <h3 className="font-display text-3xl font-bold text-[var(--primary)] mb-6">Includes:</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-lg text-white">
          {listItems.map((item, i) => (
            <li key={i} className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {children}

      <div className="flex justify-center mt-12">
        <Link 
          href="/contact"
          className="hoverable group relative inline-flex items-center justify-center px-10 py-5 bg-[var(--accent)] text-[var(--background)] font-sans font-bold text-xl rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(212,168,79,0.5)] cursor-none"
        >
          <span className="relative z-10 flex items-center gap-2">
            Slide into our Inbox <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-0" />
        </Link>
      </div>
    </div>
  );
}
