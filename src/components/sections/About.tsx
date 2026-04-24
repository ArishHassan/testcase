"use client";

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Only animate after DOM is ready
      if (!textRef.current) return;
      
      // Simple fade up
      gsap.fromTo(textRef.current, 
        { opacity: 0, y: 50 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "center center",
            scrub: 1, // Smooth scrub
          },
          opacity: 1,
          y: 0,
          ease: "power2.out"
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="min-h-screen py-32 px-6 flex items-center justify-center bg-background">
      <div className="max-w-4xl mx-auto">
        <p ref={textRef} className="text-3xl md:text-5xl font-medium leading-tight md:leading-tight text-foreground/90 tracking-tight">
          Second-year Computer Science student specializing in AI & ML.
          <span className="text-black/30">
            {" "}Building production-grade systems combining machine learning, computer vision, and full-stack development to solve real-world problems.
          </span>
        </p>
      </div>
    </section>
  );
}
