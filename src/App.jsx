import { useEffect, useState } from 'react';
import { portfolioData } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ArrowUp } from 'lucide-react';
import {
  scrollToSection,
  useActiveSection,
  useCardSpotlight,
  useScrollMotion,
} from './hooks/usePortfolioEffects';

const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'resume', 'contact'];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  const { isScrolled, pastHero, showBackToTop } = useScrollMotion();
  const activeSection = useActiveSection(SECTION_IDS);
  useCardSpotlight();

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      window.setTimeout(() => scrollToSection(id), 40);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <>
      <Navbar
        name={portfolioData.personal.name}
        role={portfolioData.personal.role}
        initials={portfolioData.personal.initials}
        theme={theme}
        activeSection={activeSection}
        isScrolled={isScrolled}
        showRole={pastHero}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero
          personal={portfolioData.personal}
          socials={portfolioData.socials}
        />
        <About personal={portfolioData.personal} about={portfolioData.about} />
        <Skills skillGroups={portfolioData.skillGroups} />
        <Projects projects={portfolioData.projects} />
        <Experience items={portfolioData.experience} />
        <Resume personal={portfolioData.personal} resume={portfolioData.resume} />
        <Contact personal={portfolioData.personal} socials={portfolioData.socials} />
      </main>

      <Footer personal={portfolioData.personal} socials={portfolioData.socials} />

      <button
        type="button"
        className={`scroll-top-fab ${showBackToTop ? 'is-visible' : ''}`}
        onClick={(e) => scrollToSection('top', e)}
        aria-label="Scroll back to top"
        title="Back to top"
      >
        <svg className="scroll-top-ring" viewBox="0 0 44 44" aria-hidden="true">
          <circle className="scroll-top-ring-track" cx="22" cy="22" r="19" />
          <circle
            className="scroll-top-ring-progress"
            cx="22"
            cy="22"
            r="19"
            pathLength="1"
          />
        </svg>
        <ArrowUp size={17} />
      </button>
    </>
  );
}
