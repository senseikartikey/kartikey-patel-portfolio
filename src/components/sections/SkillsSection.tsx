// src/components/sections/SkillsSection.tsx
'use client';
import { motion } from 'framer-motion';
// Icons - these were the ones used in the previous "Skills" version with direct skill lists
import { CodeBracketIcon, CogIcon, CircleStackIcon } from '@heroicons/react/24/outline'; 

// Object to map highlight color keys to Tailwind classes
const highlightColors: { [key: string]: string } = {
  pink: 'text-highlight-pink',
  blue: 'text-highlight-blue',
  orange: 'text-highlight-orange',
};

// Restoring the previous skillsData structure with direct skill lists
const skillsData = {
  title: "Skills", 
  categories: [
    {
      name: "Programming ", 
      highlight: "Languages", 
      highlightColor: "pink",
      icon: CodeBracketIcon,
      items: ["C/C++", "Java", "HTML/CSS", "JavaScript", "Python", "TypeScript", "Golang", "Rust"]
    },
    {
      name: "Frameworks & ", 
      highlight: "Tools", 
      highlightColor: "blue",
      icon: CogIcon,
      items: [
        "React.js, Node.js", 
        "Flask, Django, Angular", 
        "Spring Boot, ASP.NET", 
        "Bootstrap, Tableau", 
        "Git, Docker, Kafka", 
        "Terraform, Kubernetes", 
        "LangChain, Hugging Face", 
        "AWS Bedrock, PyTorch, TensorFlow"
      ]
    },
    {
      name: "Data ", 
      highlight: "Management", 
      highlightColor: "orange",
      icon: CircleStackIcon,
      items: [
        "MySQL, PostgreSQL", 
        "MongoDB, Oracle", 
        "MariaDB, DynamoDB", 
        "Neo4j, ChromaDB", 
        "Pinecone"
      ]
    }
  ]
};

export default function SkillsSection() {
  return (
    <section id="skills" className="section skills-bg">
      <style jsx>{`
        .skills-bg {
          /* Ensure this background works with your black theme */
          background-image: linear-gradient(rgba(0, 0, 0, 0.95), rgba(0, 0, 0, 0.98)), url('/images/code.png'); /* Or your chosen image */
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }
        .expertise-box-content-wrapper { 
          background-color: #111111; /* Match your Tailwind secondary/dark card color for black theme */
          border: 1px solid #2C2C2C; /* Slightly lighter border for black theme */
          border-radius: 0.5rem; 
          padding: 2rem; 
          transition: all 0.3s ease-in-out;
          height: 100%; 
          display: flex;
          flex-direction: column;
        }
        .expertise-box-content-wrapper:hover {
          border-color: #22D3EE; /* Accent color */
          transform: translateY(-5px);
          box-shadow: 0 10px 15px -3px rgba(34, 211, 238, 0.1), 0 4px 6px -2px rgba(34, 211, 238, 0.05);
        }
        .skill-list-item { /* New class for individual skill items */
          font-family: 'Poppins', sans-serif; /* Use Poppins for skill list if preferred over mono */
          font-size: 0.875rem; /* text-sm */
          color: #9CA3AF; /* gray-400 */
          line-height: 1.7;
          margin-bottom: 0.3rem; 
          display: flex;
          align-items: center;
        }
        .skill-list-item::before { /* Custom bullet */
          content: '▹';
          color: #22D3EE; /* Accent color for bullet */
          margin-right: 0.5rem;
          font-size: 1.1em; /* Make bullet slightly larger */
        }
      `}</style>
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5, delay:0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-100 mb-16 md:mb-20 text-center" 
        >
          {skillsData.title}
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillsData.categories.map((category, index) => (
            <motion.div 
              key={category.name + category.highlight} 
              initial={{ opacity: 0, y:20 }} 
              animate={{ opacity:1, y:0 }} 
              transition={{ duration:0.5, delay:0.2 + index * 0.1 }}
            >
              <div className="expertise-box-content-wrapper"> 
                <div className="flex justify-start mb-4"> 
                  <category.icon className={`w-10 h-10 text-muted group-hover:text-accent transition-colors duration-300`} />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-gray-100 mb-1 text-left"> 
                  {category.name}
                  <span className={highlightColors[category.highlightColor]}>{category.highlight}</span>
                </h3>
                {/* No subtitle in this version, directly list skills */}
                <div className="mt-4 flex-grow"> {/* Added mt-4 for spacing and flex-grow */}
                  <ul className="list-none p-0">
                    {category.items.map(item => (
                      <li key={item} className="skill-list-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}