// src/components/sections/MyWorkSection.tsx
'use client';

import { motion } from 'framer-motion';
// import Link from 'next/link'; // If your "View Project" button links to a page

const MyWorkSection = () => {
  const handleViewProjectClick = () => {
    // This should trigger your project modal for the featured project
    // Example: If project ID 1 is "Consumer Safety App" from your projectsData
    // You would typically call a function here that's part of a shared state/context
    // or passed down as a prop to open the modal with the correct project ID.
    // For now, we'll just log it.
    console.log("View Featured Project clicked - implement modal opening for ID 1");
    // If your modal logic is in ProjectsSection.tsx, you'd need a way to call it.
    // This might involve lifting state up or using React Context.
  };

  return (
    <section 
      id="my-work" 
      className="overflow-hidden bg-secondary flex flex-col items-center justify-center min-h-screen py-16 md:py-24"
      // bg-secondary should now be #111111 (very dark gray) from your tailwind.config.ts
      // min-h-screen makes it full viewport height
      // flex flex-col items-center justify-center helps center the content vertically
      // py-16 md:py-24 adds vertical padding INSIDE the full-height section
    >
      <div className="container mx-auto px-6 w-full"> {/* Ensure container takes width */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-center"> {/* Increased gap */}
          
          {/* Left Column: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }} // Trigger when 20% is visible
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-center md:text-left"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-100 mb-6">
              My <span className="text-accent">Work</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Experienced in executing cybersecurity strategies, developing enterprise applications, and automating data processes to enhance system reliability and efficiency.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Proven ability to lead and collaborate in diverse technical environments, delivering impactful solutions for large-scale user bases and critical business operations.
            </p>
          </motion.div>

          {/* Right Column: Phone Mockup & Featured Project */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col items-center md:items-start" // Controls alignment of phone and text below it
          >
            <div className="relative w-full max-w-xs md:max-w-sm mx-auto md:mx-0"> {/* Constrain phone size and center on mobile */}
              <div className="phone-mockup-container mb-6 md:mb-8"> {/* Adjusted margin */}
                <div className="phone-frame">
                  <div className="phone-screen">
                    {/* Screen content is via background-image in CSS (e.g., in globals.css or inline style) */}
                    {/* Make sure .phone-screen has a background image defined in your CSS */}
                  </div>
                </div>
              </div>
              
              <div className="text-center md:text-left relative z-10 w-full">
                {/* Optional SVG Arrow - ensure it's correctly positioned if used */}
                {/* <svg width="80" height="80" viewBox="0 0 100 100" className="absolute top-[-60px] left-[calc(50%-110px)] md:left-[-80px] md:top-[20px] text-purple-500 transform rotate-[20deg] md:rotate-0 hidden md:block" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M85 15 C 60 15, 40 40, 25 65 S 10 90, 5 95" stroke="currentColor" strokeWidth="3"  strokeLinecap="round" markerEnd="url(#arrowheadMyWorkSection)"/>
                    <defs><marker id="arrowheadMyWorkSection" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="currentColor"/></marker></defs>
                </svg>
                */}
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Featured Project</p>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-100 mt-1 mb-3">Consumer Safety App</h3>
                <button
                  onClick={handleViewProjectClick}
                  className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2.5 px-6 rounded-md shadow-lg transition duration-300 text-sm"
                  aria-label="View details for Consumer Safety App project"
                >
                  View Project
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MyWorkSection;
