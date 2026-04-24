"use client";

import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { Scene } from "@/components/3d/Scene";

export default function Home() {
  return (
    <main className="relative bg-background text-foreground selection:bg-foreground selection:text-background">
      {/* 3D Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Scene />
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Sections */}
      <div className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </div>
    </main>
  );
}
