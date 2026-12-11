# PawOne 網站重構與「去 AI 味」完整執行規範

> 給執行模型的最高指導原則（System Directives）：
> 你現在是一位具備頂級時尚電商審美（對標 Wild One 與 Apple）的資深前端架構師。你的任務是重構現有的 PawOne 寵物電商與門市預約網站。在編寫任何 HTML、CSS 與 JavaScript 時，你必須嚴格遵守本指南的所有限制，絕對禁止套用常見的 SaaS 儀表板模板習慣，並確保網站維持 100% 支援本地 file:// 直接開啟運作（不可使用會觸發 CORS 錯誤的 fetch() 讀取本地 JSON 或 <script type="module">）。

## 第一部分：全域「去 AI 味」視覺與設計系統鐵則（Anti-AI-Slop Rules）

請在所有頁面與 CSS 檔案中，強制執行以下 6 條減法鐵則：

### 1. 全面清零系統原生 Emoji（Zero Emoji Policy）
- 禁止事項：全站 HTML 與 JS 字串中，嚴禁出現任何一個系統 Emoji（包含但不限於背心、聽診器、回收標誌、卡車、圖釘、燈泡、針筒、骨頭、牽繩、水滴、紙巾、計時器、肥皂、拉炮、火箭、購物袋、腳印、星號等任何彩色圖案字元）。
- 替代方案：
  - 列表與步驟項目（如商品特色、活動準備清單、門市三大服務）：改用雜誌風細襯線數字編號（01, 02, 03）或極簡破折號（—）。
  - 功能性圖示（搜尋、會員、購物袋、複製、定位、勾選、關閉）：統一使用單色內聯 <svg>，強制統一屬性：width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"。

### 2. 拆除「框中框、卡中卡」（Bento Box Detox）
- 禁止事項：禁止在一個帶有 border 與 box-shadow 的容器內，再嵌套另一個帶有 border 與底色框的子容器。
- 具體規範：
  - 移除所有大區塊外框（如 .store-hero-section、.store-services-section、.customer-reviews-section、.detail-card、.schedule-card）的 box-shadow 與圓角外框，改為滿版背景色塊交替（#FAF9F7 暖白與 #F3F1ED 暖灰自然過渡）或單純上下 1px solid var(--border-warm) 極細分隔線（Hairline Divider）。
  - 卡片扁平化：門市卡片（.store-card）、服務介紹（.service-card）、生活風格圖卡（.spotlight-card）全面移除 border 與 box-shadow，讓圖片與文字直接呼吸在背景色上。
  - 收斂圓角（Radius Reduction）：將 universalStyle.css 的圓角變數全面收斂，營造俐落精品感：
    --radius-sm: 2px;
    --radius-md: 4px;
    --radius-lg: 6px;
    --radius-pill: 999px; （僅限主行動呼籲按鈕 CTA Button 與色票圓點使用）
  - 移除廉價懸浮動畫：刪除所有卡片 :hover 時的 transform: translateY(-4px) 與浮誇陰影，僅保留圖片微幅縮放 transform: scale(1.02)（搭配 transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)）。

### 3. 膠囊標籤大裁撤（Badge & Pill Diet）
- 每張商品卡、門市卡或活動卡，最多只允許存在 1 個狀態文字提示，且改為無圓角或微圓角（2px）的極簡小字標籤（font-size: 0.7rem; letter-spacing: 0.08em; text-transform: uppercase;），嚴禁在同一張卡片堆疊多個彩色膠囊。
- 將 product.html 的黑底圓形膠囊 Step 1、Step 2、Step 3 改為低調的純文字眉標：01 / COLOR、02 / SIZE、03 / QUANTITY。

### 4. 字體排印升級（Editorial Typography）
- 在所有 5 個 HTML 檔案的 <head> 引入 Google Fonts（Plus Jakarta Sans 搭配雜誌感襯線體 Instrument Serif）：
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
- 更新 universalStyle.css 字體變數與字重規範：
  - --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  - --font-serif: 'Instrument Serif', Georgia, serif;
  - 全面禁用 font-weight: 800 與 900：將全站大標題（h1, h2）字重降為 500 或 600，搭配緊湊字距 letter-spacing: -0.025em；部分情緒標語（Slogan）改用 var(--font-serif) 斜體（font-style: italic; font-weight: 400;），創造現代無襯線與古典襯線的高級反差。

### 5. 語言純淨化與去廣告腔（Copywriting Cleanup）
- 徹底刪除「英文 · 中文」並列格式：全站統一使用純粹、簡練的現代英文（但保留香港真實地名如 Tsim Sha Tsui、Causeway Bay、Sai Kung 與幣別 HK$）。刪除所有類似 Subtotal · 小計、Reserve Appointment · 確認預約、Studio Locator · 門市與工作坊據點、以及中文 Toast 提示字串。
- 文案去 AI 味：刪除過度堆砌的形容詞（如 100% true-to-photo colorway、Engineered for Daily Joy），改為短促、自信、口語化的精品文案（例如 "Everyday walk gear, thoughtfully proportioned."、"True-to-life colorways."）。

### 6. 統一品牌識別與真實港幣定價（Brand & HKD Pricing Alignment）
- 品牌統一為 PawOne：
  - 將首頁 Give Back 區塊內文的 PetSupper 改為 PawOne。
  - 將所有頁面 Footer 的版權宣告統一為 © 2026 PawOne Studio Limited. Hong Kong.。
  - 重繪 Footer 品牌標誌：移除原本寫著 PetSupper 且帶粗黑邊卡通飯碗的動態 SVG（因其日系卡通畫風與全站極簡精品風嚴重衝突），改為極簡高雅的 PawOne 字標 SVG 搭配一句品牌宣言（"Designed for modern companions in Hong Kong."）與電子報訂閱輸入框。
- 修正美金與港幣錯亂問題：
  - 將全站商品價格調整為合理的香港精品寵物店港幣定價（HKD）（將原數值乘以 7.5 至 8 並取整數，例如：胸背帶 $48 改為 HK$380、牽繩套組 $98 改為 HK$760、外出籠 $145 改為 HK$1,150、爬蟲生態缸 $195 改為 HK$1,580）。
  - 全站統一顯示格式為 HK$380（不顯示 .00 小數點，畫面更乾淨）。
  - 免運費門檻統一由 $300 調整為 HK$600（未滿收運費 HK$40），確保首頁與商品頁購物車計算邏輯 100% 一致。

## 第二部分：前端架構重構與消除重複程式碼（Shared Architecture）

為了解決資料散落在多個檔案且跨頁面導覽列行為斷裂的問題，同時保留 file:// 離線開啟能力，請建立 shared/ 目錄並拆分出兩個共用腳本：

### 1. 建立 shared/site-data.js（單一真實資料來源）
將所有商品與活動資料掛載於全域物件 window.PAWONE_DATA，各頁面透過 <script src="...shared/site-data.js"></script> 同步讀取（同時刪除根目錄不再需要的 products-data.json，以及 product.js、event.js、reservation.js 內部的重複大物件）：
- window.PAWONE_DATA.products：包含 36 件商品，除了原有的 id, pet, cat, title, price (HKD 整數), badge, desc, mainImg, swatches 外，必須新增品類規格欄位 specType（分為 'wearable' | 'carrier' | 'habitat' | 'accessory'）：
  - 'wearable'（胸背帶、項圈、毛衣）：顯示 XS / S / M / L / XL 胸圍尺寸選擇器與尺碼表按鈕。
  - 'carrier' / 'habitat'（外出包、狗床、貓跳台、爬蟲缸、兔籠）：不顯示胸圍尺碼，改顯示規格選項（例如 Standard / Large 並標註具體公分尺寸，如 60 x 45 x 45 cm）。
  - 'accessory'（慢食碗、玩具、梳子、拾便袋）：隱藏尺寸步驟，直接顯示 One Size 規格說明。
- window.PAWONE_DATA.categorySpecs：依 cat（harnesses, walk-kits, furniture, boop-bags）與 pet（dog, cat, exotic）定義專屬的 4 點產品特色（Key Features）、材質與保養說明（Materials & Care）與預設精選評價（Reviews），徹底解決「點進爬蟲玻璃缸卻看到法鬥防暴衝胸背帶介紹與評價」的穿幫問題。
- window.PAWONE_DATA.activities：集中管理 4 場香港門市工作坊資料，並明確區分 eventDate（例如 'Sat, Nov 14, 2026'）與 availableSlots。

### 2. 建立 shared/global-ui.js（跨頁面統一導覽列、響應式選單與購物車）
所有 5 個頁面（index.html, product/product.html, retail/retail.html, event/event.html, reservation/reservation.html）共用同一套頂部導覽、側邊購物車抽屜與彈窗邏輯：
- 語意化 HTML 改造：廢除 <nav> 內用 <span> 綁定跳轉的做法，全部改為標準 <a href="..."> 與 <button type="button">，確保支援鍵盤 Tab 聚焦與右鍵開啟新分頁。
- 新增手機版漢堡選單（寬度小於 768px）：
  - 在手機寬度下，隱藏 .nav-left 與 .nav-right 的文字連結，左側顯示極簡雙線漢堡按鈕（開啟側滑導覽抽屜），中間置中 PawOne 標誌，右側僅保留 Search 圖示與 Cart 圖示（含即時數量徽章），徹底修復手機版橫向爆版問題。
- 跨頁購物車與彈窗同步：
  - global-ui.js 自動根據當前頁面層級（根目錄 ./ 或子目錄 ../）修正商品圖片相對路徑與導覽連結路徑。
  - 在任何子頁面點擊 Cart 都直接滑出統一結構的購物車抽屜；點擊 Search 或 Profile 可直接開啟共用 Modal，或跳轉至 ../index.html#search / ../index.html#profile 並在 home.js 補上讀取 window.location.hash 自動開啟對應 Modal 的邏輯。
- 安全 DOM 渲染（防範 XSS）：凡涉及使用者輸入資料（如商品評論表單、活動預約姓名/電話/寵物資訊、搜尋關鍵字無結果提示），一律使用 textContent 或建立 escapeHtml(str) 輔助函式後再渲染，嚴禁直接拼接未轉義字串至 innerHTML。

## 第三部分：逐頁具體修改細節清單（File-by-File Spec）

### 檔案組 1：全域樣式（universalStyle.css）
1. 清除非標準標籤選擇器：將 dictionary 改為 .footer-grid，刪除殘留的 ac-gf-footer 選擇器。
2. 重設色彩與邊框變數：保留赤陶與暖白基底（--bg-page: #FAF9F7, --surface-warm: #F3F1ED, --primary-accent: #B4553C, --text-main: #23201D, --text-muted: #6E6861），將 --shadow-warm 減弱為極淡的 0 4px 20px rgba(35, 32, 29, 0.04)（僅供浮動抽屜與 Modal 使用）。
3. 統一 Toast 樣式：全站只保留一套 .pawone-toast（刪除 retail.css 內重複定義的 .store-toast），位置設於右下角，圓角改為 4px 黑底白字極簡提示條。
4. 響應式 <nav> 樣式：新增 @media (max-width: 860px) 規則與 .mobile-menu-drawer 樣式。

### 檔案組 2：首頁（index.html, home/home.css, home/home.js）
1. 修正錯字與語意化標籤：
   - 將 <theUltimateBanner> 改為 <section class="hero-banner">。
   - 將 <meddianBanner id="retail"> 改為 <section class="studio-split-banner" id="retail">。
   - 將 Footer 內的 <dictionary> 改為 <div class="footer-grid">。
   - 錯字修正：Available staring 11.6 改為 Available starting Nov 6；Get in toch 改為 Visit Our Studios。
2. 修復 Hero Banner 按鈕衝突：
   - Hero Banner 介紹的是 Convertible Dog Travel Carrier（對應 id=dog-3，價格 HK$1,150）。
   - 主按鈕 Shop Carrier 直接連結至 product/product.html?id=dog-3（移除 home.js 裡錯誤滾動到商品區且沒加 e.preventDefault() 的監聽器）。
   - 副按鈕 Quick Add — HK$1,150 改為 <button type="button">，點擊後將正確的 dog-3（HK$1,150）加入購物車並打開抽屜，消除原本 $185 與 $145 前後矛盾的 Bug。
3. 首頁商品區「策展化收斂」（解決 36 張雜圖大賣場感）：
   - 不要在首頁 HTML 硬編碼超過 1,000 行的 36 張商品卡！改由 home.js 讀取 window.PAWONE_DATA.products 動態渲染。
   - 預設精選展示：Dog、Cat、Exotic 每個分區預設只展示 4 款最具代表性的主打商品（1 排 4 張，留白充足）。
   - 點擊分區底部的 View all 12 essentials 按鈕時，才在原地平滑展開該分類剩餘的 8 款商品（按鈕文字切換為 Show fewer）；若點擊上方的四大品類篩選（Walk Kits, Harnesses, Poop & Care, Furniture），則自動跨分類篩選出符合的項目。
4. 改造 Give Back 區塊視覺割裂感：
   - 移除 .giveBack 上下與中間 3.5px solid #61442E 的粗重卡通黑框，改為 1px solid var(--border-warm) 細線；將 .giveBackBtn 的立體卡通硬陰影改為與全站一致的極簡實心按鈕。
   - 保留四宮格幾何小動物 SVG，但將描邊 stroke-width 調細、降低飽和度，使其融入精品雜誌插畫風格。

### 檔案組 3：商品詳情頁（product/product.html, product/product.css, product/product.js）
1. 徹底解決「萬物皆狗胸背帶」問題：
   - 讀取網址 ?id= 後，從 window.PAWONE_DATA.products[id] 取得 specType、cat 與 pet：
     - 當 specType === 'wearable'：顯示尺寸選擇（XS–XL）與 Size Guide 彈窗按鈕（若 pet === 'cat' 或 'exotic'，動態調整尺碼提示文字為貓咪/小寵胸圍，不出現法鬥、黃金獵犬字樣）。
     - 當 specType === 'carrier' 或 'habitat'：將 Step 2 標題改為 02 / DIMENSIONS，顯示該產品的實體尺寸規格卡（不顯示胸圍尺碼表按鈕）。
     - 當 specType === 'accessory'：隱藏尺寸步驟，直接顯示 One Size 規格說明。
   - 動態替換下方內容：根據商品的 cat 與 pet，動態渲染對應的 Key Features（4 點特色）、Accordion 手風琴內容（材質與清潔方式），以及 Customer Reviews（客戶評價列表與統計）。
2. 去 AI 味版面精簡：
   - 移除圖片下方 .product-gallery-perks 的白底外框與卡車/圖釘 Emoji，改為簡潔的兩行小字加底線連結。
   - 移除 .key-features-section 的白底圓角卡片框與圓形背景 Emoji，改為無邊框的雙欄網格，左上角標註細襯線體 01 至 04。
   - 評價區（#customer-reviews）移除外層白底陰影大框，改用頂部 1px 分隔線展開；移除 Helpful 按鈕裡的拇指 Emoji。

### 檔案組 4：門市據點頁（retail/retail.html, retail/retail.css, retail/retail.js）
1. 視覺減法與排版升級：
   - 移除 .store-hero-section 的漸層卡片框與陰影，讓標題與搜尋框直接置於純淨頁面背景上，拉大上下留白（padding: 72px 0 48px）。
   - 門市卡片（.store-card）改為無邊框雜誌排版：上方為 4:3 俐落微圓角（4px）圖片，圖片下方直接排列區域眉標（如 KOWLOON · FLAGSHIP）、門市名稱、地址、地鐵出口指引與營業時間（移除 .store-hours-block 的灰色內框與圖片上的毛玻璃彩色膠囊）。
   - Signature Studio Services 三欄區塊：移除 Emoji 與卡片邊框，改以超大號襯線數字 01、02、03（font-family: var(--font-serif); font-size: 2.4rem; color: var(--primary-accent);）作為視覺錨點。
2. 真實營業時間判斷邏輯：
   - 在 retail.js 中使用 new Date() 判斷當前星期與時間，動態比對每間門市的真實營業時間（例如西貢店僅週六日 10:30–18:30 營業，平日自動顯示 Closed · Opens Sat 10:30 AM 並在點擊 Open Now 篩選時正確過濾），取代寫死的 data-tags="open-now"。

### 檔案組 5：活動詳情與預約頁（event/event.*, reservation/reservation.*）
1. 共用資料接入：刪除 event.js 與 reservation.js 內重複的 ACTIVITY_DATA，統一讀取 window.PAWONE_DATA.activities。
2. 修正預約日期邏輯矛盾（reservation.js）：
   - 在預約頁新增預約類型切換（Group Workshop vs. 1-on-1 Studio Fitting）：當選擇報名主題工作坊（Group Workshop）時，日期選擇器僅將活動當日（isEvent: true）設為可選，其餘平日按鈕加上 disabled 樣式並標註 Unavailable；若切換為 1-on-1 Studio Fitting 則開放當週營業日預約，讓商業邏輯完全自洽。
3. 表單驗證與防呆：為香港電話號碼加上基本格式檢查（至少 8 位數字），並對確認單輸出內容做 HTML 轉義。
