"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import { ArrowRight } from "lucide-react";
import LogoLoader from "./LogoLoader";
import { urlFor } from "../sanity/client";

interface Poster {
  _id: string;
  name: string;
  category: string;
  image: any;
}

export default function HomeClient({ posters }: { posters: Poster[] }) {
  const horizontalSectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const zoomSectionRef = useRef<HTMLDivElement>(null);
  const zoomTextRef = useRef<HTMLHeadingElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Fallback posters if database is empty
  const displayPosters = posters.length > 0 ? posters : [
    { _id: '1', name: "Whispers of the Vines", category: "Film Poster Design", image: null, fallbackUrl: "/poster1.jpg" },
    { _id: '2', name: "Aureum Studio", category: "Branding Identity", image: null, fallbackUrl: "/poster2.jpg" },
    { _id: '3', name: "Neon Nights", category: "Motion Graphics", image: null, fallbackUrl: "/poster1.jpg" },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0, 0);

    if (!isLoaded) {
      lenis.stop();
    } else {
      lenis.start();
    }

    const ctx = gsap.context(() => {
      if (horizontalSectionRef.current && scrollContainerRef.current) {
        const pinWrap = scrollContainerRef.current;
        const pinWrapWidth = pinWrap.scrollWidth - window.innerWidth;
        
        gsap.to(pinWrap, {
          x: -pinWrapWidth,
          ease: "none",
          scrollTrigger: {
            trigger: horizontalSectionRef.current,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => `+=${pinWrapWidth}`,
          },
        });
      }

      if (zoomSectionRef.current && zoomTextRef.current) {
        gsap.to(zoomTextRef.current, {
          scale: 50,
          opacity: 0,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: zoomSectionRef.current,
            start: "top top",
            end: "+=100%",
            scrub: 1,
            pin: true,
          },
        });
      }
    });

    return () => {
      ctx.revert();
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, [isLoaded, displayPosters]);

  return (
    <div className="relative bg-[var(--background)] text-[var(--text-color)] overflow-hidden">
      {!isLoaded && <LogoLoader onComplete={() => setIsLoaded(true)} />}

      {/* Intro Space */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-4 pt-20">
        <h2 
          className="font-display text-5xl md:text-7xl font-bold text-[var(--text-color)] mb-4 hoverable"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          Elevating Brands.
        </h2>
        <p className="font-sans text-xl md:text-2xl text-[var(--accent)] max-w-2xl">
          A collection of motion, branding, and poster designs.
        </p>
      </section>

      {/* Horizontal Scroll Posters Section */}
      <section ref={horizontalSectionRef} className="h-screen w-full relative overflow-hidden bg-[#0a0808]">
        <div 
          ref={scrollContainerRef} 
          className="flex h-full items-center space-x-12 px-[10vw]"
          style={{ width: `${displayPosters.length * 100}vw` }}
        >
          {displayPosters.map((poster: any) => {
            const imageUrl = poster.image ? urlFor(poster.image).url() : poster.fallbackUrl;
            return (
              <div 
                key={poster._id}
                className="w-[80vw] md:w-[40vw] h-[60vh] md:h-[70vh] relative group hoverable rounded-xl overflow-hidden shadow-2xl shrink-0"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <Image
                  src={imageUrl}
                  alt={poster.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <h3 className="font-display text-3xl text-white mb-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">{poster.name}</h3>
                  <p className="font-sans text-[var(--accent)] translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">{poster.category}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Scroll Reveal & Masked Text Section */}
      <section ref={zoomSectionRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[var(--background)]">
        {/* Designated Picture Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/poster2.jpg"
            alt="Designated Background"
            fill
            className="object-cover opacity-20"
          />
        </div>
        
        <h2 
          ref={zoomTextRef}
          className="font-display text-6xl md:text-[8rem] font-extrabold text-[var(--accent)] z-10 text-center uppercase leading-none tracking-tighter mix-blend-screen"
        >
          DESIGN IN MOTION
        </h2>

        <div className="absolute bottom-12 left-12 z-20 max-w-sm">
          <p className="font-sans text-xl md:text-2xl text-[var(--text-color)] font-light leading-relaxed">
            Let's bring your next<br/>
            idea to life through<br/>
            thoughtful design.
          </p>
        </div>

        <div className="absolute bottom-12 right-12 z-20 text-right">
          <p className="font-display text-xl md:text-3xl text-[var(--primary)] font-bold uppercase tracking-widest leading-relaxed">
            CLICK.<br/>
            SCROLL.<br/>
            EXPLORE.
          </p>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="h-[80vh] flex flex-col justify-center items-center bg-[var(--secondary)] relative z-10 px-4">
        <h2 className="font-display text-4xl md:text-6xl text-[var(--text-color)] mb-12 text-center hoverable">
          Got an idea? Let's make it real.
        </h2>
        <Link 
          href="/contact"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="hoverable group relative inline-flex items-center justify-center px-8 py-4 bg-[var(--accent)] text-[var(--background)] font-sans font-bold text-lg rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(212,168,79,0.5)] cursor-none"
        >
          <span className="relative z-10 flex items-center gap-2">
            Make it happen <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-0" />
        </Link>
      </section>
    </div>
  );
}
