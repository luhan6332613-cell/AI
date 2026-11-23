# Studio Lin | 個人 2D 設計作品集網站 (Personal 2D Design Portfolio)

本專案為依據 **docs/ 內所有 CURRENT 規格** 與 **references/stitch/** 原始設計檔（Serene Canvas 設計系統）完整實作之個人 2D 設計作品集網站。採用 **React 18 + Vite 6 + Tailwind CSS 3** 建立，具備完整元件模組化架構、流暢響應式排版（RWD）、互動濾鏡、專案深度剖析 Modal、圖片燈箱（Lightbox）、客製色彩複製、履歷下載微互動以及全功能聯絡表單。

---

## 視覺風格與設計語言 (Serene Canvas)

- **設計精神：** Minimalist Editorial Design（極簡編輯式設計），強調留白張力與手感溫度。
- **色彩系統：**
  - 主視覺色（Soft Pink）：`#F8E8EE`
  - 輔助亮色（Soft Blue）：`#E5F0FA`
  - 主要畫布底色（Canvas Surface）：`#FBF8FF` / `#FFFFFF`
  - 主要文字字體色（Dark Slate）：`#33333B` / `#1B1B22`
  - 輔助註釋色（Muted Slate）：`#7E7578` / `#4C4548`
- **字體層次：**
  - 英文字體：`Inter`
  - 中文字體：`Noto Sans TC`、`Noto Serif TC`
  - 網站圖示：`Material Symbols Outlined` 與 `Lucide React`

---

## 模組化架構與檔案結構

```text
1116/
├── docs/
│   └── 個人 2D 設計作品集網站.md          # 原始規格書
├── references/
│   └── stitch/                           # Stitch 原始匯出設計資源 (about, contact, skills, works)
├── public/
│   ├── favicon.svg                       # 專屬 SVG Favicon
│   └── robots.txt                        # 搜尋引擎檢索設定
├── src/
│   ├── components/
│   │   ├── Button.jsx                    # 封裝按鈕元件 (primary, secondary, ghost 等)
│   │   ├── Navbar.jsx                    # 固定毛玻璃導覽列、滾動監聽、雙語切換、手機漢堡選單
│   │   ├── Footer.jsx                    # 頁尾資訊、社群連結、回頁首平滑滾動
│   │   ├── ProjectCard.jsx               # 作品展示卡片 (4:3 比例、Hover 縮放、快速放大鈕)
│   │   ├── ProjectFilter.jsx             # 作品分類篩選膠囊列與專案計數器
│   │   └── Lightbox.jsx                  # 高解析度全螢幕燈箱 (支援縮放、ESC/按鍵切換、下載)
│   ├── sections/
│   │   ├── Hero.jsx                      # 主視覺介紹、設計數據膠囊、CTA 按鈕
│   │   ├── FeaturedWorks.jsx             # 精選作品網格與分類篩選區塊
│   │   ├── CaseStudy.jsx                 # 深度案例剖析 (Bloom & Senses 色譜、工藝、推薦詞)
│   │   ├── About.jsx                     # 個人簡介、核心設計理念、創作工具矩陣、履歷下載
│   │   ├── Skills.jsx                    # 四大核心設計服務、印刷實作工藝、軟體掌握度進度條
│   │   └── Contact.jsx                   # 聯絡合作、信箱點擊複製、工作空間地圖、FAQ 折疊列、預約表單
│   ├── pages/
│   │   ├── Home.jsx                      # 首頁單頁式整合頁面
│   │   └── ProjectDetailModal.jsx        # 獨立專案深度介紹彈窗 (支援前後作品切換、色彩色碼複製)
│   ├── data/
│   │   └── projects.js                   # 集中管理作品資料 (標題、分類、年份、封面、色譜、工具、理念)
│   ├── styles/
│   │   ├── variables.css                 # CSS 設計變數定義
│   │   ├── responsive.css                # 響應式優化與毛玻璃輔助類別
│   │   └── global.css                    # Tailwind 入口與全域樣式
│   ├── App.jsx                           # 應用程式進入點與全域狀態管理
│   └── main.jsx                          # React DOM 渲染入口
├── index.html                            # 完整 SEO Meta、OG 標籤、字體載入
├── package.json                          # 專案套件依賴設定
├── postcss.config.js                     # PostCSS 與 Autoprefixer 配置
├── tailwind.config.js                    # Stitch Serene Canvas 設計系統完整 Token 擴充
├── vite.config.js                        # Vite 開發與打包配置
└── ReadMe.md                             # 專案說明文件
```

---

## 實際安裝與依賴版本

| 套件名稱 | 實際安裝版本 | 用途說明 |
| :--- | :--- | :--- |
| **Node.js** | `v26.13.1` (LTS) | 伺服端與建置執行環境 |
| **npm** | `11.20.0` | 套件管理工具 |
| **react** | `18.3.1` | 前端 UI 核心框架 |
| **react-dom** | `18.3.1` | React 虛擬 DOM 渲染器 |
| **vite** | `6.4.6` | 現代前端極速建置工具 |
| **@vitejs/plugin-react** | `4.3.4` | Vite 的 React Fast Refresh 支援外掛 |
| **tailwindcss** | `3.4.17` | 現代原子化 CSS 框架 |
| **postcss** | `8.5.6` | CSS 處理管道 |
| **autoprefixer** | `10.4.21` | 瀏覽器跨版本前綴補全 |
| **lucide-react** | `0.475.0` | 精緻向量圖示組 |

---

## 啟動方式與本機網址

### 1. 安裝依賴 (初次使用)
```bash
npm install
```

### 2. 啟動本機開發伺服器
```bash
npm run dev
```

開發伺服器預設啟動於：
- **本機網址 (Local URL)：** `http://localhost:5173/`
- **區域網路網址 (Network URL)：** `http://<your-lan-ip>:5173/`

### 3. 生產環境建置與預覽
```bash
# 建置靜態發布包至 dist/ 目錄
npm run build

# 本機預覽打包成果
npm run preview
```

---

## 功能亮點與驗證結果

1. **模組化設計與資料分離：**
   - 所有作品集中在 `src/data/projects.js`，未來新增或修訂作品無需更動畫面邏輯。
   - 每個區塊（Hero, FeaturedWorks, CaseStudy, About, Skills, Contact）均封裝為獨立元件。
2. **即時分類篩選：**
   - 支援全部作品 (All)、平面視覺識別 (Branding)、數位插畫 (Illustration)、書籍與海報 (Editorial & Poster)、包裝設計 (Packaging) 即時響應切換，並同步更新專案計數。
3. **專案詳細檢視 (Case Study Modal)：**
   - 點擊作品卡片立即開啟深度展示，呈現設計理念、三部曲製作流程、色彩搭配（點擊複製色碼）、字體排印規範與客戶推薦。
   - 支援快速點擊「上一個作品」與「下一個作品」無縫切換。
4. **全螢幕圖片燈箱 (Lightbox)：**
   - 支援點擊放大、縮小、按鍵 `Escape` 關閉、原圖下載。
5. **微互動體驗：**
   - 履歷下載按鈕具備「準備檔案中...」與「已開始下載！」狀態切換並觸發下載。
   - 聯絡信箱一鍵複製並提供「已複製！」反饋。
   - FAQ 折疊列流暢展開與收合。
   - 聯絡表單具備必填欄位驗證、電子信箱格式核驗、防呆與送出後的成功提示。
   - 頂部導覽列隨滾動深度平滑更新選單高亮指示器。
6. **響應式佈局 (RWD)：**
   - 支援桌上型螢幕 (1200px+ 3 欄)、筆記型電腦 (2-3 欄)、平板 (768-991px 2 欄)、手機版 (767px 以下 1 欄，搭配漢堡選單抽屜)。

---

## 部署說明 (Render Static Site)

本專案已通過完整 `vite build` 驗證，並符合 Render 靜態網站規格：
- **Platform:** Render Static Site
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **SPA Routing:** 所有路徑重定向至 `/index.html`
