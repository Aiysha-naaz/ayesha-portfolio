import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AiBuiltSection } from './components/AiBuiltSection';
import { AmbientBackground } from './components/AmbientBackground';
import { AskMeSection } from './components/AskMeSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { TechMarquee } from './components/TechMarquee';
import { PORTFOLIO_DATA, type ProjectItem } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('top');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navLinks
      .filter(
        (link) =>
          link.id !== 'built-with-ai' || PORTFOLIO_DATA.aiBuiltProjects.length > 0,
      )
      .map((link) => link.id);
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 240;
      const firstSection = sectionIds[0] ? document.getElementById(sectionIds[0]) : null;
      if (firstSection && scrollMarker < firstSection.offsetTop) {
        setActiveSection('top');
        return;
      }

      let current = 'top';
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#120a1c] text-[#f4edfa] flex flex-col">
        <AmbientBackground />
        <CustomCursor />

        <Navbar activeSection={activeSection} />

        <main id="main-content" className="relative z-10 flex-1">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <TechMarquee />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <AiBuiltSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <AchievementsSection />
          <AskMeSection />
          <ContactSection />
        </main>

        <Footer />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
