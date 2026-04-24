"use client";

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  "Python", "Java", "C++", "JavaScript", "React", "Node.js", "Flask", "FastAPI",
  "TensorFlow", "Keras", "OpenCV", "ChromaDB (Vector DB)", "Deep Learning",
  "Computer Vision", "NLP", "Semantic Search", "RAG", "SQL", "Docker", "GCP"
];

export function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tags = gsap.utils.toArray('.skill-tag');
      
      gsap.fromTo(tags,
        { opacity: 0, y: 20 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
          opacity: 1,
          y: 0,
          stagger: 0.05,
          ease: "back.out(1.5)",
          duration: 0.8
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-sm uppercase tracking-widest text-black/40 font-semibold mb-12">Expertise</h2>
        <div className="flex flex-wrap gap-3 md:gap-4">
          {SKILLS.map((skill, index) => (
            <div 
              key={index} 
              className="skill-tag px-6 py-3 rounded-full border border-black/10 text-lg md:text-xl font-medium tracking-tight text-foreground/80 hover:bg-black hover:text-white transition-colors duration-300 cursor-default"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
