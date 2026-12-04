import React from "react";

// Numbers worth a glance in résumé bullets: 2,300+ / 15.4% / -10% / 160+ / 0.3%.
// Skips digits glued to letters (GA4, P&L-style codes) and list markers ("1. ").
// No lookbehind on purpose: Safari < 16.4 can't parse it and the whole bundle
// would fail, so the "not preceded by a letter/digit/dot" check is done in code.
// ":" between digits keeps clock times ("07:00") as one number
// "px" and "K" count as units like "%" so "1600px" / "30K" highlight whole instead of
// being skipped as letter-glued (the zh side writes "3 萬", which already highlights)
// The ". " list-marker check only applies when no unit matched, so "15%. Then" keeps "15%"
const NUMBER = /[-+]?\d(?:[\d,.:]*\d)?(?:(?:\+|%|px|K\+?)|(?!\.\s))(?![A-Za-z\d])/g;
const GLUED_BEFORE = /[A-Za-z\d.]/;

const HighlightNumbers = ({ text }) => {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(NUMBER)) {
    const before = text[m.index - 1];
    if (before && GLUED_BEFORE.test(before)) continue;
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <strong className="num" key={m.index}>
        {m[0]}
      </strong>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
};
export default HighlightNumbers;
