# 專案案例內容維護

個人網站使用 Astro Content Collections 管理 Case Studies。新增或修改作品，只需編輯 Markdown，不必修改 Astro 頁面。

1. 複製 `src/content/case-studies/_template.md` 並改成專案英文識別名，例如 `my-project.md`。
2. 填寫 `title`、`url`、`source`、`summaryZh`、`summaryEn`；網址必須有效、文字不能留白。
3. 依範本填寫五個段落：背景、問題與需求、系統設計、驗證與限制、後續研究。原有中英文段落可保留；英文段落使用 `<p class="detail-en" lang="en">…</p>`。
4. 執行 `npm run build`：會先檢查段落，再由 Astro 驗證資料欄位與生成頁面。
5. Push 後交由網站部署流程更新。

檔案名稱會成為網址：`my-project.md` → `case-studies/my-project/`。底線開頭的範本不會出現在網站。

內容應區分已完成與規劃中，未做正式測試的作品不宣稱已有可量化的使用成效。原本首頁的 About Me、配色及視覺排版不在這次改動範圍內。
