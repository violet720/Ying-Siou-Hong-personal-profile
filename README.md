# Ying-Siou Hong｜Personal Portfolio

> **Public Administration | Information Engineering & Management**  
> From Real-World Problems to Practical Solutions.

**背景：** 國立東華大學公共行政學系畢業；持續學習資訊工程與資訊管理  
**專案定位：** 個人履歷、作品集與技術實作紀錄  
**實作方向：** 需求分析、系統與流程規劃、前端開發、資料管理、自動化測試、資訊安全  
**線上網站：** [Ying-Siou Hong｜Personal Profile](https://violet720.github.io/Ying-Siou-Hong-personal-profile/)  
**學習筆記：** [HackMD｜Learning Notes](https://hackmd.io/@siou-me-what-to-do/SJHpgSI9ze)  
**Web Development**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-222222?logo=threedotjs)
![Hugo](https://img.shields.io/badge/Hugo-FF4088?logo=hugo&logoColor=white)

**Development & CI/CD**

![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)

**Testing & Security**

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![CodeQL](https://img.shields.io/badge/CodeQL-Static_Analysis-0969DA?logo=github&logoColor=white)

## 01. Project Overview｜專案概述

本 repository 為 Hugo 單頁式個人網站。頁面由自訂 HTML、CSS 組成，集中顯示個人資料、專案、經歷與證書。Push 至 `main` 後由 GitHub Actions 建置並部署至 GitHub Pages。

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

- 列出五項自主專案，提供網站或 GitHub 原始碼連結。
- 展示各專案的用途、功能及實作技術。

### 4. Experience & Certifications｜經歷與證書

- 整理行政工讀、課程助教、英語教學及籃球裁判經歷。
- 收錄 British Council B1 英語能力證明及學術倫理研習紀錄。

### 5. Automated Deployment｜自動部署

- Push 至 `main` 後觸發 GitHub Actions。
- 在 Ubuntu runner 使用 Hugo Extended 建置並啟用 `--minify`。
- 成功建置後部署至 GitHub Pages。

## 03. Tech Stack｜技術架構

以下為**本網站**使用的技術；跨專案使用的測試、安全與資料處理工具另見後續章節。

| Technology | Usage |
| --- | --- |
| Hugo Extended | 靜態網頁建置 |
| HTML5 / CSS3 | 頁面內容、字體與響應式排版 |
| Git / GitHub | 原始碼及變更管理 |
| GitHub Actions | 在 Ubuntu runner 執行建置與部署 |
| GitHub Pages | 網站託管 |

## 04. Project Portfolio｜專案總覽

專案圖片僅在此區呈現，點擊預覽圖可開啟對應網站或原始碼。網站縮圖由外部截圖服務產生，可能因載入或 WebGL 支援而與實際互動畫面不同；實際功能以 Live 版本為準。

| Preview | Project | Scope | Stack / Practice | Links |
| --- | --- | --- | --- | --- |
| [<img src="https://image.thum.io/get/width/480/crop/320/https://violet720.github.io/xibei-stories-/" alt="Xibei Stories 網站預覽" width="160">](https://violet720.github.io/xibei-stories-/) | **Xibei Stories**《曾文溪北，沓沓仔行》 | 臺南溪北文化資訊整合；12 個行政區、3D／2D 探索與故事導覽 | JavaScript、Three.js、JSON、Node.js、GitHub Actions、CodeQL | [Live](https://violet720.github.io/xibei-stories-/) / [Source & Docs](https://github.com/violet720/xibei-stories-) |
| [<img src="https://opengraph.githubassets.com/1/violet720/Requirement-Translator" alt="Requirement Translator 專案預覽" width="160">](https://github.com/violet720/Requirement-Translator) | **Requirement Translator** | 模糊需求辨識、澄清問題與確認流程原型 | JavaScript、Rule-based analysis | [Source](https://github.com/violet720/Requirement-Translator) |
| [<img src="https://image.thum.io/get/width/480/crop/320/https://violet720.github.io/WordSpark-An-Interactive-Vocabulary-Learning-App/" alt="WordSpark 網站預覽" width="160">](https://violet720.github.io/WordSpark-An-Interactive-Vocabulary-Learning-App/) | **WordSpark** | 英語單字互動練習與題庫 | HTML、CSS、JavaScript | [Live](https://violet720.github.io/WordSpark-An-Interactive-Vocabulary-Learning-App/) |
| [<img src="https://image.thum.io/get/width/480/crop/320/https://violet720.github.io/violet-mis-lab/" alt="Violet's MIS Lab 網站預覽" width="160">](https://violet720.github.io/violet-mis-lab/) | **Violet's MIS Lab** | MIS、ERP、系統分析與資訊管理知識整理 | Docusaurus、Markdown | [Live](https://violet720.github.io/violet-mis-lab/) |
| [<img src="https://image.thum.io/get/width/480/crop/320/https://violet720.github.io/Violet-s-Literature/" alt="Violet's Literature 網站預覽" width="160">](https://violet720.github.io/Violet-s-Literature/) | **Violet's Literature**《尚未裝訂。》 | 個人寫作與數位內容展示 | Web UI、內容架構 | [Live](https://violet720.github.io/Violet-s-Literature/) |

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

個人網站使用 Hugo 靜態架構，由 GitHub Actions 建置並部署到 GitHub Pages。

```text
layouts/index.html ─┐
assets/css/custom.css ─┼─> Hugo build ─> GitHub Pages
static/ ─────────────┘         ▲
                          GitHub Actions
                           (Ubuntu)
```

| Path | Purpose |
| --- | --- |
| [`layouts/index.html`](layouts/index.html) | 網站頁面與導覽 |
| [`assets/css/custom.css`](assets/css/custom.css) | 字體、色彩、間距、響應式版面 |
| [`hugo.toml`](hugo.toml) | Hugo 網站設定 |
| [`.github/workflows/hugo.yml`](.github/workflows/hugo.yml) | 建置與部署 workflow |

### Deployment｜部署流程

1. 修改網站內容或樣式。
2. Push 至 `main`。
3. GitHub Actions 在 Ubuntu runner 執行 Hugo build。
4. 成功後部署至 GitHub Pages。

## 08. Continuous Improvement｜持續優化

本網站與各自主專案分開維護。以下紀錄已完成的改善，以及後續待驗證與實作的項目；未完成的工作不列為現有功能。

| Scope | Item | Status | Next Action |
| --- | --- | --- | --- |
| Personal Portfolio | GitHub Actions 自動建置與 Pages 部署 | 已實作 | 檢查建置結果及網站連結是否正常 |
| Personal Portfolio | 響應式排版、中文行距與字距 | 已調整 | 於桌面與手機實際檢查可讀性、版面溢出 |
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
