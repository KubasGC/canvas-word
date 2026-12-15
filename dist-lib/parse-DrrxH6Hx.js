import { i as F, aT as _, a as z, D as L } from "./paintStyle-BQ5I26jn.js";
import { r as v, s as I } from "./stylesheet-DbPFofiY.js";
import { a as H, l as W } from "./contentTypes-CURyJGOC.js";
import { d as k, g as p, h as y, l as b, t as C } from "./pipeline-BvUXvhV0.js";
function $(r) {
  const e = F(r), t = r.rows.length, n = Array.from(
    { length: t },
    () => new Array(e).fill(void 0)
  );
  for (let s = 0; s < t; s++) {
    let o = 0;
    const a = r.rows[s].cells;
    for (let c = 0; c < a.length; c++) {
      const i = a[c];
      for (; o < e && n[s][o] !== void 0; ) o++;
      if (o >= e) break;
      const l = Math.max(1, i.colSpan ?? 1), u = Math.max(1, i.rowSpan ?? 1), d = { cell: i, ri: s, ci: c, originRow: s, originCol: o, rowSpan: u, colSpan: l };
      for (let h = 0; h < u && s + h < t; h++)
        for (let m = 0; m < l && o + m < e; m++)
          n[s + h][o + m] = d;
      o += l;
    }
  }
  return { rows: t, cols: e, slots: n };
}
function se(r, e) {
  let { r0: t, c0: n, r1: s, c1: o } = e;
  for (t = R(t, 0, r.rows - 1), s = R(s, 0, r.rows - 1), n = R(n, 0, r.cols - 1), o = R(o, 0, r.cols - 1), s < t && ([t, s] = [s, t]), o < n && ([n, o] = [o, n]); ; ) {
    let a = !1;
    for (let c = t; c <= s; c++)
      for (let i = n; i <= o; i++) {
        const l = r.slots[c][i];
        l && (l.originRow < t && (t = l.originRow, a = !0), l.originCol < n && (n = l.originCol, a = !0), l.originRow + l.rowSpan - 1 > s && (s = l.originRow + l.rowSpan - 1, a = !0), l.originCol + l.colSpan - 1 > o && (o = l.originCol + l.colSpan - 1, a = !0));
      }
    if (!a) break;
  }
  return { r0: t, c0: n, r1: s, c1: o };
}
function oe(r, e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (let s = e.r0; s <= e.r1; s++)
    for (let o = e.c0; o <= e.c1; o++) {
      const a = r.slots[s][o];
      !a || t.has(a.cell) || (t.add(a.cell), n.push(a));
    }
  return n;
}
function ne(r, e, t) {
  for (let n = 0; n < r.rows; n++)
    for (let s = 0; s < r.cols; s++) {
      const o = r.slots[n][s];
      if (o && o.ri === e && o.ci === t && o.originRow === n && o.originCol === s) return { row: n, col: s };
    }
  return null;
}
function ie(r, e, t) {
  const { r0: n, c0: s, r1: o, c1: a } = e, c = [];
  for (let i = 0; i < r.rows; i++) {
    const l = [];
    for (let u = 0; u < r.cols; u++) {
      const d = r.slots[i][u];
      if (!d || d.originRow !== i || d.originCol !== u) continue;
      d.originRow >= n && d.originRow <= o && d.originCol >= s && d.originCol <= a ? i === n && u === s && l.push(t) : l.push(d.cell);
    }
    c.push({ cells: l });
  }
  return c;
}
function ae(r, e, t, n, s) {
  const o = r.slots[e]?.[t]?.cell, a = [];
  for (let c = 0; c < r.rows; c++) {
    const i = [];
    for (let l = 0; l < r.cols; l++) {
      const u = r.slots[c][l];
      u && (u.cell === o ? i.push(c === e && l === t ? n : s()) : u.originRow === c && u.originCol === l && i.push(u.cell));
    }
    a.push({ cells: i });
  }
  return a;
}
function G(r, e) {
  const t = [];
  for (let n = 0; n < r.rows; n++) {
    const s = [];
    for (let o = 0; o < r.cols; o++) {
      const a = r.slots[n][o];
      !a || a.originRow !== n || a.originCol !== o || s.push(e(a.cell, a));
    }
    t.push({ cells: s });
  }
  return t;
}
const R = (r, e, t) => Math.max(e, Math.min(t, r));
function V(r, e) {
  const t = [], n = /* @__PURE__ */ new Set();
  for (let o = r[e]; o && !n.has(o.id); o = o.basedOn ? r[o.basedOn] : void 0)
    n.add(o.id), t.unshift(o);
  const s = {};
  for (const o of t)
    for (const [a, c] of Object.entries(o.conds)) {
      const i = s[a] ?? {};
      s[a] = N(i, c);
    }
  return s;
}
function N(r, e) {
  const t = { ...r };
  return e.char && (t.char = { ...r.char, ...e.char }), e.para && (t.para = { ...r.para, ...e.para }), e.shading !== void 0 && (t.shading = e.shading), e.borders && (t.borders = { ...r.borders, ...e.borders }), e.margin && (t.margin = e.margin), t;
}
const j = [
  "wholeTable",
  "band1Horz",
  "band2Horz",
  "band1Vert",
  "band2Vert",
  "firstRow",
  "lastRow",
  "firstCol",
  "lastCol",
  "nwCell",
  "neCell",
  "swCell",
  "seCell"
];
function K(r, e, t) {
  const n = (o) => {
    switch (o) {
      case "wholeTable":
        return !0;
      case "firstRow":
        return !!e.firstRow;
      case "lastRow":
        return !!e.lastRow;
      case "firstCol":
        return !!e.firstCol;
      case "lastCol":
        return !!e.lastCol;
      case "band1Horz":
        return e.rowBand === 1;
      case "band2Horz":
        return e.rowBand === 2;
      case "band1Vert":
        return e.colBand === 1;
      case "band2Vert":
        return e.colBand === 2;
      case "nwCell":
        return !!e.firstRow && !!e.firstCol;
      case "neCell":
        return !!e.firstRow && !!e.lastCol;
      case "swCell":
        return !!e.lastRow && !!e.firstCol;
      case "seCell":
        return !!e.lastRow && !!e.lastCol;
    }
  };
  let s = {};
  for (const o of j)
    n(o) && r[o] && (s = N(s, r[o]));
  return s;
}
function q(r, e, t, n, s) {
  const o = {}, a = s.firstRow && r === 0, c = s.lastRow && r === t - 1, i = s.firstCol && e === 0, l = s.lastCol && e === n - 1;
  if (a && (o.firstRow = !0), c && (o.lastRow = !0), i && (o.firstCol = !0), l && (o.lastCol = !0), s.bandRows && !a && !c) {
    const u = s.firstRow ? 1 : 0, d = Math.floor((r - u) / Math.max(1, s.rowBandSize ?? 1));
    o.rowBand = d % 2 === 0 ? 1 : 2;
  }
  if (s.bandCols && !i && !l) {
    const u = s.firstCol ? 1 : 0, d = Math.floor((e - u) / Math.max(1, s.colBandSize ?? 1));
    o.colBand = d % 2 === 0 ? 1 : 2;
  }
  return o;
}
const le = { firstRow: !0, bandRows: !0 };
function A(r, e, t, n) {
  const s = r, o = t, a = { ...s };
  for (const [c, i] of Object.entries(e))
    n?.has(c) || i !== void 0 && (s[c] === void 0 || s[c] === o[c]) && (a[c] = i);
  return a;
}
function ce(r, e, t, n, s) {
  const o = V(t, e.id), a = $(r);
  return G(a, (c, i) => {
    const l = q(i.originRow, i.originCol, a.rows, a.cols, {
      ...n,
      rowBandSize: e.rowBandSize ?? 1,
      colBandSize: e.colBandSize ?? 1
    }), u = K(o, l), d = { ...c };
    return delete d.shadingCleared, u.shading !== void 0 ? d.shading = u.shading : delete d.shading, u.borders && Object.keys(u.borders).length > 0 ? d.borders = u.borders : delete d.borders, u.margin ? d.margin = u.margin : delete d.margin, s && (u.char || u.para) && (d.blocks = d.blocks.map(
      (h) => h.kind === "paragraph" ? {
        ...h,
        style: u.para ? A(h.style, u.para, s.para, s.explicitPara?.get(h)) : h.style,
        runs: u.char ? h.runs.map((m) => ({ ...m, style: A(m.style, u.char, s.char, s.explicitChar?.get(m)) })) : h.runs
      } : h
    )), d;
  });
}
const ue = {
  wholeTable: "Whole table",
  firstRow: "Header row",
  lastRow: "Total row",
  firstCol: "First column",
  lastCol: "Last column",
  band1Horz: "Banded rows (odd)",
  band2Horz: "Banded rows (even)",
  band1Vert: "Banded columns (odd)",
  band2Vert: "Banded columns (even)",
  nwCell: "Top-left cell",
  neCell: "Top-right cell",
  swCell: "Bottom-left cell",
  seCell: "Bottom-right cell"
}, x = { color: "#d0d4d9", widthPx: 1 }, D = { top: x, right: x, bottom: x, left: x };
function U() {
  return /* @__PURE__ */ new Map([
    ["plain", {}],
    ["grid", { borders: D }],
    ["headerBand", { headerRow: !0, headerShading: "#1a73e8", headerChar: { color: "#ffffff", bold: !0 }, borders: D }],
    ["striped", { headerRow: !0, headerShading: "#e8f0fe", headerChar: { bold: !0 }, stripeShading: "#f6f9fe" }]
  ]);
}
const O = z, P = L;
function de(r, e) {
  const t = r.stylesheet ? v(r.stylesheet, r.stylesheet.defaultStyleId) : { char: {}, para: {} };
  return {
    kind: "paragraph",
    id: e,
    revision: 0,
    runs: [{ text: "", style: { ...O, ...t.char } }],
    style: { ...P, ...t.para }
  };
}
class fe {
  ids;
  doc;
  warnings = [];
  seenWarnings = /* @__PURE__ */ new Set();
  /** Concrete defaults for new runs/paragraphs (default style resolved). */
  charDefault;
  paraDefault;
  /** Footnote marker counter — monotonic in insertion order (.footnote()). */
  footnoteCounter = 0;
  /** Endnote marker counter — monotonic in insertion order (.endnote()). */
  endnoteCounter = 0;
  /** Builder-only table-style presets (seeded with built-ins; .tableStylePreset adds). */
  tableStyles = U();
  /** Per-object provenance of author-supplied style keys: a run → the CharStyle
   *  keys, a paragraph block → the ParaStyle keys the author explicitly set. Lets
   *  table-style baking preserve an explicit value even when it equals the
   *  resolved default (issue #30). Keyed by object identity, which survives the
   *  grid rebuild in bakeTableStyleRows. */
  explicitCharKeys = /* @__PURE__ */ new WeakMap();
  explicitParaKeys = /* @__PURE__ */ new WeakMap();
  constructor(e, t) {
    this.doc = e, this.ids = _(t ?? `bld${Math.random().toString(36).slice(2, 12).padEnd(10, "0")}`);
    const n = e.stylesheet ? v(e.stylesheet, e.stylesheet.defaultStyleId) : { char: {}, para: {} };
    this.charDefault = { ...O, ...n.char }, this.paraDefault = { ...P, ...n.para };
  }
  /** Next footnote marker number (1-based, insertion order). */
  nextFootnoteNumber() {
    return ++this.footnoteCounter;
  }
  /** Next endnote marker number (1-based, insertion order). */
  nextEndnoteNumber() {
    return ++this.endnoteCounter;
  }
  /** Recompute the run/paragraph defaults from the current stylesheet's default
   *  style — called when .defaultStyle() changes which style is the baseline. */
  refreshDefaults() {
    const e = this.doc.stylesheet ? v(this.doc.stylesheet, this.doc.stylesheet.defaultStyleId) : { char: {}, para: {} };
    this.charDefault = { ...O, ...e.char }, this.paraDefault = { ...P, ...e.para };
  }
  /** A registered table-style preset by name, or undefined (+ warning). */
  tableStyle(e) {
    const t = this.tableStyles.get(e);
    return t || this.warn(`table-style-missing:${e}`, `Table style "${e}" is not registered — .table({ style: "${e}" }) used no preset.`), t;
  }
  warn(e, t) {
    this.seenWarnings.has(e) || (this.seenWarnings.add(e), this.warnings.push({ code: e, message: t }));
  }
  run(e, t = {}) {
    const n = { text: e, style: { ...this.charDefault, ...t } }, s = Object.keys(t);
    return s.length > 0 && this.explicitCharKeys.set(n, new Set(s)), n;
  }
  paragraph(e, t = {}) {
    return {
      kind: "paragraph",
      id: this.ids.next(),
      revision: 0,
      runs: e.length > 0 ? e : [this.run("")],
      style: { ...this.paraDefault, ...t }
    };
  }
  image(e, t, n, s, o, a, c, i) {
    const l = { kind: "image", id: this.ids.next(), revision: 0, src: e, widthPx: t, heightPx: n, align: s };
    return o && (l.wrap = o), a && (l.crop = a), i && (l.rotation = i), c && (l.externalSrc = c), l;
  }
  shape(e, t, n, s, o, a, c, i, l, u, d, h) {
    const m = { preset: e };
    if (i && Object.keys(i).length > 0 && (m.adjust = i), d && d.length > 0) {
      const T = d[0]?.type === "moveTo" ? d : [{ type: "moveTo", x: 0, y: 0 }, ...d];
      m.custom = { segments: T };
    }
    const w = { kind: "shape", id: this.ids.next(), revision: 0, geometry: m, widthPx: t, heightPx: n, align: s };
    return o && (w.fill = o), a && (w.stroke = a), c && (w.rotation = c), l && l.length > 0 && (w.text = { blocks: l.map((T) => this.paragraph([this.run(T)])) }), h ? w.anchor = h : u && (w.wrap = u), w;
  }
  /** A grouped-shapes container (OOXML wpg:wgp): a box holding member shapes, each
   *  positioned by its local rect within the group. The child coordinate space is the
   *  group box itself (childOffset 0, childExtent = width×height) so `xPx`/`yPx` are
   *  authored directly in the box's pixels; resizing the group later scales them. */
  shapeGroup(e, t, n, s, o) {
    const a = {
      children: s.map((i) => ({
        xPx: i.xPx,
        yPx: i.yPx,
        // A nested-group child builds a group ShapeBlock (its box is c.widthPx×c.heightPx);
        // otherwise it is a leaf preset/custom shape. Recurses to any depth.
        shape: i.group && i.group.children.length > 0 ? this.shapeGroup(i.widthPx, i.heightPx, "left", i.group.children) : this.shape(i.preset, i.widthPx, i.heightPx, "left", i.fill, i.stroke, i.rotation, i.adjust, i.text)
      })),
      childOffsetXPx: 0,
      childOffsetYPx: 0,
      childExtentXPx: e,
      childExtentYPx: t
    }, c = { kind: "shape", id: this.ids.next(), revision: 0, geometry: { preset: "rect" }, widthPx: e, heightPx: t, align: n, group: a };
    return o && (c.wrap = o), c;
  }
  /** A display (block) equation block from a ready MathEquation AST. An optional
   *  uniform `scale` (drag-to-resize) is clamped to [0.25, 4]; scale 1 is omitted. */
  equation(e, t, n) {
    const s = { kind: "equation", id: this.ids.next(), revision: 0, equation: e };
    return t && (s.align = t), n !== void 0 && Number.isFinite(n) && n !== 1 && (s.scale = Math.min(4, Math.max(0.25, n))), s;
  }
  /** The stylesheet, creating an empty one on demand for style registration. */
  stylesheet() {
    return this.doc.stylesheet || (this.doc.stylesheet = { styles: [], defaultStyleId: "Normal" }), this.doc.stylesheet;
  }
  /** Resolved char+para templates for a named style, or undefined (+ warning). */
  lookupStyle(e) {
    const t = this.doc.stylesheet;
    if (!t || !I(t, e)) {
      this.warn(`style-missing:${e}`, `Named style "${e}" is not in the stylesheet — .withStyle("${e}") was ignored.`);
      return;
    }
    return v(t, e);
  }
}
const M = /* @__PURE__ */ new Set([
  "normal",
  "bold",
  "italic",
  "bold-italic",
  "double-struck",
  "fraktur",
  "bold-fraktur",
  "script",
  "bold-script",
  "sans-serif",
  "bold-sans-serif",
  "sans-serif-italic",
  "sans-serif-bold-italic",
  "monospace"
]), Y = (r) => r.map(B), g = (r) => ({ type: "row", children: Y(r) }), f = (r, e) => r[e] ? B(r[e]) : k(), S = (r) => r.length === 0 ? k() : r.length === 1 ? B(r[0]) : g(r);
function he(r) {
  let e;
  try {
    e = H(r, { keepWhitespace: !0, decodeEntities: !0 }).filter(W);
  } catch {
    return { root: k(), display: !1 };
  }
  const t = X(e);
  return t ? {
    root: g(y(t)),
    display: (p(t, "display") ?? p(t, "mode")) === "block"
  } : { root: g(e), display: !1 };
}
function X(r) {
  for (const e of r) {
    if (b(e.tagName) === "math") return e;
    const t = y(e).find((n) => b(n.tagName) === "math");
    if (t) return t;
  }
}
function B(r) {
  const e = y(r);
  switch (b(r.tagName)) {
    case "math":
    case "mrow":
    case "mstyle":
    case "mpadded":
      return g(e);
    case "semantics":
      return e[0] ? B(e[0]) : k();
    case "mi": {
      const t = p(r, "mathvariant");
      return { type: "ident", text: C(r), ...t && M.has(t) ? { variant: t } : {} };
    }
    case "mn": {
      const t = p(r, "mathvariant");
      return { type: "number", text: C(r), ...t && M.has(t) ? { variant: t } : {} };
    }
    case "mo": {
      const t = p(r, "stretchy"), n = p(r, "form");
      return {
        type: "op",
        text: C(r),
        ...t !== void 0 ? { stretchy: t !== "false" } : {},
        ...n === "prefix" || n === "infix" || n === "postfix" ? { form: n } : {}
      };
    }
    case "mtext":
      return { type: "text", text: C(r) };
    case "mspace": {
      const t = Q(p(r, "width"));
      return { type: "space", ...t !== void 0 ? { widthEm: t } : {} };
    }
    case "mfrac": {
      const t = p(r, "bevelled") === "true", n = p(r, "linethickness") === "0" || p(r, "linethickness") === "0pt";
      return {
        type: "frac",
        num: f(e, 0),
        den: f(e, 1),
        ...t ? { bevelled: !0 } : {},
        ...n ? { thickness: "0" } : {}
      };
    }
    case "msup":
      return { type: "script", base: f(e, 0), sup: f(e, 1) };
    case "msub":
      return { type: "script", base: f(e, 0), sub: f(e, 1) };
    case "msubsup":
      return { type: "script", base: f(e, 0), sub: f(e, 1), sup: f(e, 2) };
    case "msqrt":
      return { type: "radical", radicand: S(e) };
    case "mroot":
      return { type: "radical", radicand: f(e, 0), index: f(e, 1) };
    case "mfenced":
      return {
        type: "fenced",
        open: p(r, "open") ?? "(",
        close: p(r, "close") ?? ")",
        ...p(r, "separators") !== void 0 ? { separators: p(r, "separators") } : {},
        child: S(e)
      };
    case "mover":
      return { type: "limit", base: f(e, 0), over: f(e, 1), ...E(r, { over: !0 }) };
    case "munder":
      return { type: "limit", base: f(e, 0), under: f(e, 1), ...E(r, { under: !0 }) };
    case "munderover":
      return {
        type: "limit",
        base: f(e, 0),
        under: f(e, 1),
        over: f(e, 2),
        ...E(r, { over: !0, under: !0 })
      };
    case "mtable":
      return J(e);
    case "mphantom":
      return { type: "phantom", child: S(e) };
    default:
      return e.length ? g(e) : { type: "unknown" };
  }
}
function E(r, e) {
  return {
    ...e.over && p(r, "accent") === "true" ? { accent: !0 } : {},
    ...e.under && p(r, "accentunder") === "true" ? { accentUnder: !0 } : {}
  };
}
function J(r) {
  const e = [];
  for (const t of r)
    b(t.tagName) === "mtr" && e.push(y(t).filter((n) => b(n.tagName) === "mtd").map((n) => S(y(n))));
  return { type: "matrix", rows: e };
}
function Q(r) {
  if (!r) return;
  const e = /^(-?(?:\d+(?:\.\d+)?|\.\d+))\s*em$/.exec(r.trim());
  if (!e) return;
  const t = Number(e[1]);
  return Number.isFinite(t) ? t : void 0;
}
export {
  fe as B,
  le as D,
  ue as T,
  $ as a,
  ce as b,
  oe as c,
  V as d,
  K as e,
  q as f,
  ne as g,
  de as h,
  ie as m,
  se as n,
  he as p,
  G as r,
  ae as u
};
