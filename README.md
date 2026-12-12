# Ying-Siou Hong｜Personal Portfolio

> **Public Administration × Information Management**  
> **From Real-World Problems to Practical Solutions.**

**專案定位：** 個人履歷、跨領域作品集與技術實作紀錄  
**知識領域：** 公共行政、資訊管理、系統分析、資訊安全與資料治理  
**線上網站：** [Ying-Siou Hong｜Personal Profile](https://violet720.github.io/Ying-Siou-Hong-personal-profile/)  
**學習筆記：** [HackMD｜Learning Notes](https://hackmd.io/@siou-me-what-to-do/SJHpgSI9ze)  
**技術：** HTML5、CSS3、JavaScript、Three.js、Hugo、Docusaurus、Node.js、Git、GitHub Actions、GitHub Pages  
**測試與資安：** Playwright、Node.js Test Runner、CodeQL、Dependabot、SHA-256、parse5

**Web Development**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-222222?logo=threedotjs)
![Hugo](https://img.shields.io/badge/Hugo-FF4088?logo=hugo&logoColor=white)
![Docusaurus](https://img.shields.io/badge/Docusaurus-3ECC5F?logo=docusaurus&logoColor=white)

**Development & CI/CD**

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages)

**Testing & Security**

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![Node.js Test Runner](https://img.shields.io/badge/Node.js_Test_Runner-3C873A?logo=nodedotjs&logoColor=white)
![CodeQL](https://img.shields.io/badge/CodeQL-Static_Analysis-0969DA?logo=github&logoColor=white)
![Dependabot](https://img.shields.io/badge/Dependabot-025E8C?logo=dependabot&logoColor=white)
![SHA--256](https://img.shields.io/badge/SHA--256-Data_Integrity-6750A4)
![parse5](https://img.shields.io/badge/parse5-HTML_Parser-555555)

國立東華大學公共行政學系畢業。關注組織流程、地方文化資訊及需求溝通，透過自主專案實作資訊系統；主要工作包含需求整理、資料結構、前端介面、測試與版本管理。

## 01. Projects

| Project | Scope | Stack / Practice | Links |
| --- | --- | --- | --- |
| **Xibei Stories**《曾文溪北，沓沓仔行》 | 臺南溪北文化資訊整合；12 個行政區、3D／2D 探索與故事導覽 | JavaScript、Three.js、JSON、Node.js、GitHub Actions、CodeQL | [Live](https://violet720.github.io/xibei-stories-/) / [Source & Docs](https://github.com/violet720/xibei-stories-) |
| **Requirement Translator** | 模糊需求辨識、澄清問題與確認流程原型 | JavaScript、Rule-based analysis | [Source](https://github.com/violet720/Requirement-Translator) |
| **WordSpark** | 英語單字互動練習與題庫 | HTML、CSS、JavaScript | [Live](https://violet720.github.io/WordSpark-An-Interactive-Vocabulary-Learning-App/) |
| **Violet's MIS Lab** | MIS、ERP、系統分析與資訊管理知識整理 | Docusaurus、Markdown | [Live](https://violet720.github.io/violet-mis-lab/) |
| **Violet's Literature**《尚未裝訂。》 | 個人寫作與數位內容展示 | Web UI、內容架構 | [Live](https://violet720.github.io/Violet-s-Literature/) |

## 02. Engineering Practice

以下列出已在專案中使用的工具與流程。具體實作請以原始碼、PR 與測試紀錄為準。

| Area | Implementation | Reference |
| --- | --- | --- |
| Frontend | HTML、CSS、JavaScript；Three.js／WebGL 互動場景 | [Xibei Stories](https://github.com/violet720/xibei-stories-) |
| Data Modeling | JSON 資料分離、ID 與資料關聯、內容來源欄位 | [Xibei Stories README](https://github.com/violet720/xibei-stories-) |
| Version Control | Git branches、Commits、Pull Requests | [PR #6](https://github.com/violet720/xibei-stories-/pull/6) |
| Testing | Node.js Test Runner、Playwright／Chromium | [Xibei Stories](https://github.com/violet720/xibei-stories-) |
| CI / Deployment | GitHub Actions（Ubuntu runner）、GitHub Pages | [Portfolio workflow](.github/workflows/hugo.yml) |
| Local Development | macOS Terminal、Git、Node.js | [Xibei PR #6](https://github.com/violet720/xibei-stories-/pull/6) |

### Development Workflow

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

各專案依規模採用不同流程；上述是目前主要的開發與維護方式。

## 03. Security & Data Integrity

資安相關實作集中在 [Xibei Stories](https://github.com/violet720/xibei-stories-)。工作內容包括靜態分析、依賴檢查、資料完整性驗證及修補紀錄。

### 3.1 CodeQL / SAST

2026-12-11，CodeQL 對 `tests/source.test.mjs` 提出 `js/bad-tag-filter` 警示。原測試使用正規表示式解析 HTML，後改用 `parse5` 解析文件節點，並透過測試及重新掃描確認修補結果。

- **Rule:** `js/bad-tag-filter`
- **Affected file:** `tests/source.test.mjs`
- **Fix:** `parse5` HTML parser
- **Record:** [PR #2](https://github.com/violet720/xibei-stories-/pull/2)
- **Result:** CodeQL 警示標示為 Fixed

這是測試程式的靜態分析警示，不是已確認正式網站存在 XSS 漏洞。

### 3.2 SHA-256 Integrity Verification

對四份 JSON 資料建立 SHA-256 baseline，以 Node.js `node:crypto` 計算檔案摘要，並在 CI 中檢查檔案內容是否符合基準值。

```text
data/*.json
    │
    ▼
SHA-256 digest ── compare ── security/data-integrity.json
                        ├── match    → PASS
                        └── mismatch → FAIL
```

| Component | Role |
| --- | --- |
| `scripts/hash-data.mjs` | 計算 SHA-256 摘要 |
| `security/data-integrity.json` | 保存核准基準值 |
| `scripts/verify-data-integrity.mjs` | 比對摘要與基準值 |
| GitHub Actions | 在 Ubuntu runner 執行驗證 |

驗證資料：`districts.json`、`attractions.json`、`stories.json`、`district-relations.json`。

**Result:** macOS 本機驗證通過；[PR #6](https://github.com/violet720/xibei-stories-/pull/6) 通過 Ubuntu CI 並合併至 `main`。

SHA-256 比對能檢查資料與基準值是否一致；資料來源查核與基準值變更審查仍須另外執行。

### 3.3 Security Controls / Follow-ups

| Item | Status |
| --- | --- |
| CodeQL 靜態安全分析 | 已導入；具修補紀錄 |
| Dependabot | 已導入依賴檢查 |
| Git / PR 變更追蹤 | 已使用 |
| DOM XSS、第三方資源風險盤點 | 初步盤點 |
| CSP、完整安全測試及部署品質閘門 | 待強化 |

## 04. Public Administration × Information Management

公共行政背景主要影響的是問題定義與系統需求，而不只是網站題材。

| Problem | System Response |
| --- | --- |
| 地方文化資訊分散 | 以「行政區 → 探索項目 → 故事」設計資訊架構 |
| 地方資料需要來源與維護紀錄 | 整理 JSON 欄位、來源資訊、變更追蹤及完整性檢查 |
| 跨角色需求描述不一致 | 在 Requirement Translator 中實作規則分析及澄清問題 |
| 教學練習缺乏互動 | 以 WordSpark 設計題庫與單字互動流程 |

**設計原則：** 先定義需求，再選擇技術；將可執行的功能與實際使用成效分開檢驗。

## 05. Portfolio Architecture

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

### Deployment

1. 修改網站內容或樣式。
2. Push 至 `main`。
3. GitHub Actions 在 Ubuntu runner 執行 Hugo build。
4. 成功後部署至 GitHub Pages。

## 06. Next Steps

- 增加代表專案的截圖、可重現操作與測試結果。
- 擴充 JSON 關聯檢查與瀏覽器回歸測試。
- 持續整理 DOM XSS、第三方依賴與 CSP 等安全議題。
- 以使用者測試驗證資訊導覽和操作流程。

## 07. Notes

[HackMD｜Learning Notes](https://hackmd.io/@siou-me-what-to-do/SJHpgSI9ze)：MIS、計算機概論、資料結構、作業系統、系統分析、專案管理與研究筆記。
