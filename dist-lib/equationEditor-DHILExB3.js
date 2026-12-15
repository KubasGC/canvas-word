import { ai as Q } from "./paintStyle-BQ5I26jn.js";
import { i as ee, m as te } from "./wordcanvas-B7d42hGu.js";
import { p as j } from "./parse-DrrxH6Hx.js";
import { e as n, a as $ } from "./xmlWrite-LLOo-d4g.js";
import { G as re, O as oe, B as ae, A as ie, l as D } from "./latex-VLiTKTgE.js";
import { e as ne } from "./equationLayout-CVRW6qSo.js";
import { p as ce } from "./editorApp-DLE0wsjR.js";
const se = "http://www.w3.org/1998/Math/MathML";
function Z(e) {
  return n(
    "math",
    { xmlns: se, display: e.display ? "block" : "inline" },
    e.root.children.map(i).join("")
  );
}
function de(e) {
  return e && e !== "italic" ? { mathvariant: e } : void 0;
}
function le(e) {
  return e ? { mathvariant: e } : void 0;
}
function i(e) {
  switch (e.type) {
    case "row":
      return n("mrow", void 0, e.children.map(i).join(""));
    case "ident":
      return n("mi", de(e.variant), $(e.text));
    case "number":
      return n("mn", le(e.variant), $(e.text));
    case "op": {
      const t = {};
      return e.stretchy !== void 0 && (t.stretchy = String(e.stretchy)), e.form && (t.form = e.form), n("mo", Object.keys(t).length ? t : void 0, $(e.text));
    }
    case "text":
      return n("mtext", void 0, $(e.text));
    case "space":
      return n("mspace", e.widthEm !== void 0 ? { width: `${e.widthEm}em` } : void 0);
    case "frac": {
      const t = {};
      return e.bevelled && (t.bevelled = "true"), e.thickness === "0" && (t.linethickness = "0"), n(
        "mfrac",
        Object.keys(t).length ? t : void 0,
        i(e.num) + i(e.den)
      );
    }
    case "script":
      return e.sub && e.sup ? n("msubsup", void 0, i(e.base) + i(e.sub) + i(e.sup)) : e.sup ? n("msup", void 0, i(e.base) + i(e.sup)) : e.sub ? n("msub", void 0, i(e.base) + i(e.sub)) : i(e.base);
    case "radical":
      return e.index ? n("mroot", void 0, i(e.radicand) + i(e.index)) : n("msqrt", void 0, i(e.radicand));
    case "fenced": {
      const t = { open: e.open, close: e.close };
      return e.separators !== void 0 && (t.separators = e.separators), n("mfenced", t, i(e.child));
    }
    case "limit": {
      const t = e.accent ? { accent: "true" } : void 0, r = e.accentUnder ? { accentunder: "true" } : void 0;
      if (e.under && e.over) {
        const c = { ...t, ...r };
        return n(
          "munderover",
          Object.keys(c).length ? c : void 0,
          i(e.base) + i(e.under) + i(e.over)
        );
      }
      return e.over ? n("mover", t, i(e.base) + i(e.over)) : e.under ? n("munder", r, i(e.base) + i(e.under)) : i(e.base);
    }
    case "nary": {
      const t = { type: "op", text: e.op, stretchy: !1 }, r = e.hideOp ? { type: "row", children: [] } : { type: "script", base: t, ...e.sub ? { sub: e.sub } : {}, ...e.sup ? { sup: e.sup } : {} };
      return n("mrow", void 0, i(r) + i(e.body));
    }
    case "matrix":
      return n(
        "mtable",
        void 0,
        e.rows.map((t) => n("mtr", void 0, t.map((r) => n("mtd", void 0, i(r))).join(""))).join("")
      );
    case "phantom":
      return n("mphantom", void 0, i(e.child));
    case "unknown":
      return e.mathml ?? n("merror", void 0, n("mtext", void 0, "?"));
  }
}
function C(e) {
  const t = {};
  for (const [r, c] of Object.entries(e)) c in t || (t[c] = "\\" + r);
  return t;
}
const me = C(re), V = C(oe), k = C(ae), ue = C(ie), I = {
  "double-struck": "mathbb",
  bold: "mathbf",
  "bold-italic": "boldsymbol",
  normal: "mathrm",
  "sans-serif": "mathsf",
  monospace: "mathtt",
  script: "mathcal",
  fraktur: "mathfrak",
  // Compound variants fromOmml can emit (m:scr + m:sty). LaTeX has no single
  // command for the bold/italic-qualified families, so we map to the family
  // command — the alphanumeric style survives; the bold/italic qualifier is the
  // documented lossy edge (better than dropping back to a plain identifier).
  "bold-fraktur": "mathfrak",
  "bold-script": "mathcal",
  "bold-sans-serif": "mathsf",
  "sans-serif-italic": "mathsf",
  "sans-serif-bold-italic": "mathsf"
}, pe = {
  "(": "pmatrix",
  "[": "bmatrix",
  "{": "Bmatrix",
  "|": "vmatrix",
  "‖": "Vmatrix"
};
function P(e) {
  switch (e.type) {
    case "row": {
      const t = e.children.map(P);
      return { tex: t.map((r) => r.tex).join(" "), tight: t.length <= 1 };
    }
    case "ident": {
      const t = me[e.text] ?? e.text;
      return e.variant && e.variant !== "italic" && I[e.variant] ? { tex: `\\${I[e.variant]}{${t}}`, tight: !0 } : { tex: t, tight: [...t].length === 1 };
    }
    case "number": {
      const t = e.variant === "italic" ? "mathit" : e.variant ? I[e.variant] : void 0;
      return t ? { tex: `\\${t}{${e.text}}`, tight: !0 } : { tex: e.text, tight: [...e.text].length === 1 };
    }
    case "op":
      return { tex: V[e.text] ?? k[e.text] ?? e.text, tight: [...e.text].length === 1 };
    case "text":
      return { tex: `\\text{${fe(e.text)}}`, tight: !0 };
    case "space":
      return { tex: he(e.widthEm ?? 0), tight: !0 };
    case "frac":
      return {
        tex: (e.thickness === "0" ? "\\binom" : "\\frac") + `{${u(e.num)}}{${u(e.den)}}`,
        tight: !0
      };
    case "script": {
      const t = X(e.base), r = e.sub !== void 0 ? `_{${u(e.sub)}}` : "", c = e.sup !== void 0 ? `^{${u(e.sup)}}` : "";
      return { tex: `${t}${r}${c}`, tight: !1 };
    }
    case "radical":
      return {
        tex: e.index ? `\\sqrt[${u(e.index)}]{${u(e.radicand)}}` : `\\sqrt{${u(e.radicand)}}`,
        tight: !0
      };
    case "fenced":
      return { tex: be(e), tight: !0 };
    case "limit": {
      if (e.accent && e.over && (e.over.type === "op" || e.over.type === "ident")) {
        const r = ue[e.over.text];
        if (r) return { tex: `${r}{${u(e.base)}}`, tight: !0 };
      }
      if (e.base.type === "op" && e.base.text in k) {
        const r = e.under !== void 0 ? `_{${u(e.under)}}` : "", c = e.over !== void 0 ? `^{${u(e.over)}}` : "";
        return { tex: `${k[e.base.text]}${r}${c}`, tight: !1 };
      }
      let t = X(e.base);
      return e.under && (t = `\\underset{${u(e.under)}}{${t}}`), e.over && (t = `\\overset{${u(e.over)}}{${t}}`), { tex: t, tight: !0 };
    }
    case "nary": {
      const t = k[e.op] ?? V[e.op] ?? e.op, r = e.sub !== void 0 ? `_{${u(e.sub)}}` : "", c = e.sup !== void 0 ? `^{${u(e.sup)}}` : "";
      return { tex: `${t}${r}${c} ${u(e.body)}`, tight: !1 };
    }
    case "matrix":
      return { tex: J(e.rows, "matrix"), tight: !0 };
    case "phantom":
      return { tex: `\\phantom{${u(e.child)}}`, tight: !0 };
    case "unknown":
      return { tex: "\\square", tight: !0 };
  }
}
const xe = {
  "\\": "\\textbackslash{}",
  "~": "\\textasciitilde{}",
  "^": "\\textasciicircum{}",
  "{": "\\{",
  "}": "\\}",
  $: "\\$",
  "&": "\\&",
  "#": "\\#",
  _: "\\_",
  "%": "\\%"
};
function fe(e) {
  let t = "";
  for (const r of e) t += xe[r] ?? r;
  return t;
}
function u(e) {
  return P(e).tex;
}
function X(e) {
  const { tex: t, tight: r } = P(e);
  return r ? t : `{${t}}`;
}
function he(e) {
  return e >= 2 ? "\\qquad" : e >= 1 ? "\\quad" : e >= 0.27 ? "\\;" : e >= 0.2 ? "\\:" : e > 0 ? "\\," : e < 0 ? "\\!" : "";
}
function be(e) {
  if (e.child.type === "matrix") {
    const c = e.open === "{" && !e.close ? "cases" : pe[e.open];
    if (c) return J(e.child.rows, c);
  }
  const t = e.open || ".", r = e.close || ".";
  return `\\left${G(t)} ${u(e.child)} \\right${G(r)}`;
}
function G(e) {
  return e === "{" || e === "}" ? "\\" + e : e === "‖" ? "\\|" : e === "⟨" ? "\\langle" : e === "⟩" ? "\\rangle" : e === "⌊" ? "\\lfloor" : e === "⌋" ? "\\rfloor" : e === "⌈" ? "\\lceil" : e === "⌉" ? "\\rceil" : e;
}
function J(e, t) {
  const r = e.map((c) => c.map(u).join(" & ")).join(" \\\\ ");
  return `\\begin{${t}} ${r} \\end{${t}}`;
}
function Y(e) {
  return e.children.map(u).join(" ").trim();
}
const K = Q, we = 26, W = "e.g.  \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}", U = "<math> … </math>", ge = "Type LaTeX math: \\frac{}{}, ^{}, _{}, \\sqrt{}, \\sum, \\int, \\alpha, \\left( \\right), \\begin{bmatrix}…\\end{bmatrix}. Click a template or symbol to insert.", ve = "Edit Presentation MathML directly: <mi> variables, <mn> numbers, <mo> operators, <mfrac>, <msup>, <msqrt>…", ye = `
.cw-eqe{position:fixed;z-index:1002;width:520px;max-width:94vw;background:#fff;border:1px solid #d0d5dd;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.22);font:13px/1.4 system-ui,sans-serif;color:#1a1a2e;display:flex;flex-direction:column;overflow:hidden;}
.cw-eqe-head{display:flex;align-items:center;gap:6px;padding:9px 12px;background:#f5f7fa;border-bottom:1px solid #e6e9ee;font-weight:600;}
.cw-eqe-head .t{flex:1;}
.cw-eqe-x{cursor:pointer;border:none;background:none;font-size:18px;line-height:1;color:#8a9099;padding:2px 4px;border-radius:4px;}
.cw-eqe-x:hover{background:#e6e9ee;color:#1a1a2e;}
.cw-eqe-body{padding:12px;display:flex;flex-direction:column;gap:10px;}
.cw-eqe-palette{display:flex;flex-wrap:wrap;gap:4px;}
.cw-eqe-palette button{cursor:pointer;border:1px solid #d0d5dd;background:#fff;border-radius:5px;padding:3px 7px;font-size:14px;min-width:30px;}
.cw-eqe-palette button:hover{background:#eef2f7;border-color:#9aa4b2;}
.cw-eqe-ta{width:100%;box-sizing:border-box;min-height:120px;font:12px/1.45 Consolas,ui-monospace,monospace;border:1px solid #d0d5dd;border-radius:6px;padding:8px;resize:vertical;}
.cw-eqe-prevwrap{border:1px solid #e6e9ee;border-radius:6px;background:#fafbfc;min-height:64px;display:flex;align-items:center;justify-content:center;padding:8px;overflow:auto;}
.cw-eqe-err{color:#b23b34;font-size:12px;min-height:0;}
.cw-eqe-foot{display:flex;justify-content:flex-end;gap:8px;padding:10px 12px;border-top:1px solid #e6e9ee;background:#fafbfc;}
.cw-eqe-foot button{cursor:pointer;border-radius:6px;padding:6px 14px;font-size:13px;border:1px solid #d0d5dd;background:#fff;}
.cw-eqe-foot .primary{background:#2f6fed;border-color:#2f6fed;color:#fff;font-weight:600;}
.cw-eqe-hint{font-size:11px;color:#8a9099;}
`, Ee = [
  { label: "x/y", title: "Fraction", latex: "\\frac{}{}", mml: "<mfrac><mrow></mrow><mrow></mrow></mfrac>" },
  { label: "x²", title: "Superscript", latex: "^{}", mml: "<msup><mrow></mrow><mrow></mrow></msup>" },
  { label: "xₙ", title: "Subscript", latex: "_{}", mml: "<msub><mrow></mrow><mrow></mrow></msub>" },
  { label: "√", title: "Square root", latex: "\\sqrt{}", mml: "<msqrt><mrow></mrow></msqrt>" },
  { label: "ⁿ√", title: "nth root", latex: "\\sqrt[]{}", mml: "<mroot><mrow></mrow><mrow></mrow></mroot>" },
  { label: "(◻)", title: "Parentheses", latex: "\\left(\\right)", mml: '<mfenced open="(" close=")"><mrow></mrow></mfenced>' },
  { label: "∑", title: "Summation with limits", latex: "\\sum_{}^{}", mml: "<munderover><mo>∑</mo><mrow></mrow><mrow></mrow></munderover>" },
  { label: "∫", title: "Integral with limits", latex: "\\int_{}^{}", mml: "<munderover><mo>∫</mo><mrow></mrow><mrow></mrow></munderover>" },
  { label: "[ ]", title: "2×2 matrix", latex: "\\begin{bmatrix} & \\\\ & \\end{bmatrix}", mml: '<mfenced open="[" close="]"><mtable><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr></mtable></mfenced>' }
], qe = ["π", "∞", "±", "×", "÷", "≤", "≥", "≠", "≈", "→", "α", "β", "θ", "λ", "μ", "Σ", "Δ", "∂", "∇", "∈"];
function _e(e) {
  ee("cw-equation-editor", ye);
  const t = new AbortController(), r = document.createElement("div");
  r.style.cssText = "position:fixed;inset:0;z-index:1001;";
  const c = document.createElement("div");
  c.className = "cw-eqe", c.addEventListener("mousedown", (o) => o.stopPropagation());
  const b = document.createElement("div");
  b.className = "cw-eqe-head", b.innerHTML = `<span class="t">${e.editing ? "Edit equation" : "Insert equation"}</span>`;
  const w = document.createElement("button");
  w.className = "cw-eqe-x", w.textContent = "×", w.title = "Close", b.appendChild(w);
  const M = document.createElement("div");
  M.className = "cw-eqe-body";
  let p = "latex", L = "";
  if (e.initialMathml)
    try {
      L = Y(j(e.initialMathml).root);
    } catch {
      L = e.initialMathml, p = "mathml";
    }
  const T = document.createElement("div");
  T.className = "cw-eqe-hint";
  const z = (o, a) => {
    const s = document.createElement("label");
    s.style.cssText = "margin-right:14px;cursor:pointer;font-weight:600;";
    const l = document.createElement("input");
    return l.type = "radio", l.name = "cw-eqe-input", l.checked = p === a, l.style.marginRight = "4px", l.addEventListener("change", () => {
      if (!l.checked || p === a) return;
      const m = d.value.trim();
      if (m)
        try {
          const h = p === "latex" ? D(m) : j(m).root;
          d.value = a === "latex" ? Y(h) : Z({ root: h, display: E });
        } catch {
        }
      p = a, d.placeholder = p === "latex" ? W : U, H(), g();
    }), s.append(l, document.createTextNode(o)), s;
  };
  T.append(z("LaTeX", "latex"), z("MathML", "mathml"));
  const y = document.createElement("div");
  y.className = "cw-eqe-palette";
  const d = document.createElement("textarea");
  d.className = "cw-eqe-ta", d.spellcheck = !1, d.value = L, d.placeholder = p === "latex" ? W : U;
  const F = (o) => {
    const a = d.selectionStart ?? d.value.length, s = d.selectionEnd ?? d.value.length;
    d.value = d.value.slice(0, a) + o + d.value.slice(s);
    const l = p === "latex" ? o.indexOf("{}") : o.indexOf("></"), m = l >= 0 ? a + l + 1 : a + o.length;
    d.setSelectionRange(m, m), d.focus(), g();
  };
  for (const o of Ee) {
    const a = document.createElement("button");
    a.textContent = o.label, a.title = o.title, a.addEventListener("click", () => F(p === "latex" ? o.latex : o.mml)), y.appendChild(a);
  }
  for (const o of qe) {
    const a = document.createElement("button");
    a.textContent = o, a.title = `Insert ${o}`, a.addEventListener("click", () => F(p === "latex" ? o : `<mo>${o}</mo>`)), y.appendChild(a);
  }
  let E = e.initialDisplay ?? !0;
  const N = document.createElement("div");
  if (N.className = "cw-eqe-hint", !e.editing) {
    const o = (a, s) => {
      const l = document.createElement("label");
      l.style.cssText = "margin-right:14px;cursor:pointer;";
      const m = document.createElement("input");
      return m.type = "radio", m.name = "cw-eqe-mode", m.checked = E === s, m.style.marginRight = "4px", m.addEventListener("change", () => {
        m.checked && (E = s, g());
      }), l.append(m, document.createTextNode(a)), l;
    };
    N.append(o("Display (own line)", !0), o("Inline (in text)", !1));
  }
  const _ = document.createElement("div");
  _.className = "cw-eqe-hint";
  const H = () => {
    _.textContent = p === "latex" ? ge : ve;
  };
  H();
  const A = document.createElement("div");
  A.className = "cw-eqe-prevwrap";
  const x = document.createElement("canvas");
  A.appendChild(x);
  const f = document.createElement("div");
  f.className = "cw-eqe-err", M.append(T, y, N, d, _, A, f);
  const S = document.createElement("div");
  S.className = "cw-eqe-foot";
  const R = document.createElement("button");
  R.textContent = "Cancel";
  const q = document.createElement("button");
  q.className = "primary", q.textContent = e.editing ? "Apply" : "Insert", S.append(R, q), c.append(b, M, S), r.appendChild(c), document.body.appendChild(r);
  function B() {
    const o = d.value.trim();
    if (!o) return null;
    try {
      return { root: p === "latex" ? D(o) : j(o).root, display: E };
    } catch {
      return null;
    }
  }
  function g() {
    const o = B(), a = x.getContext("2d");
    if (!o || !a) {
      f.textContent = o ? "" : "Could not parse — check the syntax.", a && a.clearRect(0, 0, x.width, x.height);
      return;
    }
    f.textContent = "";
    try {
      const s = ne(o, K, we), l = 14, m = window.devicePixelRatio || 1, h = Math.max(40, s.width + 2 * l), O = Math.max(36, s.ascent + s.descent + 2 * l);
      x.width = Math.ceil(h * m), x.height = Math.ceil(O * m), x.style.width = `${h}px`, x.style.height = `${O}px`, a.setTransform(m, 0, 0, m, 0, 0), a.clearRect(0, 0, h, O), ce(a, { box: s, width: s.width, height: s.ascent + s.descent, baseline: s.ascent }, l, l + s.ascent, K, "#1a1a2e");
    } catch (s) {
      f.textContent = `Render error: ${s instanceof Error ? s.message : String(s)}`;
    }
  }
  d.addEventListener("input", g);
  const v = () => {
    t.abort(), r.remove();
  };
  return w.addEventListener("click", v), R.addEventListener("click", v), q.addEventListener("click", () => {
    const o = B();
    if (!o) {
      f.textContent = "Fix the MathML before inserting.";
      return;
    }
    e.onApply(o), v();
  }), document.addEventListener("keydown", (o) => {
    o.key === "Escape" && v();
  }, { signal: t.signal, capture: !0 }), te({ backdrop: r, modal: c, handle: b, signal: t.signal, noDrag: ".cw-eqe-x" }), g(), d.focus(), { close: v };
}
function Ae(e) {
  return Z(e);
}
export {
  Ae as equationToMathmlString,
  _e as showEquationEditor
};
