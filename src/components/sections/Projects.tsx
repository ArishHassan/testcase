"use client";

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "PDF Semantic Search Engine",
    category: "Deep Learning / NLP",
    image: "/images/pdf_semantic_search.png",
  },
  {
    title: "Pneumonia Detection System",
    category: "Computer Vision / CNN",
    image: "/images/pneumonia_ai.png",
  },
  {
    title: "SentinelPay - Fraud Detection",
    category: "Machine Learning / API",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2670&auto=format&fit=crop",
  }
];

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.project-card');
      
      cards.forEach((card: any) => {
        gsap.fromTo(card,
          { opacity: 0, y: 50 },
          {
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={containerRef} className="py-32 px-6 bg-[#fbfbfd]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-20 text-center">Selected Work</h2>
        
        <div className="flex flex-col gap-24">
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="project-card group cursor-pointer">
              <div className="overflow-hidden rounded-3xl aspect-[16/9] md:aspect-[21/9] bg-black/5 relative mb-8">
                {/* Image zoom effect */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
              </div>
              <div className="flex justify-between items-baseline px-2">
                <h3 className="text-2xl md:text-4xl font-semibold tracking-tight">{project.title}</h3>
                <span className="text-black/50 text-sm md:text-lg font-medium">{project.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
