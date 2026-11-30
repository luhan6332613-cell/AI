import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check, Copy } from 'lucide-react';

export default function CaseStudy({ onOpenLightbox, onOpenProject }) {
  const [copiedHex, setCopiedHex] = useState(null);

  const heroImage =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD3qyOFEI1bQ4NDTASbSOpQZqwmCvdpDeioCDDVHZqoQtuPHYOzhIPwKz2BNu4xxSrivd4yieJGzntZKF8OcuphzpNGtuVL9Kgl4t_S2lVVlGxgP5wuWHmZbYGcAKbRQ9GveTNozgdiAgdAXzNqz-kW-dosp29R2nMdosMrErBLWRgxoMlnYS1zDnglOm4QjxKBbvhWEbrZVGIcS6rqoyzQQTWPXqmaAXn7_fKFgj4';

  const copyToClipboard = (hex) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <section id="casestudy" className="w-full bg-surface-container-low py-space-xl my-space-lg">
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
        <div className="flex flex-col gap-space-lg">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div>
              <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-primary tracking-widest uppercase mb-1 font-semibold">
                <span className="w-2 h-2 rounded-full bg-primary" />
                In-Depth Spotlight Case Study
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface font-medium">
                深度亮點剖析：Bloom &amp; Senses 品牌視覺重塑
              </h2>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
              從草圖概念、色彩調和到紙材印後加工，展示完整的 2D 平面與包裝設計推演歷程。
            </p>
          </div>

          {/* Spotlight Bento Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
            
            {/* Left: Hero Imagery & Process (7 cols) */}
            <div className="lg:col-span-7 flex flex-col rounded-xl overflow-hidden bg-surface-container-lowest shadow-md border border-outline-variant/30">
              <div
                className="relative w-full aspect-[16/10] bg-surface-container overflow-hidden group cursor-zoom-in"
                onClick={() => onOpenLightbox(heroImage, 'Bloom & Senses 品牌重塑')}
              >
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={heroImage}
                  alt="Bloom & Senses Packaging Mockup"
                />
                <div className="absolute bottom-space-md left-space-md bg-surface-container-lowest/90 backdrop-blur-md px-space-md py-space-xs rounded-full shadow-sm">
                  <span className="font-label-sm text-label-sm text-on-surface font-medium">
                    Final Production · 2023 品牌發布全系列
                  </span>
                </div>
              </div>

              <div className="p-space-lg flex flex-col gap-space-sm">
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-medium">
                  設計哲學：以無形之香，形塑有形之境
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  天然香氛品牌 Bloom &amp; Senses 面臨歐洲高度同質化市場的挑戰。我們重新梳理其「植物原生、安靜共生」的核心精神，放棄誇張的花卉圖繪，轉而提煉抽象有機線條，搭配溫暖柔和的粉白與灰調，讓使用者在接觸包裝的瞬間便感受到平靜與雅致。
                </p>

                {/* 3 Process spark steps */}
                <div className="grid grid-cols-3 gap-space-sm pt-space-xs">
                  <div className="flex flex-col p-space-sm rounded-lg bg-surface-container">
                    <span className="font-label-sm text-label-sm text-outline font-mono">01 概念線稿</span>
                    <span className="font-body-sm text-body-sm text-on-surface font-medium mt-1">
                      極簡有機輪廓
                    </span>
                  </div>
                  <div className="flex flex-col p-space-sm rounded-lg bg-surface-container">
                    <span className="font-label-sm text-label-sm text-outline font-mono">02 網格與字體</span>
                    <span className="font-body-sm text-body-sm text-on-surface font-medium mt-1">
                      定製襯線標誌
                    </span>
                  </div>
                  <div className="flex flex-col p-space-sm rounded-lg bg-surface-container">
                    <span className="font-label-sm text-label-sm text-outline font-mono">03 特殊工藝</span>
                    <span className="font-body-sm text-body-sm text-on-surface font-medium mt-1">
                      微浮雕燙古銅
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Palette & Testimonial (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-gutter">
              
              {/* Palette Card */}
              <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-md border border-outline-variant/30">
                <div className="flex items-center justify-between">
                  <span className="font-headline-sm text-headline-sm text-on-surface font-medium">
                    品牌色譜系統
                  </span>
                  <span className="font-label-sm text-label-sm text-outline">Primary Triad</span>
                </div>

                <div className="flex flex-col gap-space-sm">
                  {/* Swatch 1 */}
                  <div
                    onClick={() => copyToClipboard('#F8E8EE')}
                    className="flex items-center justify-between p-space-sm rounded-lg bg-primary-container cursor-pointer hover:shadow-sm transition-all"
                  >
                    <div className="flex items-center gap-space-sm">
                      <div className="w-8 h-8 rounded-full bg-[#F8E8EE] shadow-sm ring-1 ring-black/5" />
                      <div className="flex flex-col">
                        <span className="font-label-md text-label-md text-on-primary-container font-semibold">
                          Soft Pink / 初櫻裸粉
                        </span>
                        <span className="font-label-sm text-label-sm text-on-primary-container opacity-80">
                          外盒基底與內襯用紙
                        </span>
                      </div>
                    </div>
                    <span className="font-label-sm text-label-sm font-mono text-on-primary-container flex items-center gap-1">
                      #F8E8EE {copiedHex === '#F8E8EE' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3 h-3 opacity-60" />}
                    </span>
                  </div>

                  {/* Swatch 2 */}
                  <div
                    onClick={() => copyToClipboard('#E5F0FA')}
                    className="flex items-center justify-between p-space-sm rounded-lg bg-secondary-fixed cursor-pointer hover:shadow-sm transition-all"
                  >
                    <div className="flex items-center gap-space-sm">
                      <div className="w-8 h-8 rounded-full bg-[#E5F0FA] shadow-sm ring-1 ring-black/5" />
                      <div className="flex flex-col">
                        <span className="font-label-md text-label-md text-on-secondary-container font-semibold">
                          Soft Blue / 晨霧淡藍
                        </span>
                        <span className="font-label-sm text-label-sm text-on-secondary-container opacity-80">
                          香水副調與輔助資訊
                        </span>
                      </div>
                    </div>
                    <span className="font-label-sm text-label-sm font-mono text-on-secondary-container flex items-center gap-1">
                      #E5F0FA {copiedHex === '#E5F0FA' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3 h-3 opacity-60" />}
                    </span>
                  </div>

                  {/* Swatch 3 */}
                  <div
                    onClick={() => copyToClipboard('#33333B')}
                    className="flex items-center justify-between p-space-sm rounded-lg bg-inverse-surface text-inverse-on-surface cursor-pointer hover:shadow-sm transition-all"
                  >
                    <div className="flex items-center gap-space-sm">
                      <div className="w-8 h-8 rounded-full bg-[#33333B] shadow-sm ring-1 ring-white/20" />
                      <div className="flex flex-col">
                        <span className="font-label-md text-label-md font-semibold">
                          Dark Slate / 凝夜深岩
                        </span>
                        <span className="font-label-sm text-label-sm text-inverse-on-surface/70">
                          核心字體與燙金襯底
                        </span>
                      </div>
                    </div>
                    <span className="font-label-sm text-label-sm font-mono flex items-center gap-1">
                      #33333B {copiedHex === '#33333B' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3 h-3 opacity-60" />}
                    </span>
                  </div>
                </div>

                {/* Typography specs */}
                <div className="pt-space-xs flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm bg-surface-container-low p-space-xs rounded-lg">
                  <span>字體規範：Inter 500 / Noto Serif TC</span>
                  <span>印製認證：FSC 森林永續</span>
                </div>
              </div>

              {/* Client Testimonial Card */}
              <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-space-md border border-outline-variant/30">
                <div className="flex items-start gap-space-sm">
                  <span className="material-symbols-outlined text-primary text-2xl shrink-0 opacity-80">
                    format_quote
                  </span>
                  <p className="font-body-md text-body-md text-on-surface italic leading-relaxed">
                    「柯亭對 2D 視覺的敏銳度遠超出一般平面排版。她為我們創造的不僅是一套包裝，更是一種安靜而高雅的生活方式。產品上市三個月內在倫敦專櫃售罄，視覺力功不可沒。」
                  </p>
                </div>

                <div className="flex items-center justify-between pt-space-xs border-t border-outline-variant/20">
                  <div className="flex items-center gap-space-sm">
                    <div className="w-9 h-9 rounded-full bg-secondary-fixed flex items-center justify-center font-headline-sm text-headline-sm text-on-secondary-container font-medium">
                      E
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md text-on-surface font-medium">
                        Elena Vance
                      </span>
                      <span className="font-label-sm text-label-sm text-outline">
                        Bloom &amp; Senses 品牌總監
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 text-amber-500 text-sm">
                    ★★★★★
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Collaborative Opportunity Banner */}
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary-container/70 via-surface-container to-secondary-fixed/50 p-space-lg lg:p-space-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter shadow-sm border border-outline-variant/30 mt-4">
            
            {/* Waveform SVG Accent */}
            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none hidden lg:block">
              <svg className="w-full h-full text-on-surface" fill="none" viewBox="0 0 400 400">
                <circle cx="200" cy="200" r="180" stroke="currentColor" strokeDasharray="8 8" strokeWidth="2" />
                <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="200" cy="200" r="80" stroke="currentColor" strokeWidth="2" />
                <path d="M50 200 C 120 120, 280 280, 350 200" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </div>

            <div className="max-w-xl flex flex-col gap-space-xs z-10">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-semibold">
                Collaborative Opportunity
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-medium">
                有令人興奮的新專案想討論嗎？
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                無論是全新品牌識別籌備、書籍裝幀出版，或特定插畫委託，歡迎隨時預約聊聊。我們一同創造具備傳承溫度的設計。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-space-sm z-10">
              <a
                href="#contact"
                className="px-space-lg py-space-sm rounded-full bg-inverse-surface text-inverse-on-surface font-label-md text-label-md hover:bg-on-surface transition-all shadow-md flex items-center gap-space-xs"
              >
                <span>開始合作對話</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#about"
                className="px-space-md py-space-sm rounded-full bg-surface-container-lowest text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors shadow-sm border border-outline-variant/30"
              >
                瀏覽設計師歷程
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
