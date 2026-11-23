import React from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';

export default function ProjectCard({ project, onSelect, onPreviewImage }) {
  const getBadgeClass = (type) => {
    switch (type) {
      case 'primary':
        return 'bg-primary-container text-on-primary-container';
      case 'secondary':
        return 'bg-secondary-fixed text-on-secondary-container';
      case 'tertiary':
        return 'bg-tertiary-container text-on-tertiary-container';
      default:
        return 'bg-surface-container-high text-on-surface';
    }
  };

  return (
    <article
      onClick={() => onSelect(project)}
      className="group flex flex-col rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer border border-outline-variant/30"
    >
      {/* Artwork Container */}
      <div className="relative w-full aspect-[4/3] bg-surface-container-low overflow-hidden">
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Hover zoom preview button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPreviewImage(project.cover, project.title);
          }}
          className="absolute inset-0 bg-inverse-surface/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white"
          title="放大檢視圖片 Click to zoom image"
        >
          <div className="p-2.5 rounded-full bg-surface-container-lowest/90 text-on-surface shadow-lg hover:scale-110 transition-transform">
            <Maximize2 className="w-5 h-5" />
          </div>
        </button>

        {/* Top Badges */}
        {project.badge && (
          <div className="absolute top-space-sm left-space-sm flex flex-wrap gap-1 pointer-events-none">
            <span className={`px-space-sm py-0.5 rounded-full font-label-sm text-label-sm shadow-sm ${getBadgeClass(project.badgeType)}`}>
              {project.badge}
            </span>
          </div>
        )}

        {/* Year Pill */}
        <div className="absolute bottom-space-sm right-space-sm px-space-sm py-0.5 rounded-full bg-inverse-surface/80 backdrop-blur-md text-inverse-on-surface font-label-sm text-label-sm pointer-events-none">
          {project.year}
        </div>
      </div>

      {/* Content Container */}
      <div className="p-space-md flex flex-col flex-1 justify-between gap-space-sm">
        <div>
          {/* Tags */}
          <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-primary mb-1">
            {project.tags.map((t, idx) => (
              <React.Fragment key={t}>
                <span>{t}</span>
                {idx < project.tags.length - 1 && <span className="opacity-40">/</span>}
              </React.Fragment>
            ))}
          </div>

          {/* Title */}
          <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors leading-snug">
            {project.title}
          </h3>

          {/* Description */}
          <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-space-xs leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Footer info: Client & Arrow */}
        <div className="flex items-center justify-between pt-space-xs border-t border-outline-variant/20 mt-1">
          <span className="font-label-sm text-label-sm text-outline truncate max-w-[80%]">
            客戶：{project.client}
          </span>
          <span className="text-outline group-hover:translate-x-1 group-hover:text-on-surface transition-all">
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
