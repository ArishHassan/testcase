"use client";

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      // Initial cinematic entrance
      tl.fromTo(".hero-title", 
        { y: 60, opacity: 0, filter: "blur(12px)", scale: 0.95 },
        { y: 0, opacity: 1, filter: "blur(0px)", scale: 1, duration: 1.4, ease: "power3.out" }
      )
      .fromTo(".hero-subtitle",
        { y: 30, opacity: 0, filter: "blur(6px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "power2.out" },
        "-=1.0"
      )
      .fromTo(".scroll-indicator",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=0.5"
      );

      // Parallax out effect on scroll
      gsap.to(textRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
        scale: 0.9,
        opacity: 0,
        filter: "blur(10px)",
        y: -150,
        ease: "power1.inOut"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      
      {/* Clean Graphics: Subtle background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-slate-200/40 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div ref={textRef} className="flex flex-col items-center text-center z-10 px-4">
        {/* Typographically cleaner main heading with gradient mask */}
        <h1 className="hero-title text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-black to-black/60 mb-6 drop-shadow-sm pb-1" style={{ letterSpacing: '-0.04em' }}>
          Arish Hassan
        </h1>
        <p className="hero-subtitle text-lg md:text-3xl font-medium text-black/50 max-w-2xl tracking-tight leading-relaxed">
          Computer Science Student & AI/ML Engineer
        </p>
      </div>
      
      {/* Upgraded scroll indicator graphics */}
      <div className="scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10 opacity-70">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/40">Scroll</span>
        <div className="w-[2px] h-16 bg-black/10 overflow-hidden relative rounded-full">
          <div className="w-full h-full bg-black/50 absolute top-0 left-0 -translate-y-full animate-[scrolldown_2.5s_ease-in-out_infinite] rounded-full" />
        </div>
      </div>
    </section>
  );
}
