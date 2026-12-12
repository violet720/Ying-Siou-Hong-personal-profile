# Ying-Siou Hong｜Personal Portfolio

> **Public Administration × Information Management**  
> **From Real-World Problems to Practical Solutions.**  
> 從公共議題與組織需求出發，以資訊系統實作、資料治理與安全驗證回應問題。

**個人網站：** [Ying-Siou Hong｜Personal Profile](https://violet720.github.io/Ying-Siou-Hong-personal-profile/)  
**學習筆記：** [HackMD｜Learning Notes](https://hackmd.io/@siou-me-what-to-do/SJHpgSI9ze)  
**代表專案：** [Xibei Stories｜《曾文溪北，沓沓仔行》](https://github.com/violet720/xibei-stories-)

## 專案摘要｜Overview

這是我的個人履歷與作品集網站，記錄從**國立東華大學公共行政學系**跨領域學習**資訊管理**的歷程。公共行政訓練讓我思考公共價值、利害關係人與治理責任；資訊管理則提供需求分析、資訊架構、資料管理與系統設計的實作方法。

本網站以 **Hugo** 建置，使用 HTML、CSS 規劃介面，並透過 **GitHub Actions** 自動部署至 **GitHub Pages**。各個自主專案則分別累積前端互動、需求澄清、資料完整性驗證、軟體測試與應用程式安全經驗。開發過程結合個人規劃、測試與 AI 輔助程式實作、除錯。

### 本作品集希望回答的問題

> **如何從公共行政對組織與社會問題的理解出發，運用資訊管理的方法，設計出能被操作、維護與驗證的數位解決方案？**

這是個人跨領域探索的核心問題，而非已完成實證研究的結論。

## 01｜跨領域定位（Public Administration × Information Management）

| 公共行政視角 | 資訊管理與工程回應 | 專案例子 |
| --- | --- | --- |
| 地方發展、文化能見度與公共價值 | 資訊架構、互動導覽、內容治理 | [Xibei Stories](https://github.com/violet720/xibei-stories-) |
| 資訊可信度、責任歸屬與變更管理 | 來源整理、資料完整性驗證、版本紀錄 | Xibei Stories 的 SHA-256 與 CI |
| 組織溝通、利害關係人與需求落差 | 需求澄清、規則分析、確認流程設計 | [Requirement Translator](https://github.com/violet720/Requirement-Translator) |
| 教學現場的學習需求 | 互動式練習、題庫與操作流程規劃 | [WordSpark](https://github.com/violet720/WordSpark-An-Interactive-Vocabulary-Learning-App) |

**定位重點：** 我的目標不是把公共行政與寫程式分成兩條獨立經歷，而是練習將需求、流程與治理問題轉化為可檢驗的資訊系統設計。

## 02｜作品總覽（Project Portfolio）

| 專案 | 內容與目標 | 技術／核心方法 | 入口 |
| --- | --- | --- | --- |
| **Xibei Stories｜曾文溪北，沓沓仔行** | 整合臺南溪北的地方文化資訊，以 3D／2D 導覽、故事與互動探索提供入口 | JavaScript、Three.js、JSON、SHA-256、CodeQL、GitHub Actions | [網站](https://violet720.github.io/xibei-stories-/) · [README](https://github.com/violet720/xibei-stories-) |
| **Requirement Translator** | 釐清模糊需求，探索跨角色需求溝通與確認流程 | JavaScript、規則式分析、需求工程 | [Repository](https://github.com/violet720/Requirement-Translator) |
| **WordSpark** | 從英語教學情境出發設計互動單字練習 | 前端互動、題庫與學習流程規劃 | [網站](https://violet720.github.io/WordSpark-An-Interactive-Vocabulary-Learning-App/) |
| **Violet's MIS Lab** | 持續整理 MIS、系統分析、ERP 與資訊系統知識 | Docusaurus、Markdown、知識架構 | [網站](https://violet720.github.io/violet-mis-lab/) |
| **Violet's Literature｜尚未裝訂。** | 保存文字創作，實踐個人數位空間與版面設計 | 網頁設計、內容組織 | [網站](https://violet720.github.io/Violet-s-Literature/) |

各專案的細節、限制與開發紀錄以其個別 repository 為準；本 README 主要提供跨專案導覽。

## 03｜工程能力與開發實務（Engineering Practice）

| 面向 | 已實作的工作 | 可查閱的紀錄 |
| --- | --- | --- |
| **前端與互動系統** | HTML、CSS、JavaScript；在溪北專案以 Three.js／WebGL 製作 3D 探索介面 | [Xibei Stories](https://github.com/violet720/xibei-stories-) |
| **需求分析與資訊架構** | 以地方文化資料、教學問題與需求澄清情境設計資料及操作流程 | [Xibei Stories README](https://github.com/violet720/xibei-stories-)、[Requirement Translator](https://github.com/violet720/Requirement-Translator) |
| **Git 與變更追蹤** | 使用 Git、GitHub、分支、Pull Request 管理修改及整合紀錄 | [Xibei PR #6](https://github.com/violet720/xibei-stories-/pull/6) |
| **持續整合／部署** | GitHub Actions Ubuntu runner 執行網站建置、測試與資料完整性驗證；GitHub Pages 部署 | [本網站 Hugo workflow](.github/workflows/hugo.yml) |
| **測試與品質** | Node.js Test Runner、Playwright 瀏覽器測試及測試結果檢查 | [Xibei Stories](https://github.com/violet720/xibei-stories-) |
| **跨平台工作流程** | macOS Terminal 本機操作 Git／Node.js，GitHub Actions 使用 Ubuntu Linux 執行 CI | [Xibei PR #6](https://github.com/violet720/xibei-stories-/pull/6) |

**工程方法：** 定義問題 → 規劃需求與資料 → 實作原型 → 測試與修正 → 透過版本紀錄維護。上述經驗以實際作品與紀錄為依據，不等同於所有工程領域都已達進階熟練程度。

## 04｜資訊安全與資料治理（Information Security & Data Governance）

資訊安全是我在跨領域專案中特別重視的工程實作之一：不只關心功能能否運作，也關注**資訊資產是否完整、修改能否追溯，以及安全警示如何被處理**。

### 4.1 應用程式安全檢查（Application Security）

在 Xibei Stories 導入 **GitHub CodeQL** 進行靜態應用程式安全分析（SAST）。2026 年 12 月 11 日，曾針對測試檔 `tests/source.test.mjs` 的 HTML 正規表示式解析問題（`js/bad-tag-filter`）進行修復：改以 **parse5** 解析 HTML，透過測試與重新掃描驗證警示狀態。

- **處理紀錄：** [Xibei Stories｜PR #2](https://github.com/violet720/xibei-stories-/pull/2)
- **安全意涵：** 練習辨識靜態分析警示、追查原因、修復與驗證。
- **解讀邊界：** 該警示位於測試程式，並非已證實正式網站存在可利用的 XSS 漏洞。

### 4.2 SHA-256 資料完整性（Data Integrity）

針對 Xibei Stories 的四份核心 JSON 建立 **SHA-256 雜湊基準值**，利用 Node.js `node:crypto` 計算檔案摘要，在 CI 中重新比對，辨識與預期版本不一致的資料異動。

```text
地方文化 JSON 資料
       │
       ▼
SHA-256 訊息摘要
       │
       ▼
與核准基準值比對
       ├── 一致 → PASS
       └── 不一致 → FAIL → 檢查變更原因
```

- **資料範圍：** `districts.json`、`attractions.json`、`stories.json`、`district-relations.json`
- **跨平台驗證：** macOS 本機及 GitHub Actions Ubuntu runner
- **實作紀錄：** [Xibei Stories｜PR #6](https://github.com/violet720/xibei-stories-/pull/6)

SHA-256 用來偵測內容與基準值的差異，**不能單獨證明來源真實、阻止惡意修改或取代資料審核**。對文化資訊而言，技術完整性與事實正確性必須分開處理。

### 4.3 其他安全與品質措施

| 項目 | 實作／檢查方向 |
| --- | --- |
| **CodeQL** | 靜態程式碼安全掃描、警示修補與紀錄 |
| **Dependabot** | 協助追蹤依賴套件的安全與更新問題 |
| **Pull Request / CI** | 建立可追溯的程式與資料變更紀錄 |
| **前端風險盤點** | 檢視 DOM XSS、第三方 JavaScript、外部連結及 `localStorage` 的安全邊界 |

目前仍需持續完善安全測試、第三方資源管理、CSP 與部署前品質閘門；既有措施不代表已完成滲透測試或全面安全驗證。

**公共行政 × 資訊管理的連結：** 資安不只涉及技術漏洞，也涉及資訊品質、維護責任、變更審核與風險治理。這正是我希望持續深入的交會領域。

## 05｜個人網站系統架構（Website Architecture）

本 repository 使用 **Hugo 靜態網站架構**；不涉及後端 API、使用者登入或資料庫。

```text
內容與樣式
  ├─ layouts/index.html      網頁結構與履歷內容
  ├─ assets/css/custom.css   字體、配色、排版、響應式樣式
  └─ static/                 靜態圖片與資源
             │
             ▼
         Git Push
             │
             ▼
     GitHub Actions (Ubuntu)
             │
             ▼
         Hugo Build
             │
             ▼
        GitHub Pages
             │
             ▼
       Personal Profile
```

### 核心檔案

| 路徑 | 用途 |
| --- | --- |
| [`layouts/index.html`](layouts/index.html) | 個人介紹、專案、工作經歷、技能、證書與導覽 |
| [`assets/css/custom.css`](assets/css/custom.css) | 視覺設計、行距字距、桌面及手機版排版 |
| [`hugo.toml`](hugo.toml) | 網站基本設定 |
| [`.github/workflows/hugo.yml`](.github/workflows/hugo.yml) | GitHub Actions 自動建置與部署 |

## 06｜設計原則與維護方向（Design & Maintenance）

1. **以內容為核心：** 英文區塊標題搭配自然繁體中文敘述，維持清楚的閱讀層次。
2. **強調可理解性：** 作品介紹以問題、做法及成果為主，不只堆疊技術名詞。
3. **持續可追溯：** 重要改動經 Git Commit 留存，功能與安全修補依專案紀錄查證。
4. **分清實作與成效：** 網站完成、CI 通過與使用者或公共影響是不同層次的證據。

### 後續優化方向

- 為代表作品整理可重現的操作步驟、截圖與測試案例。
- 擴充 Xibei Stories 的資料關聯檢查、瀏覽器測試與安全控制。
- 進行使用者測試，將介面設計的假設轉成具體觀察結果。
- 持續修正個人網站的資訊層次、可用性及跨裝置呈現。

## 07｜Learning & Notes

透過 [HackMD｜Learning Notes](https://hackmd.io/@siou-me-what-to-do/SJHpgSI9ze) 整理 MIS、計算機概論、資料結構、作業系統、系統分析、專案管理及研究／專案筆記。

---

**Public Administration × Information Management**  
*Still learning. Still building.*
