"use client";

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    year: "2023 - 2027",
    role: "B.Tech Computer Science (AI & ML)",
    company: "Manipal University Jaipur",
    description: "Academic focus on deep learning, machine learning, and advanced algorithms. Developed multiple research-oriented projects spanning NLP and computer vision."
  },
  {
    year: "June 2020",
    role: "Web Developer Intern",
    company: "TCR Innovation",
    description: "Developed and deployed a full-stack web application using React, JavaScript, HTML, and CSS. Built mobile applications using Flutter and created a GitHub collaboration metrics visualiser."
  }
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate line drawing
      gsap.fromTo(lineRef.current,
        { scaleY: 0 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: true,
          },
          scaleY: 1,
          transformOrigin: "top",
          ease: "none"
        }
      );

      // Fade in each experience block
      const items = gsap.utils.toArray('.exp-item');
      items.forEach((item: any) => {
        gsap.fromTo(item,
          { opacity: 0, x: -20 },
          {
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
            },
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power2.out"
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-6 bg-background">
      <div className="max-w-4xl mx-auto flex">
        <h2 className="text-sm uppercase tracking-widest text-black/40 font-semibold mb-12 absolute -left-[9999px]">Experience</h2>
        
        {/* Timeline line */}
        <div className="w-[1px] bg-black/10 relative mr-8 md:mr-16 shrink-0">
          <div ref={lineRef} className="absolute top-0 left-0 w-full h-full bg-black scale-y-0 origin-top" />
        </div>

        <div className="flex flex-col gap-20 py-10">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="exp-item relative">
              {/* Dot */}
              <div className="absolute top-2 -left-[36px] md:-left-[68px] w-3 h-3 rounded-full bg-background border-2 border-black z-10" />
              
              <div className="flex flex-col md:flex-row md:items-baseline mb-3 gap-2 md:gap-6">
                <span className="text-black/50 font-mono text-sm tracking-tight">{exp.year}</span>
                <h3 className="text-2xl font-semibold tracking-tight">{exp.role}</h3>
              </div>
              <h4 className="text-lg text-black/70 font-medium mb-4">{exp.company}</h4>
              <p className="text-lg text-black/60 leading-relaxed max-w-2xl">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
