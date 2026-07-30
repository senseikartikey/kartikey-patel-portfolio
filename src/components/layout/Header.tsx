// --- src/components/layout/Header.tsx ---
// MODIFIED FILE
'use client'; 

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

const navLinks = [
  { id: 'home', href: '#home', label: 'home', number: '01' },
  { id: 'skills', href: '#skills', label: 'skills', number: '02' },
  { id: 'my-work', href: '#my-work', label: 'my work', number: '03' },
  { id: 'projects', href: '#projects', label: 'projects', number: '04' },
  { id: 'experience', href: '#experience', label: 'experience', number: '05' },
  { id: 'contact', href: '#contact', label: 'contact', number: '06' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId.substring(1)); 
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    if (isMenuOpen) setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 ${
        isHeaderScrolled ? 'bg-background/85 backdrop-blur-md shadow-lg' : ''
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex-shrink-0">
          <Link 
            href="#home" 
            onClick={(e) => scrollToSection(e, '#home')} 
            className="text-2xl md:text-3xl font-extrabold text-gray-100 hover:text-accent transition duration-300 tracking-tight"
          >
            KartikeyPatel<span className="text-accent">.</span>
            <span className="inline-block w-[2px] h-[0.8em] bg-accent ml-0.5 animate-blink align-baseline" />
          </Link>
        </div>
        
        {/* --- START OF FIX: Navigation container and link styling updated for new hover effect --- */}
        <nav className="hidden md:flex flex-grow justify-center items-center group space-x-10 lg:space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              // On hover of the parent <nav> (the "group"), all links get opacity-50.
              // When you hover over an individual link, hover:!opacity-100 overrides the group-hover and brings it to full opacity.
              className="relative text-center transition-opacity duration-300 group-hover:opacity-50 hover:!opacity-100"
            >
              <span className="num block text-xs text-accent">
                // {link.number}
              </span>
              <span className="link-text block text-[15px] text-accent lowercase tracking-wider font-medium">
                {link.label}
              </span>
            </Link>
          ))}
        </nav>
        {/* --- END OF FIX --- */}

        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-end">
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 focus:outline-none"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <XMarkIcon className="w-7 h-7" />
              ) : (
                <Bars3Icon className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-primary/95 backdrop-blur-sm absolute top-full left-0 right-0 shadow-lg"
        >
          {navLinks.map((link) => (
            <Link
              key={`mobile-${link.id}`}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="block py-3 px-6 text-gray-300 hover:bg-primary-light hover:text-accent transition-colors duration-200"
            >
              // {link.number} {link.label}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}