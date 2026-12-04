// "Product" page (/product): the 2026 color palette tool.
// Same shape and numbers as zh/product.js (content.test.js compares them).
// Plain strings; the component highlights numbers (HighlightNumbers).

const PRODUCT = {
  label: "Independent Project",
  period: "2026",
  title: "Color Palette Tool",
  subtitle: "Extracting Representative Colors from Photos, with Tracking Data Deciding Each Iteration",
  lead: "A web tool I built and launched on my own, with 29 GA4 events designed myself and decision rules written before each change",
  image: {
    src: "/images/color-tool-workspace.jpg",
    width: 1600,
    height: 1149,
    alt: "The color palette tool's swatch library and manual palette screen",
  },
  stats: [
    // outcomes / insights only (contract #11); event and test counts stay in the text
    { value: "2,950+", label: "Active Users" },
    { value: "10.0%\u00a0\u2060→ 15.4%", label: "Activation Rate (Promo Days)" },
    { value: "87%", label: "Uploaders Who Kept the Extracted Colors" },
    { value: "12 vs 3", label: "Rename Only vs Brand Only (Users)" },
  ],
  // shown under the stat cards; date range the stats cover
  statsPeriod: "Active users 2026/08/25 ~ 2026/11/30; activation compared 08/24–08/27 vs 10/13–10/15; swatch edits 10/19–11/30",
  sections: [
    {
      heading: "Core Features",
      items: [
        "Clusters colors with k-means in the Lab color space, separating an object's base color from highlights and shadows",
        "Raised the canvas limit from 480 to 1,600px and used a dynamic sampling stride to keep about 30K pixels: colors no longer wash out, at the same compute cost",
        "Filters out overly dark and bright pixels first; if fewer than 20% of pixels remain, it falls back to unfiltered so pure white or black yarn isn't dropped",
        "Uses farthest-first initialization so the same photo always gives the same result",
        "87% of uploaders (82/94) added the extracted colors straight to their swatches; 64% (60/94) completed the core upload → add swatch → generate palette flow",
      ],
    },
    {
      heading: "How It Was Built",
      items: [
        "Developed with Claude Code: split into 11 independent components and logic modules, each with its own tests",
        "Mapped the codebase with graphify to assess impact before each change",
        "Kept quality in check with code review and 193 automated tests",
      ],
    },
    {
      heading: "Tracking-Driven Decisions",
      ordered: true,
      items: [
        "During the first social promo video, 969 visitors arrived and only 97 uploaded a photo: 10.0% activation",
        "Added \"Load example\" so visitors without a photo can preview the result in one click",
        "On the second social promo video's days, 324 visitors arrived and 50 tried the example: 15.4% activation (p = 0.008); the two videos reached different audiences, so this is a correlation",
        "Before launching swatch editing, wrote the decision rule: many brand additions → build color-code and material fields; many renames → naming at upload is the problem",
        "Result: 12 users only renamed vs 3 who only added brands (p = 0.035), so I skipped the color-code field and improved naming at upload",
      ],
    },
    {
      heading: "Metric Definition",
      items: [
        "Activation rate = visitors who complete a first key action (upload a photo or try the example) ÷ visitors",
      ],
    },
  ],
  tags: ["k-means", "CIELAB", "GA4", "Event Tracking", "Hypothesis Testing", "React", "Claude Code"],
};

export default PRODUCT;
