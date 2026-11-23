import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectDetailModal from './pages/ProjectDetailModal';
import Lightbox from './components/Lightbox';
import { projects } from './data/projects';

export default function App() {
  const [currentSection, setCurrentSection] = useState('works');
  const [lang, setLang] = useState('zh');
  const [selectedProject, setSelectedProject] = useState(null);
  
  // Lightbox state
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    imageSrc: '',
    title: '',
  });

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['contact', 'skills', 'about', 'casestudy', 'works'];
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el && scrollPosition >= el.offsetTop) {
          setCurrentSection(sectionId);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openLightbox = (imageSrc, title) => {
    setLightbox({
      isOpen: true,
      imageSrc,
      title,
    });
  };

  const closeLightbox = () => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
  };

  const toggleLang = () => {
    setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col selection:bg-primary-container selection:text-on-primary-container text-on-surface">
      {/* Fixed Header */}
      <Navbar
        currentSection={currentSection}
        lang={lang}
        onToggleLang={toggleLang}
      />

      {/* Main Content */}
      <Home
        projects={projects}
        onSelectProject={setSelectedProject}
        onOpenLightbox={openLightbox}
        lang={lang}
      />

      {/* Global Footer */}
      <Footer lang={lang} />

      {/* Detailed Project Modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          allProjects={projects}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
          onOpenLightbox={openLightbox}
        />
      )}

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={lightbox.isOpen}
        imageSrc={lightbox.imageSrc}
        title={lightbox.title}
        onClose={closeLightbox}
      />
    </div>
  );
}
