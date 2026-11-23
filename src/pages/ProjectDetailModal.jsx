import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Check, Copy, ExternalLink, ArrowRight, Sparkles } from 'lucide-react';

export default function ProjectDetailModal({
  project,
  allProjects = [],
  onClose,
  onSelectProject,
  onOpenLightbox,
}) {
  const [copiedHex, setCopiedHex] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  const copyToClipboard = (hex) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-surface-container-lowest/80 backdrop-blur-xl animate-fadeIn">
      <div className="min-h-screen py-10 px-margin-mobile lg:px-margin max-w-5xl mx-auto flex flex-col justify-center">
        
        {/* Floating Top Header Bar */}
        <div className="sticky top-6 z-20 mb-6 flex items-center justify-between p-3 px-5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-lg border border-outline-variant/30">
          <div className="flex items-center gap-3">
            <span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-primary-container text-on-primary-container">
              Case Study / 詳細專案剖析
            </span>
            <span className="text-on-surface-variant text-body-sm hidden sm:inline">
              {currentIndex + 1} of {allProjects.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {prevProject && (
              <button
                onClick={() => onSelectProject(prevProject)}
                className="p-1.5 rounded-full hover:bg-surface-container text-on-surface transition-colors flex items-center gap-1 font-label-sm text-label-sm pr-2.5"
                title={`上一件作品: ${prevProject.title}`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden md:inline">上一個作品</span>
              </button>
            )}

            {nextProject && (
              <button
                onClick={() => onSelectProject(nextProject)}
                className="p-1.5 rounded-full hover:bg-surface-container text-on-surface transition-colors flex items-center gap-1 font-label-sm text-label-sm pl-2.5"
                title={`下一件作品: ${nextProject.title}`}
              >
                <span className="hidden md:inline">下一個作品</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}

            <span className="w-px h-5 bg-outline-variant/40 mx-1" />

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-surface-container-high text-on-surface transition-colors bg-surface-container-low"
              title="關閉詳細頁 (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Modal Card */}
        <div className="bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/30 overflow-hidden flex flex-col gap-space-lg p-space-md sm:p-space-lg lg:p-space-xl">
          
          {/* Project Title & Metadata Header */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-container font-label-sm text-label-sm font-medium">
                {project.year}
              </span>
              {project.badge && (
                <span className="px-3 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm font-medium">
                  {project.badge}
                </span>
              )}
              <span className="text-outline-variant font-label-sm">•</span>
              <span className="text-on-surface-variant font-label-sm text-label-sm">
                客戶：{project.client}
              </span>
            </div>

            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-medium">
              {project.title}
            </h1>
            {project.titleEn && (
              <p className="font-headline-sm text-headline-sm text-on-surface-variant font-normal">
                {project.titleEn}
              </p>
            )}
          </div>

          {/* Hero Artwork Image with Click-to-Zoom */}
          <div className="relative rounded-xl overflow-hidden bg-surface-container-low shadow-md group">
            <img
              src={project.cover}
              alt={project.title}
              className="w-full h-auto max-h-[580px] object-cover cursor-zoom-in transition-transform duration-500 group-hover:scale-[1.01]"
              onClick={() => onOpenLightbox(project.cover, project.title)}
            />
            <div className="absolute bottom-4 right-4 bg-inverse-surface/80 backdrop-blur-md px-3 py-1.5 rounded-full text-inverse-on-surface font-label-sm text-label-sm flex items-center gap-1.5 shadow-md pointer-events-none">
              <Sparkles className="w-3.5 h-3.5 text-primary-fixed" />
              <span>點擊圖片放大檢視</span>
            </div>
          </div>

          {/* Project Overview & Concept 2-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter pt-2">
            <div className="flex flex-col gap-space-xs p-space-lg rounded-xl bg-surface-container-low">
              <span className="font-label-sm text-label-sm tracking-widest uppercase text-primary font-semibold">
                01 / Project Overview
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-medium">
                專案背景與核心挑戰
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-2">
                {project.description}
              </p>
            </div>

            <div className="flex flex-col gap-space-xs p-space-lg rounded-xl bg-surface-container-low">
              <span className="font-label-sm text-label-sm tracking-widest uppercase text-primary font-semibold">
                02 / Design Concept
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-medium">
                設計理念與視覺語彙
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-2">
                {project.concept}
              </p>
            </div>
          </div>

          {/* Design Process 3-Step Walkthrough */}
          {project.process && project.process.length > 0 && (
            <div className="flex flex-col gap-space-md pt-2">
              <div className="flex items-center gap-2">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">
                  Workflow Execution / 03
                </span>
                <span className="h-px flex-1 bg-outline-variant/30" />
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface font-medium">
                設計推進三部曲
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                {project.process.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-space-md rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container font-mono font-bold text-sm flex items-center justify-center mb-3">
                        {step.step || `0${idx + 1}`}
                      </div>
                      <h4 className="font-headline-sm text-headline-sm text-on-surface mb-1">
                        {step.title}
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mt-2">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Color Palette & Typography Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter pt-2">
            
            {/* Palette (7 cols) */}
            {project.palette && (
              <div className="lg:col-span-7 flex flex-col gap-3 p-space-lg rounded-xl bg-surface-container-low">
                <div className="flex items-center justify-between">
                  <h4 className="font-headline-sm text-headline-sm text-on-surface font-medium">
                    品牌專屬色彩計畫
                  </h4>
                  <span className="font-label-sm text-label-sm text-outline">點擊色碼可複製</span>
                </div>

                <div className="flex flex-col gap-2">
                  {project.palette.map((color) => (
                    <div
                      key={color.hex}
                      onClick={() => copyToClipboard(color.hex)}
                      className="p-2.5 rounded-lg bg-surface-container-lowest flex items-center justify-between cursor-pointer hover:shadow-sm transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full shadow-sm ring-1 ring-black/10 shrink-0"
                          style={{ backgroundColor: color.hex }}
                        />
                        <div className="flex flex-col">
                          <span className="font-label-md text-label-md text-on-surface font-medium">
                            {color.name}
                          </span>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">
                            {color.role}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 font-mono text-label-sm text-on-surface-variant group-hover:text-primary">
                        <span>{color.hex}</span>
                        {copiedHex === color.hex ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tools & Specs (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-space-md p-space-lg rounded-xl bg-surface-container-low">
              <div className="flex flex-col gap-3">
                <h4 className="font-headline-sm text-headline-sm text-on-surface font-medium">
                  使用軟體與工藝規格
                </h4>
                
                {/* Tools */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    軟體工具庫
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools?.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm shadow-sm"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Typography */}
                {project.typography && (
                  <div className="flex flex-col gap-1 mt-2">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                      字體規範
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface font-medium">
                      {project.typography}
                    </span>
                  </div>
                )}

                {/* Specs */}
                {project.specs && (
                  <div className="flex flex-col gap-1 mt-2">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                      裝訂與後加工
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {project.specs}
                    </span>
                  </div>
                )}
              </div>

              {/* Inquiry Action */}
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 px-space-md py-2.5 rounded-full bg-inverse-surface text-inverse-on-surface font-label-md text-label-md hover:bg-on-surface transition-all shadow-sm"
              >
                <span>以此風格展開專案討論</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Testimonial if present */}
          {project.testimonial && (
            <div className="p-space-lg rounded-xl bg-primary-container/40 border border-primary-container flex flex-col gap-2">
              <p className="font-body-md text-body-md text-on-surface italic leading-relaxed">
                “{project.testimonial.quote}”
              </p>
              <div className="flex items-center justify-between pt-2">
                <span className="font-label-md text-label-md font-medium text-on-surface">
                  {project.testimonial.author} — {project.testimonial.role}
                </span>
                <div className="flex text-amber-500">★★★★★</div>
              </div>
            </div>
          )}

          {/* Bottom Next/Prev Bar */}
          <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between">
            {prevProject ? (
              <button
                onClick={() => onSelectProject(prevProject)}
                className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface font-label-md transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>上一件：{prevProject.title}</span>
              </button>
            ) : <div />}

            {nextProject ? (
              <button
                onClick={() => onSelectProject(nextProject)}
                className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface font-label-md transition-colors"
              >
                <span>下一件：{nextProject.title}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : <div />}
          </div>

        </div>

      </div>
    </div>
  );
}
