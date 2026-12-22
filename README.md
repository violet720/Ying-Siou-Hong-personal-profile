# Ying-Siou Hong｜Personal Portfolio

> **Public Administration | Information Management**  
> From Real-World Problems to Practical Solutions.

**背景：** 國立東華大學公共行政學系畢業；持續學習資訊管理、系統分析與企業流程  
**專案定位：** Astro 個人履歷、作品集與技術實作紀錄  
**實作方向：** 公共問題分析、需求與流程規劃、資料分析、數學建模、數位產品、自動化與資訊安全  
**線上網站：** [Ying-Siou Hong｜Personal Profile](https://violet720.github.io/Ying-Siou-Hong-personal-profile/)  
**GitHub：** [@violet720](https://github.com/violet720)  
**LinkedIn：** [Ying-Siou Hong](https://www.linkedin.com/in/ying-siou-hong-1b972844b/)  
**學習筆記：** [HackMD｜Learning Notes](https://hackmd.io/@siou-me-what-to-do/SJHpgSI9ze)  
**Web Development**（本網站使用 Astro；Three.js 為其他作品的技術）

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-222222?logo=threedotjs)
![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)

**Development & CI/CD**

![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)

**Testing & Security**

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![CodeQL](https://img.shields.io/badge/CodeQL-Static_Analysis-0969DA?logo=github&logoColor=white)

## 01. Project Overview｜專案概述

本 repository 目前使用 **Astro 5** 建置靜態個人作品集，整合個人資料、專案、案例文章、經歷與證書。首頁採 Astro 頁面模板，專案卡牌以可重複使用的元件呈現，案例文章使用 Markdown 獨立維護。Push 至 `main` 後由 GitHub Actions 使用 Node.js 22 建置並部署至 GitHub Pages。

Three.js、Playwright、CodeQL、SHA-256 為其他 repository 的實作項目，不屬於本網站的執行依賴；對應原始碼與 PR 見後續章節。

## 02. Main Features｜主要功能

### 1. Personal Profile｜個人資料

- 首頁呈現姓名、照片、個人簡介與專業方向。
- About Me 說明公共行政背景，以及目前的資訊管理學習與實作經驗。
- 導覽列提供區塊錨點與外部 HackMD 筆記連結。

### 2. Skills & Tools｜技術與工具

- 以「專業能力、方法與工具、實際應用」三欄整理七大能力領域，並提供手機與 PDF 的適應性排版。

| 專業能力 | 方法與工具 | 實際應用 |
| --- | --- | --- |
| 公共行政與組織管理 | 公共問題辨識、政策分析、地方治理、資源配置、權責分工、利害關係人分析 | 溪北地方議題探索、需求轉譯與流程改善 |
| 研究方法與資料分析 | 質量化研究基礎、文獻查核、Excel、CSV、JSON | 萬筆學生資料整合、差異比對及異常報表 |
| 企業資訊系統與專案管理 | MIS、SDLC、ERP、BOM、MRP、ECN、NPI、甘特圖 | 四項 Excel 製造業模擬實作 |
| 數學建模與空間分析 | GIS、R、Moran's I、LISA、排列檢定、隨機抽樣、WMA、DP、BFS、最小成本流、離散最佳化 | 空間分布、交通及供應鏈模擬、ETF 配息分析 |
| 數位產品與系統開發 | HTML、CSS、JavaScript、Python、Vue 3、React、Three.js、Astro、Docusaurus、SQLite | 互動網站、需求工具、知識庫 |
| 自動化、版本控制與測試 | Git、GitHub Actions、Node.js、Bash、Ubuntu、Playwright、pytest | BOM 比對、報表自動化、測試與部署 |
| 資料治理與資訊安全 | SHA-256、CodeQL、來源及時效驗證、ISO 27001 參考架構 | 完整性驗證、靜態安全分析與風險評估探索 |

以上涵蓋行政與 Excel 實務、自主學習及 AI 協作專案；不代表已具備所有工具的獨立熟練操作能力或企業系統實務經驗。

### 3. Project Portfolio｜作品集

- 列出八項自主專案，提供網站或 GitHub 原始碼連結。
- 使用 `ProjectCard.astro` 呈現專案的用途、技術標籤與連結，專案資料集中於 `src/data/projects.js`。
- 作品卡牌統一呈現開發目的、實作成果、個人貢獻、技術標籤及連結，使用響應式排版。

### 4. Case Studies｜專案案例管理

- 代表作品案例改用 **Astro Content Collections + Markdown** 維護，一個專案對應一份檔案。
- 每篇案例記錄背景、問題與需求、系統設計、驗證與限制及下一步，保留中英文內容。
- 透過 `src/content.config.ts` 驗證標題、摘要與網址欄位；`npm run build` 也會先檢查案例段落格式。
- 首頁八張作品卡牌仍由 `src/data/projects.js` 管理，**與 Case Studies 的 Markdown 是兩套不同用途的內容**。
- [閱讀 Case Studies](https://violet720.github.io/Ying-Siou-Hong-personal-profile/case-studies/) · [新增與維護說明](docs/portfolio-content-guide.md)

### 5. Experience & Certifications｜經歷與證書

- 整理行政工讀、課程助教、英語教學及籃球裁判經歷。
- 收錄 British Council EnglishScore Speaking、C 級籃球運動裁判證及臺灣學術倫理教育資源中心修課證明。
- 證書採文字連結，不於首頁直接展開圖片或 PDF；提供 Save PDF 功能。

### 6. Automated Deployment｜自動部署

- Push 至 `main` 後觸發 GitHub Actions。
- 在 Ubuntu runner 使用 Node.js 22 安裝 Astro 依賴，執行 `npm run build`，產出 `dist/` 靜態網站。
- 成功建置後部署至 GitHub Pages。

## 03. Tech Stack｜技術架構

以下為**本網站**使用的技術；跨專案使用的測試、安全與資料處理工具另見後續章節。

| Technology | Usage |
| --- | --- |
| Astro 5 | 靜態網站建置、頁面與卡牌元件化 |
| JavaScript | 專案資料管理（`src/data/projects.js`） |
| HTML5 / CSS3 | 頁面內容、CSS 圖像式封面與響應式排版 |
| Node.js 22 | Astro 建置與 GitHub Actions 執行環境 |
| Git / GitHub | 原始碼及變更管理 |
| GitHub Actions | 在 Ubuntu runner 執行建置與部署 |
| GitHub Pages | 網站託管 |

### Astro Migration & Visual Refresh｜框架遷移與視覺改版

- **框架重構：** Hugo → Astro 5。首頁使用 `src/pages/index.astro`，卡牌使用 `ProjectCard.astro`。
- **資料與介面分離：** 八個作品的名稱、介紹、技術標籤與連結集中於 `src/data/projects.js`。
- **視覺設計：** 重新調整 Hero 標題、首頁操作入口及照片外框，並使用 CSS 為原有專案繪製不同色系封面。
- **持續部署：** Node.js 22、GitHub Actions、Astro 靜態建置與 GitHub Pages；已設定專案子路徑。
- **變更紀錄：** [Astro 重構 PR #1](../../pull/1) · [視覺改版 PR #2](../../pull/2)。
- **驗證範圍：** GitHub Actions 建置與部署成功；不同裝置的畫面與互動仍需持續檢查。

## 04. Project Portfolio｜專案總覽

### Flagship Project｜核心代表作

**《曾文溪北，沓沓仔行》Xibei Stories**

> 公共行政 × 資訊管理 × 空間統計 × 作業研究

從家鄉的地方文化資訊分散問題出發，整合臺南曾文溪以北的文化、信仰、產業與自然生態，並延伸探索人口高齡化、醫療及交通資源配置。以公共行政的問題意識與社會科學研究方法為基礎，結合資訊技術及數學模型，探索地方議題與可能的改善方向。

**實作成果：** 16 個行政區、46 筆探索項目、13 篇故事、24 筆跨區文化關聯；已擷取 337 筆符合條件的健保診所名冊資料。

| Area | Practice |
| --- | --- |
| 公共行政與研究 | 地方治理、區域發展、公共資源配置、問題定義與資料查核 |
| GIS 與空間統計 | 行政界線、人口分布、Moran's I、LISA、排列檢定 |
| 數學模型與作業研究 | 隨機抽樣、BFS、動態規劃、最小成本流 |
| 數位產品開發 | 3D／2D 導覽、Three.js、Vue 3、Leaflet、Python、R |
| 資料治理與工程實作 | SHA-256、CodeQL、Playwright、GitHub Actions |

**個人貢獻：** 主導地方內容、問題定義、需求與介面規劃，透過自主學習及 AI 協作進行實作、測試與修正。

**研究限制：** 醫療可及性模型、診所定位及完整交通成本仍待驗證；供應鏈與部分地景功能為模擬，不代表已完成正式政策成效評估。

[Live Demo｜探索溪北小島](https://violet720.github.io/xibei-stories-/) · [Source & Docs｜原始碼與研究文件](https://github.com/violet720/xibei-stories-) · [Spatial Analysis｜空間統計](https://violet720.github.io/xibei-stories-/spatial.html)

### Other Projects｜其他自主實作

| Project | Scope / Outcome | Stack / Practice | Links |
| --- | --- | --- | --- |
| **Project Engineer Learning** | 完成BOM、MRP、ECN、NPI四項Excel模擬實作；自動比對摘要兩次核對符合預期（50%→75%）。 | Excel、BOM / MRP / NPI、ECR / ECN、ERP · Learning、Python · AI-assisted、GitHub Actions | [Project](https://github.com/violet720/Project-Engineer-learning) |
| **Workflow Automation Lab** | 移植BOM自動比對案例，建立CSV輸入、Python比對、GitHub Actions觸發及報表輸出流程；獨立專案仍待重新驗證。 | Python、CSV、GitHub Actions、Excel、Functional Testing | [Project](https://github.com/violet720/Workflow-Automation-Lab) |
| **Requirement Translator** | 建立規則式需求辨識、澄清問題、使用者故事與驗收條件的初步雛型；完整確認機制仍在規劃。 | HTML、CSS、JavaScript、Rules-based Logic | [Project](https://github.com/violet720/Requirement-Translator) |
| **Taiwan ETF Monitor & Dividend Cash Flow Planner** | 整合行情、折溢價、配息月曆與WMA預估，利用統計及離散最佳化比較配置；LLM採手動交接，不執行真實交易。 | Python、SQLite、JavaScript、WMA、Operations Research、LLM · Manual Handoff、pytest、GitHub Actions | [Project](https://violet720.github.io/tw-etf-rebalancer/) |
| **Violet's MIS Lab** | 建立MIS、SDLC、ERP、資訊安全與研究筆記的數位知識庫。 | Docusaurus、React、JavaScript、MDX | [Project](https://violet720.github.io/violet-mis-lab/) |
| **WordSpark** | 建立全班搶答、個人輸入、自訂題庫、倒數挑戰與當次錯題再練習；尚未正式驗證學習成效。 | HTML、CSS、JavaScript、localStorage | [Project](https://violet720.github.io/WordSpark-An-Interactive-Vocabulary-Learning-App/) |
| **Violet's Literature** | 建立可持續編輯的個人文學網站。 | HTML、CSS、JavaScript、GitHub Pages | [Project](https://violet720.github.io/Violet-s-Literature/) |

## 05. Engineering Practice｜工程實作

以下列出跨專案使用的工具與流程，並附原始碼或 PR 紀錄。

| Area | Implementation | Reference |
| --- | --- | --- |
| Frontend | HTML、CSS、JavaScript；Three.js／WebGL、Vue 3 互動介面 | [Xibei Stories](https://github.com/violet720/xibei-stories-) |
| Data Modeling | JSON 資料分離、ID 與資料關聯、內容來源欄位 | [Xibei Stories README](https://github.com/violet720/xibei-stories-) |
| Version Control | Git branches、Commits、Pull Requests | [PR #6](https://github.com/violet720/xibei-stories-/pull/6) |
| Testing | Node.js Test Runner、Playwright／Chromium、pytest | [Xibei Stories](https://github.com/violet720/xibei-stories-) |
| CI / Deployment | GitHub Actions（Ubuntu runner）、GitHub Pages | [Portfolio workflow](.github/workflows/hugo.yml) |
| Local Development | macOS Terminal、Git、Node.js | [Xibei PR #6](https://github.com/violet720/xibei-stories-/pull/6) |
| Workflow Automation | CSV、Python、GitHub Actions；模擬 BOM 比對與人工摘要核對 | [Workflow Automation Lab](https://github.com/violet720/Workflow-Automation-Lab) |
| Mathematical Modeling | GIS 空間統計、隨機抽樣、動態規劃、最小成本流、WMA 與離散最佳化 | [溪北數學文件](https://github.com/violet720/xibei-stories-/tree/main/docs) · [ETF 模型](https://github.com/violet720/tw-etf-rebalancer) |

### Development Workflow｜開發流程

```text
Problem / Requirements
        ↓
Data & UI Design
        ↓
Implementation
        ↓
Local Checks / Tests
        ↓
Git Commit / Pull Request
        ↓
CI → Deployment
```

各專案依需求調整流程；並非所有專案都配置 CI。

## 06. Security & Data Integrity｜資訊安全與資料完整性

資安相關實作集中於 [Xibei Stories](https://github.com/violet720/xibei-stories-)；以下將修補與完整性驗證分開記錄。

### Case 01｜CodeQL Alert Remediation

| Field | Record |
| --- | --- |
| Problem | CodeQL 對 `tests/source.test.mjs` 的 Regex HTML 解析提出 `js/bad-tag-filter` 警示（2026-12-11）。 |
| Fix | 使用 `parse5` 解析 HTML 文件節點，取代正規表示式處理。 |
| Verification | Smoke Test、Playwright 測試及 CodeQL 重新掃描；警示狀態為 Fixed。 |
| Reference | [Xibei Stories PR #2](https://github.com/violet720/xibei-stories-/pull/2) |

警示出現在測試程式，不能推論正式網站存在已確認的 XSS 漏洞。

### Case 02｜SHA-256 Data Integrity

| Field | Record |
| --- | --- |
| Problem | 地方文化 JSON 資料更新需要可重複的版本一致性檢查。 |
| Implementation | 使用 Node.js `node:crypto` 計算 SHA-256 digest，與 `security/data-integrity.json` 的基準值比對。 |
| Scope | `districts.json`、`attractions.json`、`stories.json`、`district-relations.json`。 |
| Verification | macOS 本機比對 PASS；Ubuntu CI 通過並合併 PR #6。 |
| Reference | [Xibei Stories PR #6](https://github.com/violet720/xibei-stories-/pull/6) |

```text
data/*.json → SHA-256 digest → baseline comparison
                                ├─ match    → PASS
                                └─ mismatch → FAIL
```

相關實作檔案：`scripts/hash-data.mjs`、`scripts/verify-data-integrity.mjs`、`security/data-integrity.json`（位於 Xibei Stories repository）。

SHA-256 僅用於比對檔案內容，不驗證資料真實性或更新者身分。

### Security Controls｜安全措施與待辦

| Item | Status |
| --- | --- |
| CodeQL 靜態安全分析 | 已導入；有警示修補紀錄 |
| Dependabot | 已導入依賴檢查 |
| Git / PR 變更追蹤 | 已使用 |
| DOM XSS、第三方資源風險盤點 | 初步盤點 |
| CSP、完整安全測試及部署品質閘門 | 待強化 |


## 07. System Design｜系統設計

### Public Administration × Systems Practice｜跨領域實作

公共行政背景用於定義問題、辨識利害關係人與規劃流程；系統設計與驗證則依各專案的程式碼及測試紀錄說明。

| Problem | System Response |
| --- | --- |
| 地方文化資訊分散 | 以「行政區 → 探索項目 → 故事」設計資訊架構 |
| 地方資料需要來源與維護紀錄 | 整理 JSON 欄位、來源資訊、變更追蹤及完整性檢查 |
| 高齡化及公共服務資源配置 | 運用人口資料、GIS、空間統計及交通模型探索問題；尚非正式政策成效評估 |
| 製造業物料及進度管理 | 以 Excel 模擬 BOM、MRP、ECN、NPI，延伸至自動比對流程 |
| 跨角色需求描述不一致 | 在 Requirement Translator 中實作規則分析及澄清問題 |
| 教學練習缺乏互動 | 以 WordSpark 設計題庫與單字互動流程 |

**設計原則：** 先定義需求，再選擇技術；將可執行的功能與實際使用成效分開檢驗。

### Portfolio Architecture｜網站架構

個人網站使用 **Astro 5** 靜態架構：`index.astro` 定義首頁與內容區塊、`ProjectCard.astro` 定義可重複使用的卡牌；首頁卡牌資料由 JavaScript 檔案集中管理，案例文章則獨立存放於 Markdown，透過 Astro Content Collections 載入。GitHub Actions 建置後部署到 GitHub Pages。

```text
src/pages/index.astro ─────────┐
src/components/ProjectCard.astro ─┤
src/data/projects.js ──────────┤──> Astro build (npm run build)
src/styles/global.css ────────┤                │
static/images/profile.jpg ────┘                ▼
                                        dist/ → GitHub Pages
                                               ▲
                                        GitHub Actions
                                        (Node.js 22)
```

| Path | Purpose |
| --- | --- |
| [`src/pages/index.astro`](src/pages/index.astro) | 首頁、導覽與內容區塊 |
| [`src/components/ProjectCard.astro`](src/components/ProjectCard.astro) | 可重複使用的專案卡牌 |
| [`src/data/projects.js`](src/data/projects.js) | 八項專案介紹、技術標籤與連結 |
| [`src/content/case-studies/`](src/content/case-studies/) | 各專案案例 Markdown 與新增範本 |
| [`src/content.config.ts`](src/content.config.ts) | Astro Content Collections 欄位與網址驗證 |
| [`src/pages/case-studies/`](src/pages/case-studies/) | 案例列表及詳細頁面 |
| [`scripts/validate-case-studies.mjs`](scripts/validate-case-studies.mjs) | 建置前檢查案例段落 |
| [`src/styles/global.css`](src/styles/global.css) | 色彩、排版、卡牌封面與響應式樣式 |
| [`astro.config.mjs`](astro.config.mjs) | GitHub Pages 子路徑與靜態輸出設定 |
| [`package.json`](package.json) | Astro 依賴與建置指令 |
| [`.github/workflows/hugo.yml`](.github/workflows/hugo.yml) | Astro 建置與部署流程（沿用舊檔名） |

### Case Studies Content Workflow｜案例內容維護

```text
src/content/case-studies/*.md
          ↓
src/content.config.ts（欄位及網址驗證）
          ↓
scripts/validate-case-studies.mjs（五段標題檢查）
          ↓
Astro Content Collections
          ↓
src/pages/case-studies/ → GitHub Pages
```

- [案例範本](src/content/case-studies/_template.md)：複製後以專案英文識別名命名，例如 `my-project.md`。
- [內容維護指南](docs/portfolio-content-guide.md)：包含必填欄位、段落格式、建置與發布步驟。
- 現有 Markdown 案例：Xibei Stories、WordSpark、Requirement Translator、Taiwan ETF Monitor；新增案例不需修改 Case Studies 的頁面程式。
- 這套流程只管理案例文章，首頁卡牌仍使用 `src/data/projects.js`，所以新增案例不會自動新增首頁卡牌。

### Deployment｜部署流程

1. 修改網站內容或樣式。
2. Push 至 `main`。
3. GitHub Actions 在 Ubuntu runner 安裝 Node.js 22 依賴、複製個人照片，並執行 `npm run build`。
4. 成功後部署至 GitHub Pages。

## 08. Continuous Improvement｜持續優化

本網站與各自主專案分開維護。以下紀錄已完成的改善，以及後續待驗證與實作的項目；未完成的工作不列為現有功能。

| Scope | Item | Status | Next Action |
| --- | --- | --- | --- |
| Personal Portfolio | Astro 5 重構、GitHub Actions 自動建置與 Pages 部署 | 已實作 | 檢查網站連結、CSS 與照片是否正常 |
| Personal Portfolio | 首頁 Hero、作品卡牌封面、響應式排版 | 已調整 | 於桌面與手機實際檢查可讀性、版面溢出 |
| Personal Portfolio | README 技術與專案資訊 | 持續維護 | 隨功能變更更新文件及對應證據連結 |
| Project Portfolio | 代表作品展示 | 待補強 | 加入截圖、操作流程與可重現的測試方式 |
| Xibei Stories | JSON SHA-256 基準比對及 Ubuntu CI | 已實作 | 補充資料異動的負向測試與基準值審查流程 |
| Xibei Stories | 資料關聯驗證與瀏覽器回歸測試 | 待擴充 | 將關聯檢查、關鍵互動測試納入 CI |
| Xibei Stories | 前端安全控制 | 待強化 | 檢查 DOM XSS 資料流、第三方資源與 CSP 相容性 |
| Xibei Stories | 使用者操作與內容理解 | 待驗證 | 設計任務測試，記錄成功率、錯誤與使用回饋 |

### Maintenance Notes｜維護原則

- 修改功能時同步更新對應 README；技術聲明以程式碼、測試或 PR 紀錄為依據。
- 安全警示修復保留問題、修正方式與驗證結果，不以單次掃描通過代表整體安全。
- 以測試結果決定下一輪修改；未經使用者驗證的介面設計不宣稱已有成效。

## 09. Notes｜學習紀錄

[HackMD｜Learning Notes](https://hackmd.io/@siou-me-what-to-do/SJHpgSI9ze)：MIS、計算機概論、資料結構、作業系統、系統分析、專案管理與研究筆記。

<sub>註：本網站為個人作品集與自主技術實作紀錄；功能、測試及資安結果僅代表各專案已驗證的範圍，不等同於商用驗收、完整安全認證或實際使用成效。</sub>
