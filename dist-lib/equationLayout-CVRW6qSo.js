import { m as K, f as V } from "./metrics-CndqIIzn.js";
import { a7 as X, a8 as Z, ai as j } from "./paintStyle-BQ5I26jn.js";
const T = () => ({
  width: 0,
  ascent: 0,
  descent: 0,
  glyphs: [],
  rules: [],
  italicCorrection: 0
});
function y(t, e, s) {
  return {
    width: t.width,
    ascent: t.ascent - s,
    descent: t.descent + s,
    italicCorrection: t.italicCorrection,
    glyphs: t.glyphs.map((n) => ({ ...n, x: n.x + e, y: n.y + s })),
    rules: t.rules.map((n) => ({ ...n, x: n.x + e, y: n.y + s }))
  };
}
function L(t, e = []) {
  let s = 0, n = 0, a = 0;
  const i = [], r = [];
  for (let c = 0; c < t.length; c++) {
    s += e[c] ?? 0;
    const u = t[c];
    for (const l of u.glyphs) i.push({ ...l, x: l.x + s });
    for (const l of u.rules) r.push({ ...l, x: l.x + s });
    n = Math.max(n, u.ascent), a = Math.max(a, u.descent), s += u.width;
  }
  const o = t[t.length - 1];
  return { width: s, ascent: n, descent: a, glyphs: i, rules: r, italicCorrection: o?.italicCorrection ?? 0 };
}
function G(t, e = "left") {
  const s = [], n = [];
  let a = 0, i = 0, r = 0, o = 0;
  for (const c of t)
    s.push(...c.glyphs), n.push(...c.rules), a = Math.max(a, c.ascent), i = Math.max(i, c.descent), r = Math.max(r, c.width), o = c.italicCorrection;
  return { width: r, ascent: a, descent: i, glyphs: s, rules: n, italicCorrection: o };
}
function I(t, e, s) {
  const n = -s - e, a = -s;
  return {
    width: t,
    ascent: Math.max(0, -n),
    descent: Math.max(0, a),
    italicCorrection: 0,
    glyphs: [],
    rules: [{ x: 0, y: n, w: t, h: e }]
  };
}
const Q = (t) => ({
  width: t,
  ascent: 0,
  descent: 0,
  glyphs: [],
  rules: [],
  italicCorrection: 0
}), v = 65, Y = 90, F = 97, J = 122, H = (t) => t >= v && t <= Y, q = (t) => t >= F && t <= J, z = {
  bold: 119808,
  italic: 119860,
  "bold-italic": 119912,
  script: 119964,
  "bold-script": 120016,
  fraktur: 120068,
  "double-struck": 120120,
  "bold-fraktur": 120172,
  "sans-serif": 120224,
  "bold-sans-serif": 120276,
  "sans-serif-italic": 120328,
  "sans-serif-bold-italic": 120380,
  monospace: 120432
}, tt = {
  italic: { h: 8462 },
  script: {
    B: 8492,
    E: 8496,
    F: 8497,
    H: 8459,
    I: 8464,
    L: 8466,
    M: 8499,
    R: 8475,
    e: 8495,
    g: 8458,
    o: 8500
  },
  fraktur: { C: 8493, H: 8460, I: 8465, R: 8476, Z: 8488 },
  "double-struck": { C: 8450, H: 8461, N: 8469, P: 8473, Q: 8474, R: 8477, Z: 8484 }
}, k = 913, P = 945, et = 969, st = {
  italic: { upper: 120546, lower: 120572 },
  "bold-italic": { upper: 120604, lower: 120630 },
  bold: { upper: 120488, lower: 120514 }
};
function nt(t, e) {
  const s = t.codePointAt(0) ?? 0, n = e ?? "italic";
  if (n === "normal") return s;
  if (H(s) || q(s)) {
    const i = tt[n]?.[t];
    if (i) return i;
    const r = z[n];
    return r === void 0 ? s : H(s) ? r + (s - v) : r + 26 + (s - F);
  }
  const a = st[n];
  if (a) {
    if (s >= k && s <= k + 24) return a.upper + (s - k);
    if (s >= P && s <= et) return a.lower + (s - P);
  }
  return s;
}
function it(t, e) {
  return [...t].length !== 1 ? t : String.fromCodePoint(nt(t, e));
}
const C = { italic: !1, bold: !1 };
function at(t, e) {
  return W(t, e);
}
function f(t, e) {
  switch (t.type) {
    case "row":
      return W(t.children, e);
    case "ident":
      return S(it(t.text, t.variant), C, e);
    case "number":
      return S(t.text, C, e);
    case "op":
      return ht(t.text, e);
    case "text":
      return S(t.text, C, e);
    case "space":
      return Q((t.widthEm ?? 0) * e.style.sizePx);
    case "frac":
      return yt(t.num, t.den, e, t.thickness === "0", t.bevelled === !0);
    case "script":
      return e.style.display && t.base.type === "op" && x.has(t.base.text) ? f(
        { type: "limit", base: t.base, ...t.sub ? { under: t.sub } : {}, ...t.sup ? { over: t.sup } : {} },
        e
      ) : mt(t.base, t.sub, t.sup, e);
    case "radical":
      return wt(t.radicand, t.index, e);
    case "fenced":
      return Mt(t.open, t.close, t.child, e);
    case "limit":
      return St(t.base, t.under, t.over, e);
    case "nary":
      return bt(t, e);
    case "matrix":
      return gt(t.rows, e);
    case "phantom": {
      const s = f(t.child, e);
      return { ...T(), width: s.width, ascent: s.ascent, descent: s.descent };
    }
    case "unknown":
      return S("▯", { italic: !1, bold: !1 }, e);
  }
}
function S(t, e, s) {
  if (t === "") return T();
  const n = s.font.measure(t, s.style.sizePx, e.italic, e.bold);
  return {
    width: n.width,
    ascent: n.ascent,
    descent: n.descent,
    italicCorrection: n.italicCorrection,
    glyphs: [{ x: 0, y: 0, text: t, sizePx: s.style.sizePx, italic: e.italic, bold: e.bold }],
    rules: []
  };
}
const rt = new Set("=≠<>≤≥≈≡∈∉⊂⊆⊃⊇→←↔⇒⇐⇔∼≅∝".split("")), ct = new Set("+−-±∓×÷·∗⋅∪∩∨∧⊕⊗∖".split("")), ot = new Set(",;".split("")), lt = new Set("([{⟨".split("")), pt = new Set(")]}⟩".split(""));
function O(t) {
  if (t.type === "op") {
    const e = t.text;
    if (rt.has(e)) return "rel";
    if (ct.has(e)) return "bin";
    if (ot.has(e)) return "punct";
    if (lt.has(e)) return "open";
    if (pt.has(e)) return "close";
  }
  return t.type === "fenced" ? "close" : "ord";
}
function ut(t, e, s) {
  let n = O(t);
  const a = O(e), r = a === "bin" && !(n === "ord" || n === "close" || n === "punct") ? "ord" : a;
  return n === "bin" && !["ord", "close"].includes(a) && (n = "ord"), n === "rel" || r === "rel" ? s.thickSpace : n === "bin" || r === "bin" ? s.medSpace : n === "op" || r === "op" || n === "punct" ? s.thinSpace : 0;
}
function W(t, e) {
  if (t.length === 0) return dt(e);
  const s = e.font.constants(e.style.sizePx), n = t.map((i) => f(i, e)), a = [0];
  for (let i = 1; i < t.length; i++) a.push(ut(t[i - 1], t[i], s));
  return L(n, a);
}
function dt(t) {
  const e = t.style.sizePx;
  return { width: 0.5 * e, ascent: 0.7 * e, descent: 0, italicCorrection: 0, glyphs: [], rules: [] };
}
function D(t, e) {
  const s = t.font.constants(t.style.sizePx);
  return {
    font: t.font,
    style: {
      sizePx: Math.max(6, t.style.sizePx * s.scriptPercent),
      cramped: e ?? t.style.cramped,
      display: !1
      // scripts are never display style
    }
  };
}
const x = new Set("∑∏∐⋀⋁⋂⋃⨀⨁⨂⨄⨆⨅".split("")), ft = /* @__PURE__ */ new Set([...x, ..."∫∬∭∮∯∰∱∲∳⨋⨍⨎⨏"]);
function $(t, e, s, n) {
  const a = s.font.measure(t, e, !1, !1), i = (a.ascent - a.descent) / 2 - n.axisHeight;
  return {
    width: a.width,
    ascent: a.ascent - i,
    descent: a.descent + i,
    italicCorrection: 0,
    glyphs: [{ x: 0, y: i, text: t, sizePx: e, italic: !1, bold: !1 }],
    rules: []
  };
}
function ht(t, e) {
  if (e.style.display && ft.has(t)) {
    const s = e.font.constants(e.style.sizePx);
    return $(t, s.displayOperatorMinHeight / 0.62, e, s);
  }
  return S(t, C, e);
}
function mt(t, e, s, n) {
  const a = n.font.constants(n.style.sizePx), i = f(t, n), r = D(n), o = s ? f(s, D(n, !0)) : void 0, c = e ? f(e, r) : void 0, u = [i];
  let l = 0;
  if (o) {
    const h = Math.max(a.supShiftUp, i.ascent - 0.25 * r.style.sizePx);
    u.push(y(b(o, i.width + i.italicCorrection), 0, -h)), l = Math.max(l, i.italicCorrection + o.width);
  }
  if (c) {
    let h = Math.max(a.subShiftDown, i.descent + 0.2 * r.style.sizePx);
    if (o) {
      const w = -Math.max(a.supShiftUp, i.ascent - 0.25 * r.style.sizePx) + o.descent;
      h - c.ascent - w < a.supSubGapMin && (h = w + a.supSubGapMin + c.ascent);
    }
    u.push(y(b(c, i.width), 0, h)), l = Math.max(l, c.width);
  }
  return { ...G(u, "left"), width: i.width + l + a.spaceAfterScript };
}
function b(t, e) {
  return {
    ...t,
    glyphs: t.glyphs.map((s) => ({ ...s, x: s.x + e })),
    rules: t.rules.map((s) => ({ ...s, x: s.x + e }))
  };
}
function yt(t, e, s, n, a) {
  const i = s.font.constants(s.style.sizePx), r = f(t, s), o = f(e, { font: s.font, style: { ...s.style, cramped: !0 } });
  if (a)
    return L([r, S("/", { italic: !1, bold: !1 }, s), o]);
  const c = n ? 0 : i.ruleThickness, u = i.axisHeight, l = Math.max(r.width, o.width) + 2 * i.thinSpace, m = Math.min(
    -i.fracNumShiftUp,
    -(u + c / 2) - i.fracNumGapMin - r.descent
  ), h = Math.max(
    i.fracDenShiftDown,
    -(u - c / 2) + i.fracDenGapMin + o.ascent
  ), w = y(B(r, l), 0, m), M = y(B(o, l), 0, h), p = [w, M];
  return c > 0 && p.push(I(l, c, u - c / 2)), { ...G(p, "left"), width: l, italicCorrection: 0 };
}
function B(t, e) {
  return b(t, (e - t.width) / 2);
}
function wt(t, e, s) {
  const n = s.font.constants(s.style.sizePx), a = f(t, { font: s.font, style: { ...s.style, cramped: !0 } }), i = n.radicalRuleThickness, r = n.radicalVerticalGap, o = n.radicalExtraAscender, c = a.ascent + a.descent + r + i, u = s.font.measure("√", Math.max(s.style.sizePx, c * 0.9), !1, !1), l = {
    width: u.width,
    ascent: a.ascent + r + i + o,
    descent: a.descent,
    italicCorrection: 0,
    glyphs: [{ x: 0, y: 0, text: "√", sizePx: Math.max(s.style.sizePx, c * 0.9), italic: !1, bold: !1 }],
    rules: []
  }, m = b(a, u.width), h = b(I(a.width, i, a.ascent + r), u.width), M = { ...G([l, m, h], "left"), width: u.width + a.width };
  if (!e) return M;
  const p = f(e, D(D(s))), d = n.radicalDegreeRaise * c, E = y(p, 0, -d), R = b(M, p.width);
  return { ...G([E, R], "left"), width: p.width + M.width };
}
function Mt(t, e, s, n) {
  const a = n.font.constants(n.style.sizePx), i = f(s, n), r = [];
  return t && r.push(U(t, i, n, a)), r.push(i), e && r.push(U(e, i, n, a)), L(r);
}
function U(t, e, s, n) {
  const a = s.style.sizePx, i = e.ascent + e.descent;
  if (i <= a * 1.05) return S(t, C, s);
  const r = Math.min(a * 3.5, i + 2 * n.ruleThickness);
  return $(t, r, s, n);
}
function St(t, e, s, n) {
  const a = n.font.constants(n.style.sizePx), i = f(t, n), r = D(n), o = Math.max(i.width, e ? f(e, r).width : 0, s ? f(s, r).width : 0), c = [B(i, o)];
  if (s) {
    const l = B(f(s, r), o);
    c.push(y(l, 0, -(i.ascent + a.thinSpace + l.descent)));
  }
  if (e) {
    const l = B(f(e, r), o);
    c.push(y(l, 0, i.descent + a.thinSpace + l.ascent));
  }
  return { ...G(c, "left"), width: o };
}
function bt(t, e) {
  const s = e.font.constants(e.style.sizePx), n = { type: "op", text: t.hideOp ? "" : t.op }, i = e.style.display === !0 && x.has(t.op) ? { type: "limit", base: n, ...t.sub ? { under: t.sub } : {}, ...t.sup ? { over: t.sup } : {} } : { type: "script", base: n, ...t.sub ? { sub: t.sub } : {}, ...t.sup ? { sup: t.sup } : {} };
  return L([f(i, e), f(t.body, e)], [0, t.hideOp ? 0 : s.thinSpace]);
}
function gt(t, e) {
  const s = e.font.constants(e.style.sizePx), n = 2 * s.thickSpace, a = s.thinSpace * 3;
  if (t.length === 0) return T();
  const i = t.map((p) => p.map((d) => f(d, e))), r = Math.max(...i.map((p) => p.length));
  if (r === 0) return T();
  const o = [];
  for (let p = 0; p < r; p++) o[p] = Math.max(0, ...i.map((d) => d[p] ? d[p].width : 0));
  const c = i.map((p) => ({
    ascent: Math.max(0, ...p.map((d) => d.ascent)),
    descent: Math.max(0, ...p.map((d) => d.descent))
  })), u = c.reduce((p, d) => p + d.ascent + d.descent, 0) + a * (t.length - 1), l = s.axisHeight;
  let m = -(u / 2) - l;
  const h = [];
  for (let p = 0; p < i.length; p++) {
    const d = c[p], E = m + d.ascent;
    let R = 0;
    for (let g = 0; g < r; g++) {
      const A = i[p][g];
      A && h.push(y(b(B(A, o[g]), R), 0, E)), R += o[g] + n;
    }
    m += d.ascent + d.descent + a;
  }
  const w = o.reduce((p, d) => p + d, 0) + n * (r - 1);
  return { ...G(h, "left"), width: w };
}
const Bt = {
  axisHeight: 0.258,
  ruleThickness: 0.068,
  scriptPercent: 0.7,
  scriptScriptPercent: 0.55,
  fracNumShiftUp: 0.585,
  fracDenShiftDown: 0.585,
  fracNumGapMin: 0.068,
  fracDenGapMin: 0.068,
  supShiftUp: 0.36,
  subShiftDown: 0.21,
  supSubGapMin: 0.15,
  spaceAfterScript: 0.04,
  upperLimitGapMin: 0.135,
  upperLimitBaselineRiseMin: 0.3,
  lowerLimitGapMin: 0.135,
  lowerLimitBaselineDropMin: 0.67,
  radicalVerticalGap: 0.085,
  radicalRuleThickness: 0.068,
  radicalExtraAscender: 0.078,
  radicalDegreeRaise: 0.55,
  displayOperatorMinHeight: 1.8
};
function Gt(t) {
  const e = t / 18, s = Math.max(0.5, 0.04 * t);
  return {
    axisHeight: 0.25 * t,
    ruleThickness: s,
    scriptPercent: 0.7,
    scriptScriptPercent: 0.5,
    fracNumShiftUp: 0.45 * t,
    fracDenShiftDown: 0.55 * t,
    fracNumGapMin: 3 * s,
    fracDenGapMin: 3 * s,
    supShiftUp: 0.42 * t,
    subShiftDown: 0.2 * t,
    supSubGapMin: 4 * s,
    spaceAfterScript: 0.5 * e,
    radicalRuleThickness: s,
    radicalVerticalGap: 1.5 * s,
    radicalExtraAscender: s,
    radicalDegreeRaise: 0.6,
    thinSpace: 3 * e,
    medSpace: 4 * e,
    thickSpace: 5 * e,
    displayOperatorMinHeight: 1.8 * t,
    upperLimitGapMin: 0.2 * t,
    lowerLimitGapMin: 0.2 * t,
    upperLimitBaselineRise: 0.3 * t,
    lowerLimitBaselineDrop: 0.6 * t
  };
}
function Ct(t) {
  const e = Bt, s = t / 18;
  return {
    axisHeight: e.axisHeight * t,
    ruleThickness: e.ruleThickness * t,
    scriptPercent: e.scriptPercent,
    scriptScriptPercent: e.scriptScriptPercent,
    fracNumShiftUp: e.fracNumShiftUp * t,
    fracDenShiftDown: e.fracDenShiftDown * t,
    fracNumGapMin: e.fracNumGapMin * t,
    fracDenGapMin: e.fracDenGapMin * t,
    supShiftUp: e.supShiftUp * t,
    subShiftDown: e.subShiftDown * t,
    supSubGapMin: e.supSubGapMin * t,
    spaceAfterScript: e.spaceAfterScript * t,
    radicalRuleThickness: e.radicalRuleThickness * t,
    radicalVerticalGap: e.radicalVerticalGap * t,
    radicalExtraAscender: e.radicalExtraAscender * t,
    radicalDegreeRaise: e.radicalDegreeRaise,
    thinSpace: 3 * s,
    medSpace: 4 * s,
    thickSpace: 5 * s,
    displayOperatorMinHeight: e.displayOperatorMinHeight * t,
    upperLimitGapMin: e.upperLimitGapMin * t,
    lowerLimitGapMin: e.lowerLimitGapMin * t,
    upperLimitBaselineRise: e.upperLimitBaselineRiseMin * t,
    lowerLimitBaselineDrop: e.lowerLimitBaselineDropMin * t
  };
}
function Dt(t) {
  const e = X(Z(t)).clone, s = (a, i, r) => `${i ? "italic " : ""}${r ? "700" : "400"} ${a}px ${e}`;
  return {
    family: e,
    measure(a, i, r, o) {
      const c = s(i, r, o), u = K(a, c), l = V(c), m = r ? Math.min(0.12 * i, 0.15 * u) : 0;
      return { width: u, ascent: l.ascent, descent: l.descent, italicCorrection: m };
    },
    constants: e === j ? Ct : Gt
  };
}
const Et = 22, _ = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new WeakMap();
function Rt(t) {
  let e = _.get(t);
  return e || (e = Dt(t), _.set(t, e)), e;
}
function kt(t, e, s) {
  const n = `${e}|${s}`;
  let a = N.get(t);
  if (a) {
    const r = a.get(n);
    if (r) return r;
  } else
    a = /* @__PURE__ */ new Map(), N.set(t, a);
  const i = at(t.root.children, {
    font: Rt(e),
    style: { sizePx: s, cramped: !1, display: t.display }
  });
  return a.set(n, i), i;
}
export {
  Et as E,
  kt as e
};
