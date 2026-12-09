import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './component/Navbar';
import ScrollScale from './component/ScrollScale';
import HeroSection from './component/HeroSection';
import InteractiveBentoSection from './component/InteractiveBentoSection';
import ProjectsSection from './component/ProjectsSection';
import SkillsSection from './component/SkillsSection';
import ContactSection from './component/ContactSection';
import CommandPalette from './component/CommandPalette';
import { NAV_ITEMS, PROFILE } from './data/portfolioData';
import InteractiveWorkbench from './component/InteractiveWorkbench';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [commandOpen, setCommandOpen] = useState(false);

  // Shared ASCII Cat state controlled from Workbench, Terminal, or Command Palette
  const [catColorMode, setCatColorMode] = useState('original');
  const [catGaps, setCatGaps] = useState(5);
  const [catReassembleKey, setCatReassembleKey] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 overflow-x-clip">
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <main>
        <HeroSection
          onNavigate={scrollToSection}
          colorMode={catColorMode}
          setColorMode={setCatColorMode}
          gaps={catGaps}
          setGaps={setCatGaps}
          reassembleKey={catReassembleKey}
          onReplayCat={() => setCatReassembleKey(k => k + 1)}
        />
        <ScrollScale>
          <InteractiveWorkbench
            colorMode={catColorMode}
            setColorMode={setCatColorMode}
            gaps={catGaps}
            setGaps={setCatGaps}
            reassembleKey={catReassembleKey}
            onReplayCat={() => setCatReassembleKey((k) => k + 1)}
          />
        </ScrollScale>

        <ScrollScale>
          <InteractiveBentoSection />
        </ScrollScale>

        <ScrollScale>
          <ProjectsSection />
        </ScrollScale>

        <ScrollScale>
          <SkillsSection />
        </ScrollScale>

        <ScrollScale>
          <ContactSection />
        </ScrollScale>
      </main>

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={scrollToSection}
        onSetCatColor={setCatColorMode}
        onReplayCat={() => setCatReassembleKey((k) => k + 1)}
      />

      <footer className="border-t border-white/10 bg-black py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500">
          <div className="flex items-center gap-3 font-mono">
            <span className="text-zinc-400" aria-hidden="true">
              /\_/\
            </span>
            <span>
              Designed &amp; Built by {PROFILE.name} · &copy; 2026
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-400 hover:border-emerald-500/50 hover:text-emerald-400 transition-colors"
          >
            <ArrowUp size={13} />
            <span>Back to top</span>
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
