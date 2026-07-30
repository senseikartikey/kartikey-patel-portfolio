// Create this file in: src/components/sections/ContactSection.tsx
// src/components/sections/ContactSection.tsx

'use client';

import { motion } from 'framer-motion';
import { EnvelopeIcon } from '@heroicons/react/24/outline'; // Using outline version
// Assuming you have SVG icons for LinkedIn, GitHub, etc., or will use a library
// For simplicity, using basic SVG paths from previous footer.
// You might want to install an icon library like 'lucide-react' or use Heroicons more extensively.

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

// Add GitHubIcon if you have a profile link
// const GitHubIcon = () => ( ... );

export default function ContactSection() {
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <motion.section 
      id="contact" 
      className="section container mx-auto px-6 max-w-3xl text-center"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.h2 
        variants={itemVariants}
        className="text-xl md:text-2xl font-semibold text-accent mb-2 font-sans"
      >
        //06 What's Next?
      </motion.h2>
      <motion.h3 
        variants={itemVariants}
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-6 font-sans"
      >
        Get In Touch
      </motion.h3>
      <motion.p 
        variants={itemVariants}
        className="text-muted-foreground mb-8 max-w-xl mx-auto font-sans leading-relaxed"
      >
        I'm always excited to discuss new projects, creative ideas, or opportunities to collaborate. Whether you have a question or just want to say hi, I'll do my best to get back to you!
      </motion.p>
      <motion.a 
        variants={itemVariants}
        href="mailto:kartikey.patel1398@gmail.com" 
        className="inline-flex items-center bg-accent hover:bg-accent-dark text-background font-semibold py-3 px-10 rounded-md shadow-lg hover:shadow-accent/30 transition-all duration-300 text-lg font-sans"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <EnvelopeIcon className="w-5 h-5 mr-2" />
        Say Hello
      </motion.a>
      <motion.div 
        variants={itemVariants}
        className="mt-12 flex justify-center space-x-6"
      >
        <a 
            href="https://www.linkedin.com/in/patel-kartikey" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="Kartikey Patel on LinkedIn"
            className="text-muted-foreground hover:text-accent transition-colors duration-300"
        >
            <LinkedInIcon />
        </a>
        {/* Add GitHub or other social links here if needed */}
        {/* <a 
            href="YOUR_GITHUB_URL" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="Kartikey Patel on GitHub"
            className="text-muted-foreground hover:text-accent transition-colors duration-300"
        >
            <GitHubIcon />
        </a> 
        */}
      </motion.div>
    </motion.section>
  );
}