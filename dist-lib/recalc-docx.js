import { u, s as f, a as m, z as g } from "./browser-ODPzT3Lm.js";
import { f as h } from "./contentTypes-CURyJGOC.js";
import { createLayoutEngine as b } from "./engine-Bc1NToOb.js";
import { p as k } from "./recalcToc-Bc_RamWm.js";
function w(r, s) {
  const n = k(s), o = {};
  for (const [a, i] of Object.entries(r.bookmarks ?? {})) {
    const c = n.get(i.start.blockId);
    c !== void 0 && (o[a] = String(c));
  }
  return o;
}
const y = /\bPAGEREF\s+("[^"]+"|\S+)/, d = /<w:fldChar\b[^>]*?w:fldCharType="(begin|separate|end)"[^>]*?\/?>|<w:instrText\b[^>]*?>([\s\S]*?)<\/w:instrText>|(<w:t\b[^>]*?>)([\s\S]*?)(<\/w:t>)/g;
function S(r, s) {
  const n = [];
  let o = "", a = 0, i = 0, c = 0;
  d.lastIndex = 0;
  let e;
  for (; (e = d.exec(r)) !== null; ) {
    const t = n[n.length - 1];
    let p = null;
    if (e[1] !== void 0)
      e[1] === "begin" ? n.push({ instr: "", sawSeparate: !1, done: !1, replaced: !1 }) : e[1] === "separate" ? t && (t.sawSeparate = !0) : n.pop();
    else if (e[2] !== void 0) {
      if (t) {
        t.instr += e[2];
        const l = t.instr.match(y);
        l && (t.anchor = l[1].replace(/^"|"$/g, ""));
      }
    } else if (t?.anchor && t.sawSeparate)
      if (t.done)
        t.replaced && e[4] !== "" && (p = e[3] + e[5]);
      else {
        t.done = !0;
        const l = s[t.anchor];
        l !== void 0 && /^\d+$/.test(e[4]) ? e[4] !== l && (p = e[3] + l + e[5], i++, t.replaced = !0) : l !== void 0 && !/^\d+$/.test(e[4].trim()) && e[4].trim().length > 0 && c++;
      }
    p !== null && (o += r.slice(a, e.index) + p, a = e.index + e[0].length);
  }
  return o += r.slice(a), { xml: o, changed: i, skipped: c };
}
function E(r, s) {
  const n = u(r), o = n["[Content_Types].xml"], a = (o ? h(f(o)) : void 0) ?? "word/document.xml", i = n[a];
  if (!i) return { bytes: r, changed: 0, skipped: 0 };
  const { xml: c, changed: e, skipped: t } = S(f(i), s);
  return e === 0 ? { bytes: r, changed: 0, skipped: t } : (n[a] = m(c), { bytes: g(n), changed: e, skipped: t });
}
function F(r, s) {
  const n = b().layout(s);
  return E(r, w(s, n));
}
export {
  w as pageByBookmark,
  F as patchTocFromLayout,
  E as patchTocPageNumbers
};
