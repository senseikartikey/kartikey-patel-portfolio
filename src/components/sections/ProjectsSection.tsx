// src/components/sections/ProjectsSection.tsx

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { XMarkIcon, ArrowLeftIcon, ArrowRightIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

interface Project {
  id: number;
  title: string;
  category: string;
  categorySlug: string;
  image: string;
  size?: 'normal' | 'large' | 'tall';
  date: string;
  description: string;
  source: string;
  tools: string;
  liveLink?: string | null;
  galleryImages?: string[];
}

// --- UPDATED projectsData ARRAY ---
// New projects have been added. You will need to add corresponding images to your /public/images/projects/ folder.
const projectsData: Project[] = [
    { 
        id: 1, title: 'Consumer Safety Application (Capstone)', 
        category: 'App Development', categorySlug: 'appdev', 
        image: '/images/projects/scanavert.png', 
        size: 'large', 
        date: 'Est. Feb 2025',
        description: '<p>Designed the "Report a Product" workflow for a consumer safety application. Built a Node.js, Express, and Puppeteer backend to automate a 6-page FDA MedWatch form. Integrated Google Cloud services for reCAPTCHA v3 bypass.</p>',
        source: 'React Native, TypeScript, Puppeteer, Expo Go', 
        tools: 'Node.js, Express, Google Cloud, FDA MedWatch Automation',
        liveLink: null,
        galleryImages: ['/images/projects/consumer-safety-detail1.jpg', '/images/projects/consumer-safety-detail2.jpg'] 
    },
    { 
        id: 2, title: 'Enterprise Document Intelligence Assistant', 
        category: 'AI/ML', categorySlug: 'ai', 
        image: '/images/projects/rag.png', 
        size: 'normal', 
        date: 'Est. Jan 2025',
        description: '<p>Developed a RAG-based AI document Q&A system processing 10k+ files with LangChain and Pinecone (89% accuracy). Deployed on AWS Fargate using Docker and Kubernetes. Monitored via Weights & Biases.</p>',
        source: 'LangChain, OpenAI GPT-4, AWS, Docker', 
        tools: 'Pinecone, Kubernetes, Weights & Biases, RAG Architecture',
        liveLink: null, 
        galleryImages: ['/images/projects/ai-doc-detail1.jpg'] 
    },
    { 
        id: 3, title: 'Secure Web Sign-Up System', 
        category: 'Security', categorySlug: 'security', 
        image: '/images/projects/secure.png', 
        size: 'normal', 
        date: 'May 2020 (JASC Publication)',
        description: '<p>Implemented secure web sign-up using OAuth 2.0 and AES encryption. Ensured 100% data protection by generating dummy sign-up details and securing unique access codes via hashing, stored in an encrypted database.</p>',
        source: 'Java, OAuth 2.0, XML, MySQL', 
        tools: 'AES Encryption, Hashing, Data Protection',
        liveLink: null,
        galleryImages: []
    },
    {
        id: 4, title: 'Analyzing TV Shows and Movies',
        category: 'Data Mining', categorySlug: 'data-mining',
        image: '/images/projects/tv-show-analysis.jpg', // Add this image
        size: 'normal',
        date: 'Feb 2020',
        description: '<p>Using Python web scraping with Beautiful Soup and Pandas, and mathematical models like Naïve Bayes, K-Nearest Neighbor, and Random Forest, was able to achieve 92% accuracy in prediction of popularity.</p>',
        source: 'Python, Pandas, Beautiful Soup',
        tools: 'Data Mining, Naïve Bayes, KNN, Random Forest',
        liveLink: null,
        galleryImages: []
    },
    {
        id: 5, title: 'Crime Detection using Machine Learning',
        category: 'AI/ML', categorySlug: 'ai',
        image: '/images/projects/crime-detection.jpg', // Add this image
        size: 'normal',
        date: 'Jan 2020',
        description: '<p>Developed a crime prediction website leveraging Machine Learning (ML) algorithms including Naïve Bayes and Random Forest; achieved 83% accuracy in forecasted crime occurrences aiding local law enforcement department in resource allocation and crime prevention efforts.</p>',
        source: 'Python, HTML/CSS',
        tools: 'Machine Learning, Naïve Bayes, Random Forest',
        liveLink: null,
        galleryImages: []
    },
    {
        id: 6, title: 'Real-Time Sentiment Analysis for Social Media',
        category: 'AI/ML', categorySlug: 'ai',
        image: '/images/projects/sentiment-analysis.jpg', // Add this image
        size: 'normal',
        date: 'Jan 2024',
        description: '<p>Developed a real-time social media sentiment tracker using Twitter’s API and NLP for topic extraction, with a dashboard displaying sentiment trends and alerts for significant shifts, providing insights on public opinion for brands and topics.</p>',
        source: 'Python, Tweepy, TextBlob',
        tools: 'NLP, MongoDB, Real-Time Data',
        liveLink: null,
        galleryImages: []
    },
    {
        id: 7, title: 'AI-Powered Personal Finance Dashboard',
        category: 'Web Development', categorySlug: 'appdev', // Categorized as App/Web Dev
        image: '/images/projects/finance-dashboard.jpg', // Add this image
        size: 'large',
        date: 'Sep 2023',
        description: '<p>Developed an AI-driven dashboard to track expenses, analyze spending patterns, and forecast budgets; integrated machine learning for tailored savings recommendations, visualized data with D3.js, and ensured secure user authentication.</p>',
        source: 'Python, Django, React.js, Pandas',
        tools: 'Machine Learning, scikit-learn, D3.js',
        liveLink: null,
        galleryImages: []
    }
];


const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projectsData);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentProjectIndexInModal, setCurrentProjectIndexInModal] = useState(0);

  useEffect(() => {
    if (activeFilter === 'all') {
      setFilteredProjects(projectsData);
    } else {
      setFilteredProjects(projectsData.filter(p => p.categorySlug === activeFilter));
    }
  }, [activeFilter]);

  useEffect(() => {
    const body = document.querySelector('body');
    if (selectedProject) {
      body?.classList.add('modal-open');
    } else {
      body?.classList.remove('modal-open');
    }
    return () => { body?.classList.remove('modal-open'); };
  }, [selectedProject]);


  const openProjectModal = (project: Project) => {
    setSelectedProject(project);
    setCurrentProjectIndexInModal(filteredProjects.findIndex(p => p.id === project.id));
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
  };
  
  const navigateModalProject = (direction: 'next' | 'prev') => {
    let newIndex = currentProjectIndexInModal;
    if (direction === 'next' && currentProjectIndexInModal < filteredProjects.length - 1) {
      newIndex++;
    } else if (direction === 'prev' && currentProjectIndexInModal > 0) {
      newIndex--;
    }
    setSelectedProject(filteredProjects[newIndex]);
    setCurrentProjectIndexInModal(newIndex);
  };
  
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedProject) {
        closeProjectModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  // --- UPDATED FILTERS ARRAY ---
  const filters = [
    { label: 'All', slug: 'all' },
    { label: 'App Development', slug: 'appdev' },
    { label: 'AI/ML', slug: 'ai' },
    { label: 'Data Mining', slug: 'data-mining' },
    { label: 'Security', slug: 'security' },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i:number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <>
    <style jsx global>{`
      .filter-btn {
        background-color: transparent;
        color: #94A3B8; /* slate-400 */
        padding: 0.5rem 1rem;
        border-radius: 0.375rem; /* rounded-md */
        transition: all 0.3s ease;
        font-weight: 500;
        border: 1px solid transparent;
      }
      .filter-btn:hover, .filter-btn.active {
        color: #E2E8F0; /* slate-200 */
        background-color: #1E293B; /* slate-800 */
        border-color: #334155; /* slate-700 */
      }
      .filter-btn.active {
        color: #22D3EE; /* text-accent */
        border-color: #22D3EE;
      }

      .projects-grid {
        display: grid;
        grid-template-columns: repeat(1, 1fr);
        gap: 1.5rem;
      }
      @media (min-width: 768px) {
        .projects-grid { grid-template-columns: repeat(2, 1fr); }
      }
      @media (min-width: 1024px) {
        .projects-grid { grid-template-columns: repeat(3, 1fr); }
        .project-item-large { grid-column: span 2 / span 2; }
        .project-item-tall { grid-row: span 2 / span 2; }
      }

      .project-item {
        background-color: #1E293B; /* slate-800 */
        border-radius: 0.5rem; /* rounded-lg */
        overflow: hidden;
        position: relative;
        cursor: pointer;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        transition: box-shadow 0.3s ease;
      }
      .project-item:hover {
        box-shadow: 0 10px 20px rgba(0,0,0,0.2), 0 0 15px rgba(34, 211, 238, 0.1);
      }
      .project-item-image-container {
        width: 100%;
        padding-bottom: 75%; /* Default 4:3 aspect ratio */
        position: relative;
        overflow: hidden;
      }
      .project-item-large .project-item-image-container { padding-bottom: 56.25%; } /* 16:9 for large items */
      .project-item-tall .project-item-image-container { padding-bottom: 125%; } /* Taller than wide */
      
      .project-item-image-container img {
        position: absolute !important;
        top: 0; left: 0; width: 100% !important; height: 100% !important;
        object-fit: cover;
        transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }
      .project-item:hover .project-item-image-container img {
        transform: scale(1.05);
      }

      .project-item-content {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: 1rem;
        background: linear-gradient(to top, rgba(30, 41, 59, 0.95) 0%, rgba(30, 41, 59, 0.7) 50%, transparent 100%);
        position: absolute;
        bottom: 0; left: 0; right: 0; top: 0;
        color: #E2E8F0; /* slate-200 */
      }
      
      .project-item-title {
        font-size: 1.125rem; /* text-lg */
        font-weight: 600; /* semibold */
        margin-bottom: 0.25rem;
        color: white; /* Make title pop */
        
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .project-item-category {
        font-size: 0.75rem; /* text-xs */
        color: #94A3B8; /* slate-400 */
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .project-item-show-project {
        color: #22D3EE; /* text-accent */
        font-size: 0.875rem;
        font-weight: 500;
        opacity: 0;
        transform: translateY(10px); /* Start slightly lower */
        transition: all 0.3s ease-out;
        display: flex;
        align-items: center;
        margin-top: 0.5rem; /* Add space between text and this line */
      }
      .project-item:hover .project-item-show-project {
        opacity: 1;
        transform: translateY(0);
      }
      .project-item-show-project::after {
        content: ''; display: block; width: 30px; height: 2px;
        background-color: #22D3EE; margin-left: 0.5rem;
        transform: scaleX(0); transform-origin: left;
        transition: transform 0.3s ease-out 0.1s;
      }
      .project-item:hover .project-item-show-project::after {
        transform: scaleX(1);
      }
    `}</style>

    <section id="projects" className="section bg-primary">
      <div className="container mx-auto px-6">
        <motion.div 
            initial={{ opacity: 0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration:0.5 }}
            className="flex flex-col sm:flex-row justify-between items-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4 sm:mb-0">
            <span className="text-accent">//04</span> Projects
          </h2>
          <div className="flex space-x-2 flex-wrap justify-center" id="project-filters">
            {filters.map(filter => (
              <button
                key={filter.slug}
                onClick={() => setActiveFilter(filter.slug)}
                className={`filter-btn ${activeFilter === filter.slug ? 'active' : ''} mb-2 sm:mb-0`}
                aria-pressed={activeFilter === filter.slug}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="projects-grid" 
          id="projects-grid-container"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`project-item group ${project.size === 'large' ? 'project-item-large' : ''} ${project.size === 'tall' ? 'project-item-tall' : ''}`}
              onClick={() => openProjectModal(project)}
              variants={itemVariants}
              custom={index}
              layout
            >
              <div className="project-item-image-container">
                <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                />
              </div>
              <div className="project-item-content">
                <div>
                    <h3 className="project-item-title">{project.title}</h3>
                    <p className="project-item-category">{project.category}</p>
                </div>
                <div className="project-item-show-project">
                    Show project
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {selectedProject && (
        <motion.div
          id="project-detail-modal"
          className="project-detail-modal active"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => { if (e.target === e.currentTarget) closeProjectModal(); }}
          aria-modal="true"
          role="dialog"
        >
          <motion.div 
            className="project-detail-content"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <button 
                onClick={closeProjectModal} 
                className="project-detail-close-btn" 
                aria-label="Close project details"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-sm text-accent uppercase tracking-wider font-medium">{selectedProject.category}</p>
                <p className="text-xs text-muted-foreground">{selectedProject.date}</p>
              </div>
              <div className="project-detail-dark-light-toggle">
                <button className="active">Dark</button> 
                <button>Light</button> 
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-6">{selectedProject.title}</h2>
            <p className="text-sm text-muted-foreground mb-6">Home &gt; Portfolio &gt; <span className="text-gray-100">{selectedProject.title}</span></p>
            
            <div 
                className="text-muted-foreground leading-relaxed space-y-4 mb-8 prose prose-invert prose-sm max-w-none" 
                dangerouslySetInnerHTML={{ __html: selectedProject.description }} 
            />

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-lg font-semibold text-gray-200 mb-2">Source/Tech Stack</h4>
                <p className="text-muted-foreground text-sm">{selectedProject.source}</p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-200 mb-2">Tools/Key Features</h4>
                <p className="text-muted-foreground text-sm">{selectedProject.tools}</p>
              </div>
            </div>

            {selectedProject.galleryImages && selectedProject.galleryImages.length > 0 && (
              <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedProject.galleryImages.map((imgUrl, idx) => (
                  <div key={idx} className="relative aspect-video rounded-md overflow-hidden">
                    <Image 
                        src={imgUrl} 
                        alt={`${selectedProject.title} gallery image ${idx + 1}`} 
                        fill 
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover shadow-lg"
                    />
                  </div>
                ))}
              </div>
            )}
            
            {selectedProject.liveLink && (
              <a 
                href={selectedProject.liveLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center bg-accent hover:bg-accent-dark text-background font-semibold py-3 px-6 rounded-md shadow-lg transition duration-300 mb-8"
              >
                Open Project <ArrowTopRightOnSquareIcon className="w-5 h-5 ml-2" />
              </a>
            )}

            <div className="flex justify-between items-center border-t border-primary-light pt-6">
              <button 
                onClick={() => navigateModalProject('prev')}
                disabled={currentProjectIndexInModal === 0}
                className="text-muted-foreground hover:text-accent transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                aria-label="Previous project"
              >
                <ArrowLeftIcon className="w-5 h-5 mr-2" /> Previous Project
              </button>
              <button 
                onClick={() => navigateModalProject('next')}
                disabled={currentProjectIndexInModal === filteredProjects.length - 1}
                className="text-muted-foreground hover:text-accent transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                aria-label="Next project"
              >
                Next Project <ArrowRightIcon className="w-5 h-5 ml-2" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
    </>
  );
};

export default ProjectsSection;
