// 「產品開發」頁（/product）：2026 配色工具網站。結構與 en/product.js 一一對應，
// 數字沿用原數據作品集卡片（對得回 Notion「初版履歷 v1」），不新增。
// 文字是純字串，數字由元件自動上色（HighlightNumbers）。

const PRODUCT = {
  label: "獨立專案",
  period: "2026",
  title: "配色工具網站",
  subtitle: "從照片抽取代表色，並用埋點數據決定每次改版",
  lead: "獨立開發並上線的網頁工具，自行規劃 29 個 GA4 事件，改版前先寫好判讀規則",
  image: {
    src: "/images/color-tool-workspace.jpg",
    width: 1600,
    height: 1149,
    alt: "配色工具網站的色票庫與手動配色畫面",
  },
  stats: [
    // outcomes / insights only (contract #11); event and test counts stay in the sections below
    { value: "2,950+", label: "活躍使用者" },
    { value: "10.0%\u00a0\u2060→ 15.4%", label: "進站啟用率（推廣日）" },
    { value: "87%", label: "上傳者直接採用抽色結果" },
    { value: "12 vs 3", label: "只改名 vs 只補品牌（人）" },
  ],
  // shown under the stat cards; date range the stats cover
  statsPeriod: "活躍使用者 2026/08/25 ~ 2026/11/30；啟用率比較 08/24–08/27 vs 10/13–10/15；色票行為 10/19–11/30",
  sections: [
    {
      heading: "核心功能",
      items: [
        "以 k-means 在 Lab 色彩空間分群，從照片分離出物品本色與高光、陰影",
        "畫布上限由 480 提高到 1,600px，再以動態取樣間隔固定取約 3 萬個像素：顏色不被洗糊，運算成本不變",
        "先濾掉過暗、過亮的極端像素；濾完剩不到 20% 像素時退回不濾，避免純白、純黑毛線被誤刪",
        "採 farthest-first 初始化，確保同一張照片結果一致",
        "上傳者 87%（82/94）直接把抽出的顏色加入色票；64%（60/94）走完「上傳 → 加色票 → 產配色」核心流程",
      ],
    },
    {
      heading: "開發方式",
      items: [
        "以 Claude Code 協作開發：拆分為 11 個獨立元件與各自附測試的邏輯模組",
        "用 graphify 建立程式碼圖譜，改版前先評估影響範圍",
        "搭配 Code Review 與 193 項自動化測試控管品質",
      ],
    },
    {
      heading: "埋點驅動的改版決策",
      ordered: true,
      items: [
        "首次社群推廣影片期間進站 969 人，只有 97 人上傳照片，啟用率 10.0%",
        "新增「載入範例」，讓沒準備照片的人也能一鍵先看呈現效果",
        "第二支社群推廣影片的推廣日進站 324 人、50 人點範例，啟用率 15.4%（p = 0.008）；兩支影片受眾不同，只能說相關",
        "色票編輯上線前先寫好判讀規則：補品牌多就做色號、材質欄位；改名多代表上傳時的命名有問題",
        "結果只改名 12 人、只補品牌 3 人（p = 0.035），決定不做色號欄位，改善上傳時的命名流程",
      ],
    },
    {
      heading: "指標定義",
      items: [
        "啟用率（Activation Rate）＝進站後完成第一個關鍵動作（上傳照片或點範例）的人數 ÷ 進站人數",
      ],
    },
  ],
  tags: ["k-means", "CIELAB", "GA4", "Event Tracking", "Hypothesis Testing", "React", "Claude Code"],
};

export default PRODUCT;
