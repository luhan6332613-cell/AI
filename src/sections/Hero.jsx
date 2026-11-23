import React from 'react';
import { ArrowDown, Sparkles, Award } from 'lucide-react';

export default function Hero({ lang = 'zh' }) {
  return (
    <section className="relative w-full overflow-hidden pt-space-lg lg:pt-space-xl pb-space-lg">
      {/* Top Ambient Glows */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-primary-container/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-12 right-10 w-[420px] h-[280px] bg-secondary-fixed/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter">
          
          {/* Left: Main Editorial Titles & Introduction */}
          <div className="max-w-3xl flex flex-col gap-space-sm">
            
            {/* Curated Badge */}
            <div className="inline-flex items-center gap-space-xs self-start px-space-md py-1 rounded-full bg-primary-container text-on-primary-container shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="font-label-sm text-label-sm uppercase tracking-wider font-medium">
                Curated Portfolio 2024–2025
              </span>
            </div>

            {/* Display Headings */}
            <h1 className="font-display text-display text-on-surface tracking-tight mt-space-xs leading-none">
              探索視覺與情感的純粹交會
              <span className="block text-primary font-headline-lg text-headline-lg mt-2 font-normal opacity-90">
                — 2D 平面與插畫設計作品展
              </span>
            </h1>

            {/* Subtitle */}
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed mt-space-xs font-light">
              專注於品牌視覺識別、數位插畫與書籍包裝設計，以極簡純粹的語言傳遞深刻故事。捕捉紙本溫潤與數位敏銳的感性平衡。
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#works"
                className="inline-flex items-center gap-2 px-space-lg py-3 rounded-full bg-inverse-surface text-inverse-on-surface font-label-md text-label-md hover:bg-on-surface hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
              >
                <span>瀏覽精選作品 View Works</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 px-space-md py-3 rounded-full bg-surface-container-low text-on-surface font-label-md text-label-md hover:bg-surface-container-highest transition-colors border border-outline-variant/30"
              >
                <span>關於設計師 About Me</span>
              </a>
            </div>

          </div>

          {/* Right: Fast Stats & Credibility Pill */}
          <div className="flex flex-col gap-space-xs shrink-0 pb-1">
            <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-xs max-w-sm border border-outline-variant/30">
              <div className="flex items-center gap-space-xs text-on-surface">
                <Award className="w-4 h-4 text-primary" />
                <span className="font-label-md text-label-md font-medium">設計里程碑摘要</span>
              </div>

              <p className="font-body-sm text-body-sm text-on-surface-variant">
                100% 原創設計 · 7 年跨國專案經驗 · 20+ 獲獎品牌案例
              </p>

              <div className="flex items-center gap-space-md pt-space-xs mt-space-xs bg-surface-container-lowest/60 p-space-xs rounded-lg">
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">42+</span>
                  <span className="font-label-sm text-label-sm text-outline">品牌識別</span>
                </div>
                <div className="w-px h-6 bg-outline-variant/40" />
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">18</span>
                  <span className="font-label-sm text-label-sm text-outline">出版書籍</span>
                </div>
                <div className="w-px h-6 bg-outline-variant/40" />
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">99%</span>
                  <span className="font-label-sm text-label-sm text-outline">滿意交付</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
