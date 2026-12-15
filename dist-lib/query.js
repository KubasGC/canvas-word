import { t as C, B, f as Q, D as X, a as Z, c as M, n as tt, d as dt, e as z, h as ft, i as ut, j as H, r as et } from "./paintStyle-BQ5I26jn.js";
import { resolveSections as nt } from "./engine-Bc1NToOb.js";
import { c as ht } from "./lists-BVCy5dMa.js";
import { r as pt } from "./stylesheet-DbPFofiY.js";
import { g as ge, i as ke, p as we } from "./pages-CqFPN6wk.js";
function O(o, t, e, n, s = []) {
  for (const r of o)
    if (n(r, t), e.cells && r.kind === "table")
      for (let i = 0; i < r.rows.length; i++) {
        const a = r.rows[i].cells;
        for (let f = 0; f < a.length; f++) {
          const l = { tableId: r.id, row: i, col: f }, c = [...s, l], d = { ...t, cell: l };
          c.length >= 2 && (d.cellPath = c), O(a[f].blocks, d, e, n, c);
        }
      }
}
function k(o, t, e = {}) {
  const n = { bands: !0, notes: !0, cells: !0, ...e };
  if (O(o.blocks, { container: "body" }, n, t), n.bands) {
    for (const s of B) {
      const r = o.section[s];
      r && O(r, { container: s }, n, t);
    }
    for (const s of o.blocks)
      if (!(s.kind !== "paragraph" || !s.style.sectionBreak))
        for (const r of B) {
          const i = s.style.sectionBreak.props[r];
          i && O(i, { container: r }, n, t);
        }
  }
  if (n.notes) {
    for (const [s, r] of Object.entries(o.footnotes ?? {}))
      O(r, { container: "body", note: { kind: "footnote", id: s } }, n, t);
    for (const [s, r] of Object.entries(o.endnotes ?? {}))
      O(r, { container: "body", note: { kind: "endnote", id: s } }, n, t);
  }
}
function ot(o) {
  return o.blocks.map(V).filter((t) => t.length > 0).join(`
`);
}
function Lt(o, t, e) {
  k(o, (n, s) => {
    n.kind === "paragraph" && n.runs.forEach((r, i) => {
      t(r, { ...s, block: n, runIndex: i, sdtChain: Q(n, r.style) });
    });
  }, e);
}
function V(o) {
  switch (o.kind) {
    case "paragraph":
      return C(o.runs);
    case "table":
      return o.rows.map((t) => t.cells.map(ot).join("	")).join(`
`);
    default:
      return "";
  }
}
function Ut(o, t) {
  const e = [];
  return k(o, (n) => {
    n.kind === "paragraph" && e.push(n);
  }, t), e;
}
function Vt(o, t) {
  const e = [];
  return k(o, (n) => {
    n.kind === "table" && e.push(n);
  }, t), e;
}
function Kt(o, t) {
  const e = [];
  return k(o, (n) => {
    n.kind === "image" && e.push(n);
  }, t), e;
}
function yt(o, t, e) {
  const n = typeof t == "string" ? (r) => r.includes(t) : (r) => (t.lastIndex = 0, t.test(r)), s = [];
  return k(o, (r, i) => {
    if (r.kind !== "paragraph") return;
    const a = C(r.runs);
    n(a) && s.push({ paragraph: r, text: a, context: i });
  }, e), s;
}
function j(o, t, e) {
  let n;
  return k(o, (s) => {
    n === void 0 && s.id === t && (n = s);
  }, e), n;
}
function L(o, t, e) {
  const n = j(o, t, e);
  return n?.kind === "paragraph" ? n : void 0;
}
function G(o, t, e) {
  const n = j(o, t, e);
  return n?.kind === "table" ? n : void 0;
}
function Yt(o, t, e) {
  const n = j(o, t, e);
  return n?.kind === "image" ? n : void 0;
}
function qt(o) {
  return nt(o);
}
function _(o, t) {
  return o.sdts?.[t];
}
function st(o) {
  return Object.entries(o.sdts ?? {}).map(([t, e]) => ({ id: t, props: e }));
}
function Wt(o, t) {
  return st(o).filter((e) => e.props.tag === t);
}
function zt(o, t) {
  return st(o).filter((e) => e.props.alias === t);
}
function mt(o) {
  const t = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), s = (r) => {
    if (!(!r || r.length < 2))
      for (let i = 1; i < r.length; i++) {
        const a = r[i - 1], f = r[i];
        t.has(f) || t.set(f, a);
        const l = `${a}\0${f}`;
        if (n.has(l)) continue;
        n.add(l);
        const c = e.get(a) ?? [];
        c.push(f), e.set(a, c);
      }
  };
  return k(o, (r) => {
    if (s(r.sdtPath), r.kind === "paragraph")
      for (const i of r.runs) s(Q(r, i.style));
  }), { parentOf: t, childrenOf: e };
}
function N(o) {
  const t = o.sdts ?? {}, e = (a) => Object.prototype.hasOwnProperty.call(t, a), { parentOf: n, childrenOf: s } = mt(o), r = (a) => {
    const f = [a], l = /* @__PURE__ */ new Set([a]);
    for (let c = n.get(a); c !== void 0 && e(c) && !l.has(c); c = n.get(c))
      f.unshift(c), l.add(c);
    return f;
  }, i = /* @__PURE__ */ new Map();
  for (const [a, f] of Object.entries(t)) {
    const l = n.get(a), c = l !== void 0 && e(l) ? l : void 0, d = (s.get(a) ?? []).filter(e), u = r(a);
    i.set(a, {
      id: a,
      props: f,
      ...c !== void 0 ? { parentId: c } : {},
      childIds: d,
      path: u,
      depth: u.length - 1
    });
  }
  return i;
}
function gt(o) {
  return [...N(o).values()];
}
function Gt(o) {
  return gt(o).filter((t) => t.parentId === void 0);
}
function Jt(o, t) {
  const e = N(o), n = e.get(t);
  return n ? n.childIds.map((s) => e.get(s)).filter((s) => s !== void 0) : [];
}
function Qt(o, t) {
  const e = N(o), n = e.get(t);
  return n ? n.path.slice(0, -1).map((s) => e.get(s)).filter((s) => s !== void 0) : [];
}
function Xt(o, t) {
  const e = N(o), n = [], s = (r) => {
    for (const i of e.get(r)?.childIds ?? []) {
      const a = e.get(i);
      a && (n.push(a), s(i));
    }
  };
  return e.has(t) && s(t), n;
}
function kt(o, t, e) {
  const n = [];
  return k(o, (s) => {
    s.sdtPath?.includes(t) && n.push(s);
  }, e), n;
}
function wt(o, t, e) {
  const n = [];
  return k(o, (s) => {
    if (s.sdtPath?.includes(t)) {
      const r = V(s);
      r.length > 0 && n.push(r);
      return;
    }
    if (s.kind === "paragraph") {
      const r = s.runs.filter((i) => i.style.sdtPath?.includes(t));
      r.length > 0 && n.push(C(r));
    }
  }, e), n.join(`
`);
}
function Zt(o, t) {
  const e = o.sdts?.[t];
  if (!e) return;
  const n = { type: e.type, text: wt(o, t) };
  if (e.type === "checkbox" && (n.checked = e.checked ?? !1), e.type === "dropDown" || e.type === "comboBox") {
    const s = e.listItems?.find((r) => r.display === n.text);
    s ? n.selected = s.value : e.type === "comboBox" && (n.selected = n.text);
  }
  return n;
}
function te(o, t) {
  return o.fields?.[t];
}
function St(o) {
  return Object.values(o.fields ?? {});
}
function ee(o, t) {
  const e = t.toUpperCase();
  return St(o).filter((n) => n.name.toUpperCase() === e);
}
function ne(o, t, e) {
  const n = [];
  return k(o, (s) => {
    s.fieldId === t && n.push(s);
  }, e), n;
}
function oe(o, t) {
  return o.bookmarks?.[t];
}
function se(o) {
  return Object.entries(o.bookmarks ?? {}).map(([t, e]) => ({ name: t, range: e }));
}
function re(o) {
  return Object.entries(o.footnotes ?? {}).map(([t, e]) => ({ id: t, paragraphs: e }));
}
function ie(o) {
  return Object.entries(o.endnotes ?? {}).map(([t, e]) => ({ id: t, paragraphs: e }));
}
function ae(o, t) {
  const e = o.lists?.[t], n = [], s = [];
  return k(o, (r, i) => {
    if (r.kind !== "paragraph") return;
    const a = r.style.list;
    if (!a || a.listId !== t) return;
    const f = e?.levels[Math.min(a.level, e.levels.length - 1)];
    n[a.level] = (n[a.level] ?? (f?.start ?? 1) - 1) + 1, n.length = a.level + 1;
    const l = e ? ht(e, a.level, n) : "";
    s.push({ paragraph: r, level: a.level, marker: l, context: i });
  }, { bands: !1, notes: !1 }), s;
}
function ce(o) {
  return o.stylesheet?.styles ?? [];
}
function le(o, t) {
  return o.stylesheet?.styles.find((e) => e.id === t);
}
function de(o, t, e) {
  let n;
  return k(o, (s, r) => {
    n === void 0 && s.id === t && (n = r);
  }, e), n;
}
function J(o) {
  return o.kind === "paragraph" ? C(o.runs) : V(o);
}
function fe(o, t) {
  const { anchor: e, focus: n } = t;
  if (e.blockId === n.blockId) {
    const u = j(o, e.blockId);
    if (!u) return "";
    const p = Math.min(e.offset, n.offset), P = Math.max(e.offset, n.offset);
    return J(u).slice(p, P);
  }
  const s = new Map(o.blocks.map((u, p) => [u.id, p])), r = s.get(e.blockId), i = s.get(n.blockId);
  if (r === void 0 || i === void 0) return "";
  const [a, f, l, c] = r <= i ? [e, n, r, i] : [n, e, i, r], d = [];
  for (let u = l; u <= c; u++) {
    const p = J(o.blocks[u]);
    u === l ? d.push(p.slice(a.offset)) : u === c ? d.push(p.slice(0, f.offset)) : d.push(p);
  }
  return d.join(`
`);
}
function ue(o, t, e) {
  let n;
  return k(o, (s) => {
    if (n !== void 0 || s.kind !== "paragraph") return;
    const r = C(s.runs).indexOf(t);
    r >= 0 && (n = { blockId: s.id, offset: r });
  }, e), n;
}
function K(o, t) {
  if (!t.has(o)) return o;
  let e = 2;
  for (; t.has(`${o}__${e}`); ) e++;
  return `${o}__${e}`;
}
const y = (o, t) => o.get(t) ?? t;
function $(o, t) {
  for (const e of o)
    if (t.set(e.id, M()), e.kind === "table")
      for (const n of e.rows) for (const s of n.cells) $(s.blocks, t);
    else if (e.kind === "paragraph" && e.style.sectionBreak)
      for (const n of B) {
        const s = e.style.sectionBreak.props[n];
        s && $(s, t);
      }
}
function bt(o, t) {
  const e = { ...o };
  return e.sdtPath && (e.sdtPath = tt(e.sdtPath.map((n) => y(t.sdts, n)))), e.fieldId && (e.fieldId = y(t.fields, e.fieldId)), e.footnoteRef && (e.footnoteRef = y(t.footnotes, e.footnoteRef)), e.endnoteRef && (e.endnoteRef = y(t.endnotes, e.endnoteRef)), e.charStyleId && (e.charStyleId = y(t.styles, e.charStyleId)), e;
}
function U(o, t) {
  return { text: o.text, style: bt(o.style, t) };
}
function Pt(o, t) {
  const e = { ...o };
  return e.namedStyle && (e.namedStyle = y(t.styles, e.namedStyle)), e.list && (e.list = { ...e.list, listId: y(t.lists, e.list.listId) }), e.tocEntry && (e.tocEntry = { ...e.tocEntry, targetId: y(t.blocks, e.tocEntry.targetId) }), e.sectionBreak && (e.sectionBreak = { type: e.sectionBreak.type, props: It(e.sectionBreak.props, t) }), e;
}
function It(o, t) {
  const e = { ...o };
  for (const n of B) {
    const s = e[n];
    s && (e[n] = s.map((r) => x(r, t)));
  }
  return e;
}
function E(o, t) {
  return o ? tt(o.map((e) => y(t, e))) : void 0;
}
function vt(o, t) {
  return { ...o, id: M(), blocks: o.blocks.map((e) => x(e, t)) };
}
function Bt(o, t) {
  return { ...o, cells: o.cells.map((e) => vt(e, t)) };
}
function x(o, t) {
  const e = y(t.blocks, o.id);
  switch (o.kind) {
    case "paragraph": {
      const n = { ...o, id: e, runs: o.runs.map((s) => U(s, t)), style: Pt(o.style, t) };
      return n.fieldId && (n.fieldId = y(t.fields, n.fieldId)), n.sdtPath = E(o.sdtPath, t.sdts), n;
    }
    case "image": {
      const n = { ...o, id: e };
      return n.fieldId && (n.fieldId = y(t.fields, n.fieldId)), n.sdtPath = E(o.sdtPath, t.sdts), n;
    }
    case "table": {
      const n = { ...o, id: e, rows: o.rows.map((s) => Bt(s, t)) };
      return n.styleId && (n.styleId = y(t.tableStyles, n.styleId)), n.fieldId && (n.fieldId = y(t.fields, n.fieldId)), n.sdtPath = E(o.sdtPath, t.sdts), n;
    }
    case "equation": {
      const n = { ...o, id: e };
      return n.fieldId && (n.fieldId = y(t.fields, n.fieldId)), n.sdtPath = E(o.sdtPath, t.sdts), n;
    }
    case "custom": {
      const n = { ...o, id: e, data: o.data === void 0 ? void 0 : structuredClone(o.data) };
      return n.fieldId && (n.fieldId = y(t.fields, n.fieldId)), n.sdtPath = E(o.sdtPath, t.sdts), n;
    }
    case "shape": {
      const n = { ...o, id: e };
      return n.fieldId && (n.fieldId = y(t.fields, n.fieldId)), n.sdtPath = E(o.sdtPath, t.sdts), n;
    }
  }
}
function _t(o, t, e) {
  const n = { ...o, id: t };
  return n.spec?.type === "IF" && (n.spec = {
    ...n.spec,
    trueRuns: n.spec.trueRuns.map((s) => U(s, e)),
    falseRuns: n.spec.falseRuns.map((s) => U(s, e))
  }), n;
}
function Et(o, t) {
  const e = { ...o };
  for (const n of B) {
    const s = e[n];
    s && (e[n] = s.map((r) => x(r, t)));
  }
  return e;
}
function Ot(o) {
  const t = {
    pageWidthPx: o.pageWidthPx,
    pageHeightPx: o.pageHeightPx,
    marginPx: o.marginPx,
    columns: o.columns ?? null
  };
  o.pageNumberStart !== void 0 && (t.pageNumberStart = o.pageNumberStart), o.pageColorHex !== void 0 && (t.pageColorHex = o.pageColorHex), o.pageBorders !== void 0 && (t.pageBorders = o.pageBorders), o.headerDistancePx !== void 0 && (t.headerDistancePx = o.headerDistancePx), o.footerDistancePx !== void 0 && (t.footerDistancePx = o.footerDistancePx), o.lineNumbering !== void 0 && (t.lineNumbering = o.lineNumbering);
  for (const e of B) t[e] = o[e] ?? [];
  return t;
}
function $t(o, t) {
  return {
    kind: "paragraph",
    id: M(),
    revision: 0,
    runs: [{ text: "", style: { ...Z } }],
    style: { ...X, sectionBreak: { type: t, props: Ot(o) } }
  };
}
function rt(o, t, e, n, s, r) {
  const i = o.map((c) => ({ ...c })), a = new Set(i.map((c) => c.id)), f = new Map(i.map((c) => [c.name, c.id])), l = [];
  for (const c of t) {
    if (e === "useDestination") {
      const u = f.get(c.name);
      if (u !== void 0) {
        n.set(c.id, u);
        continue;
      }
    }
    let d = c.id;
    a.has(d) && (d = K(c.id, a), s.push({ code: r, detail: `${c.id} → ${d}` })), a.add(d), n.set(c.id, d), l.push({ ...c, id: d });
  }
  for (const c of l) c.basedOn !== void 0 && (c.basedOn = y(n, c.basedOn));
  return i.push(...l), i;
}
function Mt(o, t, e, n, s) {
  return t ? { styles: rt(o?.styles ?? [], t.styles, e, n, s, "style-id-renamed"), defaultStyleId: o?.defaultStyleId ?? t.defaultStyleId } : o;
}
function xt(o, t, e, n, s) {
  const r = rt(Object.values(o ?? {}), Object.values(t ?? {}), e, n, s, "table-style-id-renamed"), i = {};
  for (const a of r) i[a.id] = a;
  return i;
}
function R(o, t, e) {
  const n = { ...o ?? {} }, s = new Set(Object.keys(n));
  for (const r of Object.keys(t ?? {})) {
    let i = r;
    s.has(i) && (i = K(r, s)), s.add(i), e.set(r, i);
  }
  return n;
}
function it() {
  return { blocks: {}, styles: {}, lists: {}, tableStyles: {}, sdts: {}, fields: {}, footnotes: {}, endnotes: {}, bookmarks: {} };
}
function at(o, t, e = {}) {
  const n = e.styles ?? "useDestination", s = e.renameBookmarksOnCollision ?? !0, r = [], i = /* @__PURE__ */ new Map();
  $(t.blocks, i);
  for (const h of B) {
    const g = t.section[h];
    g && $(g, i);
  }
  for (const h of Object.values(t.footnotes ?? {})) $(h, i);
  for (const h of Object.values(t.endnotes ?? {})) $(h, i);
  const a = /* @__PURE__ */ new Map(), f = Mt(o.stylesheet, t.stylesheet, n, a, r), l = /* @__PURE__ */ new Map(), c = R(o.lists, t.lists, l);
  for (const [h, g] of l) c[g] = { ...t.lists[h], id: g };
  const d = /* @__PURE__ */ new Map(), u = xt(o.tableStyles, t.tableStyles, n, d, r), p = /* @__PURE__ */ new Map(), P = R(o.sdts, t.sdts, p);
  for (const [h, g] of p) P[g] = { ...t.sdts[h] };
  const I = /* @__PURE__ */ new Map();
  R(o.fields, t.fields, I);
  const v = /* @__PURE__ */ new Map(), m = { ...o.footnotes ?? {} };
  R(o.footnotes, t.footnotes, v);
  const w = /* @__PURE__ */ new Map(), D = { ...o.endnotes ?? {} };
  R(o.endnotes, t.endnotes, w);
  const T = {
    blocks: i,
    styles: a,
    lists: l,
    tableStyles: d,
    sdts: p,
    fields: I,
    footnotes: v,
    endnotes: w
  }, Y = { ...o.fields ?? {} };
  for (const [h, g] of I) Y[g] = _t(t.fields[h], g, T);
  for (const [h, g] of v) m[g] = t.footnotes[h].map((S) => x(S, T));
  for (const [h, g] of w) D[g] = t.endnotes[h].map((S) => x(S, T));
  const q = (h) => ({ blockId: y(i, h.blockId), offset: h.offset }), W = /* @__PURE__ */ new Map(), A = { ...o.bookmarks ?? {} }, F = new Set(Object.keys(A));
  for (const [h, g] of Object.entries(t.bookmarks ?? {})) {
    let S = h;
    if (F.has(S)) {
      if (!s) {
        r.push({ code: "bookmark-dropped", detail: h });
        continue;
      }
      S = K(h, F), r.push({ code: "bookmark-renamed", detail: `${h} → ${S}` });
    }
    F.add(S), W.set(h, S), A[S] = { start: q(g.start), end: q(g.end) };
  }
  const b = (h) => Object.fromEntries(h);
  return {
    stylesheet: f,
    lists: c,
    tableStyles: u,
    sdts: P,
    fields: Y,
    footnotes: m,
    endnotes: D,
    bookmarks: A,
    sourceBlocks: t.blocks.map((h) => x(h, T)),
    sourceSection: Et(t.section, T),
    idMap: {
      blocks: b(i),
      styles: b(a),
      lists: b(l),
      tableStyles: b(d),
      sdts: b(p),
      fields: b(I),
      footnotes: b(v),
      endnotes: b(w),
      bookmarks: b(W)
    },
    warnings: r
  };
}
function ct(o, t, e, n) {
  const s = { section: e, blocks: n };
  return t.stylesheet && (s.stylesheet = t.stylesheet), Object.keys(t.lists).length && (s.lists = t.lists), Object.keys(t.tableStyles).length && (s.tableStyles = t.tableStyles), Object.keys(t.footnotes).length && (s.footnotes = t.footnotes), Object.keys(t.endnotes).length && (s.endnotes = t.endnotes), Object.keys(t.sdts).length && (s.sdts = t.sdts), Object.keys(t.bookmarks).length && (s.bookmarks = t.bookmarks), Object.keys(t.fields).length && (s.fields = t.fields), o.tocInstruction !== void 0 && (s.tocInstruction = o.tocInstruction), o.tocAnchorBlockId !== void 0 && (s.tocAnchorBlockId = o.tocAnchorBlockId), o.defaultTabStopPx !== void 0 && (s.defaultTabStopPx = o.defaultTabStopPx), o.compatSettings && (s.compatSettings = o.compatSettings), s;
}
function lt(o, t, e = {}) {
  const n = e.sectionBreak ?? "nextPage";
  if (t.blocks.length === 0)
    return { doc: { ...o }, idMap: it(), warnings: [{ code: "empty-source" }] };
  const s = at(o, t, e);
  let r, i;
  return o.blocks.length === 0 ? (r = s.sourceBlocks, i = s.sourceSection) : n === "continuous" || n === "none" ? (r = [...o.blocks, ...s.sourceBlocks], i = o.section, s.warnings.push({ code: "source-section-dropped", detail: n })) : (r = [...o.blocks, $t(o.section, n), ...s.sourceBlocks], i = s.sourceSection), { doc: ct(o, s, i, r), idMap: s.idMap, warnings: s.warnings };
}
function he(o, t = {}) {
  if (o.length === 0) throw new Error("mergeAll requires at least one document");
  let e = o[0], n = it();
  const s = [];
  for (let r = 1; r < o.length; r++) {
    const i = lt(e, o[r], t);
    e = i.doc, n = i.idMap, s.push(...i.warnings);
  }
  return { doc: e, idMap: n, warnings: s };
}
const Tt = ["sectionBreak", "pageBreakBefore", "columnBreakBefore", "tocEntry"];
class pe {
  _doc;
  undoStack = [];
  redoStack = [];
  constructor(t) {
    this._doc = t;
  }
  /** The current document. Every edit swaps this for a new immutable value
   *  (structural sharing), so a captured reference is a stable snapshot. */
  get doc() {
    return this._doc;
  }
  get canUndo() {
    return this.undoStack.length > 0;
  }
  get canRedo() {
    return this.redoStack.length > 0;
  }
  // --- editing ----------------------------------------------------------------
  /** Replace all runs of a paragraph with a single run of `text`. `style`
   *  defaults to the paragraph's current first-run style. */
  setParagraphText(t, e, n) {
    const s = this.mustParagraph(t), r = [];
    if (e.length > 0) {
      const i = n ?? s.runs[0]?.style;
      if (!i) throw new Error(`setParagraphText: paragraph ${t} is empty; pass a style`);
      r.push({ text: e, style: i });
    }
    return this.commit([{ type: "setRuns", blockId: t, runs: r }]);
  }
  /** Insert `text` at a UTF-16 offset within a paragraph. */
  insertText(t, e, n, s) {
    return this.commit([{ type: "insertText", at: { blockId: t, offset: e }, text: n, ...s ? { style: s } : {} }]);
  }
  /** Delete the UTF-16 range [start, end) within a paragraph. */
  deleteText(t, e, n) {
    return this.commit([{ type: "deleteRange", blockId: t, start: e, end: n }]);
  }
  /** Replace the UTF-16 range [start, end) within a paragraph with `text`
   *  (delete + insert as one undoable step). */
  replaceText(t, e, n, s, r) {
    const i = [{ type: "deleteRange", blockId: t, start: e, end: n }];
    return s.length > 0 && i.push({ type: "insertText", at: { blockId: t, offset: e }, text: s, ...r ? { style: r } : {} }), this.commit(i);
  }
  /** Patch a paragraph's style (alignment, indents, spacing, list, borders…). */
  setParagraphStyle(t, e) {
    return this.commit([{ type: "setParaStyle", blockId: t, patch: e }]);
  }
  /** Remove a top-level block (paragraph, table, image…) by id. */
  removeBlock(t) {
    return this.commit([{ type: "removeBlock", blockId: t }]);
  }
  /** Insert a new paragraph before/after a top-level reference block. Returns the
   *  new paragraph's id via `lastInsertedId`. */
  insertParagraph(t, e, n = {}) {
    const s = dt(this._doc, t);
    if (!s) throw new Error(`insertParagraph: ${t} is not a top-level block`);
    const r = j(this._doc, t), i = r?.kind === "paragraph" ? r : void 0, a = n.style ?? (i ? Rt(i.style) : void 0);
    if (!a) throw new Error(`insertParagraph: reference ${t} is not a paragraph; pass options.style`);
    const f = n.runStyle ?? i?.runs[0]?.style;
    if (e.length > 0 && !f) throw new Error("insertParagraph: no run style available; pass options.runStyle");
    const l = M(), c = {
      kind: "paragraph",
      id: l,
      revision: 0,
      runs: e.length > 0 ? [{ text: e, style: f }] : [],
      style: a
    }, d = n.position === "before" ? s.index : s.index + 1;
    return this._lastInsertedId = l, this.commit([{ type: "insertBlock", index: d, block: c, where: s.where }]);
  }
  _lastInsertedId = null;
  /** The id minted by the most recent `insertParagraph`, or null. */
  get lastInsertedId() {
    return this._lastInsertedId;
  }
  // --- content controls (SDTs) — the primary templating surface ---------------
  /** Merge a patch onto a content control's properties (alias, tag, checked,
   *  listItems, date format, locks…). The control must already exist. The control
   *  `type` is the discriminant for how it round-trips and paints, so it is NOT
   *  patchable here — it is always preserved (excluded from the patch shape and
   *  re-forced on the merge, even against an untyped runtime caller). */
  setSdtProps(t, e) {
    const n = _(this._doc, t);
    if (!n) throw new Error(`setSdtProps: content control ${t} not found`);
    const s = { ...n, ...e, type: n.type };
    return this.commit([{ type: "setSdtProps", id: t, props: s }]);
  }
  /** Set a checkbox content control's state (☒/☐). Throws if `id` is not a
   *  checkbox control. */
  setCheckbox(t, e) {
    const n = _(this._doc, t);
    if (!n) throw new Error(`setCheckbox: content control ${t} not found`);
    if (n.type !== "checkbox")
      throw new Error(`setCheckbox: ${t} is a "${n.type}" control, not a checkbox`);
    return this.setSdtProps(t, { checked: e });
  }
  /** Replace the text of a content control that occupies a SINGLE paragraph —
   *  either an inline control (runs tagged with `id`) or a block-level control
   *  wrapping one paragraph. The killer templating primitive: "fill this field".
   *  Preserves the control's ancestry (so nesting survives) and clears any
   *  placeholder flag. Throws for controls spanning multiple blocks (edit those by
   *  block id) or not found. */
  setSdtText(t, e) {
    const n = _(this._doc, t);
    if (!n) throw new Error(`setSdtText: content control ${t} not found`);
    const s = kt(this._doc, t);
    if (s.length > 0) {
      if (s.length > 1 || s[0].kind !== "paragraph")
        throw new Error(`setSdtText: ${t} spans ${s.length} block(s); edit multi-block controls by block id`);
      const u = s[0], p = u.runs[0]?.style;
      if (e.length > 0 && !p)
        throw new Error(`setSdtText: block control ${t} is empty; cannot infer a run style`);
      const P = e.length > 0 ? [{ text: e, style: p }] : [];
      return this.commit(this.withPlaceholderCleared(t, n, [{ type: "setRuns", blockId: u.id, runs: P }]));
    }
    const r = this.locateInlineSdt(t);
    if (!r) throw new Error(`setSdtText: content control ${t} has no editable text region`);
    const { para: i, from: a, to: f, baseStyle: l } = r, c = { ...l, sdtPath: z(l.sdtPath, t) ?? [t] }, d = [
      ...i.runs.slice(0, a),
      ...e.length > 0 ? [{ text: e, style: c }] : [],
      ...i.runs.slice(f)
    ];
    return this.commit(this.withPlaceholderCleared(t, n, [{ type: "setRuns", blockId: i.id, runs: d }]));
  }
  /** Select a value on a dropDown/comboBox content control — the "choose an
   *  option" primitive. `value` matches a listItem by its VALUE first, then by its
   *  display; the control's text becomes that item's display. A comboBox accepts
   *  free text (no match ⇒ `value` is used verbatim); a dropDown requires a listed
   *  option (throws otherwise). For other control kinds use `setSdtText`/`setCheckbox`. */
  setSdtValue(t, e) {
    const n = _(this._doc, t);
    if (!n) throw new Error(`setSdtValue: content control ${t} not found`);
    if (n.type !== "dropDown" && n.type !== "comboBox")
      throw new Error(`setSdtValue: ${t} is a "${n.type}" control; use setSdtText or setCheckbox`);
    const s = n.listItems ?? [], r = s.find((i) => i.value === e) ?? s.find((i) => i.display === e);
    if (!r && n.type === "dropDown")
      throw new Error(`setSdtValue: "${e}" is not an option of dropdown ${t}`);
    return this.setSdtText(t, r ? r.display : e);
  }
  /** Remove a content control, UNWRAPPING it: strip its id from every member run
   *  (inline) and body block (block-level) path — so NESTED controls survive — and
   *  delete its properties, keeping the "every path id has a props entry" invariant.
   *  With `deleteContents: true` the wrapped content is deleted too. Inline controls
   *  are handled in any story (body, cells, bands, notes); block-level controls are
   *  handled at the TOP LEVEL of the body — a block-level control nested in a table
   *  cell, band, or note throws (remove it by block id). */
  removeSdt(t, e = {}) {
    if (!_(this._doc, t)) throw new Error(`removeSdt: content control ${t} not found`);
    const s = e.deleteContents ?? !1, r = new Map(this._doc.blocks.map((c, d) => [c.id, d])), i = [], a = [];
    let f;
    if (k(this._doc, (c, d) => {
      c.sdtPath?.includes(t) ? d.container === "body" && !d.cell && !d.note && r.has(c.id) ? a.push(c) : f ??= d.note ? "a note body" : d.cell ? "a table cell" : `the ${d.container} band` : c.kind === "paragraph" && c.runs.some((u) => u.style.sdtPath?.includes(t)) && i.push(c.id);
    }), f)
      throw new Error(`removeSdt: ${t} has a block-level member in ${f}; not supported — remove it by block id`);
    const l = [];
    for (const c of i) {
      const d = L(this._doc, c), u = s ? d.runs.filter((p) => !p.style.sdtPath?.includes(t)) : d.runs.map((p) => p.style.sdtPath?.includes(t) ? Ct(p, t) : p);
      l.push({ type: "setRuns", blockId: c, runs: u });
    }
    for (const c of a.slice().sort((d, u) => r.get(u.id) - r.get(d.id))) {
      const d = r.get(c.id);
      l.push({ type: "removeBlock", blockId: c.id }), s || l.push({ type: "insertBlock", index: d, block: jt(c, t), where: "body" });
    }
    return l.push({ type: "setSdtProps", id: t, props: null }), this.commit(l);
  }
  // --- ergonomic bulk / structural edits --------------------------------------
  /** Find/replace across every paragraph in the document as ONE undoable step.
   *  A string replaces ALL occurrences; a RegExp is applied per run (pass the `g`
   *  flag to replace all). Replacement happens WITHIN each run — matches that span
   *  a style boundary are not replaced (a deliberate limit so run styling is always
   *  preserved). Returns `this`. */
  replaceAllText(t, e) {
    const n = [];
    return k(this._doc, (s) => {
      if (s.kind !== "paragraph") return;
      let r = !1;
      const i = s.runs.map((a) => {
        const f = typeof t == "string" ? a.text.split(t).join(e) : a.text.replace(t, e);
        return f !== a.text && (r = !0), f === a.text ? a : { ...a, text: f };
      });
      r && n.push({ type: "setRuns", blockId: s.id, runs: i });
    }), this.commit(n);
  }
  /** Apply a named paragraph style by its human NAME (e.g. "Heading 1"), resolving
   *  it to a styleId via the stylesheet and BAKING the resolved paragraph + run
   *  formatting onto the block (the model is concrete), plus setting the `namedStyle`
   *  reference. Throws if the document has no stylesheet or no style with that name. */
  setStyleByName(t, e) {
    const n = this._doc.stylesheet, s = n?.styles.find((f) => f.name === e);
    if (!n || !s) throw new Error(`setStyleByName: no style named "${e}"`);
    const r = this.mustParagraph(t), i = pt(n, s.id), a = [{ type: "setParaStyle", blockId: t, patch: { ...i.para, namedStyle: s.id } }];
    if (Object.keys(i.char).length > 0 && r.runs.length > 0) {
      const f = r.runs.reduce((l, c) => l + c.text.length, 0);
      a.push({ type: "setRuns", blockId: t, runs: ft(r.runs, 0, f, i.char) });
    }
    return this.commit(a);
  }
  /** Move a top-level BODY block to a new index among the body blocks (remove +
   *  insert as one undoable step). `toIndex` is the destination among the OTHER
   *  blocks (after removal), clamped to range. Throws if the block is not a
   *  top-level body block. */
  moveBlock(t, e) {
    const n = this._doc.blocks.findIndex((i) => i.id === t);
    if (n === -1) throw new Error(`moveBlock: ${t} is not a top-level body block`);
    const s = this._doc.blocks[n], r = Math.max(0, Math.min(e, this._doc.blocks.length - 1));
    return r === n ? this : this.commit([
      { type: "removeBlock", blockId: t },
      { type: "insertBlock", index: r, block: s, where: "body" }
    ]);
  }
  /** Insert a row into a table at `rowIndex` (clamped). `cellTexts` fills the new
   *  cells left-to-right (missing/extra entries pad/trim to the table's column
   *  count); omit for an empty row. New cells inherit a run style from an existing
   *  table paragraph (or the document default). */
  insertTableRowAt(t, e, n = []) {
    const s = G(this._doc, t);
    if (!s) throw new Error(`insertTableRowAt: table ${t} not found`);
    const r = s.rows.length > 0 ? ut(s) : Math.max(1, n.length), i = Dt(s.rows) ?? Z, a = Array.from({ length: r }, (l, c) => {
      const d = n[c] ?? "", u = {
        kind: "paragraph",
        id: M(),
        revision: 0,
        runs: d.length > 0 ? [{ text: d, style: i }] : [],
        style: { ...X }
      };
      return { id: M(), blocks: [u] };
    }), f = Math.max(0, Math.min(e, s.rows.length));
    return this.commit([{ type: "insertTableRow", tableId: t, rowIndex: f, row: { cells: a } }]);
  }
  /** Delete the column whose header (first-row cell text) equals `headerText`.
   *  Throws if the table or a matching header is not found. */
  deleteColumnByHeader(t, e) {
    const n = G(this._doc, t);
    if (!n) throw new Error(`deleteColumnByHeader: table ${t} not found`);
    const s = n.rows[0], r = s ? s.cells.findIndex((i) => ot(i) === e) : -1;
    if (r === -1) throw new Error(`deleteColumnByHeader: no column headed "${e}" in table ${t}`);
    return this.commit([{ type: "removeTableColumn", tableId: t, colIndex: r }]);
  }
  /** Find the single paragraph holding the contiguous run span tagged with the
   *  inline control `id`, plus that span `[from, to)` and its base run style. */
  locateInlineSdt(t) {
    let e;
    return k(this._doc, (n) => {
      if (e || n.kind !== "paragraph") return;
      let s = -1, r = -1;
      n.runs.forEach((i, a) => {
        i.style.sdtPath?.includes(t) && (s === -1 && (s = a), r = a + 1);
      }), s !== -1 && (e = { para: n, from: s, to: r, baseStyle: n.runs[s].style });
    }), e;
  }
  /** Append a `setSdtProps` op clearing a placeholder flag, when set — so filling
   *  a control drops its gray placeholder styling, like the interactive editor. */
  withPlaceholderCleared(t, e, n) {
    return e.placeholder ? [...n, { type: "setSdtProps", id: t, props: { ...e, placeholder: !1 } }] : n;
  }
  // --- undo / redo ------------------------------------------------------------
  /** Undo the most recent edit. Returns false when there's nothing to undo. */
  undo() {
    const t = this.undoStack.pop();
    if (!t) return !1;
    let e = this._doc;
    for (const n of t.inverse) e = H(e, n).doc;
    return this._doc = e, this.redoStack.push(t), !0;
  }
  /** Redo the most recently undone edit. Returns false when there's nothing to redo. */
  redo() {
    const t = this.redoStack.pop();
    if (!t) return !1;
    let e = this._doc;
    for (const n of t.forward) e = H(e, n).doc;
    return this._doc = e, this.undoStack.push(t), !0;
  }
  /** Append another document's content after this one — the headless equivalent of
   *  Word's "insert file at end". Reconciles every id space (see mergeDocuments) and
   *  lands as ONE undoable step. Returns the merge's id map + warnings; the merged
   *  document becomes `this.doc`. */
  append(t, e = {}) {
    const n = lt(this._doc, t, e);
    return this.commit([{ type: "setDocument", doc: n.doc }]), n;
  }
  /** Replace a block-level content control's entire content with another document —
   *  the templating primitive: find control `sdtId`, drop what's inside it, and splice
   *  in `sourceDoc`'s blocks, reconciling every id space (styles, lists, table styles,
   *  content controls, fields, notes, bookmarks — see mergeDocuments). The control's
   *  ancestry is preserved and PREPENDED onto the inserted blocks, so the source's own
   *  nested controls survive nested inside this one. One undoable step; returns the
   *  merge's id map + warnings.
   *
   *  The control must be a BLOCK-LEVEL control at the TOP LEVEL of the body. A control
   *  inside a table cell / header-footer band / note body, or an inline (single-run)
   *  control, throws — use `setSdtText` to fill an inline control. */
  replaceSdtContent(t, e, n = {}) {
    if (!_(this._doc, t)) throw new Error(`replaceSdtContent: content control ${t} not found`);
    const s = new Map(this._doc.blocks.map((m, w) => [m.id, w])), r = [];
    let i, a, f = !1;
    if (k(this._doc, (m, w) => {
      m.sdtPath?.includes(t) ? w.container === "body" && !w.cell && !w.note && s.has(m.id) ? (r.push(m.id), i ??= z(m.sdtPath, t)) : a ??= w.note ? "a note body" : w.cell ? "a table cell" : `the ${w.container} band` : m.kind === "paragraph" && m.runs.some((D) => D.style.sdtPath?.includes(t)) && (f = !0);
    }), f) throw new Error(`replaceSdtContent: ${t} is an inline control; use setSdtText`);
    if (a) throw new Error(`replaceSdtContent: ${t} has a block-level member in ${a}; not supported`);
    if (r.length === 0) throw new Error(`replaceSdtContent: ${t} has no block-level content in the body`);
    const l = at(this._doc, e, n), c = l.sdts[t];
    c?.placeholder && (l.sdts[t] = { ...c, placeholder: !1 });
    const d = i ?? [t], u = l.sourceBlocks.map((m) => ({ ...m, sdtPath: [...d, ...m.sdtPath ?? []] })), p = new Set(r), P = s.get(r[0]), I = [];
    this._doc.blocks.forEach((m, w) => {
      w === P && I.push(...u), p.has(m.id) || I.push(m);
    });
    const v = ct(this._doc, l, this._doc.section, I);
    return this.commit([{ type: "setDocument", doc: v }]), { doc: v, idMap: l.idMap, warnings: l.warnings };
  }
  /** Set (or clear, with `null`) a header/footer band on a specific section by its
   *  index (see resolveSections / getSections). The final/body section stores its
   *  bands on the document; a mid-document section stores them on its break
   *  paragraph. Pairs with `append` for a post-merge per-section footer pass. One
   *  undoable step. Throws if `sectionIndex` is out of range. */
  setSectionBand(t, e, n) {
    const s = nt(this._doc);
    if (t < 0 || t >= s.length)
      throw new Error(`section ${t} out of range (0..${s.length - 1})`);
    if (t === s.length - 1)
      return this.commit([{ type: "setSectionBand", band: e, blocks: n }]);
    const r = this._doc.blocks[s[t].endBlock];
    if (!r || r.kind !== "paragraph" || !r.style.sectionBreak)
      throw new Error(`section ${t} has no section-break paragraph to carry a band`);
    const i = r.style.sectionBreak, a = { ...i.props };
    return n ? a[e] = n : delete a[e], this.commit([{ type: "setParaStyle", blockId: r.id, patch: { sectionBreak: { type: i.type, props: a } } }]);
  }
  /** Set (or clear) a section's default footer band. See `setSectionBand`. */
  setSectionFooter(t, e) {
    return this.setSectionBand(t, "footer", e);
  }
  /** Set (or clear) a section's default header band. See `setSectionBand`. */
  setSectionHeader(t, e) {
    return this.setSectionBand(t, "header", e);
  }
  // --- convenience queries ----------------------------------------------------
  /** Find paragraphs by text (see query.findParagraphs). */
  find(t) {
    return yt(this._doc, t);
  }
  /** The paragraph with this id, or undefined. */
  getParagraph(t) {
    return L(this._doc, t);
  }
  // --- internals --------------------------------------------------------------
  mustParagraph(t) {
    const e = L(this._doc, t);
    if (!e) throw new Error(`paragraph ${t} not found`);
    return e;
  }
  /** Apply a list of ops as ONE undoable commit, clearing the redo stack. */
  commit(t) {
    if (t.length === 0) return this;
    const e = [];
    let n = this._doc;
    for (const s of t) {
      const r = H(n, s);
      n = r.doc, e.unshift(r.inverse);
    }
    return this._doc = n, this.undoStack.push({ forward: t, inverse: e }), this.redoStack.length = 0, this;
  }
}
function Rt(o) {
  const t = { ...o }, e = t;
  for (const n of Tt) delete e[n];
  return t;
}
function Ct(o, t) {
  const e = et(o.style.sdtPath, t), n = { ...o.style };
  return e ? n.sdtPath = e : delete n.sdtPath, { ...o, style: n };
}
function jt(o, t) {
  const e = et(o.sdtPath, t), n = { ...o, revision: o.revision + 1 }, s = n;
  return e ? s.sdtPath = e : delete s.sdtPath, n;
}
function Dt(o) {
  for (const t of o)
    for (const e of t.cells)
      for (const n of e.blocks)
        if (n.kind === "paragraph" && n.runs[0]) return n.runs[0].style;
}
export {
  pe as DocumentEditor,
  de as blockPath,
  yt as findParagraphs,
  j as getBlockById,
  oe as getBookmark,
  se as getBookmarks,
  ie as getEndnotes,
  te as getField,
  ne as getFieldBlocks,
  St as getFields,
  ee as getFieldsByName,
  re as getFootnotes,
  Yt as getImageById,
  Kt as getImages,
  ae as getListItems,
  ge as getPages,
  L as getParagraphById,
  Ut as getParagraphs,
  _ as getSdt,
  Qt as getSdtAncestors,
  kt as getSdtBlocks,
  Jt as getSdtChildren,
  Xt as getSdtDescendants,
  gt as getSdtNodes,
  Gt as getSdtRoots,
  Zt as getSdtValue,
  st as getSdts,
  zt as getSdtsByAlias,
  Wt as getSdtsByTag,
  qt as getSections,
  le as getStyleById,
  ce as getStyles,
  G as getTableById,
  Vt as getTables,
  ke as indexOnPage,
  he as mergeAll,
  lt as mergeDocuments,
  we as pageOfBlock,
  ue as positionOfText,
  fe as rangeText,
  nt as resolveSections,
  wt as sdtText,
  V as textOf,
  k as walk,
  Lt as walkRuns
};
