import { u as G, s as z, a as C, z as M } from "./browser-ODPzT3Lm.js";
import { p as H, k as K, t as q, l as J, m as Q } from "./paintStyle-BQ5I26jn.js";
import { f as V } from "./contentTypes-CURyJGOC.js";
import { r as N } from "./pipeline-BvUXvhV0.js";
import { createLayoutEngine as Y } from "./engine-Bc1NToOb.js";
import { p as Z } from "./recalcToc-Bc_RamWm.js";
import { r as tt, o as et, p as nt, P as rt } from "./styleProps-B-6QhbXe.js";
import { e as d, t as T, a as st } from "./xmlWrite-LLOo-d4g.js";
const b = (t) => d("w:r", void 0, d("w:fldChar", { "w:fldCharType": t })), X = (t) => d("w:r", void 0, d("w:instrText", { "xml:space": "preserve" }, st(t)));
function ot(t, a, s) {
  return b("begin") + X(` PAGEREF ${t} \\h `) + b("separate") + d("w:r", void 0, s + (a ? T(a) : "")) + b("end");
}
function at(t, a, s, n) {
  const { char: l, para: i } = Q(a, t.level, s), c = tt(l);
  let o = d("w:pPr", void 0, et(nt(i), rt).join(""));
  n.first && (o += b("begin") + X(n.instr) + b("separate"));
  const p = n.separator && n.separator !== "	" ? d("w:r", void 0, c + T(n.separator)) : d("w:r", void 0, c + d("w:tab")), r = t.numText ? t.anchor ? ot(t.anchor, t.numText, c) : d("w:r", void 0, c + T(t.numText)) : "";
  let u = d("w:r", void 0, c + T(t.label)) + (r ? p + r : "");
  return n.hyperlink && t.anchor && (u = d("w:hyperlink", { "w:anchor": t.anchor, "w:history": "1" }, u)), o += u, n.last && (o += b("end")), d("w:p", void 0, o);
}
const _ = /<w:fldChar\b[^>]*?w:fldCharType="(begin|separate|end)"[^>]*?\/?>|<w:instrText\b[^>]*?>([\s\S]*?)<\/w:instrText>/g, j = /<w:p(?:\s[^>]*)?>/g;
function it(t) {
  const a = [];
  let s = -1, n = -1, l = "";
  _.lastIndex = 0;
  let i;
  for (; (i = _.exec(t)) !== null; )
    if (i[1] === "begin") a.push({ instr: "", beginIdx: i.index });
    else if (i[1] === "end") {
      const r = a.pop();
      r && s < 0 && /\bTOC\b/.test(r.instr) && (s = r.beginIdx, n = i.index + i[0].length, l = r.instr);
    } else if (i[2] !== void 0) {
      const r = a[a.length - 1];
      r && (r.instr += i[2]);
    }
  if (s < 0) return null;
  let c = -1;
  j.lastIndex = 0;
  let o;
  for (; (o = j.exec(t)) !== null && o.index < s; )
    c = o.index;
  if (c < 0) return null;
  const p = t.indexOf("</w:p>", n);
  return p < 0 ? null : { pStart: c, pEnd: p + 6, instr: l };
}
const ct = (t, a) => {
  const s = [...a].sort((l, i) => i.start - l.start);
  let n = t;
  for (const l of s) n = n.slice(0, l.start) + l.text + n.slice(l.end);
  return n;
};
function lt(t, a, s) {
  if (s.size === 0) return [];
  const n = [], l = /<w:p(?:\s[^>]*)?>([\s\S]*?)<\/w:p>/g;
  let i = -1, c;
  for (; (c = l.exec(t)) !== null; ) {
    const o = c[1], p = o.match(/<w:pStyle\b[^>]*\bw:val="([^"]+)"/)?.[1];
    if (!p || !a.has(p)) continue;
    i++;
    const r = s.get(i);
    if (!r) continue;
    const u = o.indexOf("</w:pPr>"), h = c.index + c[0].indexOf(o), x = d("w:bookmarkStart", { "w:id": r.id, "w:name": r.name }), y = d("w:bookmarkEnd", { "w:id": r.id });
    if (u >= 0) {
      const g = h + u + 8;
      n.push({ start: g, end: g, text: x });
    } else
      n.push({ start: h, end: h, text: x });
    const v = h + o.length;
    n.push({ start: v, end: v, text: y });
  }
  return n;
}
function wt(t, a = {}) {
  const s = G(t), n = s["[Content_Types].xml"], l = (n ? V(z(n)) : void 0) ?? "word/document.xml", i = s[l];
  if (!i) return { bytes: t, generated: 0, headings: 0, bookmarksSynthesized: 0 };
  const c = z(i), o = it(c);
  if (!o) return { bytes: t, generated: 0, headings: 0, bookmarksSynthesized: 0 };
  const p = H(o.instr), r = N(t).doc, u = p.outlineRange?.to ?? a.maxLevel ?? 3, h = K(r, p, u), x = r.section.pageWidthPx - r.section.marginPx.left - r.section.marginPx.right, y = a.hyperlink ?? p.hyperlinks, v = a.includePageNumbers ?? !0, g = /* @__PURE__ */ new Map();
  for (const [e, m] of Object.entries(r.bookmarks ?? {})) {
    const f = g.get(m.start.blockId);
    (!f || !f.startsWith("_Toc") && e.startsWith("_Toc")) && g.set(m.start.blockId, e);
  }
  const S = /* @__PURE__ */ new Set();
  for (const e of h) e.block.style.namedStyle && S.add(e.block.style.namedStyle);
  const P = /* @__PURE__ */ new Map();
  let D = 9e5, F = 0;
  const w = h.map((e, m) => {
    const f = q(e.block.runs).replace(/\v/g, " ").trim(), R = v && !J(p.hidePageNumberRange, e.level);
    let k;
    return (R || y) && (k = g.get(e.block.id), k || (k = `_CwToc${F++}`, P.set(m, { name: k, id: D++ }))), { label: f, level: e.level, anchor: k, numText: R ? "1" : "" };
  }).filter((e) => e.label.length > 0);
  if (w.length === 0) return { bytes: t, generated: 0, headings: h.length, bookmarksSynthesized: 0 };
  const L = lt(c, S, P), W = (e) => e.map((m, f) => at(m, a, x, {
    instr: o.instr,
    first: f === 0,
    last: f === e.length - 1,
    hyperlink: y,
    ...p.separator !== void 0 ? { separator: p.separator } : {}
  })).join(""), I = (e) => ct(c, [{ start: o.pStart, end: o.pEnd, text: W(e) }, ...L]), A = I(w), B = { ...s, [l]: C(A) }, U = M(B), E = N(U).doc, $ = Z(Y().layout(E)), O = /* @__PURE__ */ new Map();
  for (const [e, m] of Object.entries(E.bookmarks ?? {})) O.set(e, m.start.blockId);
  for (const e of w) {
    if (!e.numText || !e.anchor) continue;
    const m = O.get(e.anchor), f = m !== void 0 ? $.get(m) : void 0;
    e.numText = f !== void 0 ? String(f) : "";
  }
  return s[l] = C(I(w)), {
    bytes: M(s),
    generated: w.length,
    headings: h.length,
    bookmarksSynthesized: P.size
  };
}
export {
  wt as generateTocInDocx
};
