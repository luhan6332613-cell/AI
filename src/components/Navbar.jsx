import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ currentSection, lang, onToggleLang }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'works', labelZh: '精選作品 Works', labelEn: 'Works' },
    { id: 'casestudy', labelZh: '深度案例 Spotlight', labelEn: 'Spotlight' },
    { id: 'about', labelZh: '關於我 About', labelEn: 'About' },
    { id: 'skills', labelZh: '專業技能 Skills', labelEn: 'Skills' },
    { id: 'contact', labelZh: '聯絡合作 Contact', labelEn: 'Contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-surface-container-lowest/90 backdrop-blur-md shadow-[0_4px_20px_rgba(51,51,59,0.06)]' 
        : 'bg-surface-container-lowest/85 backdrop-blur-md shadow-[0_1px_8px_rgba(51,51,59,0.04)]'
    }`}>
      <div className="h-20 max-w-7xl mx-auto px-margin-mobile lg:px-margin flex items-center justify-between gap-gutter">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-space-sm shrink-0">
          <a href="#" className="flex items-center gap-space-sm group">
            <img
              alt="Studio Lin Monogram Logo"
              className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida/ALJJyrDbKXsCQPM1uNyiy-uOyGcLD-SOxQfQt3zv1_SUxB-rIFponrE5TBOBzFqBgLr1zAc_AMIqt5lZpRErokhq-s6OkSzGoNhMy8zNp38yTsNrf6PZGDCgBxTLDSaXhSy9lltobVrQCEKDqSKXhHGwg7hoAggBtILzy73QbducNuQizCKtREu7SeRC3-EAFMUSqpXiiFmPr6kTloqnXaEVpanx7QUKtkKwaHZCHUcRhoeg"
            />
            <div className="flex flex-col">
              <span className="font-headline-sm text-headline-sm tracking-tight text-on-surface leading-tight font-medium">
                林品萱 PIN-HSUAN
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant font-normal">
                2D Graphic &amp; Visual Design
              </span>
            </div>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-space-xs p-space-xs bg-surface-container-low/80 backdrop-blur-sm rounded-full border border-outline-variant/20 shadow-sm">
          {navItems.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-space-md py-space-xs font-label-md text-label-md rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container font-semibold shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
                }`}
              >
                {lang === 'en' ? item.labelEn : item.labelZh}
              </a>
            );
          })}
        </nav>

        {/* Right Action Icons & Controls */}
        <div className="flex items-center gap-space-sm shrink-0">
          {/* Language Switcher */}
          <button
            onClick={onToggleLang}
            type="button"
            className="px-space-sm py-space-xs font-label-sm text-label-sm tracking-wider rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors border border-outline-variant/30"
            title="切換語言 Toggle Language"
          >
            {lang === 'zh' ? '繁中 / EN' : 'EN / 繁中'}
          </button>

          {/* Profile Status Badge */}
          <div className="relative flex items-center group cursor-pointer" title="林品萱 - 目前接受專案委託 (Open for freelance)">
            <img
              alt="Profile avatar"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-container/60 transition-transform group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiDTthK0xBlLDJOWeOxFctwj9q2ewKx896Dgs0LmWpKzmz3Du8C8ou3mi6tZIuAd34ep1rkmGMOg0qJaYCxjfuZYQTpYSO7C8aUrerXycxRLxfIk12jWPacLG-pLS5B0oBABR_ZCVsmrz_JXhAZVq_m6Gq_52AnZr8c8tuPpXOcu_AkgcYTyfwD04lSrC5CAsmqTWTvyhzP3jVRY14b3UqtUaLON5jNf6IMrQjNM8"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-surface-container-lowest animate-pulse" />
          </div>

          {/* Desktop CTA Button */}
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-space-md py-space-xs rounded-full bg-inverse-surface text-inverse-on-surface font-label-md text-label-md hover:bg-on-surface hover:shadow-md transition-all active:scale-95"
          >
            <span>{lang === 'en' ? "Let's Talk" : "聯絡預約 Let's Talk"}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-full text-on-surface hover:bg-surface-container transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest/95 backdrop-blur-xl border-b border-outline-variant/30 px-margin-mobile py-space-md shadow-lg animate-fadeIn">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-body-md font-medium transition-colors ${
                  currentSection === item.id
                    ? 'bg-primary-container text-on-primary-container font-semibold'
                    : 'text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {lang === 'en' ? item.labelEn : item.labelZh}
              </a>
            ))}
            <div className="pt-2 border-t border-outline-variant/20 flex items-center justify-between mt-2">
              <span className="text-body-sm text-on-surface-variant">狀態：接受 2025 第二季專案</span>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-full bg-inverse-surface text-inverse-on-surface text-label-md font-medium"
              >
                預約諮詢
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
