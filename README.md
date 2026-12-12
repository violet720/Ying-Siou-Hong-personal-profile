# Ying-Siou Hong｜Personal Portfolio

**Public Administration × Information Management**  
From Real-World Problems to Practical Solutions.

畢業於國立東華大學公共行政學系，從組織運作、地方議題與使用者需求出發，探索資訊管理與軟體工程實務。透過自主專案練習需求定義、資料組織、前端開發、測試驗證與持續部署；程式實作過程亦使用 AI 協助開發與除錯。

**[Personal Website](https://violet720.github.io/Ying-Siou-Hong-personal-profile/)** · **[Learning Notes](https://hackmd.io/@siou-me-what-to-do/SJHpgSI9ze)**

## Featured Projects

| 專案 | 解決的問題／目標 | 主要實作 |
| --- | --- | --- |
| **[Xibei Stories｜曾文溪北，沓沓仔行](https://github.com/violet720/xibei-stories-)** | 整理臺南溪北分散的地方文化資訊，降低探索門檻 | Three.js 3D／2D 導覽、JSON 資料管理、SHA-256 驗證、Ubuntu CI 自動化檢查 |
| **[Requirement Translator](https://github.com/violet720/Requirement-Translator)** | 協助釐清跨角色溝通中模糊的需求 | JavaScript 規則式分析、澄清問題、需求確認流程原型 |
| **[WordSpark](https://github.com/violet720/WordSpark-An-Interactive-Vocabulary-Learning-App)** | 以互動練習支援英語單字教學 | 網頁互動、題庫設計、學習流程規劃 |

其他作品：[Violet's MIS Lab](https://github.com/violet720/violet-mis-lab)（MIS 數位知識庫） · [Violet's Literature｜尚未裝訂。](https://github.com/violet720/Violet-s-Literature)（個人文學網站）

## Engineering Practice｜工程實作

以下是專案中**有實際操作或紀錄可追溯**的工程實務，不只是一份工具清單。

| 能力面向 | 實作方式與證據 |
| --- | --- |
| **版本控制與協作流程** | 使用 Git、GitHub 管理程式碼和變更；在 Xibei Stories 透過 [Pull Request #6](https://github.com/violet720/xibei-stories-/pull/6) 記錄並整合驗證流程。 |
| **CI／持續部署** | 個人網站使用 [GitHub Actions](.github/workflows/hugo.yml) 在 Ubuntu runner 建置 Hugo 網站並部署至 GitHub Pages；Xibei Stories 亦在 Ubuntu CI 執行資料與測試檢查。 |
| **資料完整性** | 在 Xibei Stories 對指定 JSON 資料建立 SHA-256 基線，檢查非預期異動；基線更新須對應有意識的資料修改與審查。 |
| **測試與品質意識** | 在 Xibei Stories 引入 Node.js 測試與瀏覽器測試工具，結合自動化流程驗證專案行為；並使用 CodeQL、Dependabot 輔助程式碼及依賴檢查。 |
| **前端與互動介面** | 以 HTML、CSS、JavaScript、Three.js 建立網站及 3D 探索介面，反覆調整呈現方式與使用流程。 |
| **需求分析與資訊組織** | 從地方文化資訊及教學情境辨識問題，規劃內容欄位、使用者流程與功能；Requirement Translator 進一步探索需求澄清。 |

工程工具包含 **macOS Terminal、Git、GitHub、JavaScript、Node.js、GitHub Actions、Ubuntu CI、Hugo、Three.js**。此表描述各專案中的實際應用情境，不等同於宣稱具備所有工具的進階管理能力。

## About This Website

本 repository 是個人履歷與作品入口，使用 **Hugo、HTML、CSS** 建立靜態網站，並透過 **GitHub Actions → GitHub Pages** 完成自動部署。

```text
更新網站內容／樣式
       ↓
推送變更至 main
       ↓
GitHub Actions：Ubuntu runner 建置 Hugo
       ↓
部署至 GitHub Pages
```

- **網站原始碼**：[layouts/index.html](layouts/index.html)
- **網站樣式**：[assets/css/custom.css](assets/css/custom.css)
- **部署流程**：[.github/workflows/hugo.yml](.github/workflows/hugo.yml)
- **線上網站**：https://violet720.github.io/Ying-Siou-Hong-personal-profile/

## Project Approach｜開發方式

1. **定義問題**：從組織、使用者或地方議題理解需求。
2. **規劃資訊與功能**：整理內容、資料欄位及操作流程。
3. **實作與迭代**：運用既有工具及 AI 協作完成原型，依問題修正。
4. **驗證與紀錄**：透過測試、資料完整性檢查、版本紀錄及部署流程提升可追溯性。

目前持續學習 **MIS、系統分析、軟體測試、資料結構與系統設計**，並逐步補足可重現的工程實作與驗證證據。

## Learning & Notes

使用 [HackMD｜Learning Notes](https://hackmd.io/@siou-me-what-to-do/SJHpgSI9ze) 整理 MIS、Computer Concepts、Data Structures、Operating Systems、System Analysis、Project Management 及研究與專案筆記。

---

*這些是持續迭代的自主專案；功能實作、測試執行與實際使用者成效是不同層次，後續將以更完整的測試和使用回饋持續驗證。*
