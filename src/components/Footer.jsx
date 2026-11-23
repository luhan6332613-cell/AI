import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer({ lang = 'zh' }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { name: 'Behance', url: 'https://behance.net' },
    { name: 'Dribbble', url: 'https://dribbble.com' },
    { name: 'Instagram', url: 'https://instagram.com' },
    { name: 'LinkedIn', url: 'https://linkedin.com' },
    { name: 'Pinkoi Shop', url: 'https://pinkoi.com' },
  ];

  return (
    <footer className="w-full bg-surface-container-low pt-space-xl pb-space-lg mt-space-xl shadow-[0_-1px_12px_rgba(51,51,59,0.03)] border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin flex flex-col gap-space-lg">
        
        {/* Top Row: Brand & Socials */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-sm">
              <img
                alt="Studio Lin Monogram Logo"
                className="h-6 w-auto object-contain opacity-80"
                src="https://lh3.googleusercontent.com/aida/ALJJyrDbKXsCQPM1uNyiy-uOyGcLD-SOxQfQt3zv1_SUxB-rIFponrE5TBOBzFqBgLr1zAc_AMIqt5lZpRErokhq-s6OkSzGoNhMy8zNp38yTsNrf6PZGDCgBxTLDSaXhSy9lltobVrQCEKDqSKXhHGwg7hoAggBtILzy73QbducNuQizCKtREu7SeRC3-EAFMUSqpXiiFmPr6kTloqnXaEVpanx7QUKtkKwaHZCHUcRhoeg"
              />
              <span className="font-headline-sm text-headline-sm text-on-surface font-medium">
                Studio Lin 視覺工作室
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md leading-relaxed">
              專注於品牌識別、平面出版、數位插畫與展演視覺策劃。以溫潤細膩的視覺語彙，記錄純粹的設計美學。
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-space-sm">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="px-space-md py-space-xs rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary-container transition-all shadow-sm hover:scale-105"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-outline-variant/30" />

        {/* Bottom Row: Copyright, Nav & Scroll to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-space-sm">
          <p className="font-body-sm text-body-sm text-on-surface-variant text-center sm:text-left">
            © 2025 林品萱 PIN-HSUAN LIN. All rights reserved. Taipei, Taiwan.
          </p>

          <div className="flex items-center gap-space-md">
            <a
              href="#works"
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              作品總覽
            </a>
            <span className="text-outline-variant">•</span>
            <a
              href="#about"
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              簡介履歷
            </a>
            <span className="text-outline-variant">•</span>
            <a
              href="#contact"
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              諮詢預約
            </a>
            <span className="text-outline-variant">•</span>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded-full bg-surface-container hover:bg-surface-container-highest text-on-surface transition-colors"
              title="回到頁首 Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
