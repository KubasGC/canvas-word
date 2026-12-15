import { e as t } from "./xmlWrite-LLOo-d4g.js";
import { b4 as v } from "./paintStyle-BQ5I26jn.js";
const d = (i) => Number.isFinite(i) ? i : 0, a = (i) => Math.round(d(i) * 15), h = (i) => Math.round(d(i) * 1.5), X = (i) => Math.round(d(i) * 9525), T = (i) => Math.max(2, Math.round(d(i) * 6)), g = (i) => Math.round(d(i) * 240), m = { left: "left", center: "center", right: "right", justify: "both" }, B = { left: "left", center: "center", right: "right", decimal: "decimal" }, F = { dot: "dot", dash: "hyphen", underscore: "underscore" }, u = (i) => {
  if (i === "auto") return "auto";
  const e = i.replace(/^#/, "").toLowerCase();
  return /^[0-9a-f]{3}$/.test(e) ? e.replace(/(.)/g, "$1$1") : e;
};
function w(i, e) {
  if (!e) return "";
  const n = e.style === "double" ? "double" : e.style === "dashed" ? "dashed" : e.style === "dotted" ? "dotted" : "single";
  return t("w:" + i, { "w:val": n, "w:sz": T(e.widthPx), "w:space": 0, "w:color": u(e.color) });
}
function E(i) {
  const e = /^<([\w]+:[\w]+)/.exec(i);
  return e ? e[1] : "";
}
function p(i, e) {
  const n = new Map(e.map((o, r) => [o, r]));
  return i.map((o, r) => ({ c: o, i: r, r: n.get(E(o)) ?? Number.MAX_SAFE_INTEGER })).sort((o, r) => o.r - r.r || o.i - r.i).map((o) => o.c);
}
const j = [
  "w:pStyle",
  "w:keepNext",
  "w:keepLines",
  "w:pageBreakBefore",
  "w:framePr",
  "w:widowControl",
  "w:numPr",
  "w:suppressLineNumbers",
  "w:pBdr",
  "w:shd",
  "w:tabs",
  "w:suppressAutoHyphens",
  "w:kinsoku",
  "w:wordWrap",
  "w:overflowPunct",
  "w:topLinePunct",
  "w:autoSpaceDE",
  "w:autoSpaceDN",
  "w:bidi",
  "w:adjustRightInd",
  "w:snapToGrid",
  "w:spacing",
  "w:ind",
  "w:contextualSpacing",
  "w:mirrorIndents",
  "w:suppressOverlap",
  "w:jc",
  "w:textDirection",
  "w:textAlignment",
  "w:textboxTightWrap",
  "w:outlineLvl",
  "w:divId",
  "w:cnfStyle",
  "w:rPr",
  "w:sectPr",
  "w:pPrChange"
], P = [
  "w:rStyle",
  "w:rFonts",
  "w:b",
  "w:bCs",
  "w:i",
  "w:iCs",
  "w:caps",
  "w:smallCaps",
  "w:strike",
  "w:dstrike",
  "w:outline",
  "w:shadow",
  "w:emboss",
  "w:imprint",
  "w:noProof",
  "w:snapToGrid",
  "w:vanish",
  "w:webHidden",
  "w:color",
  "w:spacing",
  "w:w",
  "w:kern",
  "w:position",
  "w:sz",
  "w:szCs",
  "w:highlight",
  "w:u",
  "w:effect",
  "w:bdr",
  "w:shd",
  "w:fitText",
  "w:vertAlign",
  "w:rtl",
  "w:cs",
  "w:em",
  "w:lang",
  "w:eastAsianLayout",
  "w:specVanish",
  "w:oMath",
  "w:rPrChange"
], O = [
  "w:cnfStyle",
  "w:tcW",
  "w:gridSpan",
  "w:hMerge",
  "w:vMerge",
  "w:tcBorders",
  "w:shd",
  "w:noWrap",
  "w:tcMar",
  "w:textDirection",
  "w:tcFitText",
  "w:vAlign",
  "w:hideMark",
  "w:cellIns",
  "w:cellDel",
  "w:cellMerge",
  "w:tcPrChange"
], G = [
  "w:headerReference",
  "w:footerReference",
  "w:footnotePr",
  "w:endnotePr",
  "w:type",
  "w:pgSz",
  "w:pgMar",
  "w:paperSrc",
  "w:pgBorders",
  "w:lnNumType",
  "w:pgNumType",
  "w:cols",
  "w:formProt",
  "w:vAlign",
  "w:noEndnote",
  "w:titlePg",
  "w:textDirection",
  "w:bidi",
  "w:rtlGutter",
  "w:docGrid",
  "w:printerSettings",
  "w:sectPrChange"
];
function b(i) {
  if (!i.underline) return { "w:val": "none" };
  const e = { "w:val": i.underlineStyle ?? "single" };
  return i.underlineColor && (e["w:color"] = u(i.underlineColor)), e;
}
const M = (i) => w("bdr", i);
function x(i) {
  const e = [];
  if (i.doubleStrikethrough !== void 0 && e.push(t("w:dstrike", { "w:val": i.doubleStrikethrough ? "1" : "0" })), i.outline !== void 0 && e.push(t("w:outline", { "w:val": i.outline ? "1" : "0" })), i.shadow !== void 0 && e.push(t("w:shadow", { "w:val": i.shadow ? "1" : "0" })), i.emboss !== void 0 && e.push(t("w:emboss", { "w:val": i.emboss ? "1" : "0" })), i.imprint !== void 0 && e.push(t("w:imprint", { "w:val": i.imprint ? "1" : "0" })), i.snapToGrid !== void 0 && e.push(t("w:snapToGrid", { "w:val": i.snapToGrid ? "1" : "0" })), i.lang) {
    const n = {};
    i.lang.val && (n["w:val"] = i.lang.val), i.lang.eastAsia && (n["w:eastAsia"] = i.lang.eastAsia), i.lang.bidi && (n["w:bidi"] = i.lang.bidi), Object.keys(n).length > 0 && e.push(t("w:lang", n));
  }
  return i.widthScalePct !== void 0 && e.push(t("w:w", { "w:val": i.widthScalePct })), i.kerningMinPx !== void 0 && e.push(t("w:kern", { "w:val": h(i.kerningMinPx) })), i.positionPx !== void 0 && e.push(t("w:position", { "w:val": h(i.positionPx) })), i.runBorder && e.push(M(i.runBorder)), i.fitTextPx !== void 0 && e.push(t("w:fitText", { "w:val": a(i.fitTextPx) })), i.emphasisMark && e.push(t("w:em", { "w:val": i.emphasisMark })), e;
}
const f = (i) => i ? (i.split(",")[0] ?? "").trim() : "";
function S(i, e, n) {
  const o = f(i), r = f(e) || o, l = f(n);
  if (!o && !r && !l) return "";
  const s = {};
  return o && (s["w:ascii"] = o, s["w:hAnsi"] = o), r && (s["w:cs"] = r), l && (s["w:eastAsia"] = l), t("w:rFonts", s);
}
function y(i) {
  const e = [];
  i.charStyleId && e.push(t("w:rStyle", { "w:val": i.charStyleId }));
  const n = S(i.fontFamily, i.fontFamilyComplexScript, i.fontFamilyEastAsia);
  if (n && e.push(n), e.push(t("w:b", { "w:val": i.bold ? "1" : "0" })), e.push(t("w:i", { "w:val": i.italic ? "1" : "0" })), i.caps !== void 0 && e.push(t("w:caps", { "w:val": i.caps ? "1" : "0" })), i.smallCaps !== void 0 && e.push(t("w:smallCaps", { "w:val": i.smallCaps ? "1" : "0" })), e.push(t("w:strike", { "w:val": i.strikethrough ? "1" : "0" })), i.hidden && e.push(t("w:vanish", { "w:val": "1" })), e.push(t("w:color", { "w:val": u(i.color) })), e.push(t("w:sz", { "w:val": h(i.fontSizePx) })), e.push(t("w:szCs", { "w:val": h(i.fontSizePx) })), e.push(t("w:u", b(i))), i.letterSpacingPx !== void 0 && e.push(t("w:spacing", { "w:val": a(i.letterSpacingPx) })), i.highlightColor) {
    const o = v[i.highlightColor.toLowerCase()];
    o && e.push(t("w:highlight", { "w:val": o }));
  } else i.highlightCleared && e.push(t("w:highlight", { "w:val": "none" }));
  return i.verticalAlign && e.push(t("w:vertAlign", { "w:val": i.verticalAlign === "super" ? "superscript" : "subscript" })), e.push(...x(i)), i.rtl === !0 ? e.push(t("w:rtl")) : i.rtl === !1 && e.push(t("w:rtl", { "w:val": "0" })), t("w:rPr", void 0, p(e, P).join(""));
}
function _(i) {
  const e = [];
  i.direction === "rtl" ? e.push(t("w:bidi")) : i.direction === "ltr" && e.push(t("w:bidi", { "w:val": "0" }));
  const n = i.lineRule !== void 0 && i.lineHeightPx !== void 0, o = {
    "w:before": a(i.spaceBeforePx),
    "w:after": a(i.spaceAfterPx),
    "w:line": n ? a(i.lineHeightPx) : g(i.lineHeight),
    "w:lineRule": n ? i.lineRule : "auto"
  };
  i.spaceBeforeAuto && (o["w:beforeAutospacing"] = "1"), i.spaceAfterAuto && (o["w:afterAutospacing"] = "1"), e.push(t("w:spacing", o));
  const r = {};
  return i.indentLeftPx && (r["w:left"] = a(i.indentLeftPx)), i.indentRightPx && (r["w:right"] = a(i.indentRightPx)), i.indentFirstLinePx > 0 ? r["w:firstLine"] = a(i.indentFirstLinePx) : i.indentFirstLinePx < 0 && (r["w:hanging"] = a(-i.indentFirstLinePx)), Object.keys(r).length > 0 && e.push(t("w:ind", r)), i.contextualSpacing === !0 ? e.push(t("w:contextualSpacing")) : i.contextualSpacing === !1 && e.push(t("w:contextualSpacing", { "w:val": "0" })), e.push(t("w:jc", { "w:val": m[i.align] })), i.tabStops && i.tabStops.length > 0 && e.push(t("w:tabs", void 0, i.tabStops.map(A).join(""))), e;
}
function A(i) {
  return i.cleared ? t("w:tab", { "w:val": "clear", "w:pos": a(i.posPx) }) : t("w:tab", {
    "w:val": i.align ? B[i.align] ?? "left" : "left",
    "w:pos": a(i.posPx),
    "w:leader": i.leader && i.leader !== "none" ? F[i.leader] : void 0
  });
}
function C(i) {
  const e = [];
  if (i.fontFamily || i.fontFamilyComplexScript || i.fontFamilyEastAsia) {
    const n = S(i.fontFamily, i.fontFamilyComplexScript, i.fontFamilyEastAsia);
    n && e.push(n);
  }
  if (i.bold !== void 0 && e.push(t("w:b", { "w:val": i.bold ? "1" : "0" })), i.italic !== void 0 && e.push(t("w:i", { "w:val": i.italic ? "1" : "0" })), i.caps !== void 0 && e.push(t("w:caps", { "w:val": i.caps ? "1" : "0" })), i.smallCaps !== void 0 && e.push(t("w:smallCaps", { "w:val": i.smallCaps ? "1" : "0" })), i.strikethrough !== void 0 && e.push(t("w:strike", { "w:val": i.strikethrough ? "1" : "0" })), i.color && e.push(t("w:color", { "w:val": u(i.color) })), i.fontSizePx !== void 0) {
    const n = Math.round(i.fontSizePx * 1.5);
    e.push(t("w:sz", { "w:val": n })), e.push(t("w:szCs", { "w:val": n }));
  }
  if (i.underline !== void 0 && e.push(t("w:u", b(i))), i.highlightColor) {
    const n = v[i.highlightColor.toLowerCase()];
    n && e.push(t("w:highlight", { "w:val": n }));
  }
  return i.verticalAlign && e.push(t("w:vertAlign", { "w:val": i.verticalAlign === "super" ? "superscript" : "subscript" })), e.push(...x(i)), e.length > 0 ? t("w:rPr", void 0, p(e, P).join("")) : "";
}
function z(i) {
  const e = w("top", i.top) + w("left", i.left) + w("bottom", i.bottom) + w("right", i.right) + w("between", i.between);
  return e ? t("w:pBdr", void 0, e) : "";
}
function k(i) {
  const e = [];
  i.direction === "rtl" ? e.push(t("w:bidi")) : i.direction === "ltr" && e.push(t("w:bidi", { "w:val": "0" })), i.align && e.push(t("w:jc", { "w:val": m[i.align] ?? "left" }));
  const n = {};
  i.spaceBeforePx !== void 0 && (n["w:before"] = a(i.spaceBeforePx)), i.spaceAfterPx !== void 0 && (n["w:after"] = a(i.spaceAfterPx)), i.spaceBeforeAuto && (n["w:beforeAutospacing"] = "1"), i.spaceAfterAuto && (n["w:afterAutospacing"] = "1"), i.lineRule !== void 0 && i.lineHeightPx !== void 0 ? (n["w:line"] = a(i.lineHeightPx), n["w:lineRule"] = i.lineRule) : i.lineHeight !== void 0 && (n["w:line"] = g(i.lineHeight), n["w:lineRule"] = "auto"), Object.keys(n).length > 0 && e.push(t("w:spacing", n));
  const o = {};
  return i.indentLeftPx !== void 0 && (o["w:left"] = a(i.indentLeftPx)), i.indentRightPx !== void 0 && (o["w:right"] = a(i.indentRightPx)), i.indentFirstLinePx !== void 0 && (i.indentFirstLinePx >= 0 ? o["w:firstLine"] = a(i.indentFirstLinePx) : o["w:hanging"] = a(-i.indentFirstLinePx)), Object.keys(o).length > 0 && e.push(t("w:ind", o)), i.contextualSpacing === !0 ? e.push(t("w:contextualSpacing")) : i.contextualSpacing === !1 && e.push(t("w:contextualSpacing", { "w:val": "0" })), i.keepWithNext && e.push(t("w:keepNext")), i.keepLinesTogether && e.push(t("w:keepLines")), i.widowControl !== void 0 && e.push(t("w:widowControl", i.widowControl ? void 0 : { "w:val": "0" })), i.suppressLineNumbers !== void 0 && e.push(t("w:suppressLineNumbers", i.suppressLineNumbers ? void 0 : { "w:val": "0" })), i.mirrorIndents !== void 0 && e.push(t("w:mirrorIndents", i.mirrorIndents ? void 0 : { "w:val": "0" })), i.adjustRightInd !== void 0 && e.push(t("w:adjustRightInd", i.adjustRightInd ? void 0 : { "w:val": "0" })), i.snapToGrid !== void 0 && e.push(t("w:snapToGrid", i.snapToGrid ? void 0 : { "w:val": "0" })), i.suppressAutoHyphens !== void 0 && e.push(t("w:suppressAutoHyphens", i.suppressAutoHyphens ? void 0 : { "w:val": "0" })), i.kinsoku !== void 0 && e.push(t("w:kinsoku", i.kinsoku ? void 0 : { "w:val": "0" })), i.overflowPunct !== void 0 && e.push(t("w:overflowPunct", i.overflowPunct ? void 0 : { "w:val": "0" })), i.wordWrap !== void 0 && e.push(t("w:wordWrap", i.wordWrap ? void 0 : { "w:val": "0" })), i.topLinePunct !== void 0 && e.push(t("w:topLinePunct", i.topLinePunct ? void 0 : { "w:val": "0" })), i.autoSpaceDE !== void 0 && e.push(t("w:autoSpaceDE", i.autoSpaceDE ? void 0 : { "w:val": "0" })), i.autoSpaceDN !== void 0 && e.push(t("w:autoSpaceDN", i.autoSpaceDN ? void 0 : { "w:val": "0" })), i.textAlignment && e.push(t("w:textAlignment", { "w:val": i.textAlignment })), i.borders ? e.push(z(i.borders)) : i.bordersCleared && e.push(t("w:pBdr")), i.shading ? e.push(c(i.shading)) : i.shadingCleared && e.push(D()), i.tabStops && i.tabStops.length > 0 && e.push(t("w:tabs", void 0, i.tabStops.map(A).join(""))), e.length > 0 ? t("w:pPr", void 0, p(e, j).join("")) : "";
}
function L(i, e) {
  return t(
    i,
    void 0,
    w("top", e.top) + w("left", e.left) + w("bottom", e.bottom) + w("right", e.right)
  );
}
const c = (i) => t("w:shd", { "w:val": "clear", "w:color": "auto", "w:fill": u(i) }), D = () => t("w:shd", { "w:val": "clear", "w:color": "auto", "w:fill": "auto" });
function N(i, e) {
  const n = [];
  e.borders && n.push(L("w:tcBorders", e.borders)), e.shading && n.push(c(e.shading));
  const o = n.length > 0 ? t("w:tcPr", void 0, n.join("")) : "";
  return t("w:tblStylePr", { "w:type": i }, C(e.char ?? {}) + k(e.para ?? {}) + o);
}
function W(i) {
  const e = i.conds.wholeTable ?? {}, n = [];
  i.rowBandSize !== void 0 && n.push(t("w:tblStyleRowBandSize", { "w:val": i.rowBandSize })), i.colBandSize !== void 0 && n.push(t("w:tblStyleColBandSize", { "w:val": i.colBandSize })), e.borders && n.push(L("w:tblBorders", e.borders)), e.shading && n.push(c(e.shading));
  const o = n.length > 0 ? t("w:tblPr", void 0, n.join("")) : "", r = Object.entries(i.conds).filter(([s]) => s !== "wholeTable").map(([s, R]) => N(s, R)).join(""), l = t("w:name", { "w:val": i.name }) + (i.basedOn ? t("w:basedOn", { "w:val": i.basedOn }) : "") + C(e.char ?? {}) + k(e.para ?? {}) + o + r;
  return t("w:style", { "w:type": "table", "w:styleId": i.id }, l);
}
export {
  j as P,
  G as S,
  O as T,
  a,
  T as b,
  z as c,
  D as d,
  X as e,
  w as f,
  h as g,
  u as h,
  C as i,
  k as j,
  p as o,
  _ as p,
  y as r,
  c as s,
  W as t
};
