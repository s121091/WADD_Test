# 7-Day Progressive Commit Guide (14 Releases)

每個 `releases/dayX_Y/` 資料夾皆為獨立完整的網站快照（含 `.gitignore` 與當日所需 `img/` 實圖），可直接整包覆蓋推送至 GitHub，並支援雙擊 `index.html` 以 `file://` 離線運行。

| 資料夾 | 時程 | 建議 Commit 訊息 | 演進內容摘要 |
|---|---|---|---|
| `day1_1/` | Day 1 - Commit 1 | `refactor(home): adopt semantic sections and split modular stylesheets` | 重構首頁非標準標籤（`<theUltimateBanner>`/`<dictionary>`/`<ac-gf-footer>`）並拆出 `universalStyle.css` 與 `home/home.css`（保留既有盒模型 `border` 定位線與 `.gitignore`）。 |
| `day1_2/` | Day 1 - Commit 2 | `feat(home): rebrand to PetSupper and polish static showcase media` | 品牌由 `PawOne` 統一為 `PetSupper`，替換 Footer 字標與完善首頁靜態陳列文案及圖片。 |
| `day2_1/` | Day 2 - Commit 1 | `feat(catalog): extract product data to site-data.js and render homepage grids dynamically` | 抽離 36 件商品與港幣定價至 `shared/site-data.js`，首頁改為 JS 動態渲染並支援「View all 12」收合展開。 |
| `day2_2/` | Day 2 - Commit 2 | `feat(home): add category cross-filtering, swatch preview, and shared toast helper` | 加入四大品類篩選、Companion 切換、色票換圖與收藏紅心；建立輕量版 `shared/global-ui.js` 處理 Toast 與訂閱反饋。 |
| `day3_1/` | Day 3 - Commit 1 | `feat(product): build product detail page with dynamic variant and size configurator` | 新增 `product/product.{html,css,js}` 與 `categorySpecs`，實現顏色、尺碼/尺寸規格器與 Size Guide 彈窗，接通商品跳轉。 |
| `day3_2/` | Day 3 - Commit 2 | `feat(product): add care accordions, customer review filters, and sticky buy bar` | 完善商品詳情頁下半部：材質/保養手風琴、Lifestyle Spotlight、評價篩選排序與發表彈窗、推薦組合與吸底購買條。 |
| `day4_1/` | Day 4 - Commit 1 | `feat(cart): implement persistent shopping bag drawer, free-shipping meter, and checkout flow` | 實作跨頁購物車抽屜（localStorage、HK$600 免運進度條、PAW100 優惠碼、結帳確認單），接通 Hero Quick Add 與加購按鈕。 |
| `day4_2/` | Day 4 - Commit 2 | `feat(nav): add spotlight catalog search modal and responsive mobile navigation drawer` | 新增 Spotlight 站內即時搜尋彈窗與 <860px 響應式漢堡選單抽屜。 |
| `day5_1/` | Day 5 - Commit 1 | `feat(studios): add Hong Kong studio locator with live opening-hours status` | 新增 `retail/retail.{html,css,js}` 與門市數據，支援地區搜尋與香港即時營業狀態判斷。 |
| `day5_2/` | Day 5 - Commit 2 | `feat(studios): add dedicated individual store detail pages` | 新增 `retail/store.{html,css,js}` 獨立門店頁，展示門頭/內飾、門市服務與鄰近分店切換，接通全站分店捷徑。 |
| `day6_1/` | Day 6 - Commit 1 | `feat(events): add studio workshop detail pages with agenda and safety checklist` | 新增 `event/event.{html,css,js}` 與 4 場工作坊數據，接通首頁與門市頁活動詳情入口。 |
| `day6_2/` | Day 6 - Commit 2 | `feat(booking): implement studio session and 1-on-1 fitting reservation system` | 新增 `reservation/reservation.{html,css,js}`，區分工作坊專屬日與 1對1 試穿營業日、香港電話校驗與本地預約管理。 |
| `day7_1/` | Day 7 - Commit 1 | `feat(pages): add member center, give back mission, and standalone policy pages` | 新增會員中心（`account/`）、公益頁（`giveback/`）、4 個獨立政策頁（`policy/`）與 Member Profile Pass 彈窗。 |
| `day7_2/` | Day 7 - Commit 2 | `feat(polish): clean up layout borders, add dark mode toggle, scroll reveal, and mobile nav polish` | 移除所有開發定位線（`border`），補齊手動淺/深色模式切換、高對比度適配、滾動顯現動畫及手機端導覽最終微調（對齊最終成品）。 |
