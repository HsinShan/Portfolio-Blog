const PROJECTS = [
  {
    category: "2026 自製研究",
    tags: ["Web Scraping", "NLP", "Topic Modeling", "Hypothesis Testing", "Quantile Regression", "Data Visualization"],
    projects: [
      {
        title: "AI 對台灣數據職缺的影響：2025 vs 2026 對照（2026/11）",
        subtitle: "自製研究",
        stats: [
          // same 3 figures as the report KPI row and the experience entry (contract #11)
          { value: "40.9%\u00a0\u2060→ 58.0%", label: "職稱掛 AI 的職缺" },
          { value: "36.1%\u00a0\u2060→ 25.7%", label: "傳統分析師職缺占比" },
          { value: "約 +14%", label: "AI 技能薪資溢價（中位數）" },
        ],
        period: "2026.11",
        image: "/images/job-market-2026-zh.jpg",
        // numbers: Notion「收斂報告 v2」Step 1／2 (same source as content/zh/jobMarket2026.js)
        description:
          "重新爬取 2026 年 104 數據職缺，用同一套清洗規則和 2025 年的資料對照，回答「AI 普及後，數據職缺的職稱、內容、技能和薪資有沒有變」<h3>分析方法</h3>1. 爬蟲＋清洗：兩年套同一套 v2 清洗規則，2025 1,890 筆、2026 2,200 筆<br/>2. 主題模型：LDA 套用 2025 模型比較兩年，再用 2026 資料重訓 50 個模型，只採多數模型都出現的主題<br/>3. 檢定：兩比例 z 檢定＋95% 信賴區間，多重比較用 BH-FDR 校正（q &lt; 0.05 才算顯著）<br/>4. 薪資：分位數迴歸（中位數）＋年份交互項，檢驗 AI 技能溢價有沒有變",
        results:
          "數據職缺轉向 AI 應用整合，傳統 DA／DE 職缺的占比縮小，但 SQL、統計的要求看不出變化；條件相近時，要求 AI 技能的職缺薪資中位數高約 14%，兩年都在<br/><br/>"
          + "<span class='highlight'>1. 職稱掛「AI」的職缺大增，主要是 2026 換了一批職缺在徵，不是舊職缺改名</span><br/>・職稱有 AI 字的職缺：40.9% → 58.0%<br/>・兩年都在徵的同一批職缺（364 個）裡，職稱有 AI 的只從 42.0% 變成 45.3%，幾乎沒有改名<br/>→ 增加的部分主要來自 2026 換了一批職缺在徵<br/><br/>"
          + "<span class='highlight'>2. 職缺內容從「訓練模型」轉向「把 AI 接進產品和流程」</span><br/>・主題模型分類（沿用 2025 的分類）：「AI 模型開發與訓練」12.0% → 8.9%；「系統需求與專案管理」9.8% → 15.0%、「智慧系統與軟體整合」8.5% → 14.3%<br/>・要求深度學習的職缺：19.5% → 13.1%<br/>・描述常見用詞：agent 1.8% → 11.0%、RAG 2.5% → 6.6%<br/><br/>"
          + "<span class='highlight'>3. 傳統 DA／DE 職缺的占比縮小；DE 看起來變多，其實是 AI 職缺被分進 DE</span><br/>・職稱沒掛 AI 的分析師類（BA／DA／DS）：36.1% → 25.7%<br/>・DE 整體 21.5% → 25.6%，拆開看：傳統 DE（職稱沒有 AI）17.2% → 12.9%，減少；職稱有 AI 的 DE 4.3% → 12.8%，增加<br/><span class='note'>註：比的是占全部職缺的比例，不是職缺數量</span><br/><br/>"
          + "<span class='highlight'>4. 傳統分析師職缺：SQL、統計的要求兩年差不多，新增的是自動化和生成式 AI</span><br/>・描述提到 SQL：9.4% → 9.7%、統計：14.2% → 12.2%，兩項都看不出差異<br/>・流程自動化 4.7% → 9.6%、生成式 AI 1.2% → 3.9%（增加主要在 DS 職缺）<br/>→ SQL、統計還是基本門票，自動化和 GenAI 工具是加分項<br/><br/>"
          + "<span class='highlight'>5. 條件相近時，要求 AI 技能的職缺薪資中位數高約 14%，2026 也沒有因為 AI 普及而變少</span><br/>・在職務類別、年資、學歷、公司規模、能否遠端相近的條件下：2025 高 13.5%、2026 高 14.3%，兩年差異不顯著<br/>・整體薪資兩年看不出變化（未扣通膨）<br/><span class='note'>註：約 +14% 是全部數據職缺合併計算；單看分析師類時看不出溢價</span>",
        tags: ["Web Scraping", "NLP", "LDA", "Hypothesis Testing", "Quantile Regression", "Recharts"],
        // in-site report page; no repo link (private repo)
        reportPath: "/portfolio-data/job-market-2026",
      },
    ],
  },
  {
    category: "2025 自製研究",
    tags: [
      "NLP",
      "Topic Modeling",
      "Statistical Analysis",
      "Regression",
      "Apriori Association Rules",
    ],
    projects: [
      {
        title:
          "台灣數據職缺市場解析（2025/04）：職務分類、技能趨勢與薪資洞察",
        subtitle: "自製研究",
        period: "2025.04",
        image: "/images/job-market-2025-zh.png",
        description:
          "1. 爬取並分析台灣 1,954 筆數據相關職缺，以 NLP 與 LDA topic modeling 進行職務分類<br/>2. 透過統計檢定與迴歸模型，找出與高薪相關的關鍵技能組合及背景因素<h3>分析方法</h3>1. NLP 前處理（jieba、spaCy），以 LDA topic modeling 分類職缺<br/>2. 統計檢定（t-test、ANOVA）比較不同職務與技能的薪資差異<br/>3. OLS 迴歸建模薪資上限（Adj. R² = 0.645）<br/>4. Apriori 關聯規則找出高價值技能組合",
        results:
          "1. 跨域能力（技術 + 商業思維）的薪資潛力最高<br/>2. 碩士學歷加上溝通能力，與管理職及較高薪資強烈相關（最高 +53K）<br/>3. Python、機器學習、ETL 的技術深度與薪資明顯提升相關<br/>4. 純執行型技能（如 GA4/GTM、報表製作）對薪資上限的影響有限",
        tags: [
          "NLP",
          "Topic Modeling",
          "Statistical Analysis",
          "Regression",
          "Apriori Association Rules",
        ],
        url: "https://github.com/HsinShan/Data-Anaylsis-Portfolio/tree/main/104%20scraper",
      },
    ],
  },
  {
    category: "碩士論文",
    tags: ["LSTM", "Customer Behavior", "Data Imbalance", "Random Forest"],
    projects: [
      {
        title: "辨識高價值顧客:探討顧客線上行為的影響及 LSTM 之應用",
        subtitle: "碩士論文",
        period: "2021~2022",
        image: "/images/portfolio/bgtC3nu.png",
        description:
          "使用 91APP 提供的店家網站資料，進行<span class='highlight'>顧客價值</span>的研究<br/>提出 2 種行為資料前處理方式(event-based & session-based) + 5 個實驗模型(Random Forest / LSTM) <br/>期望找出未來一年的高價值顧客<br/>VIP 定義: 80-20 法則<h3>研究架構</h3><img src='/images/portfolio/VOs8izP.png' width='1147' height='501' loading='lazy' alt='Thesis Structure'/>",
        results:
          "1. <span class='highlight'>顧客的線上行為具有前瞻性價值</span><br/>線上行為模式(尚未購買時的「瀏覽、加入購物車、造訪頻率」) 可展現成為高價值顧客的潛力 <br/> 只用行為序列（Event-based）的 LSTM：F1 95.07%、AUC 95.33%，高於 RFM 等基本特徵（Random Forest）的 F1 92.10%<br/>2. <span class='highlight'>高活躍度 ≠ 立即下單</span>，但有潛力成為 VIP <br/> 部分尚未轉換的活躍顧客，其行為模式與現有 VIP 相近，值得及早鎖定與培養<br/>3. <span class='highlight'>意圖型行為比單純曝光更具預測力</span><br/>加入購物車、點擊商品詳情等「高意圖」行為，是識別未來 VIP 的關鍵信號，遠勝於純曝光或進站次數<br/>4. <span class='highlight'>分群策略與行銷建議</span><br/><img src='/images/portfolio/xjzDHg8.png' width='940' height='412' loading='lazy' alt='Thesis result'/>",
        tags: [
          "LSTM",
          "Random Forest",
          "Customer Behavior",
          "VIP",
          "Undersampling",
        ],
        url: "https://github.com/HsinShan/Customer-Value-Prediction",
      },
    ],
  },
  {
    category: "2020~2022 研究所時期課程專案&自製研究",
    tags: [
      "Rolling Window Prediction",
      "Statistics",
      "Text Mining",
      "Clustering",
      "Tree-based Models",
      "Linear Models",
      "SPSS",
      "EDA",
      "Data Visualization",
    ],
    projects: [
      {
        title: "共享單車之租賃需求預測與車輛調度規劃",
        subtitle: "製造數據科學期末專案",
        period: "2021.09~2022.01",
        image: "/images/portfolio/eM7un3i.png",
        description:
          "主要進行兩種研究: <br/> A. <span class='bold'>預測型研究</span>: 使用過去一年資料預測未來一天租借量(Random Forest)<br/>B. <span class='bold'>解釋型研究</span>: 總租借量分析及註冊／非註冊會員差異分析",
        results:
          "1. 預測的租借量可以看出上升或下降的趨勢(加入前一周的平均數據進行預測成效最佳)<br/>2. <span class='highlight'>非註冊會員假日租借量顯著高於平日,註冊會員則相反</span>(One-way ANOVA + Post Hoc)<br/>3. 租借量受到<span class='highlight'>天氣因素</span>的影響(PLS)",

        tags: [
          "Rolling Window Prediction",
          "Random Forest",
          "Statistical Modeling",
          "One-way ANOVA",
          "Post Hoc",
          "PLS",
        ],
        url: "https://github.com/HsinShan/Data-Anaylsis-Portfolio/tree/main/Bike%20Rental%20Demand%20Prediction",
      },
      {
        title: "用AI及社群數據協助投資決策",
        subtitle: "大數據與商業分析期中專案",
        period: "2021.03~2021.05",
        image: "/images/portfolio/F7708kK.png",
        description:
          "主要針對個股: 玉晶光<br/>社群數據資料庫中挑選出看漲及看跌的一批 YAHOO 股市新聞文章<br/>提取出關鍵字並建構文本向量空間<br/>使用 5 種不同分類演算法建立預測模型(Naive Bayes, KNN, SVM, Decision Tree, Random Forest)",
        results:
          "1. 以 <span class='highlight'>TF*DF 卡方指標</span>提取看漲看跌各 700 個關鍵字<br/><img src='/images/portfolio/paObsOb.png' width='633' height='538' loading='lazy' alt='keywords' class='img-min'/><br/>2. 最佳模型預測準確度: <span class='highlight'>77%</span> (Naive Bayes)",
        tags: [
          "Text Mining",
          "N-gram",
          "Naive Bayes",
          "KNN",
          "SVM",
          "Decision Tree",
          "Random Forest",
          "Stock Prediction",
        ],
        url: "https://github.com/HsinShan/Data-Anaylsis-Portfolio/tree/main/Stock%20Prediction",
      },
      {
        title: "線上購買受到廣告影響的人群分析",
        subtitle: "大數據與商業分析期末專案",
        period: "2021.04~2021.06",
        image: "/images/portfolio/T2XO1f5.jpg",
        description:
          "使用 91APP 提供的女鞋店家資料<br/>探討<span class='highlight'>受廣告影響不同程度的客群</span>之間的差異,以優化廣告投放的成效<br/>Step1: EDA 檢視分群差異<br/>Step2: 模型預測(使用 Decision Tree)，找出兩群人的重要特徵及分群依據",
        results:
          "<img src='/images/portfolio/urxSWtf.png' width='1042' height='523' loading='lazy' alt='ad impact result'/><h3>行銷策略</h3><img src='/images/portfolio/eGTDG3v.png' width='1036' height='484' loading='lazy' alt='strategy'/>",
        tags: ["Data EDA", "AD Impact Analysis", "Decision Tree", "Clustering"],
        url: "https://github.com/HsinShan/Data-Anaylsis-Portfolio/tree/main/AD%20Impact%20Analysis",
      },
      {
        title: "飯店營收預測",
        subtitle: "機器學習技法期末專案",
        period: "2020.11~2021.01",
        image: "/images/portfolio/5M0par1.png",
        description:
          "利用飯店訂房資料去預測每日營收<br/>試驗三種不同的預測方式，比較所有方法，並推薦較佳的方法:<br/>方法一→直接預測營收<br/>方法二→預測每筆訂單 ADR，並依照計算出每日非取消訂單佔比調整每日營收<br/>方法三→預測是否取消訂單,再預測每筆訂單的 ADR，最後計算每日的營收",
        results:
          "1. 推薦<span class='highlight'>使用方法三</span>用來預測 revenue，透過個別預測訂單是否被取消及訂單的 ADR,可以更準確估計 daily revenue<br/>2. <span class='highlight'>Private score(MAE) 下降至 0.44</span>",
        tags: [
          "Logistic regression",
          "Linear regression",
          "XGBoost",
          "Revenue Prediction",
        ],
        url: "https://github.com/HsinShan/Data-Anaylsis-Portfolio/tree/main/Hotel%20Revenue%20Prediction",
      },
      {
        title: "政治人物經營不同社群媒體之策略分析",
        subtitle: "資訊管理期末專案",
        period: "2020.10~2021.01",
        image: "/images/portfolio/zGDiXsP.png",
        description:
          "探討台灣政治人物在經營臉書大致分為哪些主要的類別，來提供新進者或是社群經營成效不佳的政治人物參考的依據<br/><span class='highlight'>使用 k-means 及 HAC 分群</span><h3>研究方法</h3>Step 1: 爬取六都得票率前2高的立委候選人選前兩個月的臉書貼文<br/>Step 2: 標註貼文類別<br/>Step 3: 分群",
        results:
          "1. 分群結果能逐漸找到明顯的分群界線,但群內候選人<span class='highlight'>無相似特徵</span><br/>2. 推測可能因素: <span class='highlight'>資料區間太短、資料組數挑選太少、人工標註貼文內容有差異</span>",
        tags: ["HAC", "K-means", "Clustering"],
        url: "https://github.com/HsinShan/Data-Anaylsis-Portfolio/tree/main/Politician%20FB%20Strategy%20Cluster",
      },
      {
        title: "信用卡資料庫分析及行銷建議",
        subtitle: "大數據行銷期末專案",
        period: "2022.04~2022.06",
        image: "/images/portfolio/cqRZaqK.png",
        description:
          "使用信用卡公司的數據，將現有顧客分成 4 群，以分別依照各群差異進行精準行銷<br/>採用五種指標及分析方法，來將現有客戶進行分群，並提出各群相應的行銷決策建議<h3>分析方法</h3>Step 1: 使用 RFM、CAI、CRI指標對客戶進行靜態及動態的價值分析<br/>Step 2: 透過購物籃分析了解合適的刷卡產品類別組合，以便於做行銷決策的推薦<br/>Step 3: 藉由 Kmeans將現有客戶分為四群，了解各群間的差異性，以利於後續的行銷決策擬定。",
        results:
          "<img src='/images/portfolio/cqRZaqK.png' width='1087' height='737' loading='lazy' alt='Clustering Result'/> <h3>行銷策略</h3><img src='/images/portfolio/Vgg6G7d.png' width='1008' height='775' loading='lazy' alt='marketing strategies'/>",
        tags: [
          "SPSS",
          "K-means",
          "Clustering",
          "Marketing",
          "Customer Value",
          "Basket Analysis",
          "Statistics",
        ],
        url: "https://drive.google.com/file/d/1Tw_u9DVwmb0XxLNjcwvHuIWZxrChPgLz/view?usp=sharing",
        urlType: "slides", // Drive slide deck, not a repo: modal shows "See Slides"
      },
      {
        title: "Data Science Job 平均薪資分析及 Dream Job推薦",
        subtitle: "自製專案",
        period: "2022.09",
        image: "/images/portfolio/OlMLLe6.png",
        description:
          "主要針對 Kaggle 上的 data-scientist-jobs, data-engineer-jobs, data-analyst-jobs 及 business-analyst-jobs 進行分析 <br/> 分析一 : 哪些因素會影響 Data Science Job 的平均薪資?<br/>分析二 : 企業分群 - 透過企業概況欄位分群,將企業分類<br/>→ 透過兩項分析提供企業推薦<br/><br/>P.S. 整體推薦方向是以平均薪資的角度做推薦",
        results:
          "<img src='/images/portfolio/46DnuEh.png' width='1066' height='517' loading='lazy' alt='result1'/><img src='/images/portfolio/3hKVGLz.png' width='1056' height='513' loading='lazy' alt='result2'/><img src='/images/portfolio/uzs83hi.png' width='1056' height='499' loading='lazy' alt='result3'/><img src='/images/portfolio/6p9ECy7.png' width='1063' height='508' loading='lazy' alt='result4'/>",
        tags: [
          "EDA",
          "Data Visualization",
          "Clustering",
          "Kmeans",
          "Statistics",
        ],
        url: "https://github.com/HsinShan/Data-Science-Job-Analysis",
      },
    ],
  },
];

export default PROJECTS;
