"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function LogoLoader({ onComplete }: { onComplete: () => void }) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      }
    });

    // Logo appears and expands slightly
    tl.fromTo(textRef.current, 
      { opacity: 0, scale: 0.8, filter: "blur(10px)" },
      { opacity: 1, scale: 1.2, filter: "blur(0px)", duration: 1.5, ease: "power3.out" }
    )
    // Logo zooms in aggressively to cover screen, revealing the homepage
    .to(textRef.current, {
      scale: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.inOut"
    }, "+=0.5")
    .to(loaderRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.3")
    .set(loaderRef.current, { display: "none" });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div 
      ref={loaderRef} 
      className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
    >
      <h1 
        ref={textRef} 
        className="font-display text-4xl md:text-8xl text-[var(--accent)] font-extrabold tracking-widest uppercase mix-blend-screen"
      >
        JASGFX
      </h1>
    </div>
  );
}
