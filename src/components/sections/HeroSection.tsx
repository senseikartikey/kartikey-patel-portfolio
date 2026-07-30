// --- src/components/sections/HeroSection.tsx ---
// MODIFIED FILE (FloatingLight instances and import removed)

'use client';

import { motion } from 'framer-motion';
import { ArrowDownIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
// import FloatingLight from '@/components/elements/FloatingLight'; // Removed import

export default function HeroSection() {
  const scrollToSkills = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex flex-col items-center justify-center text-center pt-24 pb-12 px-4 relative overflow-hidden"
    >
      {/* Floating Lights Removed */}
      
      <div className="container mx-auto max-w-4xl flex-grow flex flex-col items-center justify-center relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-gray-50 mb-4 uppercase tracking-tight font-sans"
        >
          Kartikey Patel
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl font-medium text-gray-300 uppercase tracking-wider font-sans"
        >
          Software Engineer <span className="text-accent mx-1">&bull;</span> IT Professional
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <Link
          href="#skills"
          onClick={scrollToSkills}
          aria-label="Scroll to skills section"
          className="w-10 h-10 border-2 border-muted rounded-full flex items-center justify-center text-muted hover:border-accent hover:text-accent transition-all duration-300 animate-bounceArrow"
        >
          <ArrowDownIcon className="w-5 h-5" />
        </Link>
      </motion.div>
    </section>
  );
}