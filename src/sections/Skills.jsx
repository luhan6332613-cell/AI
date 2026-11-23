import React from 'react';
import { Layers, Grid, ShieldCheck, ArrowRight, Clock } from 'lucide-react';

export default function Skills() {
  const services = [
    {
      num: '01',
      code: 'SYSTEM 01',
      title: '品牌視覺識別系統',
      titleEn: 'Brand Identity & Visual Guidelines',
      icon: 'token',
      iconBg: 'bg-primary-container text-on-primary-container',
      desc: '從品牌核心理念提煉出簡練深刻的象徵標誌。結合標準字造型、比例網格與精確色彩規劃，建構具擴充力與一致性的視覺基因手冊。',
      tags: ['Logo 標誌設計', '標準字型訂製', '企業色彩系統規範', '名片與信封公文', '周邊禮贈延伸物料'],
      cycle: '典型週期：3–5 週',
    },
    {
      num: '02',
      code: 'ILLUSTRATION 02',
      title: '商業與概念數位插畫',
      titleEn: 'Digital & Concept Illustration',
      icon: 'brush',
      iconBg: 'bg-secondary-container text-on-secondary-container',
      desc: '以敘事性與詩意質感為出發點，將抽象主題轉化為高張力圖像。兼具向量圖案的俐落度與數位手繪的筆觸肌理，適應各種載體。',
      tags: ['商業形象主視覺插畫', '文學書籍與繪本封面', '精緻包裝插畫', '向量品牌角色設計', '品牌官網敘事插圖'],
      cycle: '典型週期：2–3 週',
    },
    {
      num: '03',
      code: 'EDITORIAL 03',
      title: '書籍裝幀與編輯排版',
      titleEn: 'Editorial & Publication Design',
      icon: 'auto_stories',
      iconBg: 'bg-tertiary-container text-on-tertiary-container',
      desc: '講究字距、行高與空白節奏的經典編輯學。深入紙張纖維質地、裸背穿線裝訂與燙金打凸等後加工規格，將閱讀轉化為觸覺饗宴。',
      tags: ['藝文雜誌與刊物編排', '典藏藝術家畫冊', '展覽專刊與導覽手冊', '美術紙紙樣挑選與打樣', '印刷看樣與廠務把關'],
      cycle: '典型週期：4–6 週',
    },
    {
      num: '04',
      code: 'CAMPAIGN 04',
      title: '展覽海報與活動主視覺',
      titleEn: 'Poster & Key Visual Design',
      icon: 'ad_units',
      iconBg: 'bg-primary-fixed text-on-primary-fixed',
      desc: '為當代展演、音樂盛典與文化季建構第一眼定調的震撼視覺。並能迅速延展為社群動態、戶外巨幅燈箱與系列周邊宣傳品。',
      tags: ['藝術節與影展 KV 系統', '大尺寸印刷宣傳海報', '社群多比例素材延展', '票券、證件與現場展布', '動態識別輔助分鏡建議'],
      cycle: '典型週期：2–4 週',
    },
  ];

  const softwareMastery = [
    {
      code: 'Ai',
      codeBg: 'bg-primary-container text-on-primary-container',
      name: 'Adobe Illustrator (向量識別、幾何字體、包裝刀模)',
      percentage: 98,
    },
    {
      code: 'Ps',
      codeBg: 'bg-secondary-container text-on-secondary-container',
      name: 'Adobe Photoshop (合成精修、視覺調色、質感筆刷)',
      percentage: 95,
    },
    {
      code: 'Id',
      codeBg: 'bg-primary-container text-on-primary-container',
      name: 'Adobe InDesign (長篇出版品排版、主頁版型系統、印前落版)',
      percentage: 92,
    },
    {
      code: 'Pr',
      codeBg: 'bg-tertiary-container text-on-tertiary-container',
      name: 'Procreate (手繪質感插畫、概念草稿、手寫字原創)',
      percentage: 90,
    },
    {
      code: 'Fg',
      codeBg: 'bg-secondary-fixed text-on-secondary-fixed',
      name: 'Figma (數位 Design Token、響應式規範交付、團隊協作)',
      percentage: 88,
    },
  ];

  const printFinishes = [
    { name: 'Risograph 孔版印刷 (分色製版)', level: '精通熟練' },
    { name: '燙金 / 燙銀 / 燙古銅 (金屬鋅版)', level: '深入實踐' },
    { name: '盲壓打凸 / 打凹 (Deboss / Emboss)', level: '熟練精通' },
    { name: '絹印感光分色 (Silkscreen Print)', level: '專業掌握' },
    { name: '特種紙材微雕 (Laser & Die-cut)', level: '熟稔應用' },
  ];

  return (
    <section id="skills" className="w-full py-space-xl">
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin flex flex-col gap-space-xl">
        
        {/* Editorial Header Section */}
        <div className="flex flex-col gap-space-sm max-w-4xl">
          <div className="flex items-center gap-space-xs">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-surface-tint" />
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant font-semibold">
              Capabilities &amp; Core Disciplines / 03
            </span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-medium">
            專業技能與設計服務領域
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed font-light">
            涵蓋 2D 平面視覺、品牌識別系統、數位插畫創作至印刷出版工藝的完整專業範疇。以理性結構平衡感性筆觸，為每個專案注入專屬溫度。
          </p>

          {/* Metric Badges Row */}
          <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
            <div className="inline-flex items-center gap-1.5 px-space-sm py-space-xs rounded-full bg-surface-container-low text-on-surface text-label-sm font-label-sm border border-outline-variant/30">
              <span className="material-symbols-outlined text-[16px] text-surface-tint">verified</span>
              <span>8+ 年專業實務</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-space-sm py-space-xs rounded-full bg-primary-container text-on-primary-container text-label-sm font-label-sm">
              <span className="material-symbols-outlined text-[16px]">palette</span>
              <span>90+ 品牌與出版專案落地</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-space-sm py-space-xs rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-label-sm">
              <span className="material-symbols-outlined text-[16px]">print</span>
              <span>熟稔特殊印刷與特殊紙工藝</span>
            </div>
          </div>
        </div>

        {/* 4 Core Services Grid */}
        <div className="flex flex-col gap-space-md">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase font-semibold">
                01 / Services
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface font-medium">
                核心設計服務範疇
              </h3>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant hidden sm:inline-block">
              Tailored 2D Creative Solutions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {services.map((srv) => (
              <div
                key={srv.num}
                className="group relative flex flex-col justify-between p-space-lg rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all duration-300 border border-outline-variant/30"
              >
                <div className="flex flex-col gap-space-md">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${srv.iconBg}`}>
                      <span className="material-symbols-outlined text-[28px]">{srv.icon}</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant px-space-sm py-space-xs rounded-full bg-surface-container font-mono">
                      {srv.code}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-headline-sm text-headline-sm text-on-surface mb-1 group-hover:text-surface-tint transition-colors font-medium">
                      {srv.title}
                    </h4>
                    <p className="font-label-md text-label-md text-on-surface-variant">
                      {srv.titleEn}
                    </p>
                  </div>

                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {srv.desc}
                  </p>

                  <div className="flex flex-wrap gap-space-xs pt-space-xs">
                    {srv.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-space-sm py-space-xs rounded-full bg-surface-container text-on-surface text-label-sm font-label-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-space-lg pt-space-md flex items-center justify-between text-on-surface-variant border-t border-outline-variant/20">
                  <span className="font-label-sm text-label-sm flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {srv.cycle}
                  </span>
                  <a href="#contact" className="hover:text-on-surface transition-colors">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Paper & Print Texture Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter p-space-lg rounded-xl bg-surface-container-low border border-outline-variant/30">
          <div className="flex items-center gap-space-md">
            <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center shrink-0 text-surface-tint shadow-sm">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-medium">紙材選研與印刷校樣</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">親自確認每批專案的磅數、吸墨特性與手工後道。</p>
            </div>
          </div>

          <div className="flex items-center gap-space-md">
            <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center shrink-0 text-surface-tint shadow-sm">
              <Grid className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-medium">嚴謹字體排印架構</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">恪守雙語網格系統，確保長篇文本的流暢易讀性。</p>
            </div>
          </div>

          <div className="flex items-center gap-space-md">
            <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center shrink-0 text-surface-tint shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-medium">完備原始檔與版權點交</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">提供完整向量轉曲、色票標定與商業商用授權證明。</p>
            </div>
          </div>
        </div>

        {/* Technical Proficiency & Toolsets */}
        <div className="flex flex-col gap-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <span className="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase font-semibold">
                02 / Proficiency
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface font-medium">
                技能掌握度與工具庫
              </h3>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
              精確的軟體操控是創意執行的基石。從數位向量繪圖到傳統特殊孔版油墨，皆有完整把控力。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            
            {/* Software Mastery Bars (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-space-md p-space-lg rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/30">
              <div className="flex items-center justify-between pb-space-xs border-b border-outline-variant/20">
                <span className="font-headline-sm text-headline-sm text-on-surface font-medium">
                  軟體掌握度 (Software Mastery)
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-mono">
                  Evaluation 2025
                </span>
              </div>

              <div className="flex flex-col gap-4">
                {softwareMastery.map((item) => (
                  <div key={item.code} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between font-label-md text-label-md">
                      <span className="text-on-surface font-medium flex items-center gap-2">
                        <span className={`w-6 h-6 rounded ${item.codeBg} text-[11px] font-bold flex items-center justify-center shrink-0`}>
                          {item.code}
                        </span>
                        <span className="truncate max-w-md">{item.name}</span>
                      </span>
                      <span className="text-surface-tint font-mono font-semibold ml-2">
                        {item.percentage}%
                      </span>
                    </div>

                    <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                      <div
                        className="h-full bg-surface-tint rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Print Crafts & Finishes (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between p-space-lg rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/30">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <h4 className="font-headline-sm text-headline-sm text-on-surface font-medium">
                    印刷實作與特殊工藝
                  </h4>
                  <span className="material-symbols-outlined text-surface-tint">
                    precision_manufacturing
                  </span>
                </div>

                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  從數位像素回歸實體物質性，對油墨混合、撞色與特殊成型有深度落地掌控。
                </p>

                <div className="flex flex-col gap-2 pt-2">
                  {printFinishes.map((f, i) => (
                    <div
                      key={i}
                      className="p-space-sm rounded-lg bg-surface-container flex items-center justify-between"
                    >
                      <span className="font-label-md text-label-md text-on-surface font-medium">
                        {f.name}
                      </span>
                      <span className="px-space-xs py-0.5 rounded bg-primary-container text-on-primary-container font-label-sm text-label-sm font-semibold">
                        {f.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-outline-variant/20 flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                <span>印前檢核 · 刀模核對 · CMYK 特色定標</span>
                <span className="font-mono text-emerald-600">● Ready to Print</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
