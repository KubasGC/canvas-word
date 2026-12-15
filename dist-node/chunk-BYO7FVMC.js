import { createRequire as __createRequire } from "node:module";
import { fileURLToPath as __fileURLToPath } from "node:url";
import { dirname as __pathDirname } from "node:path";
const require = __createRequire(import.meta.url);
const __filename = __fileURLToPath(import.meta.url);
const __dirname = __pathDirname(__filename);
import {
  HIGHLIGHT_NAME
} from "./chunk-S4336G2U.js";

// src/export/docx/xmlWrite.ts
function escapeText(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escapeAttr(s) {
  return escapeText(s).replace(/"/g, "&quot;");
}
function serializeAttrs(attrs) {
  if (!attrs) return "";
  let out = "";
  for (const [k, v] of Object.entries(attrs)) {
    if (v === void 0 || v === false) continue;
    out += ` ${k}="${escapeAttr(String(v))}"`;
  }
  return out;
}
function el(tag, attrs, children) {
  const a = serializeAttrs(attrs);
  if (children === void 0 || children === "") return `<${tag}${a}/>`;
  return `<${tag}${a}>${children}</${tag}>`;
}
function textEl(text) {
  const needsPreserve = /^\s|\s$|\s\s/.test(text) || text.includes("	");
  return el("w:t", needsPreserve ? { "xml:space": "preserve" } : void 0, escapeText(text));
}
var XML_DECL = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
var WML_NS = {
  "xmlns:w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
  "xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
  "xmlns:wp": "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
  "xmlns:a": "http://schemas.openxmlformats.org/drawingml/2006/main",
  "xmlns:pic": "http://schemas.openxmlformats.org/drawingml/2006/picture",
  "xmlns:wps": "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
  "xmlns:wpg": "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
  "xmlns:w14": "http://schemas.microsoft.com/office/word/2010/wordml",
  "xmlns:wp14": "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
  "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
  "xmlns:m": "http://schemas.openxmlformats.org/officeDocument/2006/math"
};

// src/export/docx/schemaOrder.ts
function tagOf(elementXml) {
  const m = /^<([\w]+:[\w]+)/.exec(elementXml);
  return m ? m[1] : "";
}
function orderChildren(children, order) {
  const rank = new Map(order.map((t, i) => [t, i]));
  return children.map((c, i) => ({ c, i, r: rank.get(tagOf(c)) ?? Number.MAX_SAFE_INTEGER })).sort((a, b) => a.r - b.r || a.i - b.i).map((x) => x.c);
}
var PPR_ORDER = [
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
];
var RPR_ORDER = [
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
];
var TCPR_ORDER = [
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
];
var SECTPR_ORDER = [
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

// src/export/units.ts
var finite = (n) => Number.isFinite(n) ? n : 0;
var pxToTwips = (px) => Math.round(finite(px) * 15);
var pxToHalfPoints = (px) => Math.round(finite(px) * 1.5);
var pxToEmu = (px) => Math.round(finite(px) * 9525);
var pxToEighthPoints = (px) => Math.max(2, Math.round(finite(px) * 6));
var multiplierToLine = (m) => Math.round(finite(m) * 240);

// src/export/docx/mappings.ts
var JC = { left: "left", center: "center", right: "right", justify: "both" };
var TAB_VAL = { left: "left", center: "center", right: "right", decimal: "decimal" };
var TAB_LEADER = { dot: "dot", dash: "hyphen", underscore: "underscore" };
var hexColor = (c) => {
  if (c === "auto") return "auto";
  const h = c.replace(/^#/, "").toLowerCase();
  if (/^[0-9a-f]{3}$/.test(h)) return h.replace(/(.)/g, "$1$1");
  return h;
};
function borderEdgeXml(name, spec) {
  if (!spec) return "";
  const val = spec.style === "double" ? "double" : spec.style === "dashed" ? "dashed" : spec.style === "dotted" ? "dotted" : "single";
  return el("w:" + name, { "w:val": val, "w:sz": pxToEighthPoints(spec.widthPx), "w:space": 0, "w:color": hexColor(spec.color) });
}

// src/export/docx/styleProps.ts
function underlineAttrs(c) {
  if (!c.underline) return { "w:val": "none" };
  const attrs = { "w:val": c.underlineStyle ?? "single" };
  if (c.underlineColor) attrs["w:color"] = hexColor(c.underlineColor);
  return attrs;
}
var runBorderXml = (b) => borderEdgeXml("bdr", b);
function runEffectsXml(s) {
  const out = [];
  if (s.doubleStrikethrough !== void 0) out.push(el("w:dstrike", { "w:val": s.doubleStrikethrough ? "1" : "0" }));
  if (s.outline !== void 0) out.push(el("w:outline", { "w:val": s.outline ? "1" : "0" }));
  if (s.shadow !== void 0) out.push(el("w:shadow", { "w:val": s.shadow ? "1" : "0" }));
  if (s.emboss !== void 0) out.push(el("w:emboss", { "w:val": s.emboss ? "1" : "0" }));
  if (s.imprint !== void 0) out.push(el("w:imprint", { "w:val": s.imprint ? "1" : "0" }));
  if (s.snapToGrid !== void 0) out.push(el("w:snapToGrid", { "w:val": s.snapToGrid ? "1" : "0" }));
  if (s.lang) {
    const langAttrs = {};
    if (s.lang.val) langAttrs["w:val"] = s.lang.val;
    if (s.lang.eastAsia) langAttrs["w:eastAsia"] = s.lang.eastAsia;
    if (s.lang.bidi) langAttrs["w:bidi"] = s.lang.bidi;
    if (Object.keys(langAttrs).length > 0) out.push(el("w:lang", langAttrs));
  }
  if (s.widthScalePct !== void 0) out.push(el("w:w", { "w:val": s.widthScalePct }));
  if (s.kerningMinPx !== void 0) out.push(el("w:kern", { "w:val": pxToHalfPoints(s.kerningMinPx) }));
  if (s.positionPx !== void 0) out.push(el("w:position", { "w:val": pxToHalfPoints(s.positionPx) }));
  if (s.runBorder) out.push(runBorderXml(s.runBorder));
  if (s.fitTextPx !== void 0) out.push(el("w:fitText", { "w:val": pxToTwips(s.fitTextPx) }));
  if (s.emphasisMark) out.push(el("w:em", { "w:val": s.emphasisMark }));
  return out;
}
var firstFamily = (stack) => stack ? (stack.split(",")[0] ?? "").trim() : "";
function rFontsXml(fontFamily, complexScript, eastAsia) {
  const latin = firstFamily(fontFamily);
  const cs = firstFamily(complexScript) || latin;
  const ea = firstFamily(eastAsia);
  if (!latin && !cs && !ea) return "";
  const attrs = {};
  if (latin) {
    attrs["w:ascii"] = latin;
    attrs["w:hAnsi"] = latin;
  }
  if (cs) attrs["w:cs"] = cs;
  if (ea) attrs["w:eastAsia"] = ea;
  return el("w:rFonts", attrs);
}
function runPropsXml(s) {
  const children = [];
  if (s.charStyleId) children.push(el("w:rStyle", { "w:val": s.charStyleId }));
  const rFonts = rFontsXml(s.fontFamily, s.fontFamilyComplexScript, s.fontFamilyEastAsia);
  if (rFonts) children.push(rFonts);
  children.push(el("w:b", { "w:val": s.bold ? "1" : "0" }));
  children.push(el("w:i", { "w:val": s.italic ? "1" : "0" }));
  if (s.caps !== void 0) children.push(el("w:caps", { "w:val": s.caps ? "1" : "0" }));
  if (s.smallCaps !== void 0) children.push(el("w:smallCaps", { "w:val": s.smallCaps ? "1" : "0" }));
  children.push(el("w:strike", { "w:val": s.strikethrough ? "1" : "0" }));
  if (s.hidden) children.push(el("w:vanish", { "w:val": "1" }));
  children.push(el("w:color", { "w:val": hexColor(s.color) }));
  children.push(el("w:sz", { "w:val": pxToHalfPoints(s.fontSizePx) }));
  children.push(el("w:szCs", { "w:val": pxToHalfPoints(s.fontSizePx) }));
  children.push(el("w:u", underlineAttrs(s)));
  if (s.letterSpacingPx !== void 0) children.push(el("w:spacing", { "w:val": pxToTwips(s.letterSpacingPx) }));
  if (s.highlightColor) {
    const name = HIGHLIGHT_NAME[s.highlightColor.toLowerCase()];
    if (name) children.push(el("w:highlight", { "w:val": name }));
  } else if (s.highlightCleared) {
    children.push(el("w:highlight", { "w:val": "none" }));
  }
  if (s.verticalAlign) children.push(el("w:vertAlign", { "w:val": s.verticalAlign === "super" ? "superscript" : "subscript" }));
  children.push(...runEffectsXml(s));
  if (s.rtl === true) children.push(el("w:rtl"));
  else if (s.rtl === false) children.push(el("w:rtl", { "w:val": "0" }));
  return el("w:rPr", void 0, orderChildren(children, RPR_ORDER).join(""));
}
function paraCoreXml(style) {
  const c = [];
  if (style.direction === "rtl") c.push(el("w:bidi"));
  else if (style.direction === "ltr") c.push(el("w:bidi", { "w:val": "0" }));
  const fixed = style.lineRule !== void 0 && style.lineHeightPx !== void 0;
  const spacingAttrs = {
    "w:before": pxToTwips(style.spaceBeforePx),
    "w:after": pxToTwips(style.spaceAfterPx),
    "w:line": fixed ? pxToTwips(style.lineHeightPx) : multiplierToLine(style.lineHeight),
    "w:lineRule": fixed ? style.lineRule : "auto"
  };
  if (style.spaceBeforeAuto) spacingAttrs["w:beforeAutospacing"] = "1";
  if (style.spaceAfterAuto) spacingAttrs["w:afterAutospacing"] = "1";
  c.push(el("w:spacing", spacingAttrs));
  const ind = {};
  if (style.indentLeftPx) ind["w:left"] = pxToTwips(style.indentLeftPx);
  if (style.indentRightPx) ind["w:right"] = pxToTwips(style.indentRightPx);
  if (style.indentFirstLinePx > 0) ind["w:firstLine"] = pxToTwips(style.indentFirstLinePx);
  else if (style.indentFirstLinePx < 0) ind["w:hanging"] = pxToTwips(-style.indentFirstLinePx);
  if (Object.keys(ind).length > 0) c.push(el("w:ind", ind));
  if (style.contextualSpacing === true) c.push(el("w:contextualSpacing"));
  else if (style.contextualSpacing === false) c.push(el("w:contextualSpacing", { "w:val": "0" }));
  c.push(el("w:jc", { "w:val": JC[style.align] }));
  if (style.tabStops && style.tabStops.length > 0) {
    c.push(el("w:tabs", void 0, style.tabStops.map(tabXml).join("")));
  }
  return c;
}
function tabXml(t) {
  if (t.cleared) return el("w:tab", { "w:val": "clear", "w:pos": pxToTwips(t.posPx) });
  return el("w:tab", {
    "w:val": t.align ? TAB_VAL[t.align] ?? "left" : "left",
    "w:pos": pxToTwips(t.posPx),
    "w:leader": t.leader && t.leader !== "none" ? TAB_LEADER[t.leader] : void 0
  });
}
function partialRPrXml(c) {
  const out = [];
  if (c.fontFamily || c.fontFamilyComplexScript || c.fontFamilyEastAsia) {
    const rFonts = rFontsXml(c.fontFamily, c.fontFamilyComplexScript, c.fontFamilyEastAsia);
    if (rFonts) out.push(rFonts);
  }
  if (c.bold !== void 0) out.push(el("w:b", { "w:val": c.bold ? "1" : "0" }));
  if (c.italic !== void 0) out.push(el("w:i", { "w:val": c.italic ? "1" : "0" }));
  if (c.caps !== void 0) out.push(el("w:caps", { "w:val": c.caps ? "1" : "0" }));
  if (c.smallCaps !== void 0) out.push(el("w:smallCaps", { "w:val": c.smallCaps ? "1" : "0" }));
  if (c.strikethrough !== void 0) out.push(el("w:strike", { "w:val": c.strikethrough ? "1" : "0" }));
  if (c.color) out.push(el("w:color", { "w:val": hexColor(c.color) }));
  if (c.fontSizePx !== void 0) {
    const sz = Math.round(c.fontSizePx * 1.5);
    out.push(el("w:sz", { "w:val": sz }));
    out.push(el("w:szCs", { "w:val": sz }));
  }
  if (c.underline !== void 0) out.push(el("w:u", underlineAttrs(c)));
  if (c.highlightColor) {
    const name = HIGHLIGHT_NAME[c.highlightColor.toLowerCase()];
    if (name) out.push(el("w:highlight", { "w:val": name }));
  }
  if (c.verticalAlign) out.push(el("w:vertAlign", { "w:val": c.verticalAlign === "super" ? "superscript" : "subscript" }));
  out.push(...runEffectsXml(c));
  return out.length > 0 ? el("w:rPr", void 0, orderChildren(out, RPR_ORDER).join("")) : "";
}
function paraBordersXml(b) {
  const inner = borderEdgeXml("top", b.top) + borderEdgeXml("left", b.left) + borderEdgeXml("bottom", b.bottom) + borderEdgeXml("right", b.right) + borderEdgeXml("between", b.between);
  return inner ? el("w:pBdr", void 0, inner) : "";
}
function partialPPrXml(p) {
  const out = [];
  if (p.direction === "rtl") out.push(el("w:bidi"));
  else if (p.direction === "ltr") out.push(el("w:bidi", { "w:val": "0" }));
  if (p.align) out.push(el("w:jc", { "w:val": JC[p.align] ?? "left" }));
  const sp = {};
  if (p.spaceBeforePx !== void 0) sp["w:before"] = pxToTwips(p.spaceBeforePx);
  if (p.spaceAfterPx !== void 0) sp["w:after"] = pxToTwips(p.spaceAfterPx);
  if (p.spaceBeforeAuto) sp["w:beforeAutospacing"] = "1";
  if (p.spaceAfterAuto) sp["w:afterAutospacing"] = "1";
  if (p.lineRule !== void 0 && p.lineHeightPx !== void 0) {
    sp["w:line"] = pxToTwips(p.lineHeightPx);
    sp["w:lineRule"] = p.lineRule;
  } else if (p.lineHeight !== void 0) {
    sp["w:line"] = multiplierToLine(p.lineHeight);
    sp["w:lineRule"] = "auto";
  }
  if (Object.keys(sp).length > 0) out.push(el("w:spacing", sp));
  const ind = {};
  if (p.indentLeftPx !== void 0) ind["w:left"] = pxToTwips(p.indentLeftPx);
  if (p.indentRightPx !== void 0) ind["w:right"] = pxToTwips(p.indentRightPx);
  if (p.indentFirstLinePx !== void 0) {
    if (p.indentFirstLinePx >= 0) ind["w:firstLine"] = pxToTwips(p.indentFirstLinePx);
    else ind["w:hanging"] = pxToTwips(-p.indentFirstLinePx);
  }
  if (Object.keys(ind).length > 0) out.push(el("w:ind", ind));
  if (p.contextualSpacing === true) out.push(el("w:contextualSpacing"));
  else if (p.contextualSpacing === false) out.push(el("w:contextualSpacing", { "w:val": "0" }));
  if (p.keepWithNext) out.push(el("w:keepNext"));
  if (p.keepLinesTogether) out.push(el("w:keepLines"));
  if (p.widowControl !== void 0) out.push(el("w:widowControl", p.widowControl ? void 0 : { "w:val": "0" }));
  if (p.suppressLineNumbers !== void 0) out.push(el("w:suppressLineNumbers", p.suppressLineNumbers ? void 0 : { "w:val": "0" }));
  if (p.mirrorIndents !== void 0) out.push(el("w:mirrorIndents", p.mirrorIndents ? void 0 : { "w:val": "0" }));
  if (p.adjustRightInd !== void 0) out.push(el("w:adjustRightInd", p.adjustRightInd ? void 0 : { "w:val": "0" }));
  if (p.snapToGrid !== void 0) out.push(el("w:snapToGrid", p.snapToGrid ? void 0 : { "w:val": "0" }));
  if (p.suppressAutoHyphens !== void 0) out.push(el("w:suppressAutoHyphens", p.suppressAutoHyphens ? void 0 : { "w:val": "0" }));
  if (p.kinsoku !== void 0) out.push(el("w:kinsoku", p.kinsoku ? void 0 : { "w:val": "0" }));
  if (p.overflowPunct !== void 0) out.push(el("w:overflowPunct", p.overflowPunct ? void 0 : { "w:val": "0" }));
  if (p.wordWrap !== void 0) out.push(el("w:wordWrap", p.wordWrap ? void 0 : { "w:val": "0" }));
  if (p.topLinePunct !== void 0) out.push(el("w:topLinePunct", p.topLinePunct ? void 0 : { "w:val": "0" }));
  if (p.autoSpaceDE !== void 0) out.push(el("w:autoSpaceDE", p.autoSpaceDE ? void 0 : { "w:val": "0" }));
  if (p.autoSpaceDN !== void 0) out.push(el("w:autoSpaceDN", p.autoSpaceDN ? void 0 : { "w:val": "0" }));
  if (p.textAlignment) out.push(el("w:textAlignment", { "w:val": p.textAlignment }));
  if (p.borders) out.push(paraBordersXml(p.borders));
  else if (p.bordersCleared) out.push(el("w:pBdr"));
  if (p.shading) out.push(shdFillXml(p.shading));
  else if (p.shadingCleared) out.push(shdClearXml());
  if (p.tabStops && p.tabStops.length > 0) {
    out.push(el("w:tabs", void 0, p.tabStops.map(tabXml).join("")));
  }
  return out.length > 0 ? el("w:pPr", void 0, orderChildren(out, PPR_ORDER).join("")) : "";
}
function condBordersXml(tag, b) {
  return el(
    tag,
    void 0,
    borderEdgeXml("top", b.top) + borderEdgeXml("left", b.left) + borderEdgeXml("bottom", b.bottom) + borderEdgeXml("right", b.right)
  );
}
var shdFillXml = (fill) => el("w:shd", { "w:val": "clear", "w:color": "auto", "w:fill": hexColor(fill) });
var shdClearXml = () => el("w:shd", { "w:val": "clear", "w:color": "auto", "w:fill": "auto" });
function tblStylePrXml(cond, props) {
  const tc = [];
  if (props.borders) tc.push(condBordersXml("w:tcBorders", props.borders));
  if (props.shading) tc.push(shdFillXml(props.shading));
  const tcPr = tc.length > 0 ? el("w:tcPr", void 0, tc.join("")) : "";
  return el("w:tblStylePr", { "w:type": cond }, partialRPrXml(props.char ?? {}) + partialPPrXml(props.para ?? {}) + tcPr);
}
function tableStyleXml(style) {
  const base = style.conds.wholeTable ?? {};
  const tblPrKids = [];
  if (style.rowBandSize !== void 0) tblPrKids.push(el("w:tblStyleRowBandSize", { "w:val": style.rowBandSize }));
  if (style.colBandSize !== void 0) tblPrKids.push(el("w:tblStyleColBandSize", { "w:val": style.colBandSize }));
  if (base.borders) tblPrKids.push(condBordersXml("w:tblBorders", base.borders));
  if (base.shading) tblPrKids.push(shdFillXml(base.shading));
  const tblPr = tblPrKids.length > 0 ? el("w:tblPr", void 0, tblPrKids.join("")) : "";
  const conds = Object.entries(style.conds).filter(([c]) => c !== "wholeTable").map(([c, p]) => tblStylePrXml(c, p)).join("");
  const body = el("w:name", { "w:val": style.name }) + (style.basedOn ? el("w:basedOn", { "w:val": style.basedOn }) : "") + partialRPrXml(base.char ?? {}) + partialPPrXml(base.para ?? {}) + tblPr + conds;
  return el("w:style", { "w:type": "table", "w:styleId": style.id }, body);
}

export {
  pxToTwips,
  pxToHalfPoints,
  pxToEmu,
  pxToEighthPoints,
  escapeText,
  el,
  textEl,
  XML_DECL,
  WML_NS,
  hexColor,
  borderEdgeXml,
  orderChildren,
  PPR_ORDER,
  TCPR_ORDER,
  SECTPR_ORDER,
  runPropsXml,
  paraCoreXml,
  partialRPrXml,
  paraBordersXml,
  partialPPrXml,
  shdFillXml,
  shdClearXml,
  tableStyleXml
};
//# sourceMappingURL=chunk-BYO7FVMC.js.map
