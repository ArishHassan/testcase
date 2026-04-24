"use client";

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SmoothButton } from '../ui/SmoothButton';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(containerRef.current,
        { opacity: 0, y: 50 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out"
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={containerRef} className="min-h-screen py-32 px-6 bg-background flex flex-col justify-center items-center text-center">
      <div className="max-w-2xl mx-auto mb-16">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Let's build something beautiful.</h2>
        <p className="text-xl md:text-2xl text-black/60 font-medium mb-12">
          Open for new opportunities and collaborations. Say hello.
        </p>
        <div className="flex justify-center">
          <SmoothButton 
            className="text-lg px-8 py-4"
            onClick={() => window.location.href = 'mailto:arishnpx@gmail.com'}
          >
            Get in touch
          </SmoothButton>
        </div>
      </div>

      <footer className="mt-auto w-full max-w-6xl flex justify-between items-center pt-8 border-t border-black/10 text-black/40 text-sm font-medium">
        <p>© {new Date().getFullYear()} Arish Hassan.</p>
        <div className="flex gap-6">
          <a href="https://linkedin.com/in/arishhassan" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">LinkedIn</a>
          <a href="https://github.com/arishhassan" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">GitHub</a>
        </div>
      </footer>
    </section>
  );
}
