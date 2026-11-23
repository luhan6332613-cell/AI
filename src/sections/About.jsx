import React, { useState } from 'react';
import { Download, CheckCircle, RefreshCw, MapPin, Mail, ArrowRight } from 'lucide-react';

export default function About({ onOpenLightbox }) {
  const [downloadStatus, setDownloadStatus] = useState('idle'); // 'idle' | 'loading' | 'success'

  const handleDownload = (e) => {
    e.preventDefault();
    if (downloadStatus !== 'idle') return;

    setDownloadStatus('loading');
    setTimeout(() => {
      setDownloadStatus('success');
      // Create a mock download trigger
      const element = document.createElement('a');
      const file = new Blob([
        `林以晨 Yi-Chen Lin - Senior 2D Graphic Designer & Illustrator\nPortfolio Dossier & Press Kit 2025\nTaipei, Taiwan / Available Worldwide\nContact: contact@studiolin.design\n\nExperience: 7+ Years in Brand Identity, Digital Illustration, Editorial Design, and Fine Packaging.`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = 'Yi-Chen-Lin-Design-Portfolio-2025.txt';
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      setTimeout(() => {
        setDownloadStatus('idle');
      }, 3000);
    }, 1000);
  };

  const avatarUrl =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDiDTthK0xBlLDJOWeOxFctwj9q2ewKx896Dgs0LmWpKzmz3Du8C8ou3mi6tZIuAd34ep1rkmGMOg0qJaYCxjfuZYQTpYSO7C8aUrerXycxRLxfIk12jWPacLG-pLS5B0oBABR_ZCVsmrz_JXhAZVq_m6Gq_52AnZr8c8tuPpXOcu_AkgcYTyfwD04lSrC5CAsmqTWTvyhzP3jVRY14b3UqtUaLON5jNf6IMrQjNM8';

  return (
    <section id="about" className="relative w-full overflow-hidden py-space-xl">
      {/* Decorative Orbs */}
      <div className="absolute top-10 right-1/4 w-96 h-96 rounded-full bg-primary-container/40 blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-secondary-container/40 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin flex flex-col gap-space-xl">
        
        {/* 01. Hero Profile Section */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-16">
          
          {/* Left: Portrait with soft organic framing & metadata */}
          <div className="w-full lg:w-5/12 flex flex-col items-center lg:items-start">
            <div className="relative group">
              {/* Gradient glow */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-primary-fixed to-secondary-fixed rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div
                className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-2 bg-surface-container-lowest/80 backdrop-blur-md shadow-xl flex items-center justify-center cursor-zoom-in"
                onClick={() => onOpenLightbox && onOpenLightbox(avatarUrl, '林以晨 Yi-Chen Lin')}
              >
                <img
                  alt="林以晨 Yi-Chen Lin - Senior 2D Graphic Designer & Illustrator"
                  className="w-full h-full object-cover rounded-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  src={avatarUrl}
                />
                
                {/* Floating status pill */}
                <div className="absolute -bottom-2 sm:bottom-2 bg-surface-container-lowest/90 backdrop-blur-md px-space-md py-1.5 rounded-full shadow-md flex items-center gap-2 border border-outline-variant/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
                    Available for Q2 Projects
                  </span>
                </div>
              </div>
            </div>

            {/* Identity Cardlet */}
            <div className="mt-8 flex flex-col items-center lg:items-start text-center lg:text-left gap-1">
              <div className="flex items-center gap-space-xs">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">
                  Profile &amp; Biography
                </span>
                <span className="text-outline-variant font-label-sm text-label-sm">/ 02</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mt-1 font-medium">
                林以晨 <span className="font-headline-md text-headline-md text-on-surface-variant font-light">Yi-Chen Lin</span>
              </h2>
              <p className="font-label-md text-label-md text-primary font-medium tracking-wide">
                Senior 2D Graphic Designer &amp; Illustrator
              </p>
              <div className="flex items-center gap-1.5 mt-2 text-on-surface-variant">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="font-body-sm text-body-sm">Taipei, Taiwan / Available Worldwide</span>
              </div>
            </div>
          </div>

          {/* Right: Statement & Bio Story */}
          <div className="w-full lg:w-7/12 flex flex-col gap-space-lg lg:pt-4">
            
            {/* Oversized Quote */}
            <div className="relative bg-surface-container-low/80 rounded-xl p-space-lg lg:p-10 shadow-sm border border-outline-variant/30">
              <span className="absolute -top-5 left-6 text-6xl text-primary-fixed-dim select-none font-serif leading-none">“</span>
              <blockquote className="font-headline-md text-headline-md text-on-surface leading-relaxed font-normal tracking-tight relative z-10 pt-2">
                以減法美學提煉視覺精華，讓每個設計細節都有其存在的呼吸感。
              </blockquote>
              <p className="font-label-sm text-label-sm tracking-widest uppercase text-on-surface-variant mt-4 text-right">
                — Design Principle
              </p>
            </div>

            {/* Bio Story Prose */}
            <div className="flex flex-col gap-space-md text-on-surface-variant leading-relaxed">
              <p className="font-body-lg text-body-lg text-on-surface font-light">
                最初手握針筆在素描本上細摹線條的純粹，至今依然是我創作時的核心脈動。從紙本插畫出發，逐漸將這份溫潤手感延展至現代品牌識別、書籍裝幀與數位視覺架構。
              </p>
              <p className="font-body-md text-body-md">
                我相信真正的視覺力量不在於堆砌繁複的裝飾，而在於將雜訊濾除後，讓核心訊息與觀者產生毫無隔閡的情感共振。每一組字體的字距、每一抹色彩的明度層次，都是深思熟慮後的微小平衡。
              </p>
              <p className="font-body-md text-body-md">
                歷經逾七年跨界設計實踐，曾為精品品牌、獨立藝文機構與國際出版刊物打造辨識度極高且內斂優雅的視覺系統。
              </p>
            </div>

            {/* Quick Stat Capsules */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm border border-outline-variant/30 flex flex-col">
                <span className="font-headline-md text-headline-md text-on-surface font-semibold">7+</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant mt-1">年設計實踐經驗</span>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm border border-outline-variant/30 flex flex-col">
                <span className="font-headline-md text-headline-md text-on-surface font-semibold">60+</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant mt-1">品牌與出版企劃</span>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm border border-outline-variant/30 flex flex-col">
                <span className="font-headline-md text-headline-md text-on-surface font-semibold">100%</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant mt-1">原創美學承諾</span>
              </div>
            </div>

          </div>
        </div>

        {/* 02. Design Philosophy Section (三大核心設計理念) */}
        <div className="pt-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-label-sm text-label-sm tracking-widest uppercase text-on-surface-variant font-semibold">
                Core Philosophy / 02
              </span>
              <h3 className="font-headline-lg text-headline-lg text-on-surface tracking-tight mt-1 font-medium">
                三大核心設計理念
              </h3>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
              不隨波逐流，堅持從本質出發，構築具備長久生命力與精神共鳴的視覺語言。
            </p>
          </div>

          {/* Bento Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            
            {/* Philosophy 01 */}
            <div className="group bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between relative overflow-hidden border border-outline-variant/30">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/40 rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-700" />
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-label-sm text-label-sm font-semibold px-space-sm py-0.5 rounded-full bg-primary-container text-on-primary-container">
                    01
                  </span>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-2xl">
                    crop_free
                  </span>
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2 font-medium">
                  極簡留白
                </h4>
                <p className="font-label-md text-label-md text-primary mb-4 uppercase tracking-wider font-medium">
                  Intentional Whitespace
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  留白不是空白，而是讓訊息與視覺呼吸的容器。透過精確的空間張力，凸顯真正重要的核心內容，創造從容、寧靜且具深度的閱讀感受。
                </p>
              </div>
              <div className="pt-8 mt-6 flex items-center gap-2 text-outline-variant group-hover:text-primary transition-colors">
                <span className="w-8 h-[1px] bg-current" />
                <span className="font-label-sm text-label-sm tracking-wider">SPACE AS DIALOGUE</span>
              </div>
            </div>

            {/* Philosophy 02 */}
            <div className="group bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between relative overflow-hidden border border-outline-variant/30">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/50 rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-700" />
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-label-sm text-label-sm font-semibold px-space-sm py-0.5 rounded-full bg-secondary-container text-on-secondary-container">
                    02
                  </span>
                  <span className="material-symbols-outlined text-outline group-hover:text-secondary transition-colors text-2xl">
                    auto_stories
                  </span>
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2 font-medium">
                  故事驅動
                </h4>
                <p className="font-label-md text-label-md text-secondary mb-4 uppercase tracking-wider font-medium">
                  Story-driven Visuals
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  每個線條與色彩皆源於品牌深層文化。拒絕公式化套版，深入探詢對象背後的人文歷史、信念與情感，轉譯為獨一無二的視覺圖象。
                </p>
              </div>
              <div className="pt-8 mt-6 flex items-center gap-2 text-outline-variant group-hover:text-secondary transition-colors">
                <span className="w-8 h-[1px] bg-current" />
                <span className="font-label-sm text-label-sm tracking-wider">NARRATIVE ROOTS</span>
              </div>
            </div>

            {/* Philosophy 03 */}
            <div className="group bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between relative overflow-hidden border border-outline-variant/30">
              <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-container/50 rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-700" />
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-label-sm text-label-sm font-semibold px-space-sm py-0.5 rounded-full bg-tertiary-container text-on-tertiary-container">
                    03
                  </span>
                  <span className="material-symbols-outlined text-outline group-hover:text-tertiary transition-colors text-2xl">
                    draw
                  </span>
                </div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2 font-medium">
                  永續美感
                </h4>
                <p className="font-label-md text-label-md text-tertiary mb-4 uppercase tracking-wider font-medium">
                  Timeless Craftsmanship
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  追求不隨流行起伏而褪色的經典美學。專注於扎實的版面比例、考究的紙質媒材觸感與色彩微溫，打造十年後依然耐人尋味的純粹作品。
                </p>
              </div>
              <div className="pt-8 mt-6 flex items-center gap-2 text-outline-variant group-hover:text-tertiary transition-colors">
                <span className="w-8 h-[1px] bg-current" />
                <span className="font-label-sm text-label-sm tracking-wider">CLASSIC LONGEVITY</span>
              </div>
            </div>

          </div>
        </div>

        {/* 03. Studio & Workspace Instruments Matrix */}
        <div className="bg-surface-container-low rounded-xl p-space-lg lg:p-12 shadow-sm border border-outline-variant/30">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-label-sm text-label-sm tracking-widest uppercase text-on-surface-variant font-semibold">
                  Workflow &amp; Instruments / 03
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface tracking-tight mt-1 font-medium">
                工作日常與創作工具箱
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 max-w-xl">
                在數位與類比之間切換，以嚴謹的手藝結合當代數位設計流程，使靈感毫無阻礙地流淌。
              </p>
            </div>

            <span className="px-space-md py-space-xs rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm shadow-sm flex items-center gap-1.5 border border-outline-variant/30">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Hardware &amp; Software Matrix
            </span>
          </div>

          {/* 5 Tool Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:-translate-y-1 transition-transform flex flex-col justify-between border border-outline-variant/30">
              <div>
                <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container mb-4">
                  <span className="material-symbols-outlined text-[20px]">tablet_mac</span>
                </div>
                <h5 className="font-headline-sm text-headline-sm text-on-surface font-medium">iPad Pro &amp; Pencil</h5>
                <p className="font-label-sm text-label-sm text-primary mt-1 font-medium">Procreate &amp; Sketches</p>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-4 leading-relaxed">
                隨時捕捉靈光乍現的線稿、手繪符號與有機質感的初期探索。
              </p>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:-translate-y-1 transition-transform flex flex-col justify-between border border-outline-variant/30">
              <div>
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container mb-4">
                  <span className="material-symbols-outlined text-[20px]">photo_library</span>
                </div>
                <h5 className="font-headline-sm text-headline-sm text-on-surface font-medium">Adobe Suite</h5>
                <p className="font-label-sm text-label-sm text-secondary mt-1 font-medium">AI / PS / ID</p>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-4 leading-relaxed">
                向量構圖、高精度修圖與書籍裝幀排版的主力核心中樞。
              </p>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:-translate-y-1 transition-transform flex flex-col justify-between border border-outline-variant/30">
              <div>
                <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container mb-4">
                  <span className="material-symbols-outlined text-[20px]">draw</span>
                </div>
                <h5 className="font-headline-sm text-headline-sm text-on-surface font-medium">Wacom Screen</h5>
                <p className="font-label-sm text-label-sm text-tertiary mt-1 font-medium">Color Calibration</p>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-4 leading-relaxed">
                細緻筆觸校準與大幅面商業插畫的精確控筆工具。
              </p>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:-translate-y-1 transition-transform flex flex-col justify-between border border-outline-variant/30">
              <div>
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed mb-4">
                  <span className="material-symbols-outlined text-[20px]">grid_view</span>
                </div>
                <h5 className="font-headline-sm text-headline-sm text-on-surface font-medium">Figma</h5>
                <p className="font-label-sm text-label-sm text-on-primary-fixed mt-1 font-medium">Design Systems</p>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-4 leading-relaxed">
                品牌視覺指南、版面格點規範與多屏適配協作溝通。
              </p>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:-translate-y-1 transition-transform flex flex-col justify-between border border-outline-variant/30">
              <div>
                <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-4">
                  <span className="material-symbols-outlined text-[20px]">print</span>
                </div>
                <h5 className="font-headline-sm text-headline-sm text-on-surface font-medium">孔版印刷</h5>
                <p className="font-label-sm text-label-sm text-on-secondary-fixed mt-1 font-medium">Risograph Craft</p>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-4 leading-relaxed">
                沉迷於油墨錯位與細緻網點帶來的獨特偶發手工溫潤感。
              </p>
            </div>

          </div>
        </div>

        {/* 04. Call to Action / Interactive Resume Download */}
        <div className="relative bg-surface-container-lowest rounded-xl p-space-lg lg:p-14 shadow-lg overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 border border-outline-variant/30">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-primary-container/50 blur-3xl pointer-events-none" />

          <div className="flex flex-col gap-2 max-w-xl z-10 text-center lg:text-left">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-semibold">
              Portfolio Dossier &amp; Press
            </span>
            <h3 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-medium">
              準備好探索更深入的創作脈絡？
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1 leading-relaxed">
              下載完整設計履歷履程、專案案例分析與高清出版作品集（PDF，含未公開獨立出版企劃）。
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 z-10">
            {/* Download CTA with Micro-interaction */}
            <button
              onClick={handleDownload}
              disabled={downloadStatus === 'loading'}
              className="group inline-flex items-center gap-space-sm px-space-lg py-3.5 rounded-full bg-inverse-surface text-inverse-on-surface font-label-md text-label-md shadow-md hover:bg-on-surface hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-300"
            >
              {downloadStatus === 'loading' ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>準備檔案中...</span>
                </>
              ) : downloadStatus === 'success' ? (
                <>
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span>已開始下載！</span>
                </>
              ) : (
                <>
                  <Download className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-0.5" />
                  <span>下載完整簡歷 &amp; 媒體包</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant font-mono">
                    PDF 18MB
                  </span>
                </>
              )}
            </button>

            {/* Inquire CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-space-md py-3.5 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>預約專案諮詢</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
