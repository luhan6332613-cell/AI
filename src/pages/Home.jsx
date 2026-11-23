import React from 'react';
import Hero from '../sections/Hero';
import FeaturedWorks from '../sections/FeaturedWorks';
import CaseStudy from '../sections/CaseStudy';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Contact from '../sections/Contact';

export default function Home({
  projects = [],
  onSelectProject,
  onOpenLightbox,
  lang = 'zh',
}) {
  return (
    <main className="w-full pt-20 bg-surface min-h-[calc(100vh-200px)]">
      <Hero lang={lang} />
      <FeaturedWorks
        projects={projects}
        onSelectProject={onSelectProject}
        onPreviewImage={(src, title) => onOpenLightbox(src, title)}
      />
      <CaseStudy
        onOpenLightbox={onOpenLightbox}
        onOpenProject={onSelectProject}
      />
      <About onOpenLightbox={onOpenLightbox} />
      <Skills />
      <Contact />
    </main>
  );
}
