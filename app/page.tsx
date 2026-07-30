// --- app/page.tsx --- (Main homepage)
import HeroSection from '@/components/sections/HeroSection';
import SkillsSection from '@/components/sections/SkillsSection';
import MyWorkSection from '@/components/sections/MyWorkSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ContactSection from '@/components/sections/ContactSection';

export default async function HomePage() {
  return (
    <>
      <HeroSection />
      <SkillsSection />
      <MyWorkSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}