---
title: "Taiwan ETF Monitor｜台股 ETF 配息現金流規劃"
url: "https://violet720.github.io/tw-etf-rebalancer/"
source: "https://github.com/violet720/tw-etf-rebalancer"
summaryZh: "從個人 ETF 投資需求出發，研究如何在有限本金下整理配息發放月份，透過金融資料擷取、統計分析與配置試算，辨識全年現金流的缺口。"
summaryEn: "An individual-investor project exploring dividend payment coverage under a capital constraint through financial data collection, statistical analysis, and allocation simulation."
---

## Background｜背景

自己有投資台股 ETF 的習慣，但不同標的的配息頻率及實際發放月份不一定相同。我想了解，在有限的投入本金下，是否能透過資料整理與數學模型找出較完整的年度現金流配置，而不必逐一查詢不同投信的網站。

<p class="detail-en" lang="en">As an individual ETF investor, I wanted to understand how different payment schedules could be combined under a fixed capital budget, rather than checking each issuer's website manually.</p>

## Problem & Requirements｜問題與需求

核心問題是如何在本金限制下提高十二個月份的預估配息涵蓋率，同時衡量收入的波動及持股集中風險。系統須區分除息日與股息發放日、記錄資料來源與日期，並讓使用者自行設定本金、配置比例及參考價格。

<p class="detail-en" lang="en">The central question is how to improve monthly dividend coverage under a budget constraint while measuring cash-flow variability and concentration risk. Requirements include distinguishing ex-dividend dates from payment dates, tracking provenance and timestamps, and allowing configurable budget and allocation inputs.</p>

## System Design｜系統設計

Python 行情管線使用 httpx 擷取 TWSE MIS 公開 JSON 端點，檢查資料格式與時間、計算折溢價，再寫入 SQLite。利用 ETF 代號與來源時間的唯一約束避免重複紀錄。靜態前端以 HTML、CSS、JavaScript 實作櫻花粉配息月曆、可買股數試算及 localStorage，並透過 GitHub Pages 部署。目前兩條資料流程獨立，配息月份與參考市價仍須手動輸入。

<p class="detail-en" lang="en">The Python pipeline retrieves public TWSE MIS JSON through httpx, validates timestamps and values, calculates premiums/discounts, and stores quotes in SQLite with a composite uniqueness constraint. The static frontend implements a dividend calendar, share estimation, and browser storage. The two workflows remain independent; dividend schedules and reference prices are manually entered.</p>

### Mathematical Model｜數學與統計模型

目前試算以本金 B、配置權重 wᵢ 和參考市價 pᵢ 計算整數股數 nᵢ = floor(B × wᵢ / pᵢ)，每月預估現金流為 Cₘ = Σ nᵢ × dᵢ,ₘ，其中 dᵢ,ₘ 為該標的於月份 m 的每股預估配息。現有網頁提供年度合計、平均月收入及月份涵蓋數；Python 已建立簡單報酬率及皮爾森相關係數函式。

後續研究可比較最低月收入、月收入標準差與月份涵蓋率，並以整數最佳化搜尋符合本金限制的配置。這些最佳化及風險統計尚未實作；配息也不等於總報酬。

<p class="detail-en" lang="en">The current simulator estimates whole shares as nᵢ = floor(B × wᵢ / pᵢ) and monthly cash flow as Cₘ = Σ nᵢ × dᵢ,ₘ. It reports annual distributions, monthly averages, and month coverage. Python utilities for simple returns and Pearson correlation are implemented. Future work could compare minimum monthly income, cash-flow standard deviation, and coverage using integer optimization under a capital constraint. Optimization and these additional risk metrics are not yet implemented; distributions are not total returns.</p>

## Verification & Limitations｜驗證與限制

專案已建立 pytest 測試及 GitHub Actions CI，涵蓋折溢價、時間驗證、資料庫去重及相關係數計算，另有靜態網站部署流程。前端試算未納入交易成本、稅費與配息變動，且尚未串接官方配息資料或進行歷史回測，因此不能宣稱任何配置能保證每月收入。

<p class="detail-en" lang="en">The repository includes pytest tests and GitHub Actions workflows for calculation, timestamp validation, database deduplication, correlation, and site deployment. The planner excludes transaction costs, taxes, and distribution changes. Official dividend data integration and historical backtesting remain unfinished; monthly income cannot be guaranteed.</p>

## Next Steps｜後續研究

先建立可追溯的官方配息公告資料集，收集每股金額、實際發放日及公告日期，再以歷史年度分別驗證月份涵蓋率與現金流穩定性，對照不同本金及配置限制。後續規劃加入成分股重疊分析、投資組合最佳化及 LLM 工具呼叫，由確定性程式計算數值，模型僅負責解讀。LLM 目前尚未接入。

<p class="detail-en" lang="en">Collect traceable official dividend announcements, including payment dates and per-share amounts, then evaluate historical coverage and cash-flow stability across budget scenarios. Future extensions include holdings overlap, portfolio optimization, and LLM tool calling, with deterministic code responsible for numerical calculations. No LLM is currently integrated.</p>

本專案僅供研究與試算，不構成投資建議。 / For research and simulation only; not investment advice.
