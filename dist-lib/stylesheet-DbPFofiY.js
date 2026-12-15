import { w as u } from "./paintStyle-BQ5I26jn.js";
function p(e) {
  return e.type ?? "paragraph";
}
function c(e, t) {
  return e.styles.find((a) => a.id === t);
}
function g(e, t) {
  const a = [], r = /* @__PURE__ */ new Set();
  for (let s = c(e, t); s && !r.has(s.id); s = s.basedOn ? c(e, s.basedOn) : void 0)
    r.add(s.id), a.unshift(s);
  const o = {}, n = {};
  for (const s of a)
    Object.assign(o, f(s.char)), Object.assign(n, f(s.para));
  return { char: o, para: n };
}
function O(e, t) {
  const a = [], r = /* @__PURE__ */ new Set();
  for (let n = c(e, t); n && !r.has(n.id); n = n.basedOn ? c(e, n.basedOn) : void 0)
    r.add(n.id), a.unshift(n);
  const o = {};
  for (const n of a) Object.assign(o, f(n.char));
  return o;
}
function y(e, t) {
  const a = /* @__PURE__ */ new Set();
  let r = !0;
  for (; r; ) {
    r = !1;
    for (const o of e.styles)
      a.has(o.id) || o.basedOn !== void 0 && (o.basedOn === t || a.has(o.basedOn)) && (a.add(o.id), r = !0);
  }
  return a;
}
function S(e, t, a) {
  return a ? a === t ? !0 : y(e, t).has(a) : !1;
}
function h(e) {
  const t = (a) => Object.entries(f(a)).sort(([r], [o]) => r < o ? -1 : r > o ? 1 : 0);
  return JSON.stringify([p(e), e.basedOn ?? "", t(e.char), t(e.para)]);
}
function x(e) {
  const t = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const n of e.styles) {
    const s = h(n), i = a.get(s);
    if (i === void 0)
      a.set(s, n.id);
    else if (n.id === e.defaultStyleId) {
      a.set(s, n.id), t.set(i, n.id);
      for (const [l, d] of t) d === i && t.set(l, n.id);
    } else
      t.set(n.id, i);
  }
  if (t.size === 0) return { sheet: e, remap: t };
  const r = (n) => t.get(n) ?? n, o = [];
  for (const n of e.styles) {
    if (t.has(n.id)) continue;
    const s = { ...n };
    if (s.basedOn !== void 0) {
      const i = r(s.basedOn);
      i === s.id ? delete s.basedOn : s.basedOn = i;
    }
    o.push(s);
  }
  return { sheet: { styles: o, defaultStyleId: r(e.defaultStyleId) }, remap: t };
}
function f(e) {
  const t = {};
  for (const [a, r] of Object.entries(e))
    r !== void 0 && (t[a] = r);
  return t;
}
function P(e, t) {
  return u(e).filter((a) => a.style.namedStyle === t);
}
function b(e = {}) {
  const t = e.fontFamily ?? "Georgia, serif", a = e.fontSizePx ?? 16, r = e.color ?? "#202124", o = e.headingFontFamily ?? "Arial, sans-serif", n = { lineHeight: e.lineHeight ?? 1.5, spaceBeforePx: 0, spaceAfterPx: 12 };
  return {
    defaultStyleId: "Normal",
    styles: [
      {
        id: "Normal",
        name: "Normal",
        char: { fontFamily: t, fontSizePx: a, bold: !1, italic: !1, color: r },
        para: { ...n, align: "left", indentFirstLinePx: 0 }
      },
      {
        id: "Title",
        name: "Title",
        basedOn: "Normal",
        char: { fontFamily: o, fontSizePx: 32, bold: !0, color: "#1a1a2e" },
        para: { align: "center", spaceAfterPx: 4 }
      },
      {
        id: "Subtitle",
        name: "Subtitle",
        basedOn: "Normal",
        char: { italic: !0, color: "#5f6368" },
        para: { align: "center", spaceAfterPx: 28 }
      },
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        char: { fontFamily: o, fontSizePx: 24, bold: !0, color: "#1a1a2e" },
        para: { spaceBeforePx: 18, spaceAfterPx: 8, keepWithNext: !0 }
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Heading1",
        char: { fontSizePx: 19 },
        para: { spaceBeforePx: 14, spaceAfterPx: 6 }
      },
      {
        id: "Quote",
        name: "Quote",
        basedOn: "Normal",
        char: { italic: !0, color: "#5f6368" },
        para: { indentLeftPx: 36, spaceBeforePx: 8, spaceAfterPx: 8 }
      },
      {
        id: "Code",
        name: "Code",
        basedOn: "Normal",
        char: { fontFamily: "Consolas, monospace", fontSizePx: 14, color: "#0b57d0" },
        para: { lineHeight: 1.35 }
      }
    ]
  };
}
function v() {
  return b();
}
export {
  p as a,
  O as b,
  x as c,
  v as d,
  y as e,
  b as m,
  P as p,
  g as r,
  c as s,
  S as w
};
