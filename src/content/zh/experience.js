// 學歷與經歷時間軸（新的在前）。結構與 en/experience.js 一一對應：
// 同樣的段落、同樣的順序、同樣的數字（content.test.js 會比對）。
// 用詞以 Notion「初版履歷 v1」為準；履歷沒有的條目才直譯英文版。
// Block 格式見 en/experience.js 開頭說明。

const EXPERIENCE = [
  {
    period: "2026.03-至今",
    color: "blue",
    title: "獨立產品開發與分析｜職涯空檔",
    // one sub-section per project; each project's { stats } block uses the same
    // numbers as its own page (product.js / stockTa.js kpis / jobMarket2026.js kpis)
    // and every value also appears in a bullet of the same sub-section
    blocks: [
      "以 Claude Code AI 協作開發，獨立完成 3 個專案：配色工具網站、台股每日報告自動化、AI 對數據職缺影響研究。",
      { heading: "配色工具網站" },
      "從照片抽取代表色的網頁工具，自行規劃 29 個 GA4 事件，用事件數據決定每次改版方向。",
      {
        stats: [
          { value: "2,950+", label: "活躍使用者" },
          { value: "10.0% ⁠→ 15.4%", label: "進站啟用率（推廣日）" },
          { value: "87%", label: "上傳者直接採用抽色結果" },
        ],
      },
      "◆ 開發：以 k-means 在 CIELAB 色彩空間分群，從照片抽取物品本色並分離高光與陰影；上傳者 87% 直接把抽出的顏色加入色票",
      "◆ 上線：同步規劃 29 個 GA4 事件，累計 2,950+ 活躍使用者",
      "◆ 改版：首次推廣期進站啟用率僅 10.0%，新增「載入範例」讓沒準備照片的人先看示範；第二支社群推廣影片的推廣日啟用率 15.4%（p = 0.008）",
      "◆ 判讀：上線前先寫好判讀規則；只改名 12 人 vs 只補品牌 3 人（p = 0.035），決定不做色號欄位，改善上傳時的命名流程",
      "◆ 工程：React、模組化架構、graphify 影響範圍分析、Code Review 與 193 項自動化測試",
      { to: "/product", label: "專案詳情" },
      { heading: "台股每日報告自動化" },
      "以 Claude Code 雲端排程，自動化每日台股資訊蒐集與判讀，開市日自動寄出報告。",
      {
        stats: [
          { value: "3 分鐘內", label: "開盤快報產出" },
          { value: "6 分鐘內", label: "盤後報告產出" },
          { value: "4 面向", label: "技術、籌碼、基本面、新聞" },
        ],
      },
      "◆ 整合：技術面、籌碼面、基本面與新聞 4 個面向合併為單一份報告",
      "◆ 排程：開市日 07:00 寄出盤後分析（6 分鐘內完成）、09:05 寄出開盤快報（3 分鐘內完成）",
      "◆ 規則：先把進出場判斷寫成 4 條規則（長線燈號、短線提醒、成本紀律、基本面否決）；計算全由 Python，Claude 只摘要新聞",
      "◆ 架構：雲端直連資料源與寄信都失敗（研判是共用 IP 被擋），改以 Google Apps Script 作為資料擷取與寄信的代理層",
      "◆ 品質：每版依任務契約開發，通過 pytest、Code Review 與雲端驗收後才上線",
      { to: "/automation/stock-ta", label: "專案詳情" },
      { heading: "AI 對台灣數據職缺的影響：2025 vs 2026" },
      "重新爬取 104 數據職缺，用同一套清洗規則對照兩年，檢驗 AI 普及後職缺內容與薪資的變化。",
      {
        stats: [
          { value: "40.9%\u00a0\u2060→ 58.0%", label: "職稱掛 AI 的職缺" },
          { value: "36.1%\u00a0\u2060→ 25.7%", label: "傳統分析師職缺占比" },
          { value: "約 +14%", label: "AI 技能薪資溢價（中位數）" },
        ],
      },
      "◆ 方法：LDA 主題模型、兩比例 z 檢定＋BH-FDR 校正、分位數迴歸（2025 1,890 筆、2026 2,200 筆）",
      {
        lead: "發現：",
        items: [
          "職稱：掛 AI 的職缺 40.9% → 58.0%，主要是 2026 換了一批職缺在徵，不是舊職缺改名",
          "職缺組成：傳統分析師職缺占比 36.1% → 25.7%，但 SQL、統計的要求看不出變化",
          "薪資：條件相近時，要求 AI 技能的職缺薪資中位數高約 14%，兩年都在",
        ],
      },
      { to: "/portfolio-data/job-market-2026", label: "研究報告" },
    ],
  },
  {
    period: "2025.06-2026.02",
    color: "blue",
    title: "數據分析師｜海科科技",
    // stat cards under the title; every value also appears in a bullet below
    stats: [
      { value: "160+", label: "分析需求" },
      { value: "15+", label: "需求方對接" },
      { value: "65%", label: "一次性提數轉為 Dashboard 指標" },
    ],
    blocks: [
      "負責跟單產品數據分析，與 PM、RD 協作指標設計、報表建置與產品決策。",
      { heading: "跟單指標定義與 BI Dashboard" },
      "◆ 定義北極星與次級指標，建置 Power BI 日／週／月 Dashboard",
      "◆ 對接 15+ 位需求方、處理 160+ 件分析需求；將占 65% 的一次性提數轉為 Dashboard 指標",
      "◆ 撰寫新版本埋點文件（神策）",
      { heading: "產品分析與根因定位" },
      "◆ 拆解「活躍用戶與交易額上升、跟單交易筆數卻下滑」：交易筆數＝用戶數 × 人均筆數，定位兩個主因——信號源交易頻率下滑、低頻新用戶湧入稀釋人均筆數，建議分開經營信號源與新用戶活躍度",
      "◆ 提供槓桿、分潤週期等產品政策分析與 4 個品牌年度報告",
      { heading: "數據治理與自動化" },
      "◆ 跨庫來源與指標口徑未對齊，導致指標波動難判斷：與 RD 對齊資料來源、與 PM 討論口徑影響並排定調整優先級",
      "◆ 排查 6+ 起數據異常（業務歸屬錯置、報表門檻參數錯誤、入金紀錄漏寫）；與 BI 團隊核對 P&L，定位落差來自資料庫時區",
      "◆ 與同事共同發起跟單數據自動化提取專案",
      "◆ 依業務目標重新定義活動資格邏輯",
    ],
  },
  {
    period: "2022.10-2025.03",
    color: "blue",
    title: "大數據分析師｜麥奇數位（TutorABC）",
    // stat cards under the title; every value also appears in a bullet below
    stats: [
      { value: "+10%", label: "ROAS（調整後各月平均）" },
      { value: "3.03%\u00a0\u2060→ 3.7%", label: "官網點擊率" },
      { value: "+2%", label: "預約完成率" },
    ],
    blocks: [
      { heading: "業績與行銷分析" },
      "◆ 每月分析業績表現並評估行銷活動效益",
      "◆ 建置 PLS-PM 模型，拆解業績下滑的直接與間接影響：排序為業務人力 > 行銷投入 > 產品均價 > 顧問遲到率，並依序向各部門提出對策",
      "◆ 依每月業績與活動效益設計預算分配公式，調整後各月平均 ROAS 提升 10%",
      { heading: "CRM 顧客旅程與行為分析" },
      "◆ 整合千萬筆線上／線下資料建構完整顧客旅程，並規劃 ETL 流程以優化查詢效能",
      "◆ 規劃並導入官網與 APP 的事件追蹤，強化訪客行為追蹤",
      "◆ 建置 Dashboard 監控流量趨勢，即時提供優化建議",
      "◆ 自助預約流程：漏斗定位流失集中在選課，流失者 70% 為首次訪客、40% 點了課程卡卻沒進下一步；補強課程資訊與時段揭露後，整體完成率提升 2%（關鍵步驟 +10%、+6%）",
      "◆ CRM 自動化信件：優化各節點內容，留單率提升 2%",
      "◆ Webchat：分析對話流程斷點並導入主動留單機制，留單率提升 0.3%，新增 14 筆成交",
      { heading: "SEO 策略與自然流量成長" },
      "◆ 主動發起 SEO 專案：建立品牌／產品／通用三類關鍵字框架，優先補強高曝光、低點擊率文章的關鍵字，並以 Looker Studio 每週追蹤",
      "◆ 專案期間官網整體點擊率 3.03% → 3.7%",
      "◆ 與 IMC 團隊合作優化高潛力文章，補足關鍵字缺口",
      { heading: "營運流程優化" },
      "◆ 建置 20+ Dashboard（業績、行銷、業務、流量），追蹤效率提升 80%",
      "◆ 建立業務開發結果標籤，分析名單品質",
      "◆ 在 BigQuery 建立容量門檻預警，避免資料匯入失敗",
      "◆ 主講 3 場內部教學（SEO、顧客生命週期、GTM），讓行銷團隊能自行設置基礎埋點",
      { heading: "數據治理與跨部門協作" },
      "◆ 確保各追蹤架構的數據準確性與一致性",
      "◆ 提供數據洞察，支援行銷、業務與 RD 團隊",
      "◆ 參與跨部門專案，確保分析任務準時交付",
    ],
  },
  {
    period: "2020.09-2022.07",
    color: "red",
    title: "資訊管理學研究所 碩士｜國立臺灣大學",
    blocks: [
      { heading: "碩士論文" },
      "辨識高價值顧客：探討顧客線上行為的影響及 LSTM 之應用",
      "只用行為序列的 LSTM 模型 F1 95.07%，高於 RFM 等基本特徵（Random Forest）的 92.10%",
      { to: "/portfolio-data", label: "查看更多" },
      { heading: "專案經驗" },
      "特徵工程、機器學習、深度學習、統計建模",
    ],
  },
  {
    period: "2019.11-2020.09",
    color: "blue",
    title: "前端應用開發工程師｜台灣樂天市場",
    blocks: [
      "JavaScript, React, ROR, GraphQL",
      { heading: "主要專案" },
      "1. 全新商品評價頁",
      "2. 全新店家促銷活動頁",
    ],
  },
  {
    period: "2019.03-2019.06",
    color: "blue",
    title: "研發實習生｜研華科技",
    blocks: [
      "Vue (Vuestic + echarts)",
      { heading: "主要職責" },
      "IoT 軟體前端開發，並在裝置上設置 agent。",
      { href: "http://bit.ly/31lOjID", label: "實習證明" },
    ],
  },
  {
    period: "2018.09-2019.01",
    color: "blue",
    title: "研發實習生｜若水國際",
    blocks: [
      "Vue (ElementUI + Axios)",
      { heading: "主要職責" },
      "1. 協助新 AI 標註平台的前端開發",
      "2. 維護既有 AI 標註平台",
    ],
  },
  {
    period: "2015.09-2019.06",
    color: "red",
    title: "資訊管理學系｜國立政治大學",
    blocks: [
      { heading: "畢業專案" },
      "美甲資訊整合平台",
      { heading: "專案經驗" },
      "資料庫規劃與建置、前端開發、API 開發",
      { to: "/portfolio-frontend", label: "查看更多" },
    ],
  },
];

export default EXPERIENCE;
