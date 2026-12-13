# PetSupper (COMP3421) 独立代码审计报告

> 由学校 Gemini Enterprise (`agx-enterprise` / `carbon`) 分 3 个模块独立审查并汇总。

---

## 模块 1：全局架构、样式系统、公共组件与首页

<!-- status: completed -->

## 📌 审计范围说明与核心结论

**核心结论（Recommended Action）**：基于你本次提供的 `compact_b1.txt`（包含项目目录树、`REFACTOR_SPEC.md` 摘要与 `universalStyle.css` 核心片段），当前样式系统在**命名一致性**、**暗黑模式对比度**及**去 AI 味圆角收敛**上存在 **4 项高优先级缺陷**，建议在合并提交前优先修复。

⚠️ **代码完整性提示**：`compact_b1.txt` 中**仅提供了 `universalStyle.css` 的压缩摘要与 `REFACTOR_SPEC.md` 要点**，未包含 `index.html`、`shared/site-data.js`、`shared/global-ui.js`、`home/home.css`、`home/home.js` 的具体代码与原始行号。为保证审计严谨性、绝不虚构行号或函数，本报告对**已提供片段给出精确到选择器/Token 的修改方案**，并对**未提供源码的文件列出高风险待核查项**（补充粘贴源码后可立即追加逐行审计）。

---

## 1. 文件结构树与命名规范

### 📂 已发现的命名与架构问题

| 严重程度 | 定位（文件名 / 选择器） | 问题描述 | 修改建议 |
|---|---|---|---|
| **中** | `universalStyle.css`（根目录文件名） | 根目录 CSS 使用 **camelCase**，而 `shared/global-ui.js`、`shared/site-data.js` 使用 **kebab-case**，全站文件命名风格割裂。 | 若允许批量改引用，统一重命名为 `universal-style.css`（或移入 `shared/global.css`）；若临近截止不想大面积改 HTML `<link>`，需在项目 README/文档中注明历史命名原因以防 Rubric 扣分。 |
| **中** | `universalStyle.css`：`.storeName`、`.buttonStroke` | CSS 类名混用 **camelCase** 与 **kebab-case**（如 `.site-header`、`.btn-secondary`），破坏 BEM/kebab-case 规范。 | 废弃 `.storeName` 与 `.buttonStroke`，统一收敛为 `.store-name`（或 `.brand-wordmark`）与 `.btn-secondary`。 |
| **中** | `universalStyle.css`：`.button` / `.btn-primary`；`.quantity-stepper` / `.qty-stepper` / `.cart-item-stepper` | 同一组件存在 2–3 套历史别名选择器，容易导致不同页面样式覆盖冲突与维护冗余。 | 选定唯一标准类名（推荐 `.btn-primary`、`.btn-secondary`、`.qty-stepper`），在 HTML/JS 中全局替换后删除冗余别名。 |
| **低** | 目录结构：`index.html` 在根目录，而 `home/home.css`、`home/home.js` 在子目录 | 首页 HTML 与其专属静态资源分离，与其他模块（如 `product/product.html` 与 `product.css` 同目录）模式略有差异。 | `index.html` 必须在根目录以适配静态托管入口，此结构合理；建议在报告中说明这是静态站点入口约定，无需改动。 |

---

## 2. 功能与健壮性评估

### ⚙️ 基于架构与样式片段的评估

| 严重程度 | 定位（文件 / 选择器） | 风险分析 | 修改建议 |
|---|---|---|---|
| **高** | `universalStyle.css`：`:root:not([data-theme="light"])` | 暗黑模式依赖 `prefers-color-scheme: dark` 与 `data-theme` 属性协同；若用户在浅色系统下手动切暗黑模式，仅有 `:root:not([data-theme="light"])` 无法生效，必须同时存在 `:root[data-theme="dark"]` 规则。 | 确认并补全 `:root[data-theme="dark"]` 与 `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }` 双触发块，并在 `shared/global-ui.js` 中对 `localStorage` 读写加 `try/catch`（防范 `file://` 下部分浏览器隐私模式抛异常）。 |
| **中** | `universalStyle.css`：`.global-nav`（`backdrop-filter: blur(24px)`） | 桌面端毛玻璃在低性能设备或未配置降级背景色时易产生文字透底；同时需确保 `@media (prefers-reduced-transparency: reduce)` 中将其回退为纯不透明背景色。 | 为 `.global-nav` 提供高不透明度回退色（如 `rgba(255,255,255,0.92)`），并在 `prefers-reduced-transparency: reduce` 中强制 `backdrop-filter: none; background: var(--hig-bg);`。 |

### 🔍 待补充源码后的必查清单（`shared/global-ui.js`、`shared/site-data.js`、`home/home.js`）

| 待审文件 | 必查边界逻辑与安全点 |
|---|---|
| `shared/global-ui.js` | 1. 确认未出现 `fetch()` 读本地 JSON 或 `<script type="module">`（严格满足 `file://` 离线运行）。<br>2. 购物车数量边界：阻止 `qty <= 0`、`NaN`、小数、超大库存溢出，免运阈值严格校验 `subtotal >= 600 ? 0 : 40`（且空购物车运费应为 `0` 而非 `40`）。<br>3. 所有插入 DOM 的商品名/规格/Toast 文案必须经 `escapeHtml()` 或 `textContent` 渲染，严禁将用户输入直接拼入 `innerHTML`。 |
| `home/home.js` & `index.html` | 1. 确认首页动态渲染（如精选商品、营业时间状态）在无网络、无本地服务器下正常运行。<br>2. 检查表单订阅/搜索输入校验与防重复点击逻辑。 |

---

## 3. 无障碍审查（对照 WCAG 2.1 AA）

### 🎨 颜色对比度精确核算（基于 `universalStyle.css` `:root`）

| 严重程度 | 定位（CSS Token / 组合） | 实测对比度 | WCAG 2.1 AA 标准 | 修改建议 |
|---|---|---|---|---|
| **高（严重违规）** | 暗黑模式 `--hig-accent: #E8846B` 作为按钮背景 + 白色文字 `#FFFFFF`（如 `.btn-primary`） | **2.64 : 1** ❌ | 正文 ≥ 4.5:1 / 大字与 UI ≥ 3:1 | 若 `.btn-primary` 在暗黑模式下沿用 `#FFFFFF` 文字将严重不达标；**必须将暗黑模式主按钮文字改为 `#1D1D1F`（6.36:1 ✅）或 `#000000`（7.94:1 ✅）**。 |
| **高（违规）** | 浅色模式 `--hig-label-tertiary: #86868B` 置于 `--hig-bg: #FFFFFF` / `--hig-bg-secondary: #F5F5F7` | **3.62 : 1** / **3.33 : 1** ❌ | 正文文本 ≥ 4.5:1 | `#86868B` 仅可用于 ≥18pt（24px）大字或纯装饰图标；若用于辅助说明文字、表单占位符或脚注，请加深至 **`#6E6E73`（5.07:1 ✅）** 或至少 **`#767676`（4.54:1 ✅）**。 |
| **通过** | `--hig-label: #1D1D1F` / `--hig-accent: #9E4731` / `--hig-label-secondary: #6E6E73` on `#FFFFFF` | **16.8:1** / **6.18:1** / **5.07:1** ✅ | 正文 ≥ 4.5:1 | 保持现状；其中 `--hig-label-secondary` 在 `#F5F5F7` 上为 **4.66:1**，余量较紧，勿再调浅。 |

### ⌨️ 交互、键盘焦点与 ARIA 审查

| 严重程度 | 定位（文件 / 选择器） | WCAG 2.1 AA 问题 | 修改建议 |
|---|---|---|---|
| **高** | `universalStyle.css`：`.nav-theme-btn`（`tooltip via ::after`） | 用 CSS `::after` 实现的 Tooltip 存在两大缺陷：<br>1. 屏幕阅读器可能无法正确识别或重复播报；<br>2. 违反 **WCAG 1.4.13（悬停或聚焦内容）**——无法按 `Esc` 关闭、移动端触摸无 hover 态。 | 在按钮上提供语义化 `aria-label`（动态反映当前状态，如 `"Switch to dark mode"`），仅在 `:hover` 与 `:focus-visible` 下显示视觉提示，或为 `::after` 添加 `pointer-events: none` 并确保不遮挡相邻导航项。 |
| **中** | `universalStyle.css`：`.mobile-menu-drawer`、`.cart-drawer`、`.petsupper-toast` | 抽屉与轻提示仅靠 CSS 视觉展示无法满足辅助技术规范。 | 待核查 `index.html` 与 `shared/global-ui.js`：<br>1. 抽屉需设置 `role="dialog" aria-modal="true"`，打开时实施 **Focus Trap**，按 `Esc` 关闭并将焦点归还触发按钮。<br>2. `.petsupper-toast` 需具备 `role="status" aria-live="polite"`。<br>3. 所有装饰性内联 `<svg>` 必须带 `aria-hidden="true" focusable="false"`。 |
| **中** | `universalStyle.css`：全局焦点样式 | 提供的片段中未见 `:focus-visible` 统一样式定义。 | 补充全局 `:focus-visible { outline: 2px solid var(--hig-accent); outline-offset: 2px; }`，严禁使用无替代方案的 `outline: none`。 |

---

## 4. 专项审查（对照《REFACTOR_SPEC.md》与 COMP3421 Rubric）

| 规范条目 | 定位（文件 / 选择器） | 合规状态 | 具体漏项或违规说明与修改建议 |
|---|---|---|---|
| **Badge & Pill Diet**<br>（无圆角或 2px 微圆角） | `universalStyle.css`：`:root` 中 `--radius-pill: 9999px`、`.cart-nav-badge` | **❌ 违规风险** | 规范明确要求徽章/标签收紧至「无圆角或 2px 微圆角」，但 `:root` 仍保留 `--radius-pill: 9999px`。建议核查全站是否仍有按钮/标签引用 `--radius-pill`；若仅用于数字角标（`.cart-nav-badge`），建议改为 `2px` 微圆角或纯文本数字 `(2)` 以贴合编辑风。 |
| **Bento Box Detox**<br>（收敛圆角、去卡片边框/阴影、去 `translateY(-4px)`） | `universalStyle.css`：`:root` 中 `--radius-xl: 12px`、`--radius-lg: 8px`、`.cart-item-card` | **⚠️ 需收紧** | `12px` 圆角偏向消费级卡片/Bento 风格。建议将全局圆角梯度收敛至 `0px / 2px / 4px / 6px`（移除 `--radius-xl: 12px`），并检查 `.cart-item-card` 与 `home/home.css` 是否彻底移除卡片 `border`、`box-shadow` 及 `hover: translateY(-4px)`。 |
| **Zero Emoji Policy** | `index.html`、`shared/global-ui.js`、`home/home.js` | **⏳ 待源码核查** | 需检索上述文件中是否残留任何系统 Emoji（如 🛒、🌙、☀️、🚚），全部替换为 `stroke-width="1.25"` 的 `18×18` 单色内联 SVG 或衬线编号 `01, 02, 03`。 |
| **Copywriting Cleanup & Brand** | `REFACTOR_SPEC.md` 第 1 行 | **ℹ️ 文档提示** | `REFACTOR_SPEC.md` 标题仍为 `# PawOne 網站重構與「去 AI 味」完整執行規範`（按你的说明品牌已更名为 PetSupper，不记为代码违规，但交作业前建议在文档顶部补一行更名说明，避免助教/评分老师疑惑）。同时需核查 `index.html` 是否彻底清除「英文 · 中文」并列写法。 |
| **COMP3421 Rubric**<br>（HTML5 语义化、W3C 校验、响应式、无障碍、交互完整性） | `universalStyle.css` & 缺失的 HTML/JS | **⚠️ 部分达标** | 样式层面已主动适配 `prefers-color-scheme`、`prefers-contrast: more`、`prefers-reduced-transparency: reduce`，这是 COMP3421 的**高分加分项**；但需补齐 `prefers-reduced-motion: reduce`（禁用抽屉/Toast 过渡动画）以确保无障碍维度拿满。 |

---

## 5. 网页设计与视觉评估

### 🎨 排版层级、响应式断点与去 AI 味执行度

| 评估维度 | 定位（文件 / 选择器） | 现状评价与修改建议 |
|---|---|---|
| **导航与布局系统** | `universalStyle.css`：`.global-nav`（`grid 1fr auto 1fr`, `height: 64px`） | **优秀**：三栏对称 Grid（左导航 / 中央品牌名 / 右功能区）是典型的 Editorial 杂志风骨架，克制且高级。需确认在 768px–1024px 平板断点下，`.nav-left` 与 `.nav-right` 链接数量是否会挤压中间 `.storeName` 导致换行，必要时提前在 `<= 960px` 切换至 `.nav-hamburger`。 |
| **组件形态克制度** | `universalStyle.css`：`.hig-segmented-control`、`.cart-drawer` | **注意命名与风格统一**：`--hig-*` 变量前缀与 `.hig-segmented-control` 明显带有 Apple HIG 基因，搭配 `#9E4731` 陶土赤褐强调色很有质感；但要避免同时出现「iOS 大圆角胶囊」与「编辑风直角线条」的视觉打架，统一将控件圆角压至 `2px–4px`（`--radius-control: 4px`）。 |
| **排版与字重执行** | `universalStyle.css`、`home/home.css`（待补充） | 核查 `h1`、`h2` 是否严格控制在 `font-weight: 500–600`，且全局无 `800/900` 粗体、无渐变色文字（`background-clip: text`）、无 AI 常见发光阴影。 |

---

### 🚀 下一步建议

如果你想拿到**精确到每一行代码（含具体行号与函数名）的完整审计报告**，请直接把以下文件分批粘贴进来：
1. **`index.html` + `home/home.css` + `home/home.js`**（核查首页视觉去 AI 味、HTML5 语义化、Emoji 残留与响应式）
2. **`shared/global-ui.js` + `shared/site-data.js`**（核查 `file://` 离线兼容、XSS 防护、购物车免运边界与抽屉 Focus Trap）

---

## 模块 2：商品详情页与门店系统

<!-- status: completed -->

# 🔍 PetSupper（原 PawOne）模块 2 独立代码审计报告

> **审计对象**：模块 2（商品详情页 `product/*` 与门店系统 `retail/*`）  
> **审计基准**：COMP3421 课程要求、WCAG 2.1 AA、以及《重构与「去 AI 味」执行规范（`REFACTOR_SPEC.md`）》  
> **审计边界说明**：本次审查基于你提供的 `compact_b2.txt` 结构摘要与目录树完成静态架构级审计。所有**已确认问题**均精确到具体文件名与 CSS 选择器/DOM 节点；涉及 JS 函数内部实现与精确行号的项已标记为 **`[待源码核验]`**，并提供可直接对照排查的函数定位与整改代码。品牌名统一为 **PetSupper** 视为合规项，不计入违规。

---

### 📌 核心结论与优先整改项（Key Takeaway）

模块 2 的整体信息架构清晰、原生 `<details>` 与 `file://` 经典脚本加载策略方向正确，但存在 **3 类高风险扣分点**，建议在提交前优先处理：

1. **无障碍（WCAG 2.1 AA）高危**：`.product-rating-row[role="button"]` 误用非原生交互标签；3 组 `[role="radiogroup"]` 若未实现方向键漫游焦点（Roving Tabindex）将直接导致键盘操作失效；2 个 `[role="dialog"]` 模态框需确保焦点陷阱与 `Escape` 关闭。
2. **安全与边界健壮性高危**：`store.html?id=` 的 URL 参数解析与 `#write-review-modal` 评论提交若使用 `innerHTML`，将构成 **DOM XSS 漏洞**；香港 4 家门店营业时间判断若直接用 `new Date().getHours()`，存在**跨时区与半点营业边界误判**风险。
3. **响应式布局高危**：`.product-order-layout`（`1.15fr 1fr` + `gap: 60px`）与 `.product-size-grid`（5 列）在移动端（`≤ 768px` / `375px`）极易挤压溢出，且 `.product-gallery-sticky` 在单列模式下必须取消 `sticky`。

---

## 1. 文件结构树与命名规范审查 📁

从现有目录结构与 `compact_b2.txt` 暴露的类名来看，模块 2 整体按业务域（`product/`、`retail/`）内聚组织，但在**文件命名粒度**与**CSS 类名前缀一致性**上存在可优化点。

| 审查位置 | 发现问题 | 严重度 | 具体修改建议 |
|---|---|---|---|
| `retail/retail.html` 与 `retail/store.html` | 同目录下存在 `retail.*`（列表页）与 `store.*`（详情页）两套命名语义，与 `product/product.html` 的单页命名风格不完全对称 | 建议优化 | 若保持两页并存，在 `REFACTOR_SPEC.md` 注释中明确约定：`retail.*` = 门店总览，`store.*` = 单店详情；确保 `retail.html` 内跳转链接统一为相对路径 `./store.html?id=TST` |
| `product/product.css` → `.dimension-chip` vs `.product-swatch-item` | 命名空间不统一：绝大多数类名带 `.product-*` 前缀，但 `.dimension-chip`、`.quantity-stepper`、`.add-to-bag-actions-row`、`.sticky-buy-bar` 脱离了前缀约定 | 中 | 若属于商品页私有样式，统一增加 `.product-` 前缀（如 `.product-dimension-chip`）；若为跨页复用组件（如 `.quantity-stepper`），应抽离至 `universalStyle.css` |
| `product/product.html` → `#size-guide-modal`、`#write-review-modal` | 同时存在 ID 选择器（模态框）与 Class 选择器（布局块） | 低 | JS 钩子保留 `id` 或统一改用 `data-modal="size-guide"`，CSS 样式一律仅绑定 Class（如 `.site-modal`），禁止在 `product.css` 中用 `#id` 写样式以避免权重污染 |
| `product/product.js`、`retail/retail.js`、`retail/store.js` `[待源码核验]` | 需确认全局变量未污染 `window`（因采用非 ES Module 的经典 `<script>` 加载） | 高 | 将每个文件的业务代码包裹在 IIFE `(() => { 'use strict'; ... })();` 中，跨文件仅通过 `window.PetSupperData` / `window.PetSupperUI` 暴露单一命名空间 |

---

## 2. 功能与健壮性评估 ⚙️

本维度重点核查 **`file://` 协议离线兼容性**、**购物/规格/营业时间边界条件**以及 **XSS 安全防护**。

| 文件与定位 | 风险 / 缺陷描述 | 严重度 | 具体修改建议（含参考实现） |
|---|---|---|---|
| `product/product.html` → `<script>` 引入顺序 | 已按 `site-data.js` → `global-ui.js` → `product.js` 顺序引入，符合 `file://` 离线规范；但需确认未使用 `type="module"`、`fetch()` 加载本地 JSON 或绝对根路径 `/` | 高 | 严禁使用 `/shared/site-data.js`（`file://` 下会指向系统根目录）；统一使用 `../shared/site-data.js`。所有数据直接从 `site-data.js` 的 JS 对象读取 |
| `retail/store.js` → `URLSearchParams` 参数解析 `[待源码核验]` | 若用户访问 `store.html`（无参数）、`store.html?id=tst`（小写）或 `store.html?id=<img src=x onerror=alert(1)>`（恶意注入），可能报错白屏或触发 Reflected DOM XSS | **极高** | 1. 参数标准化与白名单校验：`const rawId = (new URLSearchParams(location.search).get('id') \|\| 'TST').trim().toUpperCase();`<br>2. 仅允许命中 `site-data.js` 预设的 4 店键名（`TST`, `CWB`, `MK`, `SK`），未命中时渲染静态兜底提示并提供返回 `./retail.html` 链接<br>3. 严禁将 `rawId` 拼入 `innerHTML` |
| `retail/retail.js` & `retail/store.js` → 营业时间计算函数 `[待源码核验]` | 直接使用 `new Date().getHours()` 存在三大边界缺陷：① 评分者设备若非香港时区会算错；② 无法处理半点（如 `10:30–21:30`）；③ 临界点 `now === closeHour` 容易误判为「营业中」 | 高 | 改用香港时区 + 分钟数比较：<br>1. 通过 `Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Hong_Kong', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false })` 获取当前 HKT 时间；<br>2. 转为当日总分钟 `nowMin = h * 60 + m`；<br>3. 采用左闭右开区间 `nowMin >= openMin && nowMin < closeMin`，距打烊 `≤ 30` 分钟可显示「即将打烊」状态 |
| `product/product.js` → `.quantity-stepper` & 规格联动 `[待源码核验]` | 数量步进器与加购按钮常见边界漏洞：快速连点减至 `0` 或负数、手动输入小数/非数字（`NaN`）、切换颜色/尺码后未同步更新价格或 SKU 库存、未加购配件时 `.product-accessory-box` 价格叠加出错 | 高 | 封装 `clampQuantity(val)` 强制限制在 `[1, 99]` 整数范围；减至 `1` 时�� `-` 按钮设置 `disabled`；切换颜色/尺码/尺寸后同步刷新主图、价格、以及 `.sticky-buy-bar` 的摘要信息 |
| `product/product.js` → `#write-review-modal` 评论提交与列表渲染 `[待源码核验]` | 用户提交的姓名、标题、评论正文若直接用模板字符串拼入 `innerHTML` 并存入 `localStorage`，将导致 **Stored DOM XSS**；且空内容/超长内容/0 星评分需拦截 | **极高** | 1. 渲染 `.customer-reviews-section` 评论卡片时，所有用户文本必须使用 `element.textContent = ...` 或先经 `escapeHTML()` 转义；<br>2. `localStorage.getItem` / `setItem` 必须包裹 `try { ... } catch (e) {}`（防隐私模式或配额超限崩溃） |
| `retail/store.html` → 地图或外部资源 `[待源码核验]` | 若门店页嵌入了 Google Maps `<iframe>` 或在线字体，在 `file://` 完全断网环境下会出现裂图或加载阻塞 | 中 | 为地图区域提供纯本地静态降级方案（如本地图片/简洁 SVG 路线示意 + 明确港铁出口文字指引），确保断网时视觉不崩塌 |

---

## 3. 无障碍审查（WCAG 2.1 AA）♿

对照 WCAG 2.1 AA 标准，`compact_b2.txt` 暴露的 DOM 结构中存在多处典型的 **ARIA 过度使用（First Rule of ARIA）** 与**键盘焦点隐患**。

| 文件与选择器 / 节点 | 违反准则（WCAG 2.1 AA） | 问题描述 | 具体修改建议 |
|---|---|---|---|
| `product/product.html` → `.product-rating-row[role="button"][tabindex="0"]` | 4.1.2 名称、角色和值 / 2.1.1 键盘 | 用非交互容器模拟按钮。若点击行为是平滑滚动至评论区，语义上属于页内导航而非按钮；且若未监听 `Enter`/`Space`，键盘用户无法触发 | 改为原生 `<a href="#customer-reviews" class="product-rating-row">`（页面跳转）或 `<button type="button" class="product-rating-row">`，移除冗余的 `role="button"` 与 `tabindex="0"` |
| `product/product.html` → `.product-color-swatches[role="radiogroup"]`、`.product-size-grid[role="radiogroup"]`、`.product-dimension-grid[role="radiogroup"]` | 2.1.1 键盘 / 1.4.1 颜色使用 / 4.1.2 角色与状态 | 自定义 `radiogroup` 必须手动实现完整 WAI-ARIA 键盘模型（方向键切换、`aria-checked`、漫游 `tabindex`），极易漏写；且 36px 纯色圆点 `.product-swatch-item` 不可仅靠颜色传达信息 | **推荐方案**：改用原生 `<fieldset>` + `<legend>` + 视觉隐藏的 `<input type="radio" name="color">` + `<label>`，免费获得 100% 键盘与读屏支持。<br>**若保留 ARIA**：必须绑定 `aria-labelledby`、子项设 `role="radio"` + `aria-checked`，并在 `product.js` 实现 ArrowLeft/Right 切换；每个色块内需含 `.sr-only` 色名且上方同步显示当前选中色名 |
| `product/product.html` → `#size-guide-modal[role="dialog"]`、`#write-review-modal[role="dialog"]` | 2.1.2 无键盘陷阱 / 2.4.3 焦点顺序 | 仅声明 `role="dialog"` 不足以满足 AA 级弹窗规范，打开后 Tab 键容易穿透到背景页面，关闭后焦点丢失 | 1. 补充 `aria-modal="true"` 与 `aria-labelledby="modal-title-id"`；<br>2. 打开时将焦点移至关闭按钮或标题，背景 `<main>` 设置 `inert`；<br>3. 监听 `Escape` 键关闭，并在关闭后调用 `triggerElement.focus()` 归还焦点 |
| `product/product.html` → `.sticky-buy-bar` | 2.4.7 焦点可见 / 2.4.11 焦点不被遮挡 | 底部吸底加购栏在隐藏状态（如 `opacity: 0; transform: translateY(100%)`）下仍会被 Tab 键聚焦；显示状态可能遮挡页脚链接 | 隐藏时同步设置 `aria-hidden="true"` 及 `inert` 属性（或 `visibility: hidden`）；同时在 `body` 或 `footer` 底部预留足够 `padding-bottom` 防遮挡 |
| `product/product.html` → `.customer-reviews-section`（筛选胶囊 & 排序下拉框） | 1.3.1 信息与关系 / 3.3.2 标签或说明 | 排序 `<select>` 缺少显式 `<label>`；筛选胶囊按钮缺少激活态播报 | 为排序下拉框添加 `<label for="review-sort">`；筛选按钮使用 `<button type="button" aria-pressed="true/false">`；评论数变化区域添加 `aria-live="polite"` |
| `product/product.css` → `.product-swatch-item` 与全站色板 | 1.4.11 非文本对比度（≥ 3:1）/ 1.4.3 文本对比度（≥ 4.5:1） | 浅色系色块（如米白、浅灰）在浅色页面背景上边界对比度易低于 3:1；次要说明文字（如面包屑、评分人数）常误用过浅灰色 | 为所有 `.product-swatch-item` 添加 `box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18)`，选中态使用高对比外环（`outline: 2px solid #1C1C1C; outline-offset: 2px`）；所有正文字体与背景对比度确保 ≥ 4.5:1 |
| 模块 2 所有内联 `<svg>`（星级、箭头、门店图标）`[待源码核验]` | 1.1.1 非文本内容 | 装饰性 SVG 未隐藏会被读屏逐个朗读路径或跳过焦点 | 装饰性图标统一加 `aria-hidden="true" focusable="false"`；纯图标按钮（如关闭弹窗 `×`、数量 `+/-`）必须在 `<button>` 上提供 `aria-label` |

---

## 4. 专项审查（`REFACTOR_SPEC.md` 与 COMP3421 Rubric 对照）📋

基于《重构与「去 AI 味」执行规范》核心准则及 COMP3421 Web 应用评分维度，逐项核查模块 2 的合规与漏项风险：

| 核对维度 | 规范 / Rubric 核心要求 | 模块 2 现状与风险点 | 整改要求 |
|---|---|---|---|
| **离线运行零报错（Rubric 硬指标）** | 双击 `index.html` 在 `file://` 下可完整体验商品详情与 4 店详情，控制台 0 Error | 依赖 `site-data.js` → `global-ui.js` → `product.js` 的传统脚本顺序方向正确；需重点防 `store.html` 缺参报错与 `localStorage` 异常 | 实测在 Chrome / Safari 隐身模式下直接以 `file://` 打开 `product/product.html`、`retail/retail.html`、`retail/store.html?id=TST` 及无参 `retail/store.html`，确保 Console 零报错 |
| **去 AI 味：零系统 Emoji** | 严禁在 UI 文案、星级评分、门店状态、按钮中使用 `⭐`、`📍`、`🕒`、`🛒` 等系统 Emoji | `.product-rating-row`、`.customer-reviews-section`、`.product-specs-band` 及门店营业状态是最容易混入 Emoji 的重灾区 `[待源码核验]` | 全局搜索模块 2 HTML/JS 中的 Unicode Emoji，全部替换为统一线宽（如 `1.5px`）的单色极简 SVG 图标或纯排版符号 |
| **去 AI 味：拒绝 Bento 嵌套与廉价动效** | 禁止多层圆角卡片嵌套、禁止彩色渐变按钮、禁止霓虹发光阴影 | `.product-accessory-box`、`.customer-reviews-section` 评分卡与评论列表需避免「卡片套卡片」 | 改用细发丝分隔线（`1px solid var(--border-subtle)`）与大留白划分信息区块；主 CTA 按钮保持纯色高对比 + 克制的背景/透明度过渡 |
| **品牌一致性** | 全站品牌名统一为 **PetSupper** | 需检查 `<title>`、`.product-breadcrumbs`、`#write-review-modal` 占位符、`retail/store.html` 门店描述及 `site-data.js` 中是否残留 `PawOne` | 对 `product/*` 与 `retail/*` 执行大小写不敏感检索 `pawone`，确认零残留 |
| **COMP3421 语义化与交互完整度** | 合理使用 HTML5 语义标签、具备真实 DOM 交互（筛选、排序、加购、弹窗） | 已具备 `<details>` 折叠面板、评论筛选/排序、尺码指南与写评论弹窗、实时门店状态，交互丰富度达标 | 确保 `product.html` 仅有一个 `<h1>`（商品标题），`store.html` 仅有一个 `<h1>`（门店名称），标题层级（`h1` → `h2` → `h3`）不可跳级 |

---

## 5. 网页设计与视觉评估（排版、断点与编辑感）🎨

从 `product/product.css` 摘要给出的布局参数来看，桌面端具备良好的编辑感比例（`1.15fr 1fr` 非对称双栏 + 粘性画廊），但在**响应式断点适配**与**微交互尺寸**上存在明显隐患：

| 文件与 CSS 选择器 | 视觉 / 布局缺陷 | 具体修改建议（可直接替换） |
|---|---|---|
| `product/product.css` → `.product-order-layout`（`grid 1.15fr 1fr, gap 60px`） | 在中等屏幕（`768px–1024px`）`gap: 60px` 过宽导致右栏购买区挤压；在移动端（`≤ 768px`）必须切为单列 | `≤ 1024px` 调整为 `grid-template-columns: 1fr 1fr; gap: 36px;`；<br>`≤ 768px` 调整为 `grid-template-columns: 1fr; gap: 32px;` |
| `product/product.css` → `.product-gallery-sticky`（`position: sticky; top: 88px`） | ① 若外层 `.product-order-layout` 或 `body` 误设了 `overflow: hidden`，`sticky` 会静默失效；② 移动端单列时若未取消 `sticky`，图片会遮挡下方购买区 | ① 父级如需防横向溢出改用 `overflow-x: clip`；<br>② 在 `@media (max-width: 768px)` 中强制设 `.product-gallery-sticky { position: static; }` |
| `product/product.css` → `.product-size-grid`（5 列） | 在 `320px–390px` 手机屏下，硬编码 5 列会导致尺码按钮过窄（`< 55px`）或文字折行撑破高度 | 桌面端保留 `repeat(5, minmax(0, 1fr))`，移动端（`≤ 480px`）切换为 `repeat(3, minmax(0, 1fr))` 或 `repeat(auto-fit, minmax(64px, 1fr))` |
| `product/product.css` → `.add-to-bag-actions-row`（`128px 1fr`） | 极窄屏（`≤ 360px`）下 `128px` 步进器 + 间距会压缩右侧「Add to Bag」按钮宽度，导致按钮文案换行 | 在 `@media (max-width: 420px)` 下改为 `grid-template-columns: 1fr; gap: 12px;`，使步进器与主按钮上下通栏对齐 |
| `product/product.css` → `.product-swatch-item`（`36px` 圆点） | 视觉尺寸精致，但在移动端触控热区略低于 Apple HIG / WCAG 推荐的 `44px × 44px` | 保持视觉圆点 `36px`，通过 `position: relative` 搭配 `::after { content: ""; position: absolute; inset: -4px; }` 透明扩大触控热区至 `44px × 44px`，兼顾编辑感与易点性 |
| `product/product.css` & `retail/retail.css` → 排版层级 `[待源码核验]` | 需确认主标题（`Instrument Serif`）与正文/价格/技术参数（`Plus Jakarta Sans`）字号对比充足，价格与营业时间数字开启等宽对齐 | 为价格、评分数字、营业时间添加 `font-variant-numeric: tabular-nums;`，避免切换规格或数量时价格发生水平抖动 |

---

### ✅ 下一步行动建议

如果你希望我把上述 **`[待源码核验]`** 全部升级为**精确到行号的逐行修复补丁（Diff）**，可以将 `product/product.js`、`retail/store.js` 或 `product/product.css` 的完整代码粘贴发送，我会直接输出可直接替换的修复代码。

---

## 模块 3：活动、预约、会员中心、公益与政策页

<!-- status: completed -->

### 📌 审计边界声明与核心结论

**核心结论**：本轮仅收到 `compact_b3.txt` 的 **5 条功能摘要**，尚未附带实际源码行及 `REFACTOR_SPEC.md` / COMP3421 Rubric 原文。为严守独立审计原则、**绝不虚构行号或编造不存在的 Bug**，以下报告基于你已披露的目录结构、路由参数（`?event=`）、选择器（`.day-circle`、`.meta-grid`）与业务流，输出**模块 3 的架构级预审报告与高危缺陷核查清单**。

> 上传完整的 `compact_b3.txt` 或对应源码文件后，Gemini Enterprise 将立即把下表中的「待核验项」升级为**精确到行号 + 可直接复制的修复补丁**。

---

### 1. 🗂️ 文件结构树与命名规范审查

模块 3 当前文件组织为 `event/`、`reservation/`、`account/`、`giveback/`、`policy/` 5 个子目录，整体遵循「按业务域分目录、单目录内 HTML/CSS/JS 同名」的清晰模式，但存在 **3 处结构与命名隐患**：

| 审查对象 | 现状观察 / 潜在问题 | 修改建议（精确到文件与规范） |
|---|---|---|
| `policy/shipping.html` | 摘要显示 **Trade-In（以旧换新）说明**被放置在配送政策页 `shipping.html` 中，语义归属模糊，用户与评分老师容易漏看。 | 若 Trade-In 为重要业务卖点，建议在 `shipping.html` 中设置独立锚点 `#trade-in` 并同步更新页内 `<title>` 与主标题；更优方案是拆分为 `policy/trade-in.html` 并复用 `policy.css`。 |
| `policy/policy.css` 与 4 个 HTML | 4 个政策页共享 1 份 `policy.css`，避免了样式冗余，属良好实践；但未见 `policy.js`。 | 核查 4 个 HTML 是否统一引入 `../shared/global-ui.js` 以渲染公共导航/页脚；若存在页内目录（TOC）或折叠条款，应抽离至 `policy/policy.js`，避免在 4 个 HTML 中写内联 `<script>`。 |
| 全局 CSS 类名与 JS 命名 | 已披露 `.day-circle`、`.meta-grid` 符合 kebab-case，但缺乏模块命名空间前缀，存在与 `universalStyle.css` 冲突的风险。 | 建议按模块统一类名前缀（如 `event.css` 用 `.ev-meta-grid`，`reservation.css` 用 `.res-day-circle`），JS 统一采用 camelCase（如 `getActivity`、`selectedSlot`），并在全模块统一 `localStorage` 键名前缀（如 `petsupper_bookings`）。 |

---

### 2. 🛡️ 功能与健壮性评估

模块 3 承载了全站最复杂的**跨页状态流转（活动页 → 预约页 → 会员中心修改/取消）**，也是 `file://` 离线环境与边界逻辑最容易扣分的区域：

| 审查维度 | 目标文件 / 函数 / 选择器 | 高危风险点与具体修复建议 |
|---|---|---|
| **`file://` 离线兼容性** | `event/*`, `reservation/*`, `account/*`, `giveback/*`, `policy/*` | 1. 核查所有 `href`、`src` 及 JS 跳转路径（如 `../reservation/reservation.html?event=...`），**严禁使用 `/` 开头的根路径**（在 `file://` 下会指向本地磁盘根目录导致资源 404）。<br>2. 确认所有数据读取（如 `DATA.getActivity(eventId)`）均来自同步加载的 `../shared/site-data.js`，严禁在 `file://` 下对本地 JSON 发起 `fetch()`（会触发浏览器 CORS 拦截）。 |
| **URL 参数与空值兜底** | `event/event.js` (`DATA.getActivity(eventId)`), `reservation/reservation.js` | 直接双击打开 `event.html`（无 `?event=`）或传入非法 ID 时，若 `getActivity()` 返回 `undefined` 且未判空，页面将直接崩溃白屏。**建议**：增加兜底逻辑，无效 ID 时默认回退至首个活动或渲染友好空状态提示，并禁用/隐藏预约跳转按钮。 |
| **预约日期与模式切换边界** | `reservation/reservation.js` (`.day-circle`, Group Workshop vs 1-on-1 切换逻辑) | 1. **过期日期拦截**：`.day-circle` 必须禁用今日之前的日期；若选中今天，须禁用早于当前时间的时段。<br>2. **切换状态污染**：在 `Group Workshop` 与 `1-on-1 Studio Fitting` 间切换时，必须清空或重置已选时段、人数与关联的 `eventId`，防止把 Workshop 的参数误提交到 1-on-1 预约。<br>3. **香港电话校验**：提交前先执行 `phone.replace(/[\s-]/g, '')` 清洗空格与连字符，兼容 `+852` 可选前缀及 8 位本地号码（`/^(?:\+?852)?[235689]\d{7}$/`），避免合法格式被误判。 |
| **`localStorage` 与跨页同步** | `reservation/reservation.js`, `account/account.js` (Upcoming Bookings, Modify/Cancel) | 1. 读写 `localStorage` 必须用 `try { ... } catch` 包裹，防止 JSON 损坏或浏览器隐私模式抛出异常。<br>2. **Modify（修改）闭环**：在 `account.js` 点击 Modify 跳回 `reservation.html` 时，需携带 `?edit=<bookingId>` 参数并在 `reservation.js` 中回填原数据；提交时应**原地更新该条记录**而非重复追加一条新预约。<br>3. **Cancel（取消）防误触**：点击 Cancel 应有确认机制（避免原生丑陋 `window.confirm`，可用轻量模态框或二次确认按钮）并立即重绘列表与空状态。 |
| **XSS 防护与输入校验** | `event/event.js`, `reservation/reservation.js`, `account/account.js` | **高危漏洞预警**：<br>1. **反射型 XSS**：`event.js` / `reservation.js` 不可将 `URLSearchParams.get('event')` 直接拼入 `innerHTML`。<br>2. **存储型 DOM-XSS**：`reservation.js` 生成确认单、以及 `account.js` 从 `localStorage` 渲染 `Upcoming Bookings` 时，若用户姓名、宠物名、备注字段直接用模板字符串插入 `innerHTML`，恶意脚本会持久执行。**修复**：所有用户输入字段必须使用 `textContent` 赋值，或统一经过 `escapeHtml()` 转义后再渲染。 |

---

### 3. ♿ 无障碍审查（对照 WCAG 2.1 AA）

| WCAG 2.1 AA 条款 | 涉及文件 / 选择器 | 常见违规点与精准修复建议 |
|---|---|---|
| **2.1.1 键盘可访问 & 4.1.2 名称角色值** | `reservation/reservation.html` & `reservation.js` (`.day-circle`、时段按钮、模式切换) | 若 `.day-circle` 使用 `<div>` 或 `<span>` 绑定 `click`，键盘 `Tab` 无法聚焦。**必须改为 `<button type="button" class="day-circle">`**，并添加 `aria-pressed="true/false"`、禁用日期加 `disabled`，以及完整可读的 `aria-label`（如 `"13 December 2026"`）。 |
| **1.3.1 信息与关系（表单标签）** | `reservation/reservation.html` | 所有输入框（姓名、香港电话、宠物信息、备注等）必须使用显式 `<label for="...">` 关联，不可仅用 `placeholder` 代替；单选组（Workshop / 1-on-1）应使用 `<fieldset>` + `<legend>` 或标准 `role="tablist"`。 |
| **3.3.1 错误识别 & 4.1.3 状态消息** | `reservation/reservation.js`, `account/account.js` | 表单校验失败时，须为错误字段动态设置 `aria-invalid="true"` 与 `aria-describedby="err-id"`；预约确认单与取消预约后的反馈容器须添加 `role="status"` 或 `aria-live="polite"`，确保读屏器能播报状态变化。 |
| **1.4.3 对比度 & 2.4.7 焦点可见** | `event.css`, `reservation.css`, `account.css`, `giveback.css`, `policy.css` | 核查辅助文字（如 `meta-grid` 标签、VIP Gold 徽章浅色字、政策页灰色说明）对比度是否达标（正文 $\ge 4.5:1$，大号字/边框 $\ge 3:1$）；全局禁止 `outline: none` 裸写，统一提供清晰的 `:focus-visible` 焦点环。 |
| **1.1.1 非文本内容（SVG 无障碍）** | 全模块 HTML 及 JS 动态模板 | 纯装饰性 SVG 图标（如时间轴图标、Checklist 勾选图标）必须加 `aria-hidden="true" focusable="false"`；纯图标操作按钮（如关闭弹窗、删除/取消按钮）必须补充 `aria-label`。 |

---

### 4. 📋 专项审查（REFACTOR_SPEC.md 与 COMP3421 Rubric 核查）

已确认品牌名称已统一更名为 **PetSupper**（不视为违规），但需重点防范**局部残留**与 **COMP3421 评分项漏项**：

| 核查项目 | 检查范围 | 必须核验的达标标准与潜在扣分点 |
|---|---|---|
| **旧品牌名残留清零** | `policy/*.html`（尤其 `privacy.html`、`terms.html`、`refund.html`）、`account.js`、`giveback.html` | 全局检索 `PawOne`（不区分大小写），重点检查法律条款正文、客服邮箱（如 `support@petsupper...`）、页面 `<title>`、版权页脚与 `Order History` 演示数据，确保 0 残留。 |
| **端到端交互闭环（COMP3421 核心分）** | `event.html` → `reservation.html` → `account.html` | 验证完整链路：`event.html?event=xxx` 点击底部预约 → `reservation.html?event=xxx` 自动选中 Group Workshop 与对应活动 → 提交生成确认单并写入 `localStorage` → 打开 `account.html` 立即在 `Upcoming Bookings` 中可见，且可执行 Modify / Cancel。 |
| **数据与视图分离** | `account/account.js`, `giveback/giveback.js` | 确认 `Alex Chan (VIP Gold Member)`、`Order History` 及 `giveback` 页面数据是否合理复用 `shared/site-data.js`，避免在 HTML 中大量硬编码静态假数据导致与购物车/预约系统脱节。 |
| **代码洁癖与结构规范** | 模块 3 全部 HTML / CSS / JS | 核查是否消除了内联事件（如 `onclick="..."`）与内联样式（`style="..."`）；所有 HTML 文档是否包含完整的 `<!DOCTYPE html>`、`<html lang="en">`（或对应语言）及 `<meta name="viewport">`。 |

---

### 5. 🎨 网页设计与视觉评估（排版、响应式与去 AI 味）

| 评估维度 | 涉及页面 / 选择器 | 视觉审查要点与优化建议 |
|---|---|---|
| **排版层级与阅读舒适度** | `policy/*.html` (`policy.css`), `giveback/giveback.html`, `event/event.html` | 政策页与公益页属于长文本 Editorial 页面，正文字体容器应限制最大宽度为 `65ch–72ch`（约 `720px`）并保持 `line-height: 1.65–1.75`，防止宽屏下出现难以扫读的超长行。 |
| **响应式断点与触控热区** | `event.css` (`.meta-grid`), `reservation.css` (`.day-circle`), `account.css` (Order History) | 1. 移动端（`< 768px`）需确保 `.meta-grid` 合理折行，不出现横向滚动条。<br>2. `.day-circle` 在移动端建议保证至少 `40px–44px` 的可点击尺寸，避免手指误触。<br>3. `account.html` 的 `Order History` 若使用表格，需在窄屏切换为堆叠列表或包裹横向滚动容器。 |
| **去 AI 味（Anti-AI-Slop）执行度** | `event.html` (highlights / checklist), `account.html` (VIP Gold), `giveback.html` | 1. **零系统 Emoji**：检查 `prep checklist`、`highlights`、公益数据卡片与 `VIP Gold Member` 标签中是否混入了原生 Emoji（如 ✅、🐾、🏆、✨），如有必须全部替换为单色线性 SVG 或纯排版标记。<br>2. **拒绝 Bento-box 过度嵌套**：`account.html` 的会员信息、预约列表、历史订单应采用**细边框（1px hairline）+ 留白 + 清晰字重层级**区分，避免「卡片套卡片 + 厚重投影 + 彩虹渐变徽章」的廉价 AI 模板感。 |

---

### ➡️ 下一步行动建议

为了让我为你生成**精确到具体行号与可直接替换的代码补丁**，请直接上传 `compact_b3.txt`（或分批粘贴 `reservation/*`、`account/*`、`event/*` 源码），并附带 `REFACTOR_SPEC.md` 关键条款，我会立刻在当前框架下完成最终逐行审计。

---

