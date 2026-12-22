// Project portfolio cards, ordered by professional relevance.
export const projects = [
  {
    "number": "01 · PUBLIC ADMINISTRATION × INFORMATION MANAGEMENT",
    "title": "Xibei Stories",
    "url": "https://violet720.github.io/xibei-stories-/",
    "tech": [
      "JavaScript",
      "Three.js",
      "Vue 3",
      "Leaflet · GIS",
      "Python",
      "R · 離線統計"
    ],
    "description": "《曾文溪北，沓沓仔行》｜整合 16 個行政區、46 筆探索項目、13 篇地方故事及 24 筆跨區文化關聯。從 3D／2D 地方文化導覽延伸至 GIS、空間統計（Moran’s I、LISA）、高齡就醫與交通資源探索；健保診所名冊已擷取 337 筆符合條件的資料。醫療可及性模型及完整交通成本仍待驗證。",
    "cta": "探索 3D 溪北小島 ↗",
    "purpose": "改善地方文化資訊分散，探索區域發展及公共服務可及性。",
    "outcome": "整合16區、46筆探索項目、13篇故事、24筆文化關聯；建立3D／2D導覽、GIS與空間統計，擷取337筆診所資料。醫療可及性模型仍待驗證。",
    "contribution": "地方議題定義、資料蒐集、需求及介面規劃、AI協作實作。"
  },
  {
    "number": "02 · PROJECT ENGINEERING × INFORMATION SYSTEMS",
    "title": "Project Engineer Learning",
    "url": "https://github.com/violet720/Project-Engineer-learning",
    "tech": [
      "Excel",
      "BOM / MRP / NPI",
      "ECR / ECN",
      "ERP · Learning",
      "Python · AI-assisted",
      "GitHub Actions"
    ],
    "description": "從科技製造業的物料與工程管理問題出發，完成 BOM 差異比對、MRP 缺料分析、ECN 工程變更及 NPI 甘特圖四項 Excel 入門實作；延伸至 BOM 自動比對，兩次統計摘要與預期相符（50% → 75%）。另整理 ERP 理論、錯題、40 題面試題庫與 STAR 模板。為自主學習，非企業實務經驗。",
    "cta": "查看學習與實作紀錄 ↗",
    "purpose": "理解製造業物料、工程變更與產品開發進度管理。",
    "outcome": "完成BOM、MRP、ECN、NPI四項Excel模擬實作；自動比對摘要兩次核對符合預期（50%→75%）。",
    "contribution": "親自操作Excel、修改模擬資料及核對結果；非企業工程經驗。"
  },
  {
    "number": "03 · BUSINESS PROCESS AUTOMATION",
    "title": "Workflow Automation Lab",
    "url": "https://github.com/violet720/Workflow-Automation-Lab",
    "tech": [
      "Python",
      "CSV",
      "GitHub Actions",
      "Excel",
      "Functional Testing"
    ],
    "description": "從重複性資料處理出發，探索商業流程自動化。首個案例將 BOM 自動比對從 PJE 專案移植至獨立學習實驗室，透過 GitHub Actions 觸發分析、輸出報表與人工核對；原案例已驗證兩次摘要，新專案執行尚待確認。研究流程自動化仍在學習中。",
    "cta": "查看自動化學習紀錄 ↗",
    "purpose": "減少重複性資料比對與報表整理工作。",
    "outcome": "移植BOM自動比對案例，建立CSV輸入、Python比對、GitHub Actions觸發及報表輸出流程；獨立專案仍待重新驗證。",
    "contribution": "AI協作建立流程，練習資料修改與人工核對。"
  },
  {
    "number": "04 · REQUIREMENTS ENGINEERING",
    "title": "Requirement Translator",
    "url": "https://github.com/violet720/Requirement-Translator",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "Rules-based Logic"
    ],
    "description": "需求轉譯與澄清輔助工具雛型。透過規則式分析辨識模糊描述、提出澄清問題，探索 PM、SA、工程師及客戶之間的需求共識與可追溯確認流程。",
    "cta": "查看開發紀錄 ↗",
    "purpose": "減少客戶、PM、SA與工程師對模糊需求的理解落差。",
    "outcome": "建立規則式需求辨識、澄清問題、使用者故事與驗收條件的初步雛型；完整確認機制仍在規劃。",
    "contribution": "問題定義、需求規劃、流程設計與AI協作。"
  },
  {
    "number": "05 · FINTECH × OPERATIONS RESEARCH",
    "title": "Taiwan ETF Monitor & Dividend Cash Flow Planner",
    "url": "https://violet720.github.io/tw-etf-rebalancer/",
    "tech": [
      "Python",
      "SQLite",
      "JavaScript",
      "WMA",
      "Operations Research",
      "LLM · Manual Handoff",
      "pytest",
      "GitHub Actions"
    ],
    "description": "從個人 ETF 投資需求出發，整合公開行情、折溢價監控、本金配置與全年配息月曆。以加權移動平均法估算年度配息，透過標準差、變異係數與受限制離散最佳化分析每月現金流穩定性。LLM 輔助分析目前採手動資料交接，尚未串接 API；配息資料由使用者輸入，不執行真實交易。",
    "cta": "開啟配息月曆 ↗",
    "purpose": "估算固定本金下的ETF年度配息及月現金流。",
    "outcome": "整合行情、折溢價、配息月曆與WMA預估，利用統計及離散最佳化比較配置；LLM採手動交接，不執行真實交易。",
    "contribution": "定義投資情境、模型需求及介面，AI協作實作與測試。"
  },
  {
    "number": "06 · MIS KNOWLEDGE MANAGEMENT",
    "title": "Violet's MIS Lab",
    "url": "https://violet720.github.io/violet-mis-lab/",
    "tech": [
      "Docusaurus",
      "React",
      "JavaScript",
      "MDX"
    ],
    "description": "以 Docusaurus 建置的資訊管理知識庫，持續整理 MIS、SDLC、ERP、資訊安全與專案管理，並嘗試連結組織管理、企業流程和資訊系統實務。",
    "cta": "閱讀 MIS 知識庫 ↗",
    "purpose": "整合分散的資訊管理知識，連結理論與組織實務。",
    "outcome": "建立MIS、SDLC、ERP、資訊安全與研究筆記的數位知識庫。",
    "contribution": "內容整理、資訊架構、網站規劃及AI協作。"
  },
  {
    "number": "07 · EDUCATION × DIGITAL PRODUCT",
    "title": "WordSpark",
    "url": "https://violet720.github.io/WordSpark-An-Interactive-Vocabulary-Learning-App/",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "localStorage"
    ],
    "description": "從英文教學現場出發，設計全班搶答與個人輸入雙模式、自訂題庫、倒數與關卡挑戰、即時判分及當次錯題再練習。以需求分析與遊戲化改善練習流程，尚未正式驗證學習成效。",
    "cta": "前往網站 ↗",
    "purpose": "改善單字練習的互動與即時回饋。",
    "outcome": "建立全班搶答、個人輸入、自訂題庫、倒數挑戰與當次錯題再練習；尚未正式驗證學習成效。",
    "contribution": "教學需求觀察、功能及介面規劃、AI協作開發。"
  },
  {
    "number": "08 · DIGITAL LITERATURE",
    "title": "Violet's Literature",
    "url": "https://violet720.github.io/Violet-s-Literature/",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "GitHub Pages"
    ],
    "description": "一個以個人文字、視覺概念與內容架構為核心的私人文學網站，用來收藏作品，也嘗試建立屬於自己的數位空間。",
    "cta": "前往網站 ↗",
    "purpose": "保存個人文字、攝影與記憶。",
    "outcome": "建立可持續編輯的個人文學網站。",
    "contribution": "文字創作、攝影、內容架構與視覺規劃。"
  }
];
