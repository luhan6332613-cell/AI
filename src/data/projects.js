/**
 * 集中管理作品資料 (Projects Data Store)
 * 支援分類篩選、詳細頁檢視、圖片放大 Lightbox 與新增擴充
 */

export const categories = [
  { id: 'all', label: '全部作品 (All)' },
  { id: 'branding', label: '平面視覺識別 (Branding)' },
  { id: 'illustration', label: '數位插畫 (Illustration)' },
  { id: 'editorial', label: '書籍與海報 (Editorial & Poster)' },
  { id: 'packaging', label: '包裝設計 (Packaging)' },
];

export const projects = [
  {
    id: 'island-breath',
    title: '《島嶼之息》當代藝術節識別系統',
    titleEn: 'Breath of the Island Contemporary Art Festival',
    categories: ['branding', 'editorial'],
    year: '2024',
    badge: 'Golden Pin Design 入圍',
    badgeType: 'primary',
    client: '島嶼藝術基金會',
    tags: ['視覺識別', '海報設計'],
    cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZK0NcN2senYjxDWvrpkB7yKhE2UIrWkpD3l6rk67K60U6bcEAUNlXzpYm1ogTUsM7EZJIj3-ZvdGqCDq-YRTCWtkaj4CDA7dM0ua7u104kmKo4OZj9hr4Y-OoBweGbotIP4yjUY8n--nZxVFst521msnk_5z3GwfeB1iUznI9DuUmK0Hs6U2CA268L3FCrNPkSc4Txu8vGsFAaHDH9s9VWmx4R23HPfG6EmNTrF4',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBZK0NcN2senYjxDWvrpkB7yKhE2UIrWkpD3l6rk67K60U6bcEAUNlXzpYm1ogTUsM7EZJIj3-ZvdGqCDq-YRTCWtkaj4CDA7dM0ua7u104kmKo4OZj9hr4Y-OoBweGbotIP4yjUY8n--nZxVFst521msnk_5z3GwfeB1iUznI9DuUmK0Hs6U2CA268L3FCrNPkSc4Txu8vGsFAaHDH9s9VWmx4R23HPfG6EmNTrF4'
    ],
    description: '以柔粉色調與幾何抽象形態重塑海島地景。透過開放式網格系統，賦予雙語標誌與主視覺綿密而深遠的呼吸感。',
    concept: '以台灣周邊島嶼海岸線的岩石孔隙與浪潮為幾何母題，去除多餘的具象修飾，提煉出具備當代國際展覽水準的極簡視覺標誌。雙語排版平衡了漢字筆畫的厚實與西文字母的流動。',
    process: [
      { step: '01', title: '地景輪廓採樣', desc: '實地海岸線採風，提煉潮汐浪湧與岩岸斷層幾何' },
      { step: '02', title: '網格字體校準', desc: '定製雙語版面網格，確保中英文視覺權重平衡' },
      { step: '03', title: '孔版印刷打樣', desc: '選用 240g 粗面美術紙進行多色孔版印刷看樣' }
    ],
    palette: [
      { name: 'Soft Pink', hex: '#F8E8EE', role: '主視覺氛圍' },
      { name: 'Muted Slate', hex: '#556068', role: '文字與骨幹' },
      { name: 'Dark Slate', hex: '#33333B', role: '對比強調' }
    ],
    typography: 'Inter 600 / Noto Sans TC 500',
    tools: ['Adobe Illustrator', 'Adobe InDesign', 'Photoshop'],
    specs: '特種紙印刷 · 限量展覽手冊 · 旗幟與數位物料'
  },
  {
    id: 'morning-solitude',
    title: '《晨曦日常》系列數位插畫繪本',
    titleEn: 'Morning Solitude Illustrated Storybook',
    categories: ['illustration'],
    year: '2024',
    badge: '個人獨立創作',
    badgeType: 'secondary',
    client: '自主出版企劃',
    tags: ['數位插畫', '圖文繪本'],
    cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5CATPtg0dTEZRBBtHjWx8c8l2t--NZzZMkP6WgNxwSAwxXbidPAGt4SaIN18VZ9No3yObCo5B_0pNuBbZCY9ARZ6SP_SQWej-nIYLPv5NwR2Q0JLktBPFTaOFXxK_3irBQ-tRVProaLmBe0V341v14IlsWIvxin6qHCgu6u2LBsWrddmbPi8qhCu_oTvDLUz2UXJj0Lv-wtt2T2TPwS9lwoO8ditVYepPar4OQQc',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD5CATPtg0dTEZRBBtHjWx8c8l2t--NZzZMkP6WgNxwSAwxXbidPAGt4SaIN18VZ9No3yObCo5B_0pNuBbZCY9ARZ6SP_SQWej-nIYLPv5NwR2Q0JLktBPFTaOFXxK_3irBQ-tRVProaLmBe0V341v14IlsWIvxin6qHCgu6u2LBsWrddmbPi8qhCu_oTvDLUz2UXJj0Lv-wtt2T2TPwS9lwoO8ditVYepPar4OQQc'
    ],
    description: '清新柔藍與微光質感手繪筆觸，記錄清晨破曉時分安靜獨處的生活微隙，呈現內斂靜謐的心靈畫卷。',
    concept: '現代城市生活充滿繁雜資訊，我們往往遺忘了清晨第一杯咖啡、窗外斜陽微風的純粹。此系列透過低飽和藍粉微光，留給觀者安靜停駐的私密心靈空間。',
    process: [
      { step: '01', title: '日常手繪速寫', desc: 'iPad Pro 記錄清晨窗邊光影與物件剪影' },
      { step: '02', title: '微粒筆刷刻畫', desc: '自製數位水彩與粉彩質感筆刷層層罩染' },
      { step: '03', title: '敘事分鏡串聯', desc: '十二幅圖文並列構成一日晨光的抒情散文' }
    ],
    palette: [
      { name: 'Morning Blue', hex: '#E5F0FA', role: '清晨微光' },
      { name: 'Warm Cream', hex: '#FBF8FF', role: '紙張基底' },
      { name: 'Charcoal Soft', hex: '#4C4548', role: '柔和線條' }
    ],
    typography: 'Noto Sans TC 300 / Inter 400',
    tools: ['Procreate', 'Adobe Photoshop', 'Wacom Screen'],
    specs: '數位繪製 · Giclée 藝術微噴 · 限量 50 部'
  },
  {
    id: 'bloom-and-senses',
    title: 'Bloom & Senses 天然香氛品牌識別與包裝',
    titleEn: 'Bloom & Senses Botanical Fragrance Identity & Packaging',
    categories: ['branding', 'packaging'],
    year: '2023',
    badge: '商業合作案例',
    badgeType: 'tertiary',
    client: 'Bloom & Senses UK',
    tags: ['包裝設計', '品牌識別'],
    cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzKUVKeeKded8msuBt3l-yW8wNeiCEabfDKCbYZObfdZuahNH1YhkbtmnU_cKo6RdX-Hb9HcLfJ7Qsi3hgvl84wg_1Mr3nY6Snpm9REfuKREupLKG7O0MDKuhKf93IqRplmlJ6gTLovq5TcuPm7BFP_0_zflaYDCUAxWLkAr7Wdyl37tbfzUg2lofvyRqPwgbRRNO_hmsfJWPrHtjtwQQCOlrFVWSASev-wBN3OzA',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCzKUVKeeKded8msuBt3l-yW8wNeiCEabfDKCbYZObfdZuahNH1YhkbtmnU_cKo6RdX-Hb9HcLfJ7Qsi3hgvl84wg_1Mr3nY6Snpm9REfuKREupLKG7O0MDKuhKf93IqRplmlJ6gTLovq5TcuPm7BFP_0_zflaYDCUAxWLkAr7Wdyl37tbfzUg2lofvyRqPwgbRRNO_hmsfJWPrHtjtwQQCOlrFVWSASev-wBN3OzA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD3qyOFEI1bQ4NDTASbSOpQZqwmCvdpDeioCDDVHZqoQtuPHYOzhIPwKz2BNu4xxSrivd4yieJGzntZKF8OcuphzpNGtuVL9Kgl4t_S2lVVlGxgP5wuWHmZbYGcAKbRQ9GveTNozgdiAgdAXzNqz-kW-dosp29R2nMdosMrErBLWRgxoMlnYS1zDnglOm4QjxKBbvhWEbrZVGIcS6rqoyzQQTWPXqmaAXn7_fKFgj4'
    ],
    description: '極簡有機輪廓與精緻燙印工藝，將植物的原始生命力轉譯為溫潤無瑕的器物包裝，兼顧環保再生紙材。',
    concept: '以無形之香，形塑有形之境。天然香氛品牌 Bloom & Senses 面臨歐洲高度同質化市場的挑戰。我們重新梳理其「植物原生、安靜共生」的核心精神，放棄誇張的花卉圖繪，轉而提煉抽象有機線條，搭配溫暖柔和的粉白與灰調。',
    process: [
      { step: '01', title: '概念線稿', desc: '極簡有機輪廓，提取植物種籽與花瓣弧度' },
      { step: '02', title: '網格與字體', desc: '定製優雅襯線標誌與雙語規範' },
      { step: '03', title: '特殊工藝', desc: '微浮雕燙古銅箔，搭配 FSC 認證再生棉卡紙' }
    ],
    palette: [
      { name: 'Soft Pink / 初櫻裸粉', hex: '#F8E8EE', role: '外盒基底與內襯用紙' },
      { name: 'Soft Blue / 晨霧淡藍', hex: '#E5F0FA', role: '香水副調與輔助資訊' },
      { name: 'Dark Slate / 凝夜深岩', hex: '#33333B', role: '核心字體與燙金襯底' }
    ],
    typography: 'Inter 500 / Noto Serif TC 400',
    tools: ['Adobe Illustrator', 'Adobe InDesign', 'Figma'],
    specs: 'FSC 認證環保卡紙 · 啞光燙古銅 · 浮雕壓紋',
    testimonial: {
      quote: '品萱對 2D 視覺的敏銳度遠超出一般平面排版。她為我們創造的不僅是一套包裝，更是一種安靜而高雅的生活方式。產品上市三個月內在倫敦專櫃售罄，視覺力功不可沒。',
      author: 'Elena Vance',
      role: 'Bloom & Senses 品牌總監'
    }
  },
  {
    id: 'typography-in-silence',
    title: 'Typography in Silence 繁體字體美學展覽手冊',
    titleEn: 'Typography in Silence Exhibition Catalog',
    categories: ['editorial'],
    year: '2023',
    badge: '出版設計選書',
    badgeType: 'surface',
    client: '靜默字體研究所',
    tags: ['書籍裝幀', '編排設計'],
    cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPWXKD44coczyiSuC8Psx7M6LO19NFBL9YLv4BjMJvOTiT-jY_NG9IQwFH0O0k67dEB9rCm0BRgeW-PiMc2RaGSsXkfckMCxs8LYH93KfyzOMZShADc-dx_oB57C_ttSkgztvy8T3dB9psbfL8HUI-CB7cOpvYPH5eswHKLwx2njdK2Hh9zSPr2Ng6uicRAm2QMPrtjP0TU7Jbqt3mv0o6Q2xol0lhWCDYZbd7mKg',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBPWXKD44coczyiSuC8Psx7M6LO19NFBL9YLv4BjMJvOTiT-jY_NG9IQwFH0O0k67dEB9rCm0BRgeW-PiMc2RaGSsXkfckMCxs8LYH93KfyzOMZShADc-dx_oB57C_ttSkgztvy8T3dB9psbfL8HUI-CB7cOpvYPH5eswHKLwx2njdK2Hh9zSPr2Ng6uicRAm2QMPrtjP0TU7Jbqt3mv0o6Q2xol0lhWCDYZbd7mKg'
    ],
    description: '以大量留白與嚴謹網格為骨架，重新凝視漢字筆畫的留白與停頓，傳遞文字無聲卻宏大的視覺張力。',
    concept: '書籍裝幀是平面設計師對紙張物質性的極致探索。本專案以瑞士網格系統結合傳統漢籍裝幀思維，採用特種紙燙白與裸背穿線工藝，讓手冊在完全攤平時展現靜水流深的結構美。',
    process: [
      { step: '01', title: '篇章網格規劃', desc: '制定 12 欄彈性網格與邊界留白金律' },
      { step: '02', title: '字體細節精雕', desc: '微調漢字字間距與西文配對光學字偶距' },
      { step: '03', title: '手工裝訂實驗', desc: '嚴選日本進口裸背棉線與未塗佈米白道林紙' }
    ],
    palette: [
      { name: 'Pure White', hex: '#FFFFFF', role: '文字燙印' },
      { name: 'Warm Cream', hex: '#F5F2FD', role: '紙張選材' },
      { name: 'Dark Ink', hex: '#1B1B22', role: '內文排印' }
    ],
    typography: 'Noto Serif TC 600 / Inter 400',
    tools: ['Adobe InDesign', 'Adobe Illustrator'],
    specs: '特種紙燙白 · 裸背穿線裝訂 · 限量精裝'
  },
  {
    id: 'echo-sound-lab',
    title: 'Echo Sound Lab 音樂實驗室主視覺',
    titleEn: 'Echo Sound Lab Visual Identity & Posters',
    categories: ['branding', 'editorial'],
    year: '2024',
    badge: '動態主視覺',
    badgeType: 'secondary',
    client: '聲響工坊實驗室',
    tags: ['活動主視覺', '動態海報'],
    cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlTBGq7yrS_ujDJL_9eS2NkYnG8nvRzXtcb1TnVr8y9Om3aZISTihtQ9TCE2jvIlq5f687eUy0efz665U2GcJon-hps2c55DyULq56vGI5VSTVEyMudi_UDZxXzkSAz00ccTfFx8Osor2tLWPHxFBQl_kXYh9bcjc0gHeMGso4hXoKU1m98BZAJdEQUiu3q5-RmKy2Dvm1tP4LbPJ9WoIWiKRg3igKYGC8zKFozMw',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBlTBGq7yrS_ujDJL_9eS2NkYnG8nvRzXtcb1TnVr8y9Om3aZISTihtQ9TCE2jvIlq5f687eUy0efz665U2GcJon-hps2c55DyULq56vGI5VSTVEyMudi_UDZxXzkSAz00ccTfFx8Osor2tLWPHxFBQl_kXYh9bcjc0gHeMGso4hXoKU1m98BZAJdEQUiu3q5-RmKy2Dvm1tP4LbPJ9WoIWiKRg3igKYGC8zKFozMw'
    ],
    description: '律動波形與現代色彩碰撞，將不可見的電子聲波頻率可視化，構建極具前衛節奏的沈浸式平面系統。',
    concept: '將合成器音色頻譜轉化為律動震盪的向量線條。黑色深岩基底搭配柔霧紫與亮采青綠點綴，打破傳統音樂祭宣傳過於吵雜的視覺套路，呈現洗鍊高階的聲音實驗美學。',
    process: [
      { step: '01', title: '聲音頻譜採集', desc: '實驗室音頻訊號轉譯為幾何波形座標' },
      { step: '02', title: '動態字體排印', desc: '針對展演現場大螢幕設計呼吸式跳動字型' },
      { step: '03', title: '多螢幕多載體適配', desc: '延展至燈箱、門票、現場識別手環與周邊' }
    ],
    palette: [
      { name: 'Dark Slate', hex: '#303038', role: '深邃夜幕' },
      { name: 'Pale Lilac', hex: '#F8E8EE', role: '音波擴散' },
      { name: 'Sky Cyan', hex: '#D9E4EE', role: '高頻亮點' }
    ],
    typography: 'Inter Display 700 / Noto Sans TC 500',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
    specs: '動態海報 · 實體網版印刷海報 · 現場展布規範'
  },
  {
    id: 'forest-whispers',
    title: '《森之絮語》原創概念角色與場景設定',
    titleEn: 'Forest Whispers Concept Art & Character Design',
    categories: ['illustration'],
    year: '2023',
    badge: '插畫展出入選',
    badgeType: 'primary',
    client: '台北當代插畫展',
    tags: ['插畫創作', '世界觀概念'],
    cover: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2ZBZ42UOHk7KwHZRJUgbYY8epKDI0idd_yIw2c1C1aquk3UAK2ZzkegTMUl0v1mEBCRKO4Pr7q31g3_F5R-_kD0Kd207fRlMKL-V9AD3UOWI6n2ESO3kNBEobzTL3G_cVzt0G57p-N8YvVEbbSy07qkXe1STk08Y8nFLhnXHuFLYCQqaXjQPorFgkZQXQ1iebpCpmpBrBkwASnPv0cv6twZi8N8pAIa99F5czLAY',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA2ZBZ42UOHk7KwHZRJUgbYY8epKDI0idd_yIw2c1C1aquk3UAK2ZzkegTMUl0v1mEBCRKO4Pr7q31g3_F5R-_kD0Kd207fRlMKL-V9AD3UOWI6n2ESO3kNBEobzTL3G_cVzt0G57p-N8YvVEbbSy07qkXe1STk08Y8nFLhnXHuFLYCQqaXjQPorFgkZQXQ1iebpCpmpBrBkwASnPv0cv6twZi8N8pAIa99F5czLAY'
    ],
    description: '融合手繪水彩韻味與向量線條，描繪神秘森林棲息者的日常童話，撫慰現代都市日常的疲憊心神。',
    concept: '以山林苔蘚、清晨霧氣與落葉土壤的天然色系出發，創造出棲居在巨木樹洞中的小靈魂。畫面注重水漬擴散的意外美感，與精準線條形成對比。',
    process: [
      { step: '01', title: '角色造形探索', desc: '以有機種子與動物輪廓為原型的概念草圖' },
      { step: '02', title: '水彩基底鋪染', desc: '手繪水彩紋理掃描並與數位圖層合成' },
      { step: '03', title: '光影意境定色', desc: '注入薄暮粉與柔綠，營造詩意森林意境' }
    ],
    palette: [
      { name: 'Misty Sage', hex: '#EBEDE0', role: '古林苔綠' },
      { name: 'Quartz Pink', hex: '#F8E8EE', role: '靈氣微光' },
      { name: 'Slate Earth', hex: '#5D6056', role: '泥土枝幹' }
    ],
    typography: 'Noto Sans TC 400 / Inter 400',
    tools: ['Procreate', 'Adobe Photoshop'],
    specs: '藝術微噴原畫 · 明信片套組 · 衍生徽章'
  }
];
