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
import {
  scrollToSection,
  useActiveSection,
  useCardSpotlight,
  useScrollProgress,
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

  const scrollProgress = useScrollProgress();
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
        initials={portfolioData.personal.initials}
        theme={theme}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero
          personal={portfolioData.personal}
          socials={portfolioData.socials}
          highlights={portfolioData.highlights}
        />
        <About personal={portfolioData.personal} about={portfolioData.about} />
        <Skills skillGroups={portfolioData.skillGroups} />
        <Projects projects={portfolioData.projects} />
        <Experience items={portfolioData.experience} />
        <Resume personal={portfolioData.personal} resume={portfolioData.resume} />
        <Contact personal={portfolioData.personal} socials={portfolioData.socials} />
      </main>

      <Footer personal={portfolioData.personal} socials={portfolioData.socials} />
    </>
  );
}
