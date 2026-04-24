"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex justify-center py-6 transition-all duration-500",
        scrolled ? "py-4" : "py-6"
      )}
    >
      <nav
        className={cn(
          "flex items-center justify-between px-8 py-3 rounded-full transition-all duration-500",
          scrolled 
            ? "bg-white/70 backdrop-blur-xl shadow-sm border border-black/5 w-[90%] md:w-[60%] lg:w-[40%]" 
            : "bg-transparent w-[90%] md:w-[80%]"
        )}
      >
        <span className="font-semibold tracking-tight text-lg">Arish Hassan</span>
        <div className="flex gap-6 text-sm font-medium text-black/60">
          <a href="#about" className="hover:text-black transition-colors">About</a>
          <a href="#projects" className="hover:text-black transition-colors">Work</a>
          <a href="#contact" className="hover:text-black transition-colors">Contact</a>
        </div>
      </nav>
    </motion.header>
  );
}
