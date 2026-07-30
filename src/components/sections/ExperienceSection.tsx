// src/components/sections/ExperienceSection.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusIcon, MinusIcon, MapPinIcon, LinkIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';

interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  dates: string;
  location: string;
  website: string;
  description: string;
  skills: string[];
  logo?: string;
}

// --- Your existing experienceData array ---
const experienceData: ExperienceItem[] = [
    {
        id: 1, title: 'Information Technology Intern', company: 'PSE&G', dates: 'May 2024 - Aug. 2024',
        location: 'Newark, NJ', website: 'pseg.com', 
        description: 'Executed cybersecurity strategies by performing over 15 risk and vulnerability assessments across AWS, Azure, and GCP environments, ensuring alignment with NERC CIP, GDPR, and HIPAA compliance standards. Performed 100+ security scans with Veracode and Dome9, cutting vulnerabilities by 25%. Integrated automated security scans into CI/CD pipelines using Jenkins, identifying and mitigating over 300 vulnerabilities. Contributed to developing an internal portal using React, TypeScript, and Node.js.',
        skills: ['Cybersecurity', 'AWS', 'Veracode', 'Dome9', 'CI/CD', 'Jenkins', 'React', 'Node.js'],
        logo: '/images/logos/pseg.png' 
    },
    {
        id: 2, title: 'Software Engineer', company: 'TCS', dates: 'May 2021 - May 2023',
        location: 'Mumbai, India', website: 'tcs.com', 
        description: 'Automated user data monitoring with SQL, reducing manual interventions by 80% for 205M+ users. Built and maintained 150+ Java RESTful APIs for call center dashboards, reducing troubleshooting times. Managed 10 TB+ of business reports using Tableau. Achieved 95% automation of server monitoring with Unix Shell scripts.',
        skills: ['SQL', 'Java', 'RESTful APIs', 'Tableau', 'Unix Shell Scripting'],
        logo: '/images/logos/tcs.webp' 
    },
    {
        id: 3, title: 'Software Engineer', company: 'Parshwa Builders', dates: 'Jun. 2020 - Apr. 2021',
        location: 'Mumbai, India', website: 'parshwabuilders.com', 
        description: 'Engineered Python Flask APIs for a real estate application, deployed on AWS Lambda, reducing response times by 30%. Collaborated in an Agile environment to define 15+ technical deliverables for a real estate platform on AWS, accelerating project delivery by 15%.',
        skills: ['Python', 'Flask', 'APIs', 'AWS Lambda'],
        logo: '/images/logos/parshwa.png' 
    },
    {
        id: 4, title: 'Software Developer Intern', company: 'CRISIL Limited', dates: 'Jun. 2019 - Jul. 2019',
        location: 'Mumbai, India', website: 'crisil.com', 
        description: 'Created a chatbot using IBM Watson, integrating Java and JavaScript APIs with IBM Cloud services to deliver context-aware responses, resulting in a 35% increase in customer satisfaction.',
        skills: ['Chatbot', 'IBM Watson', 'Java API', 'IBM Cloud'],
        logo: '/images/logos/crisil.png' 
    }
];

// Updated AccordionItem component
const AccordionItem = ({ item, isOpen, onToggle }: { item: ExperienceItem, isOpen: boolean, onToggle: () => void }) => {
  return (
    <motion.div 
        className="experience-accordion-item bg-primary-light rounded-md shadow-md"
        initial={false}
    >
      <motion.header
        className={`experience-accordion-header flex justify-between items-center p-4 md:p-5 cursor-pointer rounded-t-md transition-colors duration-300 ${isOpen ? 'bg-purple-700' : 'bg-purple-600 hover:bg-purple-500'}`}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`experience-content-${item.id}`}
      >
        <div>
          <h3 className="experience-accordion-title-company text-base sm:text-lg font-semibold text-gray-50">
            {item.title} @ <span className="text-purple-200">{item.company}</span>
          </h3>
        </div>
        <div className="flex items-center">
          <span className="experience-accordion-dates text-xs sm:text-sm text-purple-200 mr-3 md:mr-4">{item.dates}</span>
          {isOpen ? <MinusIcon className="w-5 h-5 text-purple-200" /> : <PlusIcon className="w-5 h-5 text-purple-200" />}
        </div>
      </motion.header>
      <motion.section
        id={`experience-content-${item.id}`}
        initial={false}
        animate={{ 
            height: isOpen ? 'auto' : 0, 
            opacity: isOpen ? 1 : 0, 
            paddingTop: isOpen ? '1.5rem' : '0',
            paddingBottom: isOpen ? '1.5rem' : '0',
            paddingLeft: isOpen ? '1.5rem' : '0',
            paddingRight: isOpen ? '1.5rem' : '0'
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="experience-accordion-content overflow-hidden bg-primary-light rounded-b-md"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mb-4">
            <p className="text-sm text-muted-foreground flex items-center">
              <MapPinIcon className="w-4 h-4 mr-2 text-muted flex-shrink-0" />{item.location}
            </p>
            <a href={`https://${item.website}`} target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:underline flex items-center">
              <LinkIcon className="w-4 h-4 mr-2 flex-shrink-0" />{item.website}
            </a>
        </div>

        {/* Main content: description and logo */}
        {/* Changed grid columns to give logo more space and centered it in its column */}
        <div className="grid md:grid-cols-[2fr,1fr] lg:grid-cols-[2.5fr,1fr] gap-6 items-start"> 
            <p className="text-sm leading-relaxed text-gray-300">
                {item.description}
            </p>
            {item.logo && (
                // Centered logo in its column, allow it to be a bit larger
                <div className="flex justify-center items-start md:items-center mt-4 md:mt-0">
                    <Image 
                        src={item.logo} 
                        alt={`${item.company} logo`} 
                        width={150}  // Increased width
                        height={75} // Increased height (adjust for your logo's aspect ratio)
                        className="object-contain max-h-16 sm:max-h-20 md:max-h-24" // Increased max-height
                    />
                </div>
            )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {item.skills.map(skill => (
            <span 
              key={skill} 
              className="bg-purple-500/80 text-purple-100 text-xs font-medium px-3 py-1 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
};

// The rest of your ExperienceSection component (main function, variants, etc.) remains the same...
export default function ExperienceSection() {
  const [openAccordionId, setOpenAccordionId] = useState<number | null>(experienceData[0]?.id || null); 

  const handleToggle = (itemId: number) => {
    setOpenAccordionId(openAccordionId === itemId ? null : itemId);
  };
  
  const sectionVariants = { /* ... */ };
  const itemVariants = { /* ... */ };

  return (
    <section id="experience" className="section bg-primary">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.h2 
          initial={{ opacity: 0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration:0.5 }}
          className="text-4xl md:text-5xl font-bold text-gray-100 mb-12 text-center"
        >
          Professional <span className="text-accent">Experience</span>
        </motion.h2>
        <motion.div 
            id="experience-accordion-container" 
            className="space-y-3 md:space-y-4"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
        >
          {experienceData.map((exp) => (
            <motion.div key={exp.id} variants={itemVariants}>
                 <AccordionItem
                    item={exp}
                    isOpen={openAccordionId === exp.id}
                    onToggle={() => handleToggle(exp.id)}
                />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
