const Gt = 14, E = [
  "header",
  "footer",
  "headerFirst",
  "headerEven",
  "footerFirst",
  "footerEven"
], ue = new Intl.Segmenter(void 0, { granularity: "grapheme" }), he = new Intl.Segmenter(void 0, { granularity: "word" }), be = (t) => t.runs.some((e) => e.text.length > 0) && t.runs.every((e) => e.text.length === 0 || e.style.hidden === !0), G = (t, e, n = !0) => {
  const s = [];
  for (const o of t)
    if (o.kind === "paragraph") s.push(o);
    else if (o.kind === "table" && e)
      for (const i of o.rows)
        for (const r of i.cells) s.push(...G(r.blocks, e, !1));
    else o.kind === "shape" && e && n && o.text && s.push(...o.text.blocks);
  return s;
}, X = (t, e) => G(t.section[e] ?? [], !0), Te = (t) => G(t.blocks, !0), Z = /* @__PURE__ */ new WeakMap(), Ee = (t) => {
  const e = [
    ...G(t.blocks, !0),
    ...E.flatMap((s) => X(t, s)),
    ...Object.values(t.footnotes ?? {}).flat(),
    ...Object.values(t.endnotes ?? {}).flat()
  ], n = /* @__PURE__ */ new Map();
  for (let s = 0; s < e.length; s++) {
    const o = e[s].id;
    n.has(o) || n.set(o, s);
  }
  return { list: e, byId: n };
}, V = (t) => {
  let e = Z.get(t);
  return e || (e = Ee(t), Z.set(t, e)), e;
}, Ce = (t) => V(t).list, Re = (t, e) => {
  const n = V(t), s = n.byId.get(e);
  return s === void 0 ? void 0 : n.list[s];
}, Ut = (t, e) => {
  const n = V(t).byId.get(e);
  return n === void 0 ? -1 : n;
}, ee = /* @__PURE__ */ new WeakMap(), Be = (t) => {
  let e = ee.get(t);
  if (!e) {
    const n = /* @__PURE__ */ new Set();
    for (const s of E) for (const o of X(t, s)) n.add(o.id);
    e = n, ee.set(t, e);
  }
  return e;
}, te = /* @__PURE__ */ new WeakMap(), ne = (t, e) => {
  for (const n of t)
    if (n.kind === "shape" && n.text)
      for (const s of n.text.blocks) e.add(s.id);
}, _e = (t) => {
  let e = te.get(t);
  if (!e) {
    const n = /* @__PURE__ */ new Set();
    ne(t.blocks, n);
    for (const s of E) ne(t.section[s] ?? [], n);
    e = n, te.set(t, e);
  }
  return e;
}, se = /* @__PURE__ */ new WeakMap(), qt = (t) => {
  let e = se.get(t);
  if (!e) {
    const n = Be(t), s = _e(t);
    e = Ce(t).filter(
      (o) => !n.has(o.id) && !s.has(o.id) && !be(o)
    ), se.set(t, e);
  }
  return e;
}, oe = /* @__PURE__ */ new WeakMap(), jt = (t, e) => {
  let n = oe.get(t);
  n || (n = /* @__PURE__ */ new Map(), oe.set(t, n));
  let s = n.get(e);
  return s || (s = X(t, e).filter((o) => !be(o)), n.set(e, s)), s;
}, K = (t, e) => {
  for (const n of t)
    if (e.add(n.id), n.kind === "table")
      for (const s of n.rows) for (const o of s.cells) K(o.blocks, e);
}, zt = (t, e) => {
  const n = /* @__PURE__ */ new Set();
  K(t.blocks, n);
  for (const s of E) K(t.section[s] ?? [], n);
  for (const s of Object.values(t.footnotes ?? {})) for (const o of s) n.add(o.id);
  for (const s of Object.values(t.endnotes ?? {})) for (const o of s) n.add(o.id);
  return n.has(e);
}, H = (t, e) => e === "body" ? t.blocks : t.section[e] ?? [], ie = /* @__PURE__ */ new WeakMap();
function Fe(t) {
  const e = /* @__PURE__ */ new Map(), n = (o, i) => {
    e.has(o) || e.set(o, i);
  }, s = (o, i) => {
    for (let r = 0; r < o.length; r++) {
      const l = o[r];
      if (l.kind === "paragraph")
        n(l.id, i === "body" ? { kind: "top", bi: r } : { kind: "band", band: i, bi: r });
      else if (l.kind === "table")
        for (let a = 0; a < l.rows.length; a++) {
          const c = l.rows[a];
          for (let d = 0; d < c.cells.length; d++) {
            const f = c.cells[d];
            for (let u = 0; u < f.blocks.length; u++) {
              const h = f.blocks[u];
              h.kind === "paragraph" && n(h.id, { kind: "cell", where: i, bi: r, ri: a, ci: d, pi: u });
            }
          }
        }
      else if (l.kind === "shape" && l.text)
        for (let a = 0; a < l.text.blocks.length; a++)
          n(l.text.blocks[a].id, { kind: "shape", where: i, bi: r, pi: a });
    }
  };
  s(t.blocks, "body");
  for (const o of E) s(t.section[o] ?? [], o);
  for (const [o, i] of Object.entries(t.footnotes ?? {}))
    for (let r = 0; r < i.length; r++) n(i[r].id, { kind: "footnote", noteId: o, pi: r });
  for (const [o, i] of Object.entries(t.endnotes ?? {}))
    for (let r = 0; r < i.length; r++) n(i[r].id, { kind: "endnote", noteId: o, pi: r });
  return e;
}
function W(t, e) {
  let n = ie.get(t);
  return n || (n = Fe(t), ie.set(t, n)), n.get(e) ?? null;
}
function Y(t, e) {
  return e.kind === "top" ? t.blocks[e.bi] : e.kind === "band" ? t.section[e.band][e.bi] : e.kind === "footnote" ? t.footnotes[e.noteId][e.pi] : e.kind === "endnote" ? t.endnotes[e.noteId][e.pi] : e.kind === "shape" ? H(t, e.where)[e.bi].text.blocks[e.pi] : H(t, e.where)[e.bi].rows[e.ri].cells[e.ci].blocks[e.pi];
}
function B(t, e, n) {
  if (e.kind === "footnote") {
    const a = t.footnotes[e.noteId].slice();
    return a[e.pi] = n, { ...t, footnotes: { ...t.footnotes, [e.noteId]: a } };
  }
  if (e.kind === "endnote") {
    const a = t.endnotes[e.noteId].slice();
    return a[e.pi] = n, { ...t, endnotes: { ...t.endnotes, [e.noteId]: a } };
  }
  if (e.kind === "band") {
    const a = (t.section[e.band] ?? []).slice();
    return a[e.bi] = n, { ...t, section: { ...t.section, [e.band]: a } };
  }
  if (e.kind === "top") {
    const a = t.blocks.slice();
    return a[e.bi] = n, { ...t, blocks: a };
  }
  if (e.kind === "shape") {
    const a = H(t, e.where).slice(), c = a[e.bi], d = c.text.blocks.slice();
    return d[e.pi] = n, a[e.bi] = { ...c, text: { ...c.text, blocks: d }, revision: c.revision + 1 }, e.where === "body" ? { ...t, blocks: a } : { ...t, section: { ...t.section, [e.where]: a } };
  }
  const s = H(t, e.where).slice(), o = s[e.bi], i = o.rows.slice(), r = { cells: i[e.ri].cells.slice() }, l = { ...r.cells[e.ci], blocks: r.cells[e.ci].blocks.slice() };
  return l.blocks[e.pi] = n, r.cells[e.ci] = l, i[e.ri] = r, s[e.bi] = { ...o, rows: i, revision: o.revision + 1 }, e.where === "body" ? { ...t, blocks: s } : { ...t, section: { ...t.section, [e.where]: s } };
}
const Kt = (t, e) => W(t, e)?.kind === "cell", L = (t) => t.map((e) => e.text).join(""), Yt = (t, e) => {
  const n = Re(t, e);
  return n ? L(n.runs) : "";
};
function Xt(t, e) {
  let n = 0;
  for (const s of ue.segment(t)) {
    if (s.index >= e) break;
    n = s.index;
  }
  return n;
}
function Vt(t, e) {
  for (const n of ue.segment(t)) {
    const s = n.index + n.segment.length;
    if (s > e) return s;
  }
  return t.length;
}
function Jt(t, e) {
  let n = 0;
  for (const s of he.segment(t)) {
    if (s.index >= e) break;
    s.isWordLike && (n = s.index);
  }
  return n;
}
function Qt(t, e) {
  for (const n of he.segment(t)) {
    const s = n.index + n.segment.length;
    if (n.isWordLike && s > e) return s;
  }
  return t.length;
}
function Ae(t, e) {
  let n = 0;
  for (const s of t) {
    const o = n + s.text.length;
    if (e > n && e <= o && s.text.length > 0) return s.style;
    n = o;
  }
  return t[0]?.style;
}
function Zt(t, e) {
  if (e < 0) return;
  let n = 0;
  for (const s of t) {
    if (e >= n && e < n + s.text.length) return s.style;
    n += s.text.length;
  }
}
function Le(t = {}) {
  return {
    fontFamily: t.fontFamily ?? "Georgia, serif",
    fontSizePx: t.fontSizePx ?? 16,
    bold: !1,
    italic: !1,
    underline: !1,
    strikethrough: !1,
    color: t.color ?? "#202124"
  };
}
function Oe(t = {}) {
  return {
    align: "left",
    lineHeight: t.lineHeight ?? 1.5,
    spaceBeforePx: 0,
    spaceAfterPx: 12,
    indentFirstLinePx: 0,
    indentLeftPx: 0
  };
}
const ke = Le(), en = Oe();
function tn(t) {
  const e = t.sdtPath;
  return e && e.length > 0 ? e[e.length - 1] : void 0;
}
function nn(t, e) {
  const n = t?.sdtPath ?? [], s = e.sdtPath ?? [];
  return n.length === 0 ? s.slice() : n.concat(s);
}
function Ne(t, e) {
  const n = t?.length ?? 0, s = e?.length ?? 0;
  if (n !== s) return !1;
  for (let o = 0; o < n; o++) if (t[o] !== e[o]) return !1;
  return !0;
}
function sn(t, e) {
  return t.sdtPath?.includes(e) ?? !1;
}
function on(t) {
  return t && t.length > 0 ? t.slice() : void 0;
}
function rn(t, e) {
  return t && t.length > 0 ? [...t, e] : [e];
}
function an(t, e) {
  if (!t) return;
  const n = t.filter((s) => s !== e);
  return n.length > 0 ? n : void 0;
}
function ln(t, e) {
  if (!t) return;
  const n = t.indexOf(e);
  return n < 0 ? void 0 : t.slice(0, n + 1);
}
function Me(t) {
  const e = (r) => Number.isFinite(r) ? Math.min(0.999, Math.max(0, r)) : 0;
  let { left: n, top: s, right: o, bottom: i } = { left: e(t.left), top: e(t.top), right: e(t.right), bottom: e(t.bottom) };
  if (n + o >= 1) {
    const r = 0.999 / (n + o);
    n *= r, o *= r;
  }
  if (s + i >= 1) {
    const r = 0.999 / (s + i);
    s *= r, i *= r;
  }
  return { left: n, top: s, right: o, bottom: i };
}
function De(t, e) {
  return !t || !e ? !t == !e : t.font === e.font && t.char === e.char;
}
function He(t, e) {
  return t.fontFamily === e.fontFamily && t.fontFamilyComplexScript === e.fontFamilyComplexScript && t.fontFamilyEastAsia === e.fontFamilyEastAsia && t.fontSizePx === e.fontSizePx && t.bold === e.bold && t.italic === e.italic && t.underline === e.underline && t.underlineStyle === e.underlineStyle && t.underlineColor === e.underlineColor && t.strikethrough === e.strikethrough && t.color === e.color && !!t.hidden == !!e.hidden && // hidden runs must never merge with visible ones
  (t.letterSpacingPx ?? 0) === (e.letterSpacingPx ?? 0) && t.highlightColor === e.highlightColor && t.verticalAlign === e.verticalAlign && !!t.caps == !!e.caps && // case transforms change the rendered glyphs — never merge across
  !!t.smallCaps == !!e.smallCaps && t.link === e.link && t.footnoteRef === e.footnoteRef && // adjacent refs must never merge into one run
  Ne(t.sdtPath, e.sdtPath) && // content-control boundaries (incl. nesting) survive normalization
  t.fieldId === e.fieldId && // inline-field boundaries survive normalization
  t.equation === e.equation && // inline equations are atomic — never merge (reference identity)
  // Minor run typography & effects (w:rPr extras) — compared so styled runs never
  // merge with plain ones (and a struck-through pair keeps its boundary).
  !!t.doubleStrikethrough == !!e.doubleStrikethrough && (t.positionPx ?? 0) === (e.positionPx ?? 0) && (t.kerningMinPx ?? 0) === (e.kerningMinPx ?? 0) && (t.widthScalePct ?? 100) === (e.widthScalePct ?? 100) && t.emphasisMark === e.emphasisMark && !!t.outline == !!e.outline && !!t.shadow == !!e.shadow && !!t.emboss == !!e.emboss && !!t.imprint == !!e.imprint && // w:snapToGrid defaults ON, so compare with a true default — an explicit OFF
  // run must not merge with a plain (default-on) neighbour (issue #161).
  (t.snapToGrid ?? !0) === (e.snapToGrid ?? !0) && (t.fitTextPx ?? 0) === (e.fitTextPx ?? 0) && We(t.lang, e.lang) && // proofing language (w:lang) — runs with different tags must not merge
  $e(t.runBorder, e.runBorder) && De(t.symbol, e.symbol);
}
function We(t, e) {
  return t === e ? !0 : !t || !e ? !1 : t.val === e.val && t.eastAsia === e.eastAsia && t.bidi === e.bidi;
}
function $e(t, e) {
  return t === e ? !0 : !t || !e ? !1 : t.color === e.color && t.widthPx === e.widthPx && t.style === e.style;
}
function S(t, e) {
  const n = t.filter((o) => o.text.length > 0);
  if (n.length === 0) return [{ text: "", style: t[0]?.style ?? e }];
  const s = [{ ...n[0] }];
  for (let o = 1; o < n.length; o++) {
    const i = n[o], r = s[s.length - 1];
    He(r.style, i.style) ? r.text += i.text : s.push({ ...i });
  }
  return s;
}
function y(t, e) {
  const n = [], s = [];
  let o = 0;
  for (const i of t) {
    const r = o + i.text.length;
    r <= e ? n.push(i) : o >= e ? s.push(i) : (n.push({ text: i.text.slice(0, e - o), style: i.style }), s.push({ text: i.text.slice(e - o), style: i.style })), o = r;
  }
  return [n, s];
}
function ge(t, e, n) {
  const [, s] = y(t, e), [o] = y(s, n - e);
  return o;
}
function T(t, e) {
  return Ae(t, e) ?? { ...ke };
}
function Ge(t, e, n, s) {
  const o = s ?? T(t, e), [i, r] = y(t, e);
  return S([...i, { text: n, style: o }, ...r], o);
}
function Ue(t, e, n) {
  const [s, o] = y(t, e);
  return S([...s, ...n, ...o], T(t, e));
}
function qe(t, e, n) {
  const [s, o] = y(t, e), [, i] = y(o, n - e);
  return S([...s, ...i], T(t, e));
}
function cn(t, e, n, s) {
  const [o, i] = y(t, e), [r, l] = y(i, n - e), a = r.map((c) => ({ text: c.text, style: { ...c.style, ...s } }));
  return S([...o, ...a, ...l], T(t, e));
}
function dn(t, e, n, s) {
  const [o, i] = y(t, e), [r, l] = y(i, n - e), a = r.map((u) => u.text).join(""), c = s(a);
  let d = 0;
  const f = c.length === a.length ? r.map((u) => {
    const h = c.slice(d, d + u.text.length);
    return d += u.text.length, { text: h, style: u.style };
  }) : r;
  return S([...o, ...f, ...l], T(t, e));
}
const b = (t) => t;
function _(t, e) {
  const n = W(t, e);
  if (!n) throw new Error(`paragraph ${e} not found`);
  return { loc: n, block: Y(t, n) };
}
function k(t, e) {
  return e === "body" ? t.blocks : t.section[e] ?? [];
}
function v(t, e, n) {
  return e === "body" ? { ...t, blocks: n } : { ...t, section: { ...t.section, [e]: n } };
}
function U(t, e) {
  for (const n of ["body", ...E]) {
    const s = k(t, n).findIndex((o) => o.id === e);
    if (s >= 0) return { where: n, index: s };
  }
  return null;
}
function I(t, e) {
  const n = U(t, e), s = n ? k(t, n.where)[n.index] : void 0;
  if (!n || !s || s.kind !== "table") throw new Error(`table ${e} not found`);
  return { where: n.where, bi: n.index, block: s };
}
function w(t, e, n, s) {
  const o = k(t, e).slice();
  return o[n] = { ...s, revision: s.revision + 1 }, v(t, e, o);
}
function D(t, e, n, s, o, i) {
  const r = k(t, e).slice(), l = r[n], a = l.rows.slice(), c = { cells: a[s].cells.slice() };
  return c.cells[o] = { ...c.cells[o], blocks: i }, a[s] = c, r[n] = { ...l, rows: a, revision: l.revision + 1 }, v(t, e, r);
}
function re(t, e, n, s) {
  const o = k(t, e).slice(), i = o[n];
  return o[n] = { ...i, text: { ...i.text, blocks: s }, revision: i.revision + 1 }, v(t, e, o);
}
function N(t) {
  for (const e of t)
    for (const n of e.cells)
      for (const s of n.blocks) if (s.kind === "paragraph") return s;
}
function je(t, e) {
  const n = U(t, e);
  if (n) {
    const s = k(t, n.where)[n.index];
    return s?.kind === "image" ? { kind: "top", where: n.where, index: n.index, image: s } : null;
  }
  for (let s = 0; s < t.blocks.length; s++) {
    const o = t.blocks[s];
    if (o.kind === "table")
      for (let i = 0; i < o.rows.length; i++) {
        const r = o.rows[i];
        for (let l = 0; l < r.cells.length; l++) {
          const a = r.cells[l];
          for (let c = 0; c < a.blocks.length; c++) {
            const d = a.blocks[c];
            if (d.kind === "image" && d.id === e) return { kind: "cell", bi: s, ri: i, ci: l, ii: c, image: d };
          }
        }
      }
  }
  return null;
}
function J(t, e, n) {
  const s = U(t, e);
  if (s) {
    const o = k(t, s.where)[s.index];
    return o?.kind === n ? { kind: "top", where: s.where, index: s.index, block: o } : null;
  }
  for (const o of ["body", ...E]) {
    const i = k(t, o);
    for (let r = 0; r < i.length; r++) {
      const l = i[r];
      if (l.kind === "table")
        for (let a = 0; a < l.rows.length; a++) {
          const c = l.rows[a];
          for (let d = 0; d < c.cells.length; d++) {
            const f = c.cells[d];
            for (let u = 0; u < f.blocks.length; u++) {
              const h = f.blocks[u];
              if (h.kind === n && h.id === e)
                return { kind: "cell", where: o, bi: r, ri: a, ci: d, ii: u, block: h };
            }
          }
        }
    }
  }
  return null;
}
function j(t, e) {
  return J(t, e, "equation");
}
function ze(t, e) {
  return J(t, e, "shape");
}
function F(t, e, n) {
  if (e.kind === "top") {
    const i = k(t, e.where).slice();
    return i[e.index] = n, v(t, e.where, i);
  }
  const o = k(t, e.where)[e.bi].rows[e.ri].cells[e.ci].blocks.slice();
  return o[e.ii] = n, D(t, e.where, e.bi, e.ri, e.ci, o);
}
function Ke(t) {
  let e = 1;
  const n = [];
  for (const s of t.rows) {
    let o = 0;
    for (const i of s.cells) {
      for (; (n[o] ?? 0) > 0; ) o++;
      const r = Math.max(1, i.colSpan ?? 1), l = Math.max(1, i.rowSpan ?? 1);
      if (l > 1) for (let a = 0; a < r; a++) n[o + a] = l;
      o += r;
    }
    e = Math.max(e, o);
    for (let i = 0; i < n.length; i++) n[i] > 0 && n[i]--;
  }
  return e;
}
function z(t) {
  const e = Ke(t);
  return t.colFractions && t.colFractions.length === e ? t.colFractions : Array.from({ length: e }, () => 1 / e);
}
function C(t, e) {
  return { ...t, runs: e, revision: t.revision + 1 };
}
function fn(t, e) {
  switch (e.type) {
    case "insertText": {
      const { loc: n, block: s } = _(t, e.at.blockId), o = Ge(s.runs, e.at.offset, e.text, e.style), i = e.text.length;
      return {
        doc: B(t, n, C(s, o)),
        inverse: { type: "deleteRange", blockId: s.id, start: e.at.offset, end: e.at.offset + i },
        mapPosition: (r) => r.blockId === s.id && r.offset >= e.at.offset ? { blockId: r.blockId, offset: r.offset + i } : r,
        dirtyBlockIds: [s.id]
      };
    }
    case "insertRuns": {
      const { loc: n, block: s } = _(t, e.at.blockId), o = L(e.runs).length, i = Ue(s.runs, e.at.offset, e.runs);
      return {
        doc: B(t, n, C(s, i)),
        inverse: { type: "deleteRange", blockId: s.id, start: e.at.offset, end: e.at.offset + o },
        mapPosition: (r) => r.blockId === s.id && r.offset >= e.at.offset ? { blockId: r.blockId, offset: r.offset + o } : r,
        dirtyBlockIds: [s.id]
      };
    }
    case "deleteRange": {
      const { loc: n, block: s } = _(t, e.blockId), o = ge(s.runs, e.start, e.end), i = qe(s.runs, e.start, e.end), r = e.end - e.start;
      return {
        doc: B(t, n, C(s, i)),
        inverse: { type: "insertRuns", at: { blockId: s.id, offset: e.start }, runs: o },
        mapPosition: (l) => l.blockId !== s.id || l.offset <= e.start ? l : { blockId: l.blockId, offset: l.offset >= e.end ? l.offset - r : e.start },
        dirtyBlockIds: [s.id]
      };
    }
    case "setRuns": {
      const { loc: n, block: s } = _(t, e.blockId);
      return {
        doc: B(t, n, C(s, e.runs)),
        inverse: { type: "setRuns", blockId: s.id, runs: s.runs },
        mapPosition: b,
        // callers use setRuns for length-preserving restyles
        dirtyBlockIds: [s.id]
      };
    }
    case "setParaStyle": {
      const { loc: n, block: s } = _(t, e.blockId), o = {};
      for (const r of Object.keys(e.patch))
        o[r] = s.style[r];
      const i = {
        ...s,
        style: { ...s.style, ...e.patch },
        revision: s.revision + 1
      };
      return {
        doc: B(t, n, i),
        inverse: { type: "setParaStyle", blockId: s.id, patch: o },
        mapPosition: b,
        dirtyBlockIds: [s.id]
      };
    }
    case "splitParagraph": {
      const n = W(t, e.at.blockId);
      if (!n) throw new Error(`paragraph ${e.at.blockId} not found`);
      const s = Y(t, n), [o, i] = y(s.runs, e.at.offset), r = T(s.runs, e.at.offset), l = C(s, S(o, r)), a = {
        kind: "paragraph",
        id: e.newBlockId,
        revision: 0,
        runs: S(i, r),
        style: e.newStyle ?? { ...s.style },
        // The tail's block-level content control is declared by the op (the split
        // command carries the source paragraph's path; the merge inverse restores
        // the original tail's). Absent → the tail belongs to no block control.
        ...e.newSdtPath?.length ? { sdtPath: e.newSdtPath } : {}
      };
      let c;
      if (n.kind === "cell") {
        const f = k(t, n.where)[n.bi].rows[n.ri].cells[n.ci].blocks.slice();
        f.splice(n.pi, 1, l, a), c = D(t, n.where, n.bi, n.ri, n.ci, f);
      } else if (n.kind === "footnote") {
        const d = t.footnotes[n.noteId].slice();
        d.splice(n.pi, 1, l, a), c = { ...t, footnotes: { ...t.footnotes, [n.noteId]: d } };
      } else if (n.kind === "endnote") {
        const d = t.endnotes[n.noteId].slice();
        d.splice(n.pi, 1, l, a), c = { ...t, endnotes: { ...t.endnotes, [n.noteId]: d } };
      } else if (n.kind === "shape") {
        const f = k(t, n.where)[n.bi].text.blocks.slice();
        f.splice(n.pi, 1, l, a), c = re(t, n.where, n.bi, f);
      } else {
        const d = n.kind === "band" ? n.band : "body", f = k(t, d).slice();
        f.splice(n.bi, 1, l, a), c = v(t, d, f);
      }
      return {
        doc: c,
        inverse: { type: "mergeParagraphs", firstBlockId: s.id },
        mapPosition: (d) => d.blockId === s.id && d.offset >= e.at.offset ? { blockId: e.newBlockId, offset: d.offset - e.at.offset } : d,
        dirtyBlockIds: [s.id, e.newBlockId]
      };
    }
    case "mergeParagraphs": {
      const n = W(t, e.firstBlockId);
      if (!n) throw new Error(`paragraph ${e.firstBlockId} not found`);
      const s = Y(t, n);
      let o;
      if (n.kind === "cell") {
        const c = k(t, n.where)[n.bi].rows[n.ri].cells[n.ci].blocks[n.pi + 1];
        if (!c || c.kind !== "paragraph")
          throw new Error("mergeParagraphs: no next paragraph in cell");
        o = c;
      } else if (n.kind === "footnote") {
        const a = t.footnotes[n.noteId][n.pi + 1];
        if (!a) throw new Error("mergeParagraphs: no next paragraph in footnote");
        o = a;
      } else if (n.kind === "endnote") {
        const a = t.endnotes[n.noteId][n.pi + 1];
        if (!a) throw new Error("mergeParagraphs: no next paragraph in endnote");
        o = a;
      } else if (n.kind === "shape") {
        const c = k(t, n.where)[n.bi].text.blocks[n.pi + 1];
        if (!c) throw new Error("mergeParagraphs: no next paragraph in shape text");
        o = c;
      } else {
        const a = n.kind === "band" ? n.band : "body", c = k(t, a)[n.bi + 1];
        if (!c || c.kind !== "paragraph")
          throw new Error("mergeParagraphs: no next paragraph");
        o = c;
      }
      const i = L(s.runs).length, r = C(
        s,
        S([...s.runs, ...o.runs], T(s.runs, i))
      );
      let l;
      if (n.kind === "cell") {
        const c = k(t, n.where)[n.bi].rows[n.ri].cells[n.ci].blocks.slice();
        c.splice(n.pi, 2, r), l = D(t, n.where, n.bi, n.ri, n.ci, c);
      } else if (n.kind === "footnote") {
        const a = t.footnotes[n.noteId].slice();
        a.splice(n.pi, 2, r), l = { ...t, footnotes: { ...t.footnotes, [n.noteId]: a } };
      } else if (n.kind === "endnote") {
        const a = t.endnotes[n.noteId].slice();
        a.splice(n.pi, 2, r), l = { ...t, endnotes: { ...t.endnotes, [n.noteId]: a } };
      } else if (n.kind === "shape") {
        const c = k(t, n.where)[n.bi].text.blocks.slice();
        c.splice(n.pi, 2, r), l = re(t, n.where, n.bi, c);
      } else {
        const a = n.kind === "band" ? n.band : "body", c = k(t, a).slice();
        c.splice(n.bi, 2, r), l = v(t, a, c);
      }
      return {
        doc: l,
        inverse: {
          type: "splitParagraph",
          at: { blockId: s.id, offset: i },
          newBlockId: o.id,
          newStyle: o.style,
          // Restore the merged-away tail's block-level control on undo.
          ...o.sdtPath?.length ? { newSdtPath: o.sdtPath } : {}
        },
        mapPosition: (a) => a.blockId === o.id ? { blockId: s.id, offset: i + a.offset } : a,
        dirtyBlockIds: [s.id, o.id]
      };
    }
    case "insertBlock": {
      const n = e.where ?? "body", s = k(t, n).slice();
      return s.splice(e.index, 0, e.block), {
        doc: v(t, n, s),
        inverse: { type: "removeBlock", blockId: e.block.id },
        mapPosition: b,
        dirtyBlockIds: [e.block.id]
      };
    }
    case "removeBlock": {
      const n = U(t, e.blockId);
      if (!n) throw new Error(`block ${e.blockId} not found`);
      const s = k(t, n.where).slice(), o = s[n.index];
      s.splice(n.index, 1);
      const i = s[Math.min(n.index, s.length - 1)];
      return {
        doc: v(t, n.where, s),
        inverse: { type: "insertBlock", index: n.index, block: o, where: n.where },
        mapPosition: (r) => r.blockId === e.blockId && i ? { blockId: i.id, offset: 0 } : r,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setImageProps": {
      const n = je(t, e.blockId);
      if (!n) throw new Error(`image ${e.blockId} not found`);
      const s = n.image, o = {};
      e.patch.widthPx !== void 0 && (o.widthPx = s.widthPx), e.patch.heightPx !== void 0 && (o.heightPx = s.heightPx), e.patch.align !== void 0 && (o.align = s.align), e.patch.rotation !== void 0 && (o.rotation = s.rotation ?? null), e.patch.wrap !== void 0 && (o.wrap = s.wrap ?? null), e.patch.anchor !== void 0 && (o.anchor = s.anchor ?? null), e.patch.crop !== void 0 && (o.crop = s.crop ?? null);
      const i = { ...s, revision: s.revision + 1 };
      e.patch.widthPx !== void 0 && (i.widthPx = e.patch.widthPx), e.patch.heightPx !== void 0 && (i.heightPx = e.patch.heightPx), e.patch.align !== void 0 && (i.align = e.patch.align), e.patch.rotation !== void 0 && (e.patch.rotation === null ? delete i.rotation : i.rotation = e.patch.rotation), e.patch.wrap !== void 0 && (e.patch.wrap === null ? delete i.wrap : i.wrap = e.patch.wrap), e.patch.anchor !== void 0 && (e.patch.anchor === null ? delete i.anchor : i.anchor = e.patch.anchor), e.patch.crop !== void 0 && (e.patch.crop === null ? delete i.crop : i.crop = Me(e.patch.crop));
      let r;
      if (n.kind === "top") {
        const l = k(t, n.where).slice();
        l[n.index] = i, r = v(t, n.where, l);
      } else {
        const a = t.blocks[n.bi].rows[n.ri].cells[n.ci].blocks.slice();
        a[n.ii] = i, r = D(t, "body", n.bi, n.ri, n.ci, a);
      }
      return {
        doc: r,
        inverse: { type: "setImageProps", blockId: e.blockId, patch: o },
        mapPosition: b,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setShapeProps": {
      const n = ze(t, e.blockId);
      if (!n) throw new Error(`shape ${e.blockId} not found`);
      const s = n.block, o = {};
      e.patch.widthPx !== void 0 && (o.widthPx = s.widthPx), e.patch.heightPx !== void 0 && (o.heightPx = s.heightPx), e.patch.align !== void 0 && (o.align = s.align), e.patch.geometry !== void 0 && (o.geometry = s.geometry), e.patch.fill !== void 0 && (o.fill = s.fill ?? null), e.patch.stroke !== void 0 && (o.stroke = s.stroke ?? null), e.patch.rotation !== void 0 && (o.rotation = s.rotation ?? null), e.patch.wrap !== void 0 && (o.wrap = s.wrap ?? null), e.patch.anchor !== void 0 && (o.anchor = s.anchor ?? null), e.patch.text !== void 0 && (o.text = s.text ?? null);
      const i = { ...s, revision: s.revision + 1 };
      return e.patch.widthPx !== void 0 && (i.widthPx = e.patch.widthPx), e.patch.heightPx !== void 0 && (i.heightPx = e.patch.heightPx), e.patch.align !== void 0 && (i.align = e.patch.align), e.patch.geometry !== void 0 && (i.geometry = e.patch.geometry), e.patch.fill !== void 0 && (e.patch.fill === null ? delete i.fill : i.fill = e.patch.fill), e.patch.stroke !== void 0 && (e.patch.stroke === null ? delete i.stroke : i.stroke = e.patch.stroke), e.patch.rotation !== void 0 && (e.patch.rotation === null ? delete i.rotation : i.rotation = e.patch.rotation), e.patch.wrap !== void 0 && (e.patch.wrap === null ? delete i.wrap : i.wrap = e.patch.wrap), e.patch.anchor !== void 0 && (e.patch.anchor === null ? delete i.anchor : i.anchor = e.patch.anchor), e.patch.text !== void 0 && (e.patch.text === null ? delete i.text : i.text = e.patch.text), {
        doc: F(t, n, i),
        inverse: { type: "setShapeProps", blockId: e.blockId, patch: o },
        mapPosition: b,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setEquation": {
      const n = j(t, e.blockId);
      if (!n) throw new Error(`equation ${e.blockId} not found`);
      const s = n.block.equation, o = { ...n.block, revision: n.block.revision + 1, equation: e.equation };
      return {
        doc: F(t, n, o),
        inverse: { type: "setEquation", blockId: e.blockId, equation: s },
        mapPosition: b,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setCustomBlockData": {
      const n = J(t, e.blockId, "custom");
      if (!n) throw new Error(`custom block ${e.blockId} not found`);
      const s = n.block.data, o = { ...n.block, revision: n.block.revision + 1, data: e.data };
      return {
        doc: F(t, n, o),
        inverse: { type: "setCustomBlockData", blockId: e.blockId, data: s },
        mapPosition: b,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setEquationAlign": {
      const n = j(t, e.blockId);
      if (!n) throw new Error(`equation ${e.blockId} not found`);
      const s = n.block.align ?? "center", o = { ...n.block, revision: n.block.revision + 1, align: e.align };
      return {
        doc: F(t, n, o),
        inverse: { type: "setEquationAlign", blockId: e.blockId, align: s },
        mapPosition: b,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setEquationScale": {
      const n = j(t, e.blockId);
      if (!n) throw new Error(`equation ${e.blockId} not found`);
      const s = n.block.scale ?? 1, o = { ...n.block, revision: n.block.revision + 1 };
      return e.scale === 1 ? delete o.scale : o.scale = e.scale, {
        doc: F(t, n, o),
        inverse: { type: "setEquationScale", blockId: e.blockId, scale: s },
        mapPosition: b,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setTableColFractions": {
      const { where: n, bi: s, block: o } = I(t, e.blockId), i = z(o);
      return {
        doc: w(t, n, s, { ...o, colFractions: e.fractions }),
        inverse: { type: "setTableColFractions", blockId: e.blockId, fractions: i },
        mapPosition: b,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setTableWidthMode": {
      const { where: n, bi: s, block: o } = I(t, e.blockId), i = o.widthMode, r = { ...o };
      return e.mode && e.mode !== "fixed" ? r.widthMode = e.mode : delete r.widthMode, {
        doc: w(t, n, s, r),
        inverse: { type: "setTableWidthMode", blockId: e.blockId, mode: i },
        mapPosition: b,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setTablePreferredWidth": {
      const { where: n, bi: s, block: o } = I(t, e.blockId), i = o.preferredWidth, r = { ...o };
      return e.width ? r.preferredWidth = e.width : delete r.preferredWidth, {
        doc: w(t, n, s, r),
        inverse: { type: "setTablePreferredWidth", blockId: e.blockId, width: i ?? null },
        mapPosition: b,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setTableAlign": {
      const { where: n, bi: s, block: o } = I(t, e.blockId), i = o.align, r = { ...o };
      return e.align && e.align !== "left" ? r.align = e.align : delete r.align, {
        doc: w(t, n, s, r),
        inverse: { type: "setTableAlign", blockId: e.blockId, align: i ?? null },
        mapPosition: b,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setTableProps": {
      const { where: n, bi: s, block: o } = I(t, e.blockId), i = Object.keys(e.patch), r = {}, l = { ...o }, a = o, c = r;
      for (const d of i) {
        c[d] = a[d] ?? null;
        const f = e.patch[d];
        f == null ? delete l[d] : l[d] = f;
      }
      return {
        doc: w(t, n, s, l),
        inverse: { type: "setTableProps", blockId: e.blockId, patch: r },
        mapPosition: b,
        dirtyBlockIds: [e.blockId]
      };
    }
    case "setTableRow": {
      const { where: n, bi: s, block: o } = I(t, e.tableId), i = o.rows[e.rowIndex];
      if (!i) throw new Error("setTableRow: no such row");
      const r = new Set(i.cells.flatMap((c) => c.blocks.map((d) => d.id))), l = o.rows.slice();
      l[e.rowIndex] = e.row;
      const a = N([e.row]);
      return {
        doc: w(t, n, s, { ...o, rows: l }),
        inverse: { type: "setTableRow", tableId: e.tableId, rowIndex: e.rowIndex, row: i },
        mapPosition: (c) => r.has(c.blockId) ? e.row.cells.some((f) => f.blocks.some((u) => u.id === c.blockId)) || !a ? c : { blockId: a.id, offset: 0 } : c,
        dirtyBlockIds: [e.tableId]
      };
    }
    case "insertTableRow": {
      const { where: n, bi: s, block: o } = I(t, e.tableId), i = o.rows.slice();
      return i.splice(e.rowIndex, 0, e.row), {
        doc: w(t, n, s, { ...o, rows: i }),
        inverse: { type: "removeTableRow", tableId: e.tableId, rowIndex: e.rowIndex },
        mapPosition: b,
        dirtyBlockIds: [e.tableId]
      };
    }
    case "removeTableRow": {
      const { where: n, bi: s, block: o } = I(t, e.tableId), i = o.rows[e.rowIndex];
      if (!i) throw new Error("removeTableRow: no such row");
      const r = o.rows.slice();
      r.splice(e.rowIndex, 1);
      const l = new Set(i.cells.flatMap((d) => d.blocks.map((f) => f.id))), a = r[Math.min(e.rowIndex, r.length - 1)], c = a ? N([a]) : void 0;
      return {
        doc: w(t, n, s, { ...o, rows: r }),
        inverse: { type: "insertTableRow", tableId: e.tableId, rowIndex: e.rowIndex, row: i },
        mapPosition: (d) => l.has(d.blockId) && c ? { blockId: c.id, offset: 0 } : d,
        dirtyBlockIds: [e.tableId]
      };
    }
    case "setRowHeight": {
      const { where: n, bi: s, block: o } = I(t, e.tableId), i = o.rows[e.rowIndex];
      if (!i) throw new Error("setRowHeight: no such row");
      const r = i.props?.height ?? null, l = { ...i }, a = { ...i.props ?? {} };
      e.height ? a.height = e.height : delete a.height, Object.keys(a).length ? l.props = a : delete l.props;
      const c = o.rows.slice();
      return c[e.rowIndex] = l, {
        doc: w(t, n, s, { ...o, rows: c }),
        inverse: { type: "setRowHeight", tableId: e.tableId, rowIndex: e.rowIndex, height: r },
        mapPosition: b,
        dirtyBlockIds: [e.tableId]
      };
    }
    case "setListDefinition": {
      const n = t.lists?.[e.listId] ?? null, s = { ...t.lists ?? {} };
      return e.def ? s[e.listId] = e.def : delete s[e.listId], {
        doc: { ...t, lists: s },
        inverse: { type: "setListDefinition", listId: e.listId, def: n },
        mapPosition: b,
        // Indents come from the definition → every paragraph in the list must
        // re-measure; their (revision,width) line-cache keys change with width.
        dirtyBlockIds: []
      };
    }
    case "setTableStructure": {
      const { where: n, bi: s, block: o } = I(t, e.tableId), i = new Set(
        o.rows.flatMap((c) => c.cells.flatMap((d) => d.blocks.map((f) => f.id)))
      ), r = N(e.rows), l = { ...o, rows: e.rows };
      e.colFractions ? l.colFractions = e.colFractions : delete l.colFractions;
      const a = { type: "setTableStructure", tableId: e.tableId, rows: o.rows };
      return o.colFractions && (a.colFractions = o.colFractions), {
        doc: w(t, n, s, l),
        inverse: a,
        mapPosition: (c) => i.has(c.blockId) ? e.rows.some(
          (f) => f.cells.some((u) => u.blocks.some((h) => h.id === c.blockId))
        ) || !r ? c : { blockId: r.id, offset: 0 } : c,
        dirtyBlockIds: [e.tableId]
      };
    }
    case "insertTableColumn": {
      const { where: n, bi: s, block: o } = I(t, e.tableId), i = { type: "setTableStructure", tableId: e.tableId, rows: o.rows };
      o.colFractions && (i.colFractions = o.colFractions);
      const r = o.rows.map((a, c) => {
        const d = [];
        let f = 0, u = !1;
        for (const h of a.cells) {
          const g = h.colSpan ?? 1;
          if (!u && e.colIndex > f && e.colIndex < f + g)
            d.push({ ...h, colSpan: g + 1 }), u = !0;
          else if (!u && e.colIndex === f) {
            const x = e.cells[c];
            x && d.push(x), d.push(h), u = !0;
          } else
            d.push(h);
          f += g;
        }
        if (!u) {
          const h = e.cells[c];
          h && d.push(h);
        }
        return { cells: d };
      });
      let l = e.fractions;
      if (!l) {
        const a = z(o), c = 1 / (a.length + 1);
        l = a.map((d) => d * (1 - c)), l.splice(e.colIndex, 0, c);
      }
      return {
        doc: w(t, n, s, { ...o, rows: r, colFractions: l }),
        inverse: i,
        mapPosition: b,
        dirtyBlockIds: [e.tableId]
      };
    }
    case "setStylesheet": {
      const n = t.stylesheet ?? { styles: [], defaultStyleId: "Normal" };
      return {
        doc: { ...t, stylesheet: e.stylesheet },
        inverse: { type: "setStylesheet", stylesheet: n },
        mapPosition: b,
        dirtyBlockIds: []
        // restyling paragraphs happens via setRuns/setParaStyle ops
      };
    }
    case "setTableStyleSheet": {
      const n = t.tableStyles ?? {};
      return {
        doc: { ...t, tableStyles: e.tableStyles },
        inverse: { type: "setTableStyleSheet", tableStyles: n },
        mapPosition: b,
        dirtyBlockIds: []
        // re-baking cells happens via the table-replace ops
      };
    }
    case "setTableStyleRef": {
      const { where: n, bi: s, block: o } = I(t, e.tableId), i = o.styleId ?? null, r = o.condOverrides ?? null, l = { ...o };
      return e.styleId === null ? delete l.styleId : l.styleId = e.styleId, e.condOverrides !== void 0 && (e.condOverrides === null ? delete l.condOverrides : l.condOverrides = e.condOverrides), {
        doc: w(t, n, s, l),
        inverse: { type: "setTableStyleRef", tableId: e.tableId, styleId: i, condOverrides: r },
        mapPosition: b,
        dirtyBlockIds: [e.tableId]
      };
    }
    case "setSectionProps": {
      const n = t.section, s = {
        pageWidthPx: n.pageWidthPx,
        pageHeightPx: n.pageHeightPx,
        marginPx: { ...n.marginPx },
        columns: n.columns ? { ...n.columns, ...n.columns.cols ? { cols: n.columns.cols.map((i) => ({ ...i })) } : {} } : null,
        pageNumberStart: n.pageNumberStart ?? null,
        headerDistancePx: n.headerDistancePx ?? null,
        footerDistancePx: n.footerDistancePx ?? null,
        pageColorHex: n.pageColorHex ?? null,
        pageBorders: n.pageBorders ?? null,
        breakType: n.breakType ?? null,
        lineNumbering: n.lineNumbering ? { ...n.lineNumbering } : null
      }, o = {
        ...n,
        pageWidthPx: e.geometry.pageWidthPx,
        pageHeightPx: e.geometry.pageHeightPx,
        marginPx: e.geometry.marginPx
      };
      return e.geometry.columns ? o.columns = e.geometry.columns : delete o.columns, e.geometry.pageNumberStart !== null ? o.pageNumberStart = e.geometry.pageNumberStart : delete o.pageNumberStart, e.geometry.headerDistancePx !== null ? o.headerDistancePx = e.geometry.headerDistancePx : delete o.headerDistancePx, e.geometry.footerDistancePx !== null ? o.footerDistancePx = e.geometry.footerDistancePx : delete o.footerDistancePx, e.geometry.pageColorHex !== null ? o.pageColorHex = e.geometry.pageColorHex : delete o.pageColorHex, e.geometry.pageBorders !== null ? o.pageBorders = e.geometry.pageBorders : delete o.pageBorders, e.geometry.breakType !== null ? o.breakType = e.geometry.breakType : delete o.breakType, e.geometry.lineNumbering !== null ? o.lineNumbering = e.geometry.lineNumbering : delete o.lineNumbering, {
        doc: { ...t, section: o },
        inverse: { type: "setSectionProps", geometry: s },
        mapPosition: b,
        dirtyBlockIds: []
        // geometry change → full re-walk; line caches keyed by width
      };
    }
    case "setFootnote": {
      const n = t.footnotes?.[e.noteId] ?? null, s = { ...t.footnotes ?? {} };
      e.paras ? s[e.noteId] = e.paras : delete s[e.noteId];
      const o = new Set((n ?? []).map((r) => r.id)), i = t.blocks.find((r) => r.kind === "paragraph");
      return {
        doc: { ...t, footnotes: s },
        inverse: { type: "setFootnote", noteId: e.noteId, paras: n },
        mapPosition: (r) => o.has(r.blockId) ? (e.paras ?? []).some((a) => a.id === r.blockId) || !i ? r : { blockId: i.id, offset: 0 } : r,
        dirtyBlockIds: []
      };
    }
    case "setEndnote": {
      const n = t.endnotes?.[e.noteId] ?? null, s = { ...t.endnotes ?? {} };
      e.paras ? s[e.noteId] = e.paras : delete s[e.noteId];
      const o = new Set((n ?? []).map((r) => r.id)), i = t.blocks.find((r) => r.kind === "paragraph");
      return {
        doc: { ...t, endnotes: s },
        inverse: { type: "setEndnote", noteId: e.noteId, paras: n },
        mapPosition: (r) => o.has(r.blockId) ? (e.paras ?? []).some((a) => a.id === r.blockId) || !i ? r : { blockId: i.id, offset: 0 } : r,
        dirtyBlockIds: []
      };
    }
    case "setSdtProps": {
      const n = t.sdts?.[e.id] ?? null, s = { ...t.sdts ?? {} };
      return e.props ? s[e.id] = e.props : delete s[e.id], {
        doc: { ...t, sdts: s },
        inverse: { type: "setSdtProps", id: e.id, props: n },
        mapPosition: b,
        dirtyBlockIds: []
        // run markers change via setRuns/applyStylePatch ops
      };
    }
    case "setField": {
      const n = t.fields?.[e.id] ?? null, s = { ...t.fields ?? {} };
      return e.def ? s[e.id] = e.def : delete s[e.id], {
        doc: { ...t, fields: s },
        inverse: { type: "setField", id: e.id, def: n },
        mapPosition: b,
        dirtyBlockIds: []
        // run/block fieldId markers change via setRuns/insert ops
      };
    }
    case "setTocInstruction": {
      const n = t.tocInstruction ?? null, s = { ...t };
      return e.instruction !== null ? s.tocInstruction = e.instruction : delete s.tocInstruction, {
        doc: s,
        inverse: { type: "setTocInstruction", instruction: n },
        mapPosition: b,
        dirtyBlockIds: []
        // entries are regenerated via insert/removeBlock ops in the same tx
      };
    }
    case "setBookmark": {
      const n = t.bookmarks?.[e.name] ?? null, s = { ...t.bookmarks ?? {} };
      return e.range ? s[e.name] = e.range : delete s[e.name], {
        doc: { ...t, bookmarks: s },
        inverse: { type: "setBookmark", name: e.name, range: n },
        mapPosition: b,
        dirtyBlockIds: []
      };
    }
    case "setDocument":
      return {
        doc: e.doc,
        inverse: { type: "setDocument", doc: t },
        mapPosition: b,
        dirtyBlockIds: []
      };
    case "setSectionBand": {
      const n = t.section[e.band] ?? null, s = { ...t.section };
      e.blocks ? s[e.band] = e.blocks : delete s[e.band];
      const o = new Set(
        (n ?? []).filter((r) => r.kind === "paragraph").map((r) => r.id)
      ), i = t.blocks.find((r) => r.kind === "paragraph");
      return {
        doc: { ...t, section: s },
        inverse: { type: "setSectionBand", band: e.band, blocks: n },
        mapPosition: (r) => o.has(r.blockId) ? (e.blocks ?? []).some((a) => a.id === r.blockId) || !i ? r : { blockId: i.id, offset: 0 } : r,
        dirtyBlockIds: []
      };
    }
    case "removeTableColumn": {
      const { where: n, bi: s, block: o } = I(t, e.tableId), i = { type: "setTableStructure", tableId: e.tableId, rows: o.rows };
      o.colFractions && (i.colFractions = o.colFractions);
      const r = z(o), l = /* @__PURE__ */ new Set(), a = o.rows.map((h) => {
        const g = [];
        let x = 0;
        for (const p of h.cells) {
          const m = p.colSpan ?? 1;
          if (e.colIndex >= x && e.colIndex < x + m)
            if (m > 1) {
              const P = { ...p };
              m - 1 > 1 ? P.colSpan = m - 1 : delete P.colSpan, g.push(P);
            } else
              for (const P of p.blocks) l.add(P.id);
          else
            g.push(p);
          x += m;
        }
        return { cells: g };
      }), c = r.filter((h, g) => g !== e.colIndex), d = c.reduce((h, g) => h + g, 0) || 1, f = c.map((h) => h / d), u = N(a);
      return {
        doc: w(t, n, s, { ...o, rows: a, colFractions: f }),
        inverse: i,
        mapPosition: (h) => l.has(h.blockId) && u ? { blockId: u.id, offset: 0 } : h,
        dirtyBlockIds: [e.tableId]
      };
    }
  }
}
function me(t, e = 0) {
  let n = e;
  return {
    siteId: t,
    next: () => `${t}-${(n++).toString(36)}`,
    count: () => n
  };
}
let Q = me("local");
function un(t, e = 0) {
  Q = me(t, e);
}
function ae() {
  return Q.next();
}
function hn() {
  return Q.siteId;
}
const Ye = {
  yellow: "#ffff00",
  green: "#00ff00",
  cyan: "#00ffff",
  magenta: "#ff00ff",
  blue: "#0000ff",
  red: "#ff0000",
  darkBlue: "#000080",
  darkCyan: "#008080",
  darkGreen: "#008000",
  darkMagenta: "#800080",
  darkRed: "#800000",
  darkYellow: "#808000",
  darkGray: "#808080",
  lightGray: "#c0c0c0",
  black: "#000000",
  white: "#ffffff"
}, bn = Object.fromEntries(
  Object.entries(Ye).map(([t, e]) => [e, t])
), Ie = 96, we = 72, kn = (t) => t * we / Ie, le = (t) => t * Ie / we, ce = (t) => {
  if (!t) return;
  const e = t.match(/^(\d+)\s*-\s*(\d+)$/);
  if (e) return { from: Number(e[1]), to: Number(e[2]) };
  const n = t.match(/^\d+$/) ? Number(t) : NaN;
  return Number.isNaN(n) ? void 0 : { from: n, to: n };
};
function Xe(t) {
  const e = {
    useOutlineLevels: /\\u\b/.test(t),
    hyperlinks: /\\h\b/.test(t),
    hideInWeb: /\\z\b/.test(t)
  }, n = ce(t.match(/\\o\s+"([^"]+)"/)?.[1]);
  n && (e.outlineRange = n);
  const s = ce(t.match(/\\n\s+"?([0-9-]+)"?/)?.[1]);
  s && (e.hidePageNumberRange = s);
  const o = t.match(/\\p\s+"([^"]*)"/)?.[1];
  o !== void 0 && (e.separator = o);
  const i = t.match(/\\t\s+"([^"]+)"/)?.[1];
  if (i) {
    const r = i.split(","), l = {};
    for (let a = 0; a + 1 < r.length; a += 2) {
      const c = r[a].trim(), d = Number(r[a + 1].trim());
      c && d >= 1 && (l[c] = d);
    }
    Object.keys(l).length > 0 && (e.customStyles = l);
  }
  return e;
}
function gn(t) {
  const e = ["TOC"];
  if (t.outlineRange && e.push(`\\o "${t.outlineRange.from}-${t.outlineRange.to}"`), t.useOutlineLevels && e.push("\\u"), t.customStyles && Object.keys(t.customStyles).length > 0) {
    const n = Object.entries(t.customStyles).map(([s, o]) => `${s},${o}`).join(",");
    e.push(`\\t "${n}"`);
  }
  return t.hyperlinks && e.push("\\h"), t.hidePageNumberRange && e.push(`\\n "${t.hidePageNumberRange.from}-${t.hidePageNumberRange.to}"`), t.separator !== void 0 && e.push(`\\p "${t.separator}"`), t.hideInWeb && e.push("\\z"), ` ${e.join(" ")} `;
}
const mn = (t, e) => !!t && e >= t.from && e <= t.to;
function de(t, e) {
  if (!e || !t.stylesheet) return;
  const n = new Map(t.stylesheet.styles.map((i) => [i.id, i]));
  let s = n.get(e);
  const o = /* @__PURE__ */ new Set();
  for (; s && !o.has(s.id); ) {
    if (s.name && /(?:^|\s)heading\s*\d/i.test(s.name)) return s.name;
    o.add(s.id), s = s.basedOn ? n.get(s.basedOn) : void 0;
  }
  return n.get(e)?.name;
}
function Ve(t, e, n) {
  const s = t.style.namedStyle;
  if (n?.customStyles && s) {
    const r = n.customStyles[s] ?? n.customStyles[de(e, s) ?? ""];
    if (r) return r;
  }
  if (t.style.outlineLevel !== void 0) return t.style.outlineLevel + 1;
  const o = s?.match(/^heading\s*(\d)$/i);
  if (o) return Number(o[1]);
  const i = de(e, s)?.match(/(?:^|\s)heading\s*(\d)/i);
  return i ? Number(i[1]) : null;
}
function Je(t, e, n = 3) {
  const s = e?.outlineRange?.to ?? n, o = [];
  for (const i of Te(t)) {
    const r = Ve(i, t, e);
    r === null || r < 1 || r > s || e?.outlineRange && (r < e.outlineRange.from || r > e.outlineRange.to) || o.push({ block: i, level: r });
  }
  return o;
}
function In(t, e = 20) {
  if (!t.bookmarks) return 0;
  const n = t.section.pageWidthPx - t.section.marginPx.left - t.section.marginPx.right;
  let s = 0;
  for (const o of t.blocks) {
    if (o.kind !== "paragraph" || o.style.tocEntry) continue;
    const i = o.runs.find((d) => d.style.link?.startsWith("#"))?.style.link?.slice(1);
    if (!i) continue;
    const r = t.bookmarks[i]?.start.blockId;
    if (!r) continue;
    const l = L(o.runs), a = l.match(/\t\d+\s*$/);
    if (!a) continue;
    o.runs = ge(o.runs, 0, l.length - a[0].length), o.runs.length === 0 && (o.runs = [{ text: "", style: { ...$ } }]);
    const c = Math.min(9, Math.max(1, Math.round((o.style.indentLeftPx || 0) / e) + 1));
    o.style.tocEntry = { targetId: r, level: c }, !o.style.tabStops?.length && n > 0 && (o.style.tabStops = [{ posPx: n, align: "right", leader: "dot" }]), o.revision++, s++;
  }
  return s;
}
const $ = { ...ke, fontSizePx: 13 }, Qe = 20;
function Ze(t, e, n, s) {
  const o = t.indentStepPx ?? Qe, i = t.leader ?? "dot", r = { align: "left", lineHeight: 1.5, spaceBeforePx: 0, spaceAfterPx: 2, indentFirstLinePx: 0 };
  let l, a;
  if (s && (s.char || s.para)) {
    l = { ...$, ...s.char, ...t.baseChar, ...t.levels?.[e]?.char };
    const c = s.para?.indentLeftPx ?? 0;
    a = {
      ...r,
      ...s.para,
      indentLeftPx: c + (e - 1) * o,
      ...t.levels?.[e]?.para
    };
  } else
    l = { ...{ ...$, ...t.baseChar }, fontSizePx: e === 1 ? 14 : 13, bold: e === 1, ...t.levels?.[e]?.char }, a = {
      ...r,
      indentLeftPx: (e - 1) * o,
      ...t.levels?.[e]?.para
    };
  return i !== "none" && n > 0 ? a.tabStops = [{ posPx: n, align: "right", leader: i }] : delete a.tabStops, { char: l, para: a };
}
function et(t) {
  if (t.title === null) return null;
  const e = t.title ?? {}, n = { ...$, ...t.baseChar };
  return {
    text: e.text ?? "Table of Contents",
    char: { ...n, fontSizePx: 20, bold: !0, ...e.char },
    para: {
      align: "left",
      lineHeight: 1.4,
      spaceBeforePx: 8,
      spaceAfterPx: 12,
      indentFirstLinePx: 0,
      indentLeftPx: 0,
      namedStyle: e.namedStyle ?? "tocTitle",
      ...e.para
    }
  };
}
const tt = 3;
function nt(t, e = {}) {
  const n = t.tocInstruction ? Xe(t.tocInstruction) : void 0, s = e.maxLevel ?? n?.outlineRange?.to ?? tt, o = t.section.pageWidthPx - t.section.marginPx.left - t.section.marginPx.right, i = t.tocAnchorBlockId ? t.blocks.find((c) => c.kind === "paragraph" && c.id === t.tocAnchorBlockId) : void 0, r = i ? { char: i.runs[0]?.style, para: i.style } : void 0, l = [];
  if (e.title !== void 0 ? e.title !== null : i === void 0) {
    const c = et(e);
    c && l.push({
      kind: "paragraph",
      id: ae(),
      revision: 0,
      runs: [{ text: c.text, style: c.char }],
      style: c.para
    });
  }
  for (const { block: c, level: d } of Je(t, n, s)) {
    const f = L(c.runs).replace(/\v/g, " ").trim();
    if (f.length === 0) continue;
    const { char: u, para: h } = Ze(e, d, o, r);
    l.push({
      kind: "paragraph",
      id: ae(),
      revision: 0,
      runs: [{ text: f, style: u }],
      style: { ...h, tocEntry: { targetId: c.id, level: d } }
    });
  }
  return l;
}
function wn(t, e = {}) {
  if (t.blocks.some((r) => r.kind === "paragraph" && r.style.tocEntry))
    return { doc: t, generated: 0, headings: 0 };
  if (t.tocAnchorBlockId === void 0) return { doc: t, generated: 0, headings: 0 };
  const n = t.blocks.findIndex((r) => r.id === t.tocAnchorBlockId);
  if (n < 0) return { doc: t, generated: 0, headings: 0 };
  const s = nt(t, e), o = s.reduce((r, l) => r + (l.style.tocEntry ? 1 : 0), 0);
  if (o === 0) return { doc: t, generated: 0, headings: 0 };
  const i = [...t.blocks];
  return i.splice(n, 1, ...s), { doc: { ...t, blocks: i }, generated: o, headings: o };
}
const yn = ["Regular", "Bold", "Italic", "BoldItalic"];
function A(t) {
  return t.trim().toLowerCase().replace(/^["']|["']$/g, "");
}
function xn(t, e) {
  switch (e) {
    case "Bold":
      return t.bold ?? t.regular;
    case "Italic":
      return t.italic ?? t.regular;
    case "BoldItalic":
      return t.boldItalic ?? t.regular;
    default:
      return t.regular;
  }
}
function M(t) {
  return /\.woff2?(\?|#|$)/i.test(t);
}
function st(t, e) {
  return t.faces.regular === e.faces.regular && t.faces.bold === e.faces.bold && t.faces.italic === e.faces.italic && t.faces.boldItalic === e.faces.boldItalic && t.sizing.ascent === e.sizing.ascent && t.sizing.descent === e.sizing.descent;
}
function ye(t, e = !1) {
  if (!A(t.family)) return !1;
  const { ascent: n, descent: s } = t.sizing ?? {};
  return typeof n == "number" && n > 0 && typeof s == "number" && s >= 0 ? t.faces?.regular ? M(t.faces.regular) || t.faces.bold && M(t.faces.bold) || t.faces.italic && M(t.faces.italic) || t.faces.boldItalic && M(t.faces.boldItalic) ? (e && console.warn(`[wordcanvas] custom font "${t.family}": WOFF/WOFF2 is not supported — use TTF/OTF; skipped`), !1) : !0 : (e && console.warn(`[wordcanvas] custom font "${t.family}" is missing the required regular face; skipped`), !1) : (e && console.warn(`[wordcanvas] custom font "${t.family}" has invalid sizing (need ascent > 0, descent >= 0); skipped`), !1);
}
class xe {
  /** Disambiguates this instance's synthetic face keys in the export-side fontkit
   *  `loaded` map, so two concurrent jobs registering the same family with
   *  different bytes don't collide. Empty for the default registry so its keys
   *  match the legacy `__custom__<family>-<style>.ttf` shape. */
  faceKeyPrefix;
  fonts = /* @__PURE__ */ new Map();
  // key = normalized family
  /** layout/metrics.ts memoizes computed FontMetrics here — per registry, so two
   *  instances with the same family string but different sizing never share a cache
   *  entry. */
  metricsCache = /* @__PURE__ */ new Map();
  /** layout/metrics.ts memoizes the canvas font string per CharStyle object here —
   *  per registry, because a registered custom font shadows a built-in clone of the
   *  same family name. Keyed by object identity (model styles are immutable; edits
   *  mint new objects). Replaced wholesale whenever the family set changes, since
   *  adding a family can re-route tokens that previously fell back to a clone. */
  charFontCache = /* @__PURE__ */ new WeakMap();
  constructor(e = "") {
    this.faceKeyPrefix = e;
  }
  /** Merge defs into this registry (idempotent). Invalid defs are skipped (see
   *  isRegistrableFontDef); a family redefined with different faces/sizing warns and
   *  the latest wins. Clears the metrics cache when a def actually changes so stale
   *  line heights can't survive a re-register. */
  register(e) {
    if (!e?.fonts) return;
    let n = !1;
    for (const s of e.fonts) {
      if (!ye(s, !0)) continue;
      const o = A(s.family), i = this.fonts.get(o);
      i && !st(i, s) && (console.warn(`[wordcanvas] custom font "${s.family}" redefined with different faces/sizing; using the latest`), this.metricsCache.clear()), i || (n = !0), this.fonts.set(o, s);
    }
    n && (this.charFontCache = /* @__PURE__ */ new WeakMap());
  }
  fontFor(e) {
    return this.fonts.get(A(e));
  }
  metricsFor(e) {
    return this.fonts.get(A(e))?.sizing;
  }
  all() {
    return [...this.fonts.values()];
  }
  /** fontkit-registry + pdfkit registration key for a custom face — the synthetic
   *  name that plays the role the bundled filename plays for clones. */
  faceKey(e, n) {
    return `__custom__${this.faceKeyPrefix}${A(e)}-${n}.ttf`;
  }
  clear() {
    this.fonts.clear(), this.metricsCache.clear(), this.charFontCache = /* @__PURE__ */ new WeakMap();
  }
}
const pe = new xe("");
let q = pe, ot = 0;
function pn() {
  return new xe(`r${++ot}__`);
}
function Pn() {
  return q;
}
function vn(t) {
  q = t;
}
function Sn() {
  return pe;
}
function it(t) {
  return q.fontFor(t);
}
function rt(t) {
  return q.metricsFor(t);
}
const at = ["Carlito", "Caladea", "Gelasio", "Arimo", "TimesNewRoman", "Cousine"], lt = "Arimo", ct = {
  // metric clones of common Office/Windows fonts
  calibri: "Carlito",
  cambria: "Caladea",
  georgia: "Gelasio",
  arial: "Arimo",
  helvetica: "Arimo",
  "helvetica neue": "Arimo",
  "times new roman": "TimesNewRoman",
  times: "TimesNewRoman",
  "courier new": "Cousine",
  courier: "Cousine",
  // reasonable substitutes for fonts we don't ship
  verdana: "Arimo",
  tahoma: "Arimo",
  "segoe ui": "Arimo",
  "trebuchet ms": "Arimo",
  consolas: "Cousine",
  monaco: "Cousine",
  "lucida console": "Cousine",
  garamond: "TimesNewRoman",
  "book antiqua": "Caladea",
  palatino: "Caladea",
  // generic CSS families
  serif: "TimesNewRoman",
  "sans-serif": "Arimo",
  sans: "Arimo",
  monospace: "Cousine",
  mono: "Cousine",
  // identity (already a clone)
  carlito: "Carlito",
  caladea: "Caladea",
  gelasio: "Gelasio",
  arimo: "Arimo",
  timesnewroman: "TimesNewRoman",
  cousine: "Cousine",
  // STIX Two Math — the bundled math font (single Regular face); identity so the
  // math layer's family resolves to itself. NOT in CLONE_FAMILIES (it has only a
  // Regular face — math styling comes from the Mathematical Alphanumeric block).
  stixtwomath: "StixTwoMath",
  // Noto Sans SC — the bundled CJK fallback (single Regular face); identity so the
  // CJK fallback family resolves to itself. NOT in CLONE_FAMILIES (single face;
  // bold/italic map to the same Regular, see resolveFont's single-face handling).
  notosanssc: "NotoSansSC",
  // Noto Sans Arabic — the bundled Arabic fallback (single Regular face); identity.
  notosansarabic: "NotoSansArabic",
  // Noto Sans Hebrew — the bundled Hebrew fallback (single Regular face); identity.
  notosanshebrew: "NotoSansHebrew"
}, dt = "StixTwoMath", ft = "StixTwoMath-Regular.ttf", ut = "NotoSansSC", ht = "NotoSansSC-Regular.ttf", bt = "NotoSansArabic", kt = "NotoSansArabic-Regular.ttf", gt = "NotoSansHebrew", mt = "NotoSansHebrew-Regular.ttf", Tn = {
  [dt]: ft,
  [ut]: ht,
  [bt]: kt,
  [gt]: mt
}, It = {
  Carlito: { ascent: 0.9375, descent: 0.25 },
  Caladea: { ascent: 0.9375, descent: 0.25 },
  Gelasio: { ascent: 0.9375, descent: 0.3125 },
  Arimo: { ascent: 0.875, descent: 0.1875 },
  TimesNewRoman: { ascent: 0.875, descent: 0.1875 },
  Cousine: { ascent: 0.625, descent: 0.1875 },
  // STIX Two Math (hhea ascent 762 / descent 238 at upem 1000).
  StixTwoMath: { ascent: 0.762, descent: 0.238 },
  // Noto Sans SC (hhea ascent 1160 / descent 288 at upem 1000). CJK faces carry
  // tall vertical metrics; using the face's own ratios keeps glyphs from clipping
  // and — since BOTH the editor and the exporters read these baked ratios — keeps
  // pagination identical across every environment.
  NotoSansSC: { ascent: 1.16, descent: 0.288 },
  // Noto Sans Arabic v2.009 (hhea ascent 1374 / descent 738 at upem 1000). Arabic
  // fonts carry tall vertical metrics to accommodate harakat (diacritics); the
  // same "face's own ratios" rule applies so editor + export always agree.
  NotoSansArabic: { ascent: 1.374, descent: 0.738 },
  // Noto Sans Hebrew (hhea ascent 1068 / descent 292 at upem 1000). The face's own
  // ratios keep editor + export pagination in lock-step, like the other fallbacks.
  NotoSansHebrew: { ascent: 1.068, descent: 0.292 }
};
function En(t) {
  const e = it(t);
  if (e) return { clone: e.family, substituted: !1 };
  const n = t.trim().toLowerCase().replace(/^["']|["']$/g, ""), s = ct[n];
  return s ? { clone: s, substituted: !1 } : { clone: lt, substituted: !0 };
}
function Cn(t) {
  return rt(t) ?? It[t] ?? { ascent: 0.9, descent: 0.25 };
}
const fe = (t) => (t.split(",")[0] ?? "").trim(), wt = ["Regular", "Bold", "Italic", "BoldItalic"], Rn = at.flatMap(
  (t) => wt.map((e) => `${t}-${e}.ttf`)
), yt = [
  { value: "Calibri, sans-serif", label: "Calibri (Carlito)" },
  { value: "Cambria, serif", label: "Cambria (Caladea)" },
  { value: "Georgia, serif", label: "Georgia (Gelasio)" },
  { value: "Arial, sans-serif", label: "Arial (Arimo)" },
  { value: "Times New Roman, serif", label: "Times New Roman" },
  { value: "Verdana, sans-serif", label: "Verdana (Arimo)" },
  { value: "Consolas, monospace", label: "Consolas (Cousine)" },
  { value: "Courier New, monospace", label: "Courier New (Cousine)" }
];
function Bn(t) {
  const e = new Set((t?.disableBuiltin ?? []).map((o) => fe(o).trim().toLowerCase())), n = yt.filter((o) => !e.has(fe(o.value).trim().toLowerCase())), s = (t?.fonts ?? []).filter((o) => ye(o)).map((o) => ({ value: o.family, label: o.label ?? o.family }));
  return [...n, ...s];
}
const _n = "#c0c4c9", xt = "#0b57d0", Fn = "#1a73e8", Pe = "#202124", An = "#80868b", Ln = "#7a8aa0", On = "#9aa0a6", Nn = "#f1f3f4", pt = "#d9e2f0", Pt = "#41719c", vt = 1;
function St(t, e) {
  const n = Math.max(1, e);
  switch (t) {
    case "dot":
      return [n, 2 * n];
    case "dash":
      return [4 * n, 3 * n];
    case "lgDash":
      return [8 * n, 3 * n];
    case "dashDot":
      return [4 * n, 3 * n, n, 3 * n];
    default:
      return [];
  }
}
function Mn(t) {
  let e;
  t.fill && "none" in t.fill ? e = null : t.fill && "color" in t.fill ? e = t.fill.color : e = t.preset === "line" && !t.custom ? null : pt;
  let n;
  if (t.stroke && "none" in t.stroke)
    n = null;
  else if (t.stroke) {
    const s = Math.max(0.5, le(t.stroke.widthPt));
    n = { color: t.stroke.color, widthPx: s, dash: St(t.stroke.dash, s) };
  } else
    n = { color: Pt, widthPx: le(vt), dash: [] };
  return { fill: e, stroke: n };
}
const ve = /* @__PURE__ */ new Set([
  "#0563c1",
  "#0000ff",
  "#0000ee",
  "#0b57d0",
  "#0066cc",
  "#1155cc"
]), Dn = (t) => ve.has(t.toLowerCase()) ? Pe : t, Hn = 0.65, Tt = -0.38, Et = 0.16;
function Ct(t, e) {
  return t === "super" ? Tt * e : t === "sub" ? Et * e : 0;
}
function Wn(t) {
  return Ct(t.verticalAlign, t.fontSizePx) - (t.positionPx ?? 0);
}
function $n(t) {
  const e = t.widthScalePct;
  return e !== void 0 && e > 0 ? e / 100 : 1;
}
function Gn(t) {
  const e = Bt(t), n = Math.max(1.5, t / 11);
  return [e - n / 2, e + n / 2];
}
const Un = 0.78, Rt = (t) => Math.max(1, t / 14), qn = 1.5, Bt = (t) => -0.28 * t;
function jn(t, e = xt) {
  const n = t.link !== void 0 && t.link.startsWith("#"), s = t.link !== void 0 && !n;
  let o = t.color;
  s ? o = e : n && ve.has(t.color.toLowerCase()) && (o = Pe);
  const i = s || !!t.underline && !n;
  return {
    color: o,
    underline: i,
    underlineStyle: s ? "single" : t.underline ? t.underlineStyle ?? "single" : "single",
    underlineColor: !s && t.underline && t.underlineColor ? t.underlineColor : o,
    strike: !!t.strikethrough,
    externalLink: s
  };
}
const _t = "•", Ft = "◦", At = "▪", Lt = 0.22, Ot = 0.31, Nt = 0.135, Mt = 0.13, Dt = 0.05, Ht = 0.22;
function zn(t, e, n, s) {
  const o = n + e * Lt, i = s - e * Ot;
  switch (t) {
    case _t:
      return { kind: "disc", cx: o, cy: i, r: e * Nt };
    case Ft:
      return { kind: "ring", cx: o, cy: i, r: e * Mt, lineWidth: e * Dt };
    case At: {
      const r = e * Ht;
      return { kind: "square", x: o - r / 2, y: i - r / 2, size: r };
    }
    default:
      return;
  }
}
function Kn(t, e) {
  const n = Rt(e);
  switch (t) {
    case "double":
      return { dash: [], double: !0, wave: !1, thickness: n };
    case "thick":
      return { dash: [], double: !1, wave: !1, thickness: Math.max(2, n * 2) };
    case "dotted":
      return { dash: [n, n * 1.5], double: !1, wave: !1, thickness: n };
    case "dash":
      return { dash: [n * 3, n * 2], double: !1, wave: !1, thickness: n };
    case "dotDash":
      return { dash: [n * 3, n * 2, n, n * 2], double: !1, wave: !1, thickness: n };
    case "dotDotDash":
      return { dash: [n * 3, n * 2, n, n * 2, n, n * 2], double: !1, wave: !1, thickness: n };
    case "wave":
      return { dash: [], double: !1, wave: !0, thickness: n };
    default:
      return { dash: [], double: !1, wave: !1, thickness: n };
  }
}
const Yn = (t) => t + 1;
function Xn(t, e, n, s) {
  const o = Math.max(0.75, s / 18), i = Math.max(4, s / 3), r = Math.max(2, Math.ceil(n / i * 4)), l = [];
  for (let a = 0; a <= r; a++) {
    const c = t + n * a / r;
    l.push({ x: c, y: e + o * Math.sin(2 * Math.PI * (c - t) / i) });
  }
  return l;
}
function Vn(t) {
  return t === "dot" ? [1, 3] : t === "dash" ? [4, 3] : [];
}
const Jn = (t) => Math.max(1, t / 14), Qn = [1, 4], Zn = 8, es = 1 / 3, ts = "#c0c4c9", ns = 4;
function ss(t, e, n) {
  const s = n.pad ?? 0;
  return { x: t - s, y: e - s, width: n.width + 2 * s, height: n.height + 2 * s };
}
const Wt = 24;
function os(t, e, n, s) {
  const o = t.offsetFrom === "text", i = (u) => u?.spacePx ?? Wt, r = o ? s.left - i(t.left) : i(t.left), l = o ? e - s.right + i(t.right) : e - i(t.right), a = o ? s.top - i(t.top) : i(t.top), c = o ? n - s.bottom + i(t.bottom) : n - i(t.bottom), d = [], f = (u, h, g, x, p) => {
    if (!u || u.style === "none") return;
    const m = u.style === "thick" ? Math.max(2, u.widthPx) : Math.max(0.5, u.widthPx), P = u.color === "auto" ? "#000000" : u.color, Se = u.style === "dashed" ? [m * 3, m * 2] : u.style === "dotted" ? [m, m * 1.5] : [];
    if (d.push({ x1: h, y1: g, x2: x, y2: p, widthPx: m, color: P, dash: Se }), u.style === "double") {
      const O = m + 1;
      if (g === p) {
        const R = g < n / 2 ? O : -O;
        d.push({ x1: h, y1: g + R, x2: x, y2: p + R, widthPx: m, color: P, dash: [] });
      } else {
        const R = h < e / 2 ? O : -O;
        d.push({ x1: h + R, y1: g, x2: x + R, y2: p, widthPx: m, color: P, dash: [] });
      }
    }
  };
  return f(t.top, r, a, l, a), f(t.bottom, r, c, l, c), f(t.left, r, a, r, c), f(t.right, l, a, l, c), d;
}
const is = (t) => Math.max(0.5, t);
function rs(t, e) {
  return t === "dashed" ? [e * 3, e * 2] : t === "dotted" ? [e, e * 1.5] : [];
}
const as = (t) => t + 1;
export {
  y as $,
  Gt as A,
  E as B,
  ut as C,
  en as D,
  xt as E,
  Ln as F,
  hn as G,
  gt as H,
  Nn as I,
  $n as J,
  dn as K,
  Ae as L,
  he as M,
  W as N,
  k as O,
  J as P,
  ze as Q,
  H as R,
  tn as S,
  On as T,
  sn as U,
  Kt as V,
  Xt as W,
  Yt as X,
  j as Y,
  rn as Z,
  be as _,
  ke as a,
  Sn as a$,
  S as a0,
  je as a1,
  ge as a2,
  Vt as a3,
  Zt as a4,
  nt as a5,
  Te as a6,
  En as a7,
  fe as a8,
  es as a9,
  Qt as aA,
  yt as aB,
  X as aC,
  Y as aD,
  z as aE,
  yn as aF,
  xn as aG,
  ht as aH,
  kt as aI,
  mt as aJ,
  at as aK,
  wt as aL,
  A as aM,
  un as aN,
  Bn as aO,
  pn as aP,
  le as aQ,
  Ie as aR,
  kn as aS,
  me as aT,
  Ye as aU,
  In as aV,
  Un as aW,
  ns as aX,
  Pn as aY,
  Hn as aZ,
  Cn as a_,
  ss as aa,
  zn as ab,
  Dn as ac,
  Zn as ad,
  Qn as ae,
  Jn as af,
  Vn as ag,
  Wn as ah,
  dt as ai,
  Rt as aj,
  qn as ak,
  Bt as al,
  Gn as am,
  vn as an,
  os as ao,
  jn as ap,
  Yn as aq,
  is as ar,
  rs as as,
  Mn as at,
  Kn as au,
  Xn as av,
  as as aw,
  jt as ax,
  qt as ay,
  Jt as az,
  gn as b,
  it as b0,
  Tn as b1,
  Rn as b2,
  ft as b3,
  bn as b4,
  ae as c,
  U as d,
  ln as e,
  nn as f,
  wn as g,
  cn as h,
  Ke as i,
  fn as j,
  Je as k,
  mn as l,
  Ze as m,
  on as n,
  bt as o,
  Xe as p,
  ts as q,
  an as r,
  An as s,
  L as t,
  Fn as u,
  _n as v,
  Ce as w,
  zt as x,
  Re as y,
  Ut as z
};
