import React from 'react';
import { LayoutGrid } from 'lucide-react';

export default function ProjectFilter({
  categories = [],
  activeCategory = 'all',
  onSelectCategory,
  count = 0,
}) {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md w-full">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              type="button"
              className={`px-space-md py-space-xs rounded-full font-label-md text-label-md transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-inverse-surface text-inverse-on-surface shadow-sm font-semibold scale-[1.02]'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Counter */}
      <div className="flex items-center gap-1.5 text-outline font-label-sm text-label-sm self-end md:self-auto shrink-0 bg-surface-container-low px-3 py-1 rounded-full">
        <LayoutGrid className="w-3.5 h-3.5" />
        <span>顯示 {count} 個精選專案</span>
      </div>
    </div>
  );
}
