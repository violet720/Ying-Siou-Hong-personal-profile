# Ying-Siou Hong｜Personal Portfolio

> **Public Administration | Information Engineering & Management**  
> From Real-World Problems to Practical Solutions.

**背景：** 國立東華大學公共行政學系畢業；持續學習資訊工程與資訊管理  
**專案定位：** Astro 個人履歷、作品集與技術實作紀錄  
**實作方向：** 需求分析、系統與流程規劃、前端開發、資料管理、自動化測試、資訊安全  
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
- About Me 說明公共行政背景，以及目前的資訊工程與管理學習、實作經驗。
- 導覽列提供區塊錨點與外部 HackMD 筆記連結。

### 2. Skills & Tools｜技術與工具

- 依開發環境、Web Development、測試工具及資料完整性／資安檢查分類。
- 區分 macOS 本機開發與 Ubuntu runner 的 CI 工作環境。

### 3. Project Portfolio｜作品集

- 列出七項自主專案，提供網站或 GitHub 原始碼連結。
- 使用 `ProjectCard.astro` 呈現專案的用途、技術標籤與連結，專案資料集中於 `src/data/projects.js`。
- 作品卡牌使用 CSS 樣式、懸停效果與響應式排版。

### 4. Case Studies｜專案案例管理

- 代表作品案例改用 **Astro Content Collections + Markdown** 維護，一個專案對應一份檔案。
- 每篇案例記錄背景、問題與需求、系統設計、驗證與限制及下一步，保留中英文內容。
- 透過 `src/content.config.ts` 驗證標題、摘要與網址欄位；`npm run build` 也會先檢查案例段落格式。
- 首頁七張作品卡牌仍由 `src/data/projects.js` 管理，**與 Case Studies 的 Markdown 是兩套不同用途的內容**。
- [閱讀 Case Studies](https://violet720.github.io/Ying-Siou-Hong-personal-profile/case-studies/) · [新增與維護說明](docs/portfolio-content-guide.md)

### 5. Experience & Certifications｜經歷與證書

- 整理行政工讀、課程助教、英語教學及籃球裁判經歷。
- 收錄 British Council B1 英語能力證明及學術倫理研習紀錄。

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
- **資料與介面分離：** 七個作品的名稱、介紹、技術標籤與連結集中於 `src/data/projects.js`。
- **視覺設計：** 重新調整 Hero 標題、首頁操作入口及照片外框，並使用 CSS 為原有專案繪製不同色系封面。
- **持續部署：** Node.js 22、GitHub Actions、Astro 靜態建置與 GitHub Pages；已設定專案子路徑。
- **變更紀錄：** [Astro 重構 PR #1](../../pull/1) · [視覺改版 PR #2](../../pull/2)。
- **驗證範圍：** GitHub Actions 建置與部署成功；不同裝置的畫面與互動仍需持續檢查。

## 04. Project Portfolio｜專案總覽

| Project | Scope | Stack / Practice | Links |
| --- | --- | --- | --- |
| **Xibei Stories**《曾文溪北，沓沓仔行》 | 臺南溪北文化資訊整合；12 個行政區、3D／2D 探索與故事導覽 | JavaScript、Three.js、JSON、Node.js、GitHub Actions、CodeQL | [Live](https://violet720.github.io/xibei-stories-/) / [Source & Docs](https://github.com/violet720/xibei-stories-) |
| **Requirement Translator** | 模糊需求辨識、澄清問題與確認流程原型 | JavaScript、Rule-based analysis | [Source](https://github.com/violet720/Requirement-Translator) |
| **WordSpark** | 英語單字互動練習與題庫 | HTML、CSS、JavaScript | [Live](https://violet720.github.io/WordSpark-An-Interactive-Vocabulary-Learning-App/) |
| **Violet's MIS Lab** | MIS、ERP、系統分析與資訊管理知識整理 | Docusaurus、Markdown | [Live](https://violet720.github.io/violet-mis-lab/) |
| **Violet's Literature**《尚未裝訂。》 | 個人寫作與數位內容展示 | Web UI、內容架構 | [Live](https://violet720.github.io/Violet-s-Literature/) |
| **Taiwan ETF Monitor & Dividend Cash Flow Planner** | 行情與折溢價監控、年度配息預估、月現金流及配置分析 | Python、SQLite、JavaScript、WMA、OR、LLM 手動交接 | [Live](https://violet720.github.io/tw-etf-rebalancer/) / [Source](https://github.com/violet720/tw-etf-rebalancer) |
| **Project Engineer Learning** | BOM、NPI、MRP、物料及企業資訊系統自主學習；後續實作規劃 | Excel、BOM、ERP / PLM（學習中） | [Source](https://github.com/violet720/Project-Engineer-learning) |

## 05. Engineering Practice｜工程實作

以下列出跨專案使用的工具與流程，並附原始碼或 PR 紀錄。

| Area | Implementation | Reference |
| --- | --- | --- |
| Frontend | HTML、CSS、JavaScript；Three.js／WebGL 互動場景 | [Xibei Stories](https://github.com/violet720/xibei-stories-) |
| Data Modeling | JSON 資料分離、ID 與資料關聯、內容來源欄位 | [Xibei Stories README](https://github.com/violet720/xibei-stories-) |
| Version Control | Git branches、Commits、Pull Requests | [PR #6](https://github.com/violet720/xibei-stories-/pull/6) |
| Testing | Node.js Test Runner、Playwright／Chromium | [Xibei Stories](https://github.com/violet720/xibei-stories-) |
| CI / Deployment | GitHub Actions（Ubuntu runner）、GitHub Pages | [Portfolio workflow](.github/workflows/hugo.yml) |
| Local Development | macOS Terminal、Git、Node.js | [Xibei PR #6](https://github.com/violet720/xibei-stories-/pull/6) |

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
public/images/profile.jpg ────┘                ▼
                                        dist/ → GitHub Pages
                                               ▲
                                        GitHub Actions
                                        (Node.js 22)
```

| Path | Purpose |
| --- | --- |
| [`src/pages/index.astro`](src/pages/index.astro) | 首頁、導覽與內容區塊 |
| [`src/components/ProjectCard.astro`](src/components/ProjectCard.astro) | 可重複使用的專案卡牌 |
| [`src/data/projects.js`](src/data/projects.js) | 七項專案介紹、技術標籤與連結 |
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
- 現有 Markdown 案例：Xibei Stories、WordSpark、Requirement Translator；新增案例不需修改 Case Studies 的頁面程式。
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
