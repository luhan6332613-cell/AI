import React, { useState } from 'react';
import ProjectFilter from '../components/ProjectFilter';
import ProjectCard from '../components/ProjectCard';
import { categories } from '../data/projects';

export default function FeaturedWorks({
  projects = [],
  onSelectProject,
  onPreviewImage,
}) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'all') return true;
    return project.categories?.includes(activeCategory);
  });

  return (
    <section id="works" className="max-w-7xl mx-auto px-margin-mobile lg:px-margin pt-space-lg pb-space-xl">
      {/* Section Header & Filters */}
      <div className="flex flex-col gap-space-lg mb-space-lg">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant font-medium">
              Portfolio Index / 01
            </span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-medium">
            精選作品展示 (Featured Works)
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
            點擊卡片可深入檢視專案理念、製作過程、色彩規範與原始設計成果。
          </p>
        </div>

        {/* Filter Bar */}
        <ProjectFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          count={filteredProjects.length}
        />
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
            onPreviewImage={onPreviewImage}
          />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="py-20 text-center text-on-surface-variant">
          <p>此類別目前尚無作品，請切換其他分類檢視。</p>
        </div>
      )}
    </section>
  );
}
