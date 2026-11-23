import React, { useState } from 'react';
import {
  Copy,
  Check,
  MapPin,
  Clock,
  ChevronDown,
  Lock,
  Send,
  CheckCircle,
  Sparkles,
  RefreshCw,
  Mail,
  ShieldCheck,
} from 'lucide-react';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    services: ['brand'],
    budget: '60-120k',
    timeline: '2-3months',
    discovery: 'behance',
    brief: '',
  });

  const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const studioEmail = 'contact@studiolin.design';

  const copyEmail = () => {
    navigator.clipboard.writeText(studioEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleServiceChange = (serviceId) => {
    setFormData((prev) => {
      const exists = prev.services.includes(serviceId);
      if (exists) {
        if (prev.services.length === 1) return prev; // Keep at least one
        return { ...prev, services: prev.services.filter((s) => s !== serviceId) };
      } else {
        return { ...prev, services: [...prev.services, serviceId] };
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Form validations
    if (!formData.name.trim()) {
      setErrorMessage('請填寫姓名或品牌名稱');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMessage('請填寫正確有效的電子郵件格式');
      return;
    }
    if (!formData.brief.trim() || formData.brief.trim().length < 5) {
      setErrorMessage('專案簡述請至少輸入 5 個字元');
      return;
    }

    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setFormData({
        name: '',
        email: '',
        services: ['brand'],
        budget: '60-120k',
        timeline: '2-3months',
        discovery: 'behance',
        brief: '',
      });
    }, 1200);
  };

  const faqs = [
    {
      q: '合作流程與報價方式？',
      a: '收到您的需求後，我們將於 2 個工作天內依專案範圍評估並提供初步規劃與正式估價單。確認委託後簽署合約並收取 50% 訂金即正式排入工期。',
    },
    {
      q: '接受海外與跨國專案嗎？',
      a: '是的，我們擁有豐富跨國合作經驗（包含港澳、日本及北美客戶）。溝通可透過 Zoom、Google Meet 或 Slack 進行，並支援美金匯款 (Wise / Wire Transfer)。',
    },
    {
      q: '通常製作週期需要多久？',
      a: '完整品牌識別規劃通常約需 4–8 週；單幅主視覺插畫約 2–3 週；書籍或包裝設計則依品項規格約 3–5 週不等。若有特殊急件需求請於表單註明。',
    },
  ];

  const workflowSteps = [
    { step: 'STEP 01', title: '需求梳理 & 報價', desc: '線上訪談釐清目標、確認交付規格並簽署合約收取訂金。' },
    { step: 'STEP 02', title: '概念發想 & Moodboard', desc: '建立情緒板、色彩定義與風格草圖，對齊視覺調性共識。' },
    { step: 'STEP 03', title: '視覺提案初稿', desc: '呈現 2 組具完整應用情境的視覺雛形，深入討論調整細節。' },
    { step: 'STEP 04', title: '細部雕琢 & 修正', desc: '包含 2 次完整階段性校修，確認字體、印刷色票及幾何細部。' },
    { step: 'STEP 05', title: '完稿交付 & 授權書', desc: '結清尾款，交付完整向量原檔、規範手冊與商業授權證明。' },
  ];

  return (
    <section id="contact" className="w-full py-space-xl relative overflow-hidden">
      {/* Decorative ambient glows */}
      <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-primary-container/40 blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-48 right-0 w-[28rem] h-[28rem] rounded-full bg-secondary-container/40 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin flex flex-col gap-space-xl">
        
        {/* Editorial Heading & Availability */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter">
          <div className="flex flex-col gap-space-sm max-w-3xl">
            <div className="inline-flex items-center gap-space-xs self-start px-space-md py-space-xs rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm tracking-widest uppercase font-semibold">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Booking Q2 2025 / 預約排程中
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-medium">
              攜手開啟新的視覺故事
              <span className="block font-headline-md text-headline-md text-on-surface-variant font-normal mt-space-xs">
                Let's Collaborate on Your Next Visual Project
              </span>
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed font-light">
              目前開放接受 2025 年度第二季商業委託、品牌識別顧問與插畫專案預約。無論是全新品牌孵化或既有形象重構，皆歡迎來信聊聊。
            </p>
          </div>

          {/* Response window */}
          <div className="p-space-md rounded-xl bg-surface-container-low flex items-center gap-space-md shadow-sm shrink-0 border border-outline-variant/30">
            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                Response Window
              </span>
              <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                24 – 48 hrs
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                通常於工作日內回覆
              </span>
            </div>
          </div>
        </div>

        {/* Two-Column Grid: Left Info & FAQ / Right Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-space-lg">
            
            {/* Direct Email Card */}
            <div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col gap-space-md shadow-sm border border-outline-variant/30">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant font-semibold">
                  Direct Mail
                </span>
                <Mail className="w-4 h-4 text-on-surface-variant" />
              </div>

              <div className="flex flex-col gap-space-xs">
                <div className="flex items-center justify-between bg-surface-container-lowest p-space-sm rounded-lg shadow-sm border border-outline-variant/30">
                  <span className="font-headline-sm text-headline-sm text-on-surface select-all font-mono tracking-tight truncate">
                    {studioEmail}
                  </span>
                  <button
                    onClick={copyEmail}
                    type="button"
                    className={`ml-space-sm px-space-md py-space-xs rounded-full font-label-sm text-label-sm transition-all flex items-center gap-1.5 shrink-0 ${
                      copiedEmail
                        ? 'bg-primary-container text-on-primary-container font-semibold'
                        : 'bg-secondary-container text-on-secondary-container hover:bg-primary-container'
                    }`}
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedEmail ? '已複製！' : '複製'}</span>
                  </button>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  亦可直接附上 RFP、企劃簡報或參考資料寄送至上方信箱。
                </p>
              </div>

              {/* Location & Time */}
              <div className="pt-space-sm flex flex-col gap-space-sm border-t border-outline-variant/20">
                <div className="flex items-center gap-space-sm text-on-surface">
                  <MapPin className="w-4 h-4 text-on-surface-variant shrink-0" />
                  <span className="font-body-md text-body-md font-medium">台北市大安區青田街 / Taipei, Taiwan</span>
                </div>
                <div className="flex items-center gap-space-sm text-on-surface-variant">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span className="font-body-sm text-body-sm">週一至週五 10:00 – 18:30 (GMT+8)</span>
                </div>
              </div>

              {/* Socials */}
              <div className="pt-space-xs flex flex-col gap-space-xs border-t border-outline-variant/20">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">
                  Elsewhere
                </span>
                <div className="flex flex-wrap gap-2">
                  {['Behance', 'Dribbble', 'Instagram', 'LinkedIn', 'Pinkoi Shop'].map((net) => (
                    <a
                      key={net}
                      href={`https://${net.toLowerCase().replace(' ', '')}.com`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-space-md py-space-xs rounded-full bg-surface-container-highest text-on-surface font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary-container transition-colors"
                    >
                      {net}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Studio Location Map Box */}
            <div className="rounded-xl overflow-hidden bg-surface-container-low p-space-sm flex flex-col gap-space-xs shadow-sm border border-outline-variant/30">
              <div
                className="w-full h-44 bg-cover bg-center rounded-lg relative overflow-hidden"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC704wYtfqAhEuJjc149ijk87h46jgTrUsRvm_BxNL3qy9ZbPmy1Lubv17t9XULxvoN9G7XMuW4iImLB80dPw4V8Th2nPMIA2GV8-cXNSalvMVmgOqrpwyPGAGRZ3th-ud7-gyeGt-0JlNh9fZAYcw8Pm3zqNt-r1l0-o_tPMtYvKJfe5oAtryfqXsKzxYYjHN39JouRV-IQv_MWgKl0DH355-GEWFzh9NCjZ5mrw8')`,
                }}
              >
                <div className="absolute inset-0 bg-inverse-surface/10 flex items-center justify-center pointer-events-none">
                  <div className="px-space-md py-space-xs rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center gap-space-xs text-on-surface">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                    <span className="font-label-sm text-label-sm font-semibold">
                      Studio Lin · 青田街工作空間
                    </span>
                  </div>
                </div>
              </div>
              <div className="px-space-sm py-space-xs flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                <span>捷運東門站 5 號出口步行 8 分鐘</span>
                <span>訪客採預約制</span>
              </div>
            </div>

            {/* FAQ Accordions */}
            <div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col gap-space-md shadow-sm border border-outline-variant/30">
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-medium flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">quiz</span>
                合作常見疑問 FAQ
              </h3>

              <div className="flex flex-col gap-2">
                {faqs.map((faq, i) => {
                  const isOpen = activeFaq === i;
                  return (
                    <div
                      key={i}
                      onClick={() => toggleFaq(i)}
                      className="rounded-lg bg-surface-container-lowest p-space-md transition-all cursor-pointer border border-outline-variant/30"
                    >
                      <div className="flex items-center justify-between gap-space-sm">
                        <span className="font-body-md text-body-md font-medium text-on-surface">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-on-surface-variant transition-transform duration-200 shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                      {isOpen && (
                        <div className="pt-space-sm text-on-surface-variant font-body-sm text-body-sm leading-relaxed border-t border-outline-variant/20 mt-2">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-space-lg">
            <div className="p-space-lg lg:p-space-xl rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-lg relative border border-outline-variant/30">
              
              <div className="flex flex-col gap-space-xs">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant font-semibold">
                    Project Inquiry Form
                  </span>
                  <span className="font-label-sm text-label-sm text-primary font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    即時委託表單
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface font-medium">
                  填寫專案需求與諮詢細節
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  請填寫以下基本資訊，工作室將在仔細研讀後提供最合適的合作提案。
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
                
                {/* Error Banner */}
                {errorMessage && (
                  <div className="p-3 rounded-lg bg-red-50 text-red-700 text-body-sm border border-red-200">
                    {errorMessage}
                  </div>
                )}

                {/* Name & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium" htmlFor="client-name">
                      姓名 / 公司或品牌名稱 <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="例如：張小萱 / 微光咖啡館"
                      required
                      className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary-fixed focus:outline-none transition-all border border-outline-variant/20"
                    />
                  </div>

                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium" htmlFor="client-email">
                      聯絡信箱 Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="contact@example.com"
                      required
                      className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary-fixed focus:outline-none transition-all border border-outline-variant/20"
                    />
                  </div>
                </div>

                {/* Service Category Pills */}
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <label className="font-label-md text-label-md text-on-surface font-medium">
                      服務類別 Service Category <span className="text-red-500">*</span>
                    </label>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">可複選多項</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'brand', label: '品牌識別 Brand', icon: 'brand_awareness' },
                      { id: 'illustration', label: '數位插畫 Art', icon: 'draw' },
                      { id: 'packaging', label: '包裝設計 Packaging', icon: 'package_2' },
                      { id: 'other', label: '其他合作 Other', icon: 'palette' },
                    ].map((item) => {
                      const isChecked = formData.services.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleServiceChange(item.id)}
                          className={`px-3 py-3 rounded-lg text-center font-label-md text-label-md transition-all flex flex-col items-center justify-center gap-1 border ${
                            isChecked
                              ? 'bg-primary-container text-on-primary-container font-semibold border-primary/40 shadow-sm'
                              : 'bg-surface-container-low text-on-surface border-transparent hover:bg-surface-container'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Estimated Budget Range Radio */}
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface font-medium">
                    預估預算範圍 Estimated Budget Range <span className="text-red-500">*</span>
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: '30-60k', label: 'NT$ 30,000 – 60,000' },
                      { id: '60-120k', label: 'NT$ 60,000 – 120,000' },
                      { id: '120k+', label: 'NT$ 120,000 +' },
                    ].map((b) => {
                      const isSelected = formData.budget === b.id;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, budget: b.id })}
                          className={`px-space-md py-space-sm rounded-lg font-label-md text-label-md transition-all flex items-center justify-between border ${
                            isSelected
                              ? 'bg-secondary-container text-on-secondary-container font-semibold border-secondary/40 shadow-sm'
                              : 'bg-surface-container-low text-on-surface border-transparent hover:bg-surface-container'
                          }`}
                        >
                          <span>{b.label}</span>
                          <span className="material-symbols-outlined text-[18px]">
                            {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline & Referral */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium" htmlFor="project-timeline">
                      期望交付時程 Timeline
                    </label>
                    <select
                      id="project-timeline"
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary-fixed focus:outline-none transition-all border border-outline-variant/20"
                    >
                      <option value="flexible">時間彈性 / 依專案品質優先</option>
                      <option value="1month">1 個月內 (急件專案)</option>
                      <option value="2-3months">2 至 3 個月內 (標準常規)</option>
                      <option value="future">2025 年第三季度以後</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md text-label-md text-on-surface font-medium" htmlFor="discovery-source">
                      從何處認識我們？ How did you hear?
                    </label>
                    <select
                      id="discovery-source"
                      value={formData.discovery}
                      onChange={(e) => setFormData({ ...formData, discovery: e.target.value })}
                      className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary-fixed focus:outline-none transition-all border border-outline-variant/20"
                    >
                      <option value="behance">Behance 作品集</option>
                      <option value="instagram">Instagram 視覺日誌</option>
                      <option value="referral">品牌同行或朋友推薦</option>
                      <option value="search">搜尋引擎 / 展覽活動</option>
                      <option value="other">其他管道</option>
                    </select>
                  </div>
                </div>

                {/* Message Brief */}
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md text-label-md text-on-surface font-medium flex items-center justify-between" htmlFor="project-brief">
                    <span>專案簡述 Project Brief <span className="text-red-500">*</span></span>
                    <span className="text-on-surface-variant font-label-sm text-label-sm font-normal">
                      提供參考風格或現有網址更佳
                    </span>
                  </label>
                  <textarea
                    id="project-brief"
                    rows={4}
                    value={formData.brief}
                    onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                    placeholder="請簡要分享您的品牌理念、目標受眾、希望解決的視覺挑戰，或任何已知規格要求..."
                    required
                    className="w-full px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary-fixed focus:outline-none transition-all resize-y border border-outline-variant/20"
                  />
                </div>

                {/* Action Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-xs">
                  <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                    <Lock className="w-4 h-4 text-tertiary shrink-0" />
                    <span>資料受隱私權保護，僅作專案溝通評估使用</span>
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 px-space-xl py-space-sm rounded-full bg-inverse-surface text-inverse-on-surface font-label-md text-label-md hover:bg-on-surface shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>發送中...</span>
                      </>
                    ) : (
                      <>
                        <span>發送委託需求 Send Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                {/* Toast Feedback */}
                {formStatus === 'success' && (
                  <div className="p-space-md rounded-lg bg-tertiary-container text-on-tertiary-container flex items-center gap-space-sm animate-fadeIn">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span className="font-body-sm text-body-sm font-medium">
                      感謝您的來信！需求表單已成功送出，林品萱工作室將於 24-48 小時內回覆您。
                    </span>
                  </div>
                )}

              </form>
            </div>

            {/* Legal & Assurance Note */}
            <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-md shadow-sm border border-outline-variant/30">
              <div className="p-2 rounded-full bg-primary-container text-on-primary-container shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline-sm text-headline-sm text-on-surface font-medium">
                  安心合作保證 Assurance &amp; Rights
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  尊重原創與智慧財產，提供完整商業授權合約與發票。所有委託專案均立案保密協議 (NDA)，確保客戶品牌與產品上市前資訊安全。
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Studio Workflow 5 Steps */}
        <div className="mt-space-lg p-space-lg lg:p-space-xl rounded-xl bg-surface-container-low flex flex-col gap-space-lg shadow-sm border border-outline-variant/30">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant font-semibold">
                Standard Workflow / 04
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface font-medium">
                透明簡明的設計合作五步曲
              </h3>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              從概念梳理到最終交付，步步踏實安心
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md">
            {workflowSteps.map((w) => (
              <div
                key={w.step}
                className="p-space-md rounded-lg bg-surface-container-lowest flex flex-col gap-space-xs shadow-sm border border-outline-variant/20"
              >
                <span className="font-label-sm text-label-sm text-primary font-mono font-semibold">
                  {w.step}
                </span>
                <h4 className="font-headline-sm text-headline-sm text-on-surface font-medium">
                  {w.title}
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
