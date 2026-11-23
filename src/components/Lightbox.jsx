import React, { useEffect, useState } from 'react';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Download } from 'lucide-react';

export default function Lightbox({
  isOpen,
  imageSrc,
  title,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
}) {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsZoomed(false);
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext && hasNext) onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!isOpen || !imageSrc) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-surface-container-lowest/95 backdrop-blur-xl animate-fadeIn">
      
      {/* Top Bar with Title & Close */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 px-4 py-2 rounded-full bg-surface-container-low/80 backdrop-blur-md border border-outline-variant/30">
        <span className="font-label-md text-label-md text-on-surface truncate max-w-md">
          {title || '作品圖片檢視'}
        </span>
        <button
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface transition-colors"
          title="關閉 (Esc)"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Buttons */}
      {hasPrev && (
        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-surface-container-lowest/90 hover:bg-surface-container-high shadow-lg text-on-surface transition-transform hover:scale-110 z-10"
          title="上一張"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {hasNext && (
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-surface-container-lowest/90 hover:bg-surface-container-high shadow-lg text-on-surface transition-transform hover:scale-110 z-10"
          title="下一張"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Main Image Container */}
      <div
        onClick={() => setIsZoomed(!isZoomed)}
        className="max-w-6xl max-h-[85vh] flex items-center justify-center overflow-auto cursor-zoom-in"
      >
        <img
          src={imageSrc}
          alt={title || 'Lightbox Preview'}
          className={`rounded-xl object-contain transition-transform duration-300 max-h-[80vh] shadow-2xl ${
            isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
          }`}
        />
      </div>

      {/* Floating Bottom Action Capsule */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-space-md py-space-xs rounded-full bg-inverse-surface/90 backdrop-blur-md text-inverse-on-surface flex items-center gap-4 shadow-xl border border-white/20">
        <button
          onClick={() => setIsZoomed(!isZoomed)}
          className="flex items-center gap-1.5 font-label-sm text-label-sm hover:text-primary-fixed transition-colors"
        >
          {isZoomed ? (
            <>
              <ZoomOut className="w-4 h-4" />
              <span>縮小檢視</span>
            </>
          ) : (
            <>
              <ZoomIn className="w-4 h-4" />
              <span>放大檢視</span>
            </>
          )}
        </button>

        <span className="w-px h-4 bg-white/20" />

        <a
          href={imageSrc}
          target="_blank"
          rel="noreferrer"
          download
          className="flex items-center gap-1.5 font-label-sm text-label-sm hover:text-primary-fixed transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>原圖下載</span>
        </a>
      </div>

    </div>
  );
}
