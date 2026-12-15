import { createRequire as __createRequire } from "node:module";
import { fileURLToPath as __fileURLToPath } from "node:url";
import { dirname as __pathDirname } from "node:path";
const require = __createRequire(import.meta.url);
const __filename = __fileURLToPath(import.meta.url);
const __dirname = __pathDirname(__filename);
import {
  ImportError,
  WarningSink,
  attr,
  children,
  el,
  els,
  findDeep,
  findMainDocumentPart,
  indexChildren,
  l,
  numAttr,
  onOff,
  parseXml,
  rootEl,
  textOf,
  val
} from "./chunk-BVW66O2C.js";
import {
  strFromU8,
  unzipSync
} from "./chunk-5PUCGN47.js";
import {
  EQUATION_DISPLAY_PX
} from "./chunk-V5UAOCT5.js";
import {
  AUTO_PARA_SPACING_PX,
  HIGHLIGHT_HEX,
  emptyMathRow,
  isCustomFieldInstruction,
  markImportedTocEntries,
  normalizeRuns,
  parseFieldInstruction,
  parseFieldSpec
} from "./chunk-S4336G2U.js";

// src/import/docx/units.ts
var twipsToPx = (tw) => tw / 15;
var halfPointsToPx = (hp) => hp * 2 / 3;
var emuToPx = (emu) => emu / 9525;
var lineAutoToMultiplier = (line) => line / 240;
var round2 = (v) => Math.round(v * 100) / 100;
var round4 = (v) => Math.round(v * 1e4) / 1e4;
var marginTwipsToPx = (m) => ({
  top: round2(twipsToPx(m.top)),
  right: round2(twipsToPx(m.right)),
  bottom: round2(twipsToPx(m.bottom)),
  left: round2(twipsToPx(m.left))
});

// src/import/docx/borders.ts
var EDGES = [
  ["top", "w:top"],
  ["left", "w:left"],
  ["bottom", "w:bottom"],
  ["right", "w:right"],
  ["insideH", "w:insideH"],
  ["insideV", "w:insideV"]
];
function decodeBorders(bordersEl) {
  if (!bordersEl) return void 0;
  const out = {};
  for (const [key, tag] of EDGES) {
    const e = el(bordersEl, tag);
    if (!e) continue;
    const raw = { val: attr(e, "w:val") ?? "single" };
    const sz = numAttr(e, "w:sz");
    if (sz !== void 0) raw.sizeEighthPt = sz;
    const color = attr(e, "w:color");
    if (color) raw.color = color;
    out[key] = raw;
  }
  return Object.keys(out).length > 0 ? out : void 0;
}
function decodeShdFill(shd) {
  if (!shd) return void 0;
  const fill = attr(shd, "w:fill");
  if (fill && fill !== "auto") return `#${fill.toLowerCase()}`;
  const val2 = attr(shd, "w:val");
  const color = attr(shd, "w:color");
  if (val2 && val2 !== "clear" && val2 !== "nil" && color && color !== "auto") {
    return `#${color.toLowerCase()}`;
  }
  return null;
}
function mergeBorders(base, over) {
  if (!base) return over;
  if (!over) return base;
  return { ...base, ...over };
}
function resolveCellBorders(src, pos) {
  const pick = (named, inside, outer) => (
    // Cell edges are named directly; the table/style layers use the named edge
    // on the boundary and the inside edge between cells.
    src.cell?.[named] ?? src.table?.[outer ? named : inside] ?? src.style?.[outer ? named : inside]
  );
  const out = {};
  const top = toCellBorder(pick("top", "insideH", pos.top));
  if (top) out.top = top;
  const bottom = toCellBorder(pick("bottom", "insideH", pos.bottom));
  if (bottom) out.bottom = bottom;
  const left = toCellBorder(pick("left", "insideV", pos.left));
  if (left) out.left = left;
  const right = toCellBorder(pick("right", "insideV", pos.right));
  if (right) out.right = right;
  return out;
}
function cellBordersFromIR(b) {
  if (!b) return void 0;
  const out = {};
  const t = toCellBorder(b.top);
  if (t) out.top = t;
  const r = toCellBorder(b.right);
  if (r) out.right = r;
  const bot = toCellBorder(b.bottom);
  if (bot) out.bottom = bot;
  const l2 = toCellBorder(b.left);
  if (l2) out.left = l2;
  return Object.keys(out).length > 0 ? out : void 0;
}
function tableBordersFromIR(b) {
  if (!b) return void 0;
  const out = {};
  const t = toCellBorder(b.top);
  if (t) out.top = t;
  const r = toCellBorder(b.right);
  if (r) out.right = r;
  const bot = toCellBorder(b.bottom);
  if (bot) out.bottom = bot;
  const l2 = toCellBorder(b.left);
  if (l2) out.left = l2;
  const ih = toCellBorder(b.insideH);
  if (ih) out.insideH = ih;
  const iv = toCellBorder(b.insideV);
  if (iv) out.insideV = iv;
  return Object.keys(out).length > 0 ? out : void 0;
}
function paraBordersFromIR(b) {
  if (!b) return void 0;
  const out = {};
  const t = toCellBorder(b.top);
  if (t) out.top = t;
  const r = toCellBorder(b.right);
  if (r) out.right = r;
  const bot = toCellBorder(b.bottom);
  if (bot) out.bottom = bot;
  const l2 = toCellBorder(b.left);
  if (l2) out.left = l2;
  const bw = toCellBorder(b.between);
  if (bw) out.between = bw;
  return Object.keys(out).length > 0 ? out : void 0;
}
function runBorderFromIR(raw) {
  return toCellBorder(raw);
}
function toCellBorder(raw) {
  if (!raw || raw.val === "nil" || raw.val === "none") return void 0;
  const widthPx = round2(Math.max(0.5, (raw.sizeEighthPt ?? 4) / 6));
  const color = !raw.color || raw.color === "auto" ? "#000000" : `#${raw.color.toLowerCase()}`;
  const border = { color, widthPx };
  const style = mapBorderStyle(raw.val);
  if (style !== "single") border.style = style;
  return border;
}
function mapBorderStyle(val2) {
  if (val2 === "double") return "double";
  if (/dash/i.test(val2)) return "dashed";
  if (/dot/i.test(val2)) return "dotted";
  return "single";
}

// src/import/docx/props.ts
var bagVal = (bag, tagName) => {
  const child = bag.get(tagName);
  return child ? attr(child, "w:val") : void 0;
};
function decodeRunProps(rPr) {
  const bag = indexChildren(rPr);
  const props = {};
  const styleId = bagVal(bag, "w:rStyle");
  if (styleId) props.styleId = styleId;
  const bold = onOff(bag.get("w:b"));
  if (bold !== void 0) props.bold = bold;
  const italic = onOff(bag.get("w:i"));
  if (italic !== void 0) props.italic = italic;
  const strike = onOff(bag.get("w:strike"));
  if (strike !== void 0) props.strikethrough = strike;
  const u = bag.get("w:u");
  if (u) {
    const uVal = attr(u, "w:val");
    props.underline = uVal !== "none";
    if (props.underline && uVal && uVal !== "single") props.underlineStyle = uVal;
    const uColor = attr(u, "w:color");
    if (uColor) props.underlineColor = uColor;
    const uThemeColor = attr(u, "w:themeColor");
    if (uThemeColor) props.underlineColorTheme = uThemeColor;
  }
  const color = bag.get("w:color");
  if (color) {
    const hex = attr(color, "w:val");
    if (hex) props.color = hex;
    const themeColor2 = attr(color, "w:themeColor");
    if (themeColor2) props.colorTheme = themeColor2;
    const themeTint = attr(color, "w:themeTint");
    if (themeTint) props.colorThemeTint = themeTint;
    const themeShade = attr(color, "w:themeShade");
    if (themeShade) props.colorThemeShade = themeShade;
  }
  const sz = numAttr(bag.get("w:sz"), "w:val");
  if (sz !== void 0) props.sizeHalfPoints = sz;
  const spacing = numAttr(bag.get("w:spacing"), "w:val");
  if (spacing !== void 0) props.letterSpacingTwips = spacing;
  const rFonts = bag.get("w:rFonts");
  if (rFonts) {
    const font = attr(rFonts, "w:ascii");
    if (font) props.fontAscii = font;
    const themeFont2 = attr(rFonts, "w:asciiTheme");
    if (themeFont2) props.fontThemeAscii = themeFont2;
    const hAnsi = attr(rFonts, "w:hAnsi");
    if (hAnsi) props.fontHAnsi = hAnsi;
    const hAnsiTheme = attr(rFonts, "w:hAnsiTheme");
    if (hAnsiTheme) props.fontThemeHAnsi = hAnsiTheme;
    const cs = attr(rFonts, "w:cs");
    if (cs) props.fontCs = cs;
    const csTheme = attr(rFonts, "w:cstheme");
    if (csTheme) props.fontThemeCs = csTheme;
    const eastAsia = attr(rFonts, "w:eastAsia");
    if (eastAsia) props.fontEastAsia = eastAsia;
    const eastAsiaTheme = attr(rFonts, "w:eastAsiaTheme");
    if (eastAsiaTheme) props.fontThemeEastAsia = eastAsiaTheme;
  }
  const highlight = bagVal(bag, "w:highlight");
  if (highlight === "none") props.highlight = null;
  else if (highlight) props.highlight = highlight;
  const vertAlign = bagVal(bag, "w:vertAlign");
  if (vertAlign) props.vertAlign = vertAlign;
  const vanish = onOff(bag.get("w:vanish"));
  if (vanish !== void 0) props.vanish = vanish;
  const caps = onOff(bag.get("w:caps"));
  if (caps !== void 0) props.caps = caps;
  const smallCaps = onOff(bag.get("w:smallCaps"));
  if (smallCaps !== void 0) props.smallCaps = smallCaps;
  const rtl = onOff(bag.get("w:rtl"));
  if (rtl !== void 0) props.rtl = rtl;
  const dstrike = onOff(bag.get("w:dstrike"));
  if (dstrike !== void 0) props.doubleStrikethrough = dstrike;
  const position = numAttr(bag.get("w:position"), "w:val");
  if (position !== void 0) props.positionHalfPoints = position;
  const kern = numAttr(bag.get("w:kern"), "w:val");
  if (kern !== void 0) props.kerningHalfPoints = kern;
  const w = bag.get("w:w");
  if (w) {
    const raw = attr(w, "w:val");
    if (raw !== void 0) {
      const pct = Number(raw.replace("%", ""));
      if (Number.isFinite(pct) && pct > 0) props.widthScalePct = pct;
    }
  }
  const em = bagVal(bag, "w:em");
  if (em && em !== "none") props.emphasisMark = em;
  const outline = onOff(bag.get("w:outline"));
  if (outline !== void 0) props.outline = outline;
  const shadow = onOff(bag.get("w:shadow"));
  if (shadow !== void 0) props.shadow = shadow;
  const emboss = onOff(bag.get("w:emboss"));
  if (emboss !== void 0) props.emboss = emboss;
  const imprint = onOff(bag.get("w:imprint"));
  if (imprint !== void 0) props.imprint = imprint;
  const snapToGrid = onOff(bag.get("w:snapToGrid"));
  if (snapToGrid !== void 0) props.snapToGrid = snapToGrid;
  const langEl = bag.get("w:lang");
  if (langEl) {
    const lang = {};
    const langVal = attr(langEl, "w:val");
    if (langVal) lang.val = langVal;
    const langEA = attr(langEl, "w:eastAsia");
    if (langEA) lang.eastAsia = langEA;
    const langBidi = attr(langEl, "w:bidi");
    if (langBidi) lang.bidi = langBidi;
    if (lang.val !== void 0 || lang.eastAsia !== void 0 || lang.bidi !== void 0) props.lang = lang;
  }
  const bdr = bag.get("w:bdr");
  if (bdr) {
    const raw = { val: attr(bdr, "w:val") ?? "single" };
    const sz2 = numAttr(bdr, "w:sz");
    if (sz2 !== void 0) raw.sizeEighthPt = sz2;
    const color2 = attr(bdr, "w:color");
    if (color2) raw.color = color2;
    props.runBorder = raw;
  }
  const fitText = numAttr(bag.get("w:fitText"), "w:val");
  if (fitText !== void 0) props.fitTextTwips = fitText;
  return props;
}
var JC_MAP = {
  left: "left",
  start: "left",
  center: "center",
  right: "right",
  end: "right",
  both: "justify",
  distribute: "justify"
};
function decodeParaProps(pPr, warnings) {
  const bag = indexChildren(pPr);
  const props = {};
  const styleId = bagVal(bag, "w:pStyle");
  if (styleId) props.styleId = styleId;
  const jc = bagVal(bag, "w:jc");
  const align = jc !== void 0 ? JC_MAP[jc] : void 0;
  if (align) props.align = align;
  const spacing = bag.get("w:spacing");
  if (spacing) {
    const before = numAttr(spacing, "w:before");
    if (before !== void 0) props.spaceBeforeTwips = before;
    const after = numAttr(spacing, "w:after");
    if (after !== void 0) props.spaceAfterTwips = after;
    const beforeAuto = attr(spacing, "w:beforeAutospacing");
    if (beforeAuto !== void 0) props.spaceBeforeAuto = beforeAuto !== "0" && beforeAuto !== "false";
    const afterAuto = attr(spacing, "w:afterAutospacing");
    if (afterAuto !== void 0) props.spaceAfterAuto = afterAuto !== "0" && afterAuto !== "false";
    const line = numAttr(spacing, "w:line");
    const rule = attr(spacing, "w:lineRule") ?? "auto";
    if (line !== void 0) {
      if (rule === "exact" || rule === "atLeast" && line > 0) {
        props.lineRule = rule;
        props.lineExactTwips = line;
      } else if (rule === "auto") {
        props.lineRule = "auto";
        props.lineHeight = lineAutoToMultiplier(line);
      }
    }
  }
  const ind = bag.get("w:ind");
  if (ind) {
    const left = numAttr(ind, "w:left") ?? numAttr(ind, "w:start");
    if (left !== void 0) props.indentLeftTwips = left;
    const right = numAttr(ind, "w:right") ?? numAttr(ind, "w:end");
    if (right !== void 0) props.indentRightTwips = right;
    const firstLine = numAttr(ind, "w:firstLine");
    const hanging = numAttr(ind, "w:hanging");
    if (firstLine !== void 0) props.indentFirstLineTwips = firstLine;
    else if (hanging !== void 0) props.indentFirstLineTwips = -hanging;
  }
  const keepNext = onOff(bag.get("w:keepNext"));
  if (keepNext !== void 0) props.keepWithNext = keepNext;
  const keepLines = onOff(bag.get("w:keepLines"));
  if (keepLines !== void 0) props.keepLinesTogether = keepLines;
  const contextualSpacing = onOff(bag.get("w:contextualSpacing"));
  if (contextualSpacing !== void 0) props.contextualSpacing = contextualSpacing;
  const bidi = onOff(bag.get("w:bidi"));
  if (bidi !== void 0) props.direction = bidi ? "rtl" : "ltr";
  const tabs = bag.get("w:tabs");
  if (tabs) {
    const stops = [];
    for (const t of els(tabs, "w:tab")) {
      const pos = numAttr(t, "w:pos");
      const tabVal = attr(t, "w:val");
      if (pos === void 0 || tabVal === "bar") continue;
      const stop = { posTwips: pos };
      if (tabVal) stop.val = tabVal;
      const leader = attr(t, "w:leader");
      if (leader) stop.leader = leader;
      stops.push(stop);
    }
    if (stops.length > 0) props.tabStops = stops;
  }
  const pageBreakBefore = onOff(bag.get("w:pageBreakBefore"));
  if (pageBreakBefore !== void 0) props.pageBreakBefore = pageBreakBefore;
  const outline = bagVal(bag, "w:outlineLvl");
  if (outline !== void 0) {
    const n = Number(outline);
    if (Number.isFinite(n) && n >= 0 && n <= 8) props.outlineLevel = n;
  }
  const numPr = bag.get("w:numPr");
  if (numPr) {
    const numId = val(numPr, "w:numId");
    if (numId !== void 0) {
      props.list = numId === "0" ? null : { numId, level: numAttr(el(numPr, "w:ilvl"), "w:val") ?? 0 };
    }
  }
  const pBdr = bag.get("w:pBdr");
  if (pBdr) {
    const borders = {};
    const edge = (key, tag) => {
      const e = el(pBdr, tag);
      if (!e) return;
      const raw = { val: attr(e, "w:val") ?? "single" };
      const sz = numAttr(e, "w:sz");
      if (sz !== void 0) raw.sizeEighthPt = sz;
      const color = attr(e, "w:color");
      if (color) raw.color = color;
      borders[key] = raw;
    };
    edge("top", "w:top");
    edge("left", "w:left");
    edge("bottom", "w:bottom");
    edge("right", "w:right");
    edge("between", "w:between");
    props.borders = borders;
    props.bordersSpecified = true;
  }
  const shd = decodeShdFill(bag.get("w:shd"));
  if (shd !== void 0) props.shd = shd;
  const widow = onOff(bag.get("w:widowControl"));
  if (widow !== void 0) props.widowControl = widow;
  const suppressLn = onOff(bag.get("w:suppressLineNumbers"));
  if (suppressLn !== void 0) props.suppressLineNumbers = suppressLn;
  const textAlign = bagVal(bag, "w:textAlignment");
  if (textAlign === "top" || textAlign === "center" || textAlign === "bottom" || textAlign === "baseline") {
    props.textAlignment = textAlign;
  }
  const mirror = onOff(bag.get("w:mirrorIndents"));
  if (mirror !== void 0) props.mirrorIndents = mirror;
  const adjustRight = onOff(bag.get("w:adjustRightInd"));
  if (adjustRight !== void 0) props.adjustRightInd = adjustRight;
  const snapToGrid = onOff(bag.get("w:snapToGrid"));
  if (snapToGrid !== void 0) props.snapToGrid = snapToGrid;
  const suppressAutoHyphens = onOff(bag.get("w:suppressAutoHyphens"));
  if (suppressAutoHyphens !== void 0) props.suppressAutoHyphens = suppressAutoHyphens;
  const kinsoku = onOff(bag.get("w:kinsoku"));
  if (kinsoku !== void 0) props.kinsoku = kinsoku;
  const overflowPunct = onOff(bag.get("w:overflowPunct"));
  if (overflowPunct !== void 0) props.overflowPunct = overflowPunct;
  const wordWrap = onOff(bag.get("w:wordWrap"));
  if (wordWrap !== void 0) props.wordWrap = wordWrap;
  const topLinePunct = onOff(bag.get("w:topLinePunct"));
  if (topLinePunct !== void 0) props.topLinePunct = topLinePunct;
  const autoSpaceDE = onOff(bag.get("w:autoSpaceDE"));
  if (autoSpaceDE !== void 0) props.autoSpaceDE = autoSpaceDE;
  const autoSpaceDN = onOff(bag.get("w:autoSpaceDN"));
  if (autoSpaceDN !== void 0) props.autoSpaceDN = autoSpaceDN;
  const rPr = bag.get("w:rPr");
  if (rPr) props.markRunProps = decodeRunProps(rPr);
  const sectPr = bag.get("w:sectPr");
  if (sectPr) {
    const sectType = val(sectPr, "w:type");
    props.sectionBreak = sectType === "continuous" ? "continuous" : "page";
    if (sectType === "evenPage" || sectType === "oddPage") props.sectionBreakType = sectType;
    const lnNum = decodeLineNumbering(el(sectPr, "w:lnNumType"));
    if (lnNum) props.sectionLineNumbering = lnNum;
    const pgSz = el(sectPr, "w:pgSz");
    const w = numAttr(pgSz, "w:w");
    const h = numAttr(pgSz, "w:h");
    if (w !== void 0 && h !== void 0) props.sectionPgSize = { w, h };
    const pgMar = el(sectPr, "w:pgMar");
    if (pgMar) {
      const top = numAttr(pgMar, "w:top");
      const right = numAttr(pgMar, "w:right");
      const bottom = numAttr(pgMar, "w:bottom");
      const left = numAttr(pgMar, "w:left");
      if (top !== void 0 && right !== void 0 && bottom !== void 0 && left !== void 0) {
        props.sectionMarginTwips = { top, right, bottom, left };
      }
      const headerDist = numAttr(pgMar, "w:header");
      if (headerDist !== void 0) props.sectionHeaderDistTwips = headerDist;
      const footerDist = numAttr(pgMar, "w:footer");
      if (footerDist !== void 0) props.sectionFooterDistTwips = footerDist;
    }
    const cols = el(sectPr, "w:cols");
    if (cols) {
      const colEls = els(cols, "w:col");
      const colCount = numAttr(cols, "w:num") ?? (colEls.length > 1 ? colEls.length : 1);
      if (colCount > 1) {
        props.sectionColumns = { count: colCount };
        const space = numAttr(cols, "w:space");
        if (space !== void 0) props.sectionColumns.spaceTwips = space;
        if (attr(cols, "w:sep") === "1" || attr(cols, "w:sep") === "true") props.sectionColumns.sep = true;
        if (colEls.length === colCount) {
          const list = colEls.map((cel) => ({
            wTwips: numAttr(cel, "w:w") ?? 0,
            spaceTwips: numAttr(cel, "w:space") ?? 0
          }));
          if (list.some((c) => c.wTwips > 0)) props.sectionColumns.cols = list;
        }
      }
    }
    const pgBorders = el(sectPr, "w:pgBorders");
    if (pgBorders) {
      const offsetFrom = attr(pgBorders, "w:offsetFrom");
      const borders = { offsetFrom: offsetFrom === "text" ? "text" : "page" };
      const edge = (name) => {
        const e = el(pgBorders, "w:" + name);
        if (!e) return;
        const sz = numAttr(e, "w:sz");
        const space = numAttr(e, "w:space");
        const color = attr(e, "w:color");
        borders[name] = {
          style: attr(e, "w:val") ?? "single",
          ...sz !== void 0 ? { sz } : {},
          ...space !== void 0 ? { space } : {},
          ...color !== void 0 ? { color } : {}
        };
      };
      edge("top");
      edge("right");
      edge("bottom");
      edge("left");
      if (borders.top || borders.right || borders.bottom || borders.left) props.sectionPgBorders = borders;
    }
    const pgNumStart = numAttr(el(sectPr, "w:pgNumType"), "w:start");
    if (pgNumStart !== void 0) props.sectionPageNumberStart = pgNumStart;
    if (els(sectPr, "w:headerReference").length > 0 || els(sectPr, "w:footerReference").length > 0) {
      props.sectionHasBands = true;
    }
  }
  return props;
}
function decodeLineNumbering(lnNumType) {
  if (!lnNumType) return void 0;
  const out = {};
  const countBy = numAttr(lnNumType, "w:countBy");
  if (countBy !== void 0) out.countBy = countBy;
  const start = numAttr(lnNumType, "w:start");
  if (start !== void 0) out.start = start;
  const distance = numAttr(lnNumType, "w:distance");
  if (distance !== void 0) out.distanceTwips = distance;
  const restart = attr(lnNumType, "w:restart");
  if (restart === "continuous" || restart === "newPage" || restart === "newSection") out.restart = restart;
  return out;
}

// src/import/docx/theme.ts
var EMPTY_THEME = { colors: /* @__PURE__ */ new Map() };
var THEME_COLOR_ALIASES = {
  dark1: "dk1",
  light1: "lt1",
  dark2: "dk2",
  light2: "lt2",
  text1: "dk1",
  background1: "lt1",
  text2: "dk2",
  background2: "lt2",
  hyperlink: "hlink",
  followedHyperlink: "folHlink"
};
function themeColor(theme, name) {
  return theme.colors.get(THEME_COLOR_ALIASES[name] ?? name);
}
function themeFont(theme, slot2) {
  const major = slot2.startsWith("major");
  if (!major && !slot2.startsWith("minor")) return void 0;
  if (slot2.endsWith("EastAsia")) return major ? theme.majorEastAsia : theme.minorEastAsia;
  if (slot2.endsWith("Bidi")) return major ? theme.majorComplexScript : theme.minorComplexScript;
  return major ? theme.majorLatin : theme.minorLatin;
}
function applyTintShade(hex, tint, shade) {
  const rgb = parseHex(hex);
  if (!rgb) return hex;
  let [r, g, b] = rgb;
  const tintF = parseByteFraction(tint);
  const shadeF = parseByteFraction(shade);
  if (tintF !== void 0) {
    const lift = (c) => Math.round(c * tintF + 255 * (1 - tintF));
    [r, g, b] = [lift(r), lift(g), lift(b)];
  } else if (shadeF !== void 0) {
    [r, g, b] = [Math.round(r * shadeF), Math.round(g * shadeF), Math.round(b * shadeF)];
  }
  return toHexByte(r) + toHexByte(g) + toHexByte(b);
}
function parseHex(hex) {
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return void 0;
  return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
}
function parseByteFraction(v) {
  if (!v || !/^[0-9a-fA-F]{1,2}$/.test(v)) return void 0;
  return parseInt(v, 16) / 255;
}
var toHexByte = (c) => Math.max(0, Math.min(255, c)).toString(16).padStart(2, "0");
function parseThemeXml(xmlText) {
  const theme = { colors: /* @__PURE__ */ new Map() };
  const root = rootEl(parseXml(xmlText, "theme"), "a:theme");
  const elements = root && el(root, "a:themeElements");
  if (!elements) return theme;
  const fontScheme = el(elements, "a:fontScheme");
  if (fontScheme) {
    const major = el(fontScheme, "a:majorFont");
    const minor = el(fontScheme, "a:minorFont");
    const assign = (font, latin, ea, cs) => {
      if (!font) return;
      const set = (tag, key) => {
        const face = typeface(el(font, tag));
        if (face) theme[key] = face;
      };
      set("a:latin", latin);
      set("a:ea", ea);
      set("a:cs", cs);
    };
    assign(major, "majorLatin", "majorEastAsia", "majorComplexScript");
    assign(minor, "minorLatin", "minorEastAsia", "minorComplexScript");
  }
  const clrScheme = el(elements, "a:clrScheme");
  if (clrScheme) {
    for (const slot2 of children(clrScheme)) {
      const name = slot2.tagName.replace(/^a:/, "");
      const srgb = el(slot2, "a:srgbClr");
      const sys = el(slot2, "a:sysClr");
      const hex = (srgb && attr(srgb, "val")) ?? (sys && attr(sys, "lastClr"));
      if (hex) theme.colors.set(name, hex);
    }
  }
  return theme;
}
function typeface(face) {
  const t = face && attr(face, "typeface");
  return t || void 0;
}
var SCHEME_CLR_ALIASES = { bg1: "lt1", tx1: "dk1", bg2: "lt2", tx2: "dk2" };
function drawingColorHex(container, theme) {
  if (!container) return void 0;
  let base;
  let clr;
  if (clr = el(container, "a:srgbClr")) base = attr(clr, "val");
  else if (clr = el(container, "a:schemeClr")) {
    const name = attr(clr, "val");
    if (name) base = theme.colors.get(SCHEME_CLR_ALIASES[name] ?? name);
  } else if (clr = el(container, "a:sysClr")) base = attr(clr, "lastClr");
  const rgb = base !== void 0 ? parseHex(base) : void 0;
  if (!clr || !rgb) return void 0;
  let [r, g, b] = rgb;
  for (const mod of children(clr)) {
    const v = Number(attr(mod, "val"));
    if (!Number.isFinite(v)) continue;
    const f = v / 1e5;
    switch (mod.tagName) {
      case "a:lumMod":
      case "a:lumOff": {
        const [h, s, l2] = rgbToHsl(r, g, b);
        const nl = mod.tagName === "a:lumMod" ? l2 * f : l2 + f;
        [r, g, b] = hslToRgb(h, s, Math.min(1, Math.max(0, nl)));
        break;
      }
      case "a:shade":
        [r, g, b] = [r * f, g * f, b * f];
        break;
      case "a:tint":
        [r, g, b] = [r * f + 255 * (1 - f), g * f + 255 * (1 - f), b * f + 255 * (1 - f)];
        break;
    }
  }
  return (toHexByte(Math.round(r)) + toHexByte(Math.round(g)) + toHexByte(Math.round(b))).toLowerCase();
}
function rgbToHsl(r, g, b) {
  const [rn, gn, bn] = [r / 255, g / 255, b / 255];
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l2 = (max + min) / 2;
  if (max === min) return [0, 0, l2];
  const d = max - min;
  const s = l2 > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === rn ? (gn - bn) / d + (gn < bn ? 6 : 0) : max === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4;
  return [h / 6, s, l2];
}
function hslToRgb(h, s, l2) {
  if (s === 0) return [l2 * 255, l2 * 255, l2 * 255];
  const q = l2 < 0.5 ? l2 * (1 + s) : l2 + s - l2 * s;
  const p = 2 * l2 - q;
  const hue = (t) => {
    const tt = t < 0 ? t + 1 : t > 1 ? t - 1 : t;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return [hue(h + 1 / 3) * 255, hue(h) * 255, hue(h - 1 / 3) * 255];
}

// src/mathml/xmlNode.ts
var local = (tag) => {
  const i = tag.indexOf(":");
  return i === -1 ? tag : tag.slice(i + 1);
};
var childEls = (n) => n.children.filter(l);
var childByLocal = (n, name) => childEls(n).find((c) => local(c.tagName) === name);
var attr2 = (n, name) => {
  const v = n.attributes[name];
  return v === void 0 ? void 0 : v ?? "";
};
var mathVal = (n, childLocal) => {
  const c = childByLocal(n, childLocal);
  if (!c) return void 0;
  return attr2(c, "m:val") ?? attr2(c, "w:val") ?? "";
};
var mathOn = (n, childLocal) => {
  const c = childByLocal(n, childLocal);
  if (!c) return false;
  const v = attr2(c, "m:val") ?? attr2(c, "w:val");
  return v === void 0 || !["0", "false", "off"].includes(v);
};

// src/mathml/fromOmml.ts
function ommlToMathml(oMath) {
  const el2 = local(oMath.tagName) === "oMathPara" ? childByLocal(oMath, "oMath") ?? oMath : oMath;
  return rowLike(childEls(el2));
}
var OP_RE = /^[^\p{L}\p{N}\s]+$/u;
var isProp = (n) => local(n.tagName).endsWith("Pr");
function rowLike(els2) {
  return { type: "row", children: els2.filter((e) => !isProp(e)).map(nodeFrom) };
}
function slot(parent, name) {
  const c = childByLocal(parent, name);
  return c ? rowLike(childEls(c)) : emptyMathRow();
}
function soleChild(n) {
  return n.type === "row" && n.children.length === 1 ? n.children[0] : void 0;
}
function interleaveSeparators(operands, sep) {
  const chars = sep ?? ",";
  if (chars.length === 0) return operands;
  const out = [];
  operands.forEach((operand, i) => {
    if (i > 0) out.push({ type: "op", text: chars[(i - 1) % chars.length] });
    out.push(operand);
  });
  return out;
}
function runText(r) {
  let out = "";
  for (const t of childEls(r)) {
    if (local(t.tagName) !== "t") continue;
    for (const c of t.children) if (typeof c === "string") out += c;
  }
  return out;
}
function variantFromSty(sty) {
  switch (sty) {
    case "b":
      return "bold";
    case "bi":
      return "bold-italic";
    case "p":
      return "normal";
    default:
      return void 0;
  }
}
function variantFrom(sty, scr) {
  const bold = sty === "b" || sty === "bi";
  switch (scr) {
    case "double-struck":
      return "double-struck";
    case "fraktur":
      return bold ? "bold-fraktur" : "fraktur";
    case "script":
      return bold ? "bold-script" : "script";
    case "sans-serif":
      if (sty === "bi") return "sans-serif-bold-italic";
      if (sty === "i") return "sans-serif-italic";
      if (sty === "b") return "bold-sans-serif";
      return "sans-serif";
    case "monospace":
      return "monospace";
    default:
      return variantFromSty(sty);
  }
}
function runNode(r) {
  const t = runText(r);
  const rPr = childByLocal(r, "rPr");
  const sty = rPr ? mathVal(rPr, "sty") : void 0;
  const scr = rPr ? mathVal(rPr, "scr") : void 0;
  if (t.length > 0 && /^\s+$/.test(t)) return { type: "space", widthEm: t.length * 0.25 };
  if (/^[0-9]+([.,][0-9]+)?$/.test(t)) {
    const variant = variantFrom(sty, scr) ?? (sty === "i" ? "italic" : void 0);
    return { type: "number", text: t, ...variant && variant !== "normal" ? { variant } : {} };
  }
  if (t.length > 0 && OP_RE.test(t)) return { type: "op", text: t };
  if (new RegExp("\\p{L}", "u").test(t)) {
    const variant = variantFrom(sty, scr);
    return { type: "ident", text: t, ...variant ? { variant } : {} };
  }
  return { type: "text", text: t };
}
function nodeFrom(n) {
  switch (local(n.tagName)) {
    case "oMath":
    case "oMathPara":
    case "e":
    case "num":
    case "den":
    case "sub":
    case "sup":
    case "lim":
    case "deg":
    case "fName":
      return rowLike(childEls(n));
    case "r":
      return runNode(n);
    case "f": {
      const fPr = childByLocal(n, "fPr");
      const type = fPr ? mathVal(fPr, "type") : void 0;
      return {
        type: "frac",
        num: slot(n, "num"),
        den: slot(n, "den"),
        ...type === "skw" ? { bevelled: true } : {},
        ...type === "noBar" || type === "lin" ? { thickness: "0" } : {}
      };
    }
    case "sSup":
      return { type: "script", base: slot(n, "e"), sup: slot(n, "sup") };
    case "sSub":
      return { type: "script", base: slot(n, "e"), sub: slot(n, "sub") };
    case "sSubSup":
      return { type: "script", base: slot(n, "e"), sub: slot(n, "sub"), sup: slot(n, "sup") };
    case "sPre": {
      return { type: "script", base: slot(n, "e"), sub: slot(n, "sub"), sup: slot(n, "sup") };
    }
    case "rad": {
      const radPr = childByLocal(n, "radPr");
      const degHidden = radPr ? mathOn(radPr, "degHide") : false;
      const degEl = childByLocal(n, "deg");
      const hasIndex = !degHidden && degEl !== void 0 && childEls(degEl).length > 0;
      return {
        type: "radical",
        radicand: slot(n, "e"),
        ...hasIndex ? { index: slot(n, "deg") } : {}
      };
    }
    case "d": {
      const dPr = childByLocal(n, "dPr");
      const open = dPr ? mathVal(dPr, "begChr") : void 0;
      const close = dPr ? mathVal(dPr, "endChr") : void 0;
      const sep = dPr ? mathVal(dPr, "sepChr") : void 0;
      const operands = childEls(n).filter((c) => local(c.tagName) === "e").map((e) => rowLike(childEls(e)));
      const child = operands.length <= 1 ? operands[0] ?? emptyMathRow() : { type: "row", children: interleaveSeparators(operands, sep) };
      return {
        type: "fenced",
        open: open ?? "(",
        close: close ?? ")",
        child
      };
    }
    case "nary": {
      const naryPr = childByLocal(n, "naryPr");
      const op = (naryPr ? mathVal(naryPr, "chr") : void 0) ?? "\u222B";
      const subHidden = naryPr ? mathOn(naryPr, "subHide") : false;
      const supHidden = naryPr ? mathOn(naryPr, "supHide") : false;
      const subEl = childByLocal(n, "sub");
      const supEl = childByLocal(n, "sup");
      const sub = !subHidden && subEl && childEls(subEl).length > 0 ? rowLike(childEls(subEl)) : void 0;
      const sup = !supHidden && supEl && childEls(supEl).length > 0 ? rowLike(childEls(supEl)) : void 0;
      return {
        type: "nary",
        op,
        ...sub ? { sub } : {},
        ...sup ? { sup } : {},
        body: slot(n, "e")
      };
    }
    case "limLow": {
      const base = slot(n, "e");
      const under = slot(n, "lim");
      const inner = soleChild(base);
      if (inner && inner.type === "limit" && inner.over && !inner.under && !inner.accent)
        return { type: "limit", base: inner.base, under, over: inner.over };
      return { type: "limit", base, under };
    }
    case "limUpp": {
      const base = slot(n, "e");
      const over = slot(n, "lim");
      const inner = soleChild(base);
      if (inner && inner.type === "limit" && inner.under && !inner.over && !inner.accent)
        return { type: "limit", base: inner.base, under: inner.under, over };
      return { type: "limit", base, over };
    }
    case "acc": {
      const accPr = childByLocal(n, "accPr");
      const chr = (accPr ? mathVal(accPr, "chr") : void 0) ?? "\u0302";
      return { type: "limit", base: slot(n, "e"), over: { type: "op", text: chr }, accent: true };
    }
    case "bar": {
      const barPr = childByLocal(n, "barPr");
      const pos = barPr ? mathVal(barPr, "pos") : "top";
      const bar = { type: "op", text: pos === "bot" ? "_" : "\u203E", stretchy: true };
      return pos === "bot" ? { type: "limit", base: slot(n, "e"), under: bar } : { type: "limit", base: slot(n, "e"), over: bar };
    }
    case "groupChr": {
      const gPr = childByLocal(n, "groupChrPr");
      const chr = (gPr ? mathVal(gPr, "chr") : void 0) ?? "\u23DF";
      const pos = gPr ? mathVal(gPr, "pos") : "bot";
      const g = { type: "op", text: chr, stretchy: true };
      return pos === "top" ? { type: "limit", base: slot(n, "e"), over: g } : { type: "limit", base: slot(n, "e"), under: g };
    }
    case "func":
      return { type: "row", children: [slot(n, "fName"), slot(n, "e")] };
    case "phant":
      return { type: "phantom", child: slot(n, "e") };
    case "box":
    case "borderBox":
      return slot(n, "e");
    case "eqArr": {
      const rows = childEls(n).filter((c) => local(c.tagName) === "e").map((e) => [rowLike(childEls(e))]);
      return { type: "matrix", rows };
    }
    case "m":
      return matrixFrom(n);
    default:
      return childEls(n).length ? rowLike(childEls(n)) : { type: "unknown" };
  }
}
function matrixFrom(n) {
  const rows = [];
  for (const mr of childEls(n)) {
    if (local(mr.tagName) !== "mr") continue;
    rows.push(childEls(mr).filter((e) => local(e.tagName) === "e").map((e) => rowLike(childEls(e))));
  }
  return { type: "matrix", rows };
}

// src/import/docx/documentParser.ts
var newFieldTrack = () => ({ depth: 0, topInstr: "", openId: null, markBlock: null, next: { n: 0 }, registry: {} });
function decideCustomField(ctx) {
  const ft = ctx.fieldTrack;
  if (ft.openId !== null || !isCustomFieldInstruction(ft.topInstr)) return;
  const id = `field${ft.next.n++}`;
  ft.registry[id] = { id, instruction: ft.topInstr, name: parseFieldInstruction(ft.topInstr).name, kind: "custom" };
  ft.openId = id;
  ft.markBlock = id;
}
function inlineOffset(out) {
  let n = 0;
  for (const inl of out) {
    if (inl.kind === "run") n += inl.text.length;
    else if (inl.kind === "break") n += 1;
  }
  return n;
}
function parseDocumentXml(xmlText, partName, warnings, theme = EMPTY_THEME) {
  const doc = rootEl(parseXml(xmlText, partName), "w:document");
  const body = doc && el(doc, "w:body");
  if (!body) {
    throw new ImportError("MALFORMED_XML", `${partName} has no w:document/w:body root.`);
  }
  const sdts = {};
  const ctx = { warnings, theme, fieldTokens: false, sdts, nextSdt: { n: 0 }, blockSdtStack: [], inlineSdtStack: [], pendingBookmarks: [], currentBookmarks: null, pendingMarkers: [], currentMarkers: null, trackFields: true, fieldTrack: newFieldTrack() };
  const blocks = [];
  walkBlocks(children(body), blocks, ctx);
  const sectPr = el(body, "w:sectPr");
  const section = sectPr ? parseSection(sectPr, warnings) : null;
  const bgEl = doc ? el(doc, "w:background") : void 0;
  const bgColor = bgEl ? attr(bgEl, "w:color") : void 0;
  const pageColorHex = bgColor && bgColor !== "auto" ? bgColor : void 0;
  const fields = ctx.fieldTrack.registry;
  const out = Object.keys(fields).length > 0 ? { blocks, section, sdts, fields } : { blocks, section, sdts };
  if (pageColorHex) out.pageColorHex = pageColorHex;
  return out;
}
function parseHeaderFooterXml(xmlText, partName, warnings, sdts = {}, theme = EMPTY_THEME) {
  const nodes = parseXml(xmlText, partName);
  const root = rootEl(nodes, "w:hdr") ?? rootEl(nodes, "w:ftr");
  if (!root) {
    throw new ImportError("MALFORMED_XML", `${partName} has no w:hdr/w:ftr root.`);
  }
  const ctx = { warnings, theme, fieldTokens: true, sdts, nextSdt: { n: Object.keys(sdts).length }, blockSdtStack: [], inlineSdtStack: [], pendingBookmarks: [], currentBookmarks: null, pendingMarkers: [], currentMarkers: null, trackFields: false, fieldTrack: newFieldTrack() };
  const blocks = [];
  walkBlocks(children(root), blocks, ctx);
  return blocks;
}
var BOOKMARK_IGNORE = /* @__PURE__ */ new Set(["_GoBack", "_Toc_Placeholder"]);
function bookmarkName(node) {
  const name = attr(node, "w:name");
  return name && !BOOKMARK_IGNORE.has(name) ? name : null;
}
function mathParaJc(node) {
  const pr = el(node, "m:oMathParaPr");
  const jc = pr ? el(pr, "m:jc") : void 0;
  const v = jc ? attr(jc, "m:val") : void 0;
  if (v === "left" || v === "right") return v;
  if (v === "center" || v === "centerGroup") return "center";
  return void 0;
}
function mathParaScale(pNode) {
  const pPr = el(pNode, "w:pPr");
  const rPr = pPr ? el(pPr, "w:rPr") : void 0;
  const sz = rPr ? el(rPr, "w:sz") : void 0;
  const hp = sz ? Number(attr(sz, "w:val")) : NaN;
  if (!Number.isFinite(hp) || hp <= 0) return void 0;
  const scale = halfPointsToPx(hp) / EQUATION_DISPLAY_PX;
  return Math.abs(scale - 1) < 0.02 ? void 0 : scale;
}
function walkBlocks(nodes, out, ctx) {
  for (const node of nodes) {
    if (ctx.trackFields) ctx.fieldTrack.markBlock = ctx.fieldTrack.openId;
    switch (node.tagName) {
      case "w:p": {
        const mathPara = el(node, "m:oMathPara");
        if (mathPara) {
          const jc = mathParaJc(mathPara);
          const m = { kind: "math", root: ommlToMathml(mathPara), display: true };
          if (jc) m.align = jc;
          const scale = mathParaScale(node);
          if (scale !== void 0) m.scale = scale;
          if (ctx.trackFields && ctx.fieldTrack.markBlock) m.fieldId = ctx.fieldTrack.markBlock;
          if (ctx.blockSdtStack.length) m.sdtPath = [...ctx.blockSdtStack];
          out.push(m);
          break;
        }
        const p = parseParagraph(node, ctx);
        if (ctx.trackFields && ctx.fieldTrack.markBlock) p.fieldId = ctx.fieldTrack.markBlock;
        if (ctx.blockSdtStack.length) p.sdtPath = [...ctx.blockSdtStack];
        out.push(p);
        break;
      }
      case "w:tbl": {
        const t = parseTable(node, ctx);
        if (ctx.trackFields && ctx.fieldTrack.markBlock) t.fieldId = ctx.fieldTrack.markBlock;
        if (ctx.blockSdtStack.length) t.sdtPath = [...ctx.blockSdtStack];
        out.push(t);
        break;
      }
      case "w:sdt": {
        const content = el(node, "w:sdtContent");
        if (!content) break;
        const props = parseSdtPr(el(node, "w:sdtPr"));
        if (!props) {
          ctx.warnings.add("sdt-unwrapped", "Content controls were unwrapped to their content.");
          walkBlocks(children(content), out, ctx);
          break;
        }
        const sdtId = `sdt${ctx.nextSdt.n++}`;
        ctx.sdts[sdtId] = props;
        ctx.blockSdtStack.push(sdtId);
        walkBlocks(children(content), out, ctx);
        ctx.blockSdtStack.pop();
        break;
      }
      case "w:bookmarkStart": {
        const name = bookmarkName(node);
        const idAttr = attr(node, "w:id");
        if (name) {
          ctx.pendingBookmarks.push(name);
          if (idAttr) ctx.pendingMarkers.push({ id: idAttr, name, kind: "start", offset: 0, inlineIndex: 0 });
        }
        break;
      }
      case "w:bookmarkEnd": {
        const idAttr = attr(node, "w:id");
        if (idAttr) ctx.pendingMarkers.push({ id: idAttr, kind: "end", offset: 0, inlineIndex: 0 });
        break;
      }
      case "m:oMathPara": {
        const jc = mathParaJc(node);
        const m = { kind: "math", root: ommlToMathml(node), display: true };
        if (jc) m.align = jc;
        if (ctx.trackFields && ctx.fieldTrack.markBlock) m.fieldId = ctx.fieldTrack.markBlock;
        if (ctx.blockSdtStack.length) m.sdtPath = [...ctx.blockSdtStack];
        out.push(m);
        break;
      }
      case "w:sectPr":
        break;
      // handled by the caller
      default:
        break;
    }
  }
}
function parseParagraph(p, ctx) {
  const pPr = el(p, "w:pPr");
  const props = pPr ? decodeParaProps(pPr, ctx.warnings) : {};
  const inlines = [];
  const bookmarks = ctx.pendingBookmarks;
  ctx.pendingBookmarks = [];
  ctx.currentBookmarks = bookmarks;
  const markers = ctx.pendingMarkers;
  ctx.pendingMarkers = [];
  ctx.currentMarkers = markers;
  const field = { depth: 0, instr: "", suppressResult: false };
  walkInlines(children(p), inlines, ctx, field);
  ctx.currentBookmarks = null;
  ctx.currentMarkers = null;
  const para = { kind: "paragraph", props, inlines };
  if (bookmarks.length > 0) para.bookmarks = bookmarks;
  if (markers.length > 0) para.bookmarkMarkers = markers;
  if (field.tocInstr !== void 0) para.tocField = field.tocInstr;
  const paraId = attr(p, "w14:paraId");
  if (paraId) para.paraId = paraId;
  const textId = attr(p, "w14:textId");
  if (textId) para.textId = textId;
  return para;
}
var BUILTIN_INLINE = /* @__PURE__ */ new Set(["PAGE", "NUMPAGES", "DATE", "TIME", "IF", "REF", "PAGEREF"]);
var FIELD_SPEC_STYLE = { fontFamily: "", fontSizePx: 16, bold: false, italic: false, underline: false, strikethrough: false, color: "#000000" };
function pageTokenFor(spec) {
  if (spec.type === "NUMPAGES") return "{pages}";
  if (spec.type === "PAGE") return `{page${spec.numFmt && spec.numFmt !== "arabic" ? `:${spec.numFmt}` : ""}}`;
  return "";
}
function fieldToken(instr) {
  if (/\bNUMPAGES\b/.test(instr)) return "{pages}";
  if (/\bPAGE\b/.test(instr)) return "{page}";
  return void 0;
}
function anchorFromInstr(instr) {
  const m = instr.match(/\bPAGEREF\s+("[^"]+"|\S+)/) ?? instr.match(/\bHYPERLINK\s+\\l\s+("[^"]+"|\S+)/);
  return m ? m[1].replace(/^"|"$/g, "") : void 0;
}
function walkInlines(nodes, out, ctx, field) {
  for (const node of nodes) {
    switch (node.tagName) {
      case "w:r":
        parseRun(node, out, ctx, field);
        break;
      case "w:hyperlink": {
        const relId = attr(node, "r:id");
        const anchor = attr(node, "w:anchor");
        const start = out.length;
        walkInlines(children(node), out, ctx, field);
        if (relId || anchor) {
          for (let i = start; i < out.length; i++) {
            const inline = out[i];
            const props = inline.kind === "run" ? inline.props : inline.kind === "mathInline" ? inline.props ??= {} : void 0;
            if (!props) continue;
            if (relId) props.linkRelId = relId;
            else if (anchor) props.linkAnchor = anchor;
          }
        }
        break;
      }
      case "w:sdt": {
        const content = el(node, "w:sdtContent");
        if (!content) break;
        const props = parseSdtPr(el(node, "w:sdtPr"));
        if (!props) {
          ctx.warnings.add("sdt-unwrapped", "Content controls were unwrapped to their content.");
          walkInlines(children(content), out, ctx, field);
          break;
        }
        const sdtId = `sdt${ctx.nextSdt.n++}`;
        ctx.sdts[sdtId] = props;
        ctx.inlineSdtStack.push(sdtId);
        walkInlines(children(content), out, ctx, field);
        ctx.inlineSdtStack.pop();
        break;
      }
      case "w:fldSimple": {
        const instr = attr(node, "w:instr") ?? "";
        const token = ctx.fieldTokens ? fieldToken(instr) : void 0;
        if (token) {
          out.push({ kind: "run", text: token, props: firstRunProps(node) });
        } else {
          walkInlines(children(node), out, ctx, field);
        }
        break;
      }
      case "w:smartTag":
      case "w:ins":
        walkInlines(children(node), out, ctx, field);
        break;
      case "w:del":
        break;
      case "w:bookmarkStart": {
        const name = bookmarkName(node);
        const idAttr = attr(node, "w:id");
        if (name && ctx.currentBookmarks) ctx.currentBookmarks.push(name);
        if (name && idAttr && ctx.currentMarkers) {
          ctx.currentMarkers.push({ id: idAttr, name, kind: "start", offset: inlineOffset(out), inlineIndex: out.length });
        }
        break;
      }
      case "w:bookmarkEnd": {
        const idAttr = attr(node, "w:id");
        if (idAttr && ctx.currentMarkers) ctx.currentMarkers.push({ id: idAttr, kind: "end", offset: inlineOffset(out), inlineIndex: out.length });
        break;
      }
      case "m:oMath": {
        out.push({ kind: "mathInline", root: ommlToMathml(node) });
        break;
      }
      default:
        break;
    }
  }
}
function firstRunProps(container) {
  const run = findDeep(container, "w:r");
  const rPr = run && el(run, "w:rPr");
  return rPr ? decodeRunProps(rPr) : {};
}
function parseRun(r, out, ctx, field) {
  const rPr = el(r, "w:rPr");
  const props = rPr ? decodeRunProps(rPr) : {};
  const startIdx = out.length;
  const sdtPath = ctx.inlineSdtStack.length ? [...ctx.inlineSdtStack] : void 0;
  let text = "";
  const flush = () => {
    if (text.length > 0) {
      if (field.pagerefAnchor && props.linkAnchor === void 0 && props.linkRelId === void 0) {
        props.linkAnchor = field.pagerefAnchor;
      }
      out.push({ kind: "run", text, props, ...field.resultFieldId ? { fieldId: field.resultFieldId } : {} });
    }
    text = "";
  };
  const walkContent = (nodes) => {
    for (const node of nodes) {
      switch (node.tagName) {
        case "w:t":
          if (!field.suppressResult) text += textOf(node);
          break;
        case "w:tab":
          if (!field.suppressResult) text += "	";
          break;
        case "w:br": {
          flush();
          const brType = attr(node, "w:type");
          if (brType === "page") out.push({ kind: "break", page: true });
          else if (brType === "column") out.push({ kind: "break", column: true });
          else out.push({ kind: "break" });
          break;
        }
        case "w:cr":
          flush();
          out.push({ kind: "break" });
          break;
        case "w:noBreakHyphen":
          text += "\u2011";
          break;
        case "w:sym": {
          const font = attr(node, "w:font");
          const charHex = attr(node, "w:char");
          if (font && charHex) {
            flush();
            out.push({
              kind: "run",
              text: symbolGlyph(charHex),
              props: { ...props, symbol: { font, char: charHex.toUpperCase() } },
              ...field.resultFieldId ? { fieldId: field.resultFieldId } : {}
            });
          }
          break;
        }
        case "w:drawing": {
          flush();
          const image = parseDrawing(node, ctx);
          if (image) out.push(image);
          break;
        }
        case "w:pict": {
          flush();
          const image = parseVmlPict(node, ctx);
          if (image) out.push(image);
          break;
        }
        case "w:object":
          ctx.warnings.add("objects-skipped", "Embedded OLE objects are not imported.");
          break;
        case "w:instrText":
          if (field.depth > 0) {
            field.instr += textOf(node);
            const anchor = anchorFromInstr(field.instr);
            if (anchor) field.pagerefAnchor = anchor;
            const t = textOf(node);
            if (field.tocInstr === void 0 && /\bTOC\b/.test(t)) field.tocInstr = t;
          }
          if (ctx.trackFields && ctx.fieldTrack.depth === 1) ctx.fieldTrack.topInstr += textOf(node);
          break;
        case "w:fldChar":
          handleFldChar(node, props, out, ctx, field);
          break;
        case "mc:AlternateContent": {
          const choice = el(node, "mc:Choice") ?? el(node, "mc:Fallback");
          if (choice) walkContent(children(choice));
          break;
        }
        case "w:footnoteReference": {
          const fnId = attr(node, "w:id");
          if (fnId !== void 0) {
            flush();
            out.push({ kind: "run", text: "", props: { ...props, footnoteId: fnId } });
          }
          break;
        }
        case "w:endnoteReference": {
          const enId = attr(node, "w:id");
          if (enId !== void 0) {
            flush();
            out.push({ kind: "run", text: "", props: { ...props, endnoteId: enId } });
          }
          break;
        }
        case "w:footnoteRef":
        case "w:endnoteRef":
          break;
        // the auto-number placeholder inside a note BODY — engine paints it
        default:
          break;
      }
    }
  };
  walkContent(children(r));
  flush();
  if (sdtPath) {
    for (let i = startIdx; i < out.length; i++) {
      const inl = out[i];
      if (inl.kind === "run") inl.sdtPath = sdtPath;
    }
  }
}
function handleFldChar(node, runProps, out, ctx, field) {
  const ft = ctx.fieldTrack;
  switch (attr(node, "w:fldCharType")) {
    case "begin":
      field.depth++;
      if (field.depth === 1) {
        field.instr = "";
        field.suppressResult = false;
        field.pagerefAnchor = void 0;
        field.resultFieldId = void 0;
      }
      if (ctx.trackFields) {
        ft.depth++;
        if (ft.depth === 1) {
          ft.topInstr = "";
          ft.openId = null;
        }
      }
      break;
    case "separate": {
      if (ctx.trackFields && ft.depth === 1) decideCustomField(ctx);
      if (field.depth !== 1) break;
      if (ctx.trackFields) {
        const parsed = parseFieldInstruction(field.instr);
        if (BUILTIN_INLINE.has(parsed.name)) {
          const spec = parseFieldSpec(parsed, FIELD_SPEC_STYLE);
          const isTocAnchor = spec !== void 0 && (spec.type === "REF" || spec.type === "PAGEREF") && /^_Toc\d+$/i.test(spec.bookmark);
          if (spec && !isTocAnchor) {
            const fid = `field${ft.next.n++}`;
            ft.registry[fid] = { id: fid, instruction: field.instr, name: parsed.name, kind: "builtin", spec };
            if (spec.type === "PAGE" || spec.type === "NUMPAGES") {
              out.push({ kind: "run", text: pageTokenFor(spec), props: runProps, fieldId: fid });
              field.suppressResult = true;
            } else {
              field.resultFieldId = fid;
            }
            break;
          }
        }
      }
      const token = ctx.fieldTokens ? fieldToken(field.instr) : void 0;
      if (token) {
        out.push({ kind: "run", text: token, props: runProps });
        field.suppressResult = true;
      }
      break;
    }
    case "end":
      if (ctx.trackFields && ft.depth > 0) {
        if (ft.depth === 1) {
          decideCustomField(ctx);
          ft.openId = null;
          ft.topInstr = "";
        }
        ft.depth--;
      }
      if (field.depth > 0) field.depth--;
      if (field.depth === 0) {
        if (!field.suppressResult) {
          const token = ctx.fieldTokens ? fieldToken(field.instr) : void 0;
          if (token) out.push({ kind: "run", text: token, props: runProps });
        }
        field.instr = "";
        field.suppressResult = false;
        field.pagerefAnchor = void 0;
        field.resultFieldId = void 0;
      }
      break;
  }
}
function symbolGlyph(charHex) {
  const cp = parseInt(charHex, 16);
  return Number.isFinite(cp) && cp > 0 && cp <= 1114111 ? String.fromCodePoint(cp) : "\uFFFD";
}
function parseAnchorProps(anchor) {
  const square = el(anchor, "wp:wrapSquare") ?? el(anchor, "wp:wrapTight") ?? el(anchor, "wp:wrapThrough");
  const wrapNone = el(anchor, "wp:wrapNone");
  const posH = el(anchor, "wp:positionH");
  const posV = el(anchor, "wp:positionV");
  const alignText = posH && el(posH, "wp:align");
  const alignVal = alignText && textOf(alignText);
  const result = { wrap: square ? "square" : "block", unsupported: !wrapNone && !square };
  if (alignVal === "left" || alignVal === "right" || alignVal === "center") result.align = alignVal;
  if (wrapNone) {
    const dec = findDeep(anchor, "adec:decorative");
    const z = numAttr(anchor, "relativeHeight");
    result.float = {
      behind: attr(anchor, "behindDoc") === "1",
      offsetXEmu: posOffsetEmu(posH),
      offsetYEmu: posOffsetEmu(posV),
      relFromH: relFromH(posH),
      relFromV: relFromV(posV),
      decorative: !!dec && attr(dec, "val") !== "0",
      ...z !== void 0 ? { z } : {}
    };
  }
  return result;
}
function parseDrawing(drawing, ctx) {
  const anchor = el(drawing, "wp:anchor");
  const container = el(drawing, "wp:inline") ?? anchor;
  if (!container) return void 0;
  const wgp = findDeep(container, "wpg:wgp");
  if (wgp) {
    const group = parseShapeGroupDrawing(wgp, container, anchor, ctx);
    if (group) return group;
    ctx.warnings.add("shape-skipped", "A grouped drawing without any supported member shapes was skipped.");
    return void 0;
  }
  const wsp = findDeep(container, "wps:wsp");
  if (wsp) {
    const shape = parseShapeWsp(wsp, container, anchor, ctx);
    if (shape) return shape;
    ctx.warnings.add("shape-skipped", "A drawing shape without a supported geometry (no preset or custom path) was skipped.");
    return void 0;
  }
  const blip = findDeep(container, "a:blip");
  const relId = blip && (attr(blip, "r:embed") ?? attr(blip, "r:link"));
  if (!relId) {
    ctx.warnings.add("images-skipped", "A drawing without an embedded image reference was skipped.");
    return void 0;
  }
  const extent = el(container, "wp:extent");
  const image = { kind: "image", relId, anchored: !!anchor };
  const anchorId = attr(container, "wp14:anchorId");
  if (anchorId) image.anchorId = anchorId;
  const editId = attr(container, "wp14:editId");
  if (editId) image.editId = editId;
  const cx = numAttr(extent, "cx");
  if (cx !== void 0) image.widthEmu = cx;
  const cy = numAttr(extent, "cy");
  if (cy !== void 0) image.heightEmu = cy;
  const srcRect = findDeep(container, "a:srcRect");
  if (srcRect) {
    const inset = (name) => {
      const v = numAttr(srcRect, name);
      return v !== void 0 && Number.isFinite(v) ? v / 1e5 : 0;
    };
    const crop = { left: inset("l"), top: inset("t"), right: inset("r"), bottom: inset("b") };
    if ((crop.left || crop.top || crop.right || crop.bottom) && crop.left + crop.right < 1 && crop.top + crop.bottom < 1) {
      image.crop = crop;
    }
  }
  const picSpPr = findDeep(container, "pic:spPr");
  const picRot = numAttr(picSpPr && el(picSpPr, "a:xfrm"), "rot");
  if (picRot !== void 0 && picRot !== 0) image.rotationDeg = picRot / 6e4;
  if (anchor) {
    const ap = parseAnchorProps(anchor);
    image.anchorWrap = ap.wrap;
    if (ap.align) image.anchorAlign = ap.align;
    if (ap.float) image.anchorFloat = ap.float;
    else if (ap.unsupported) {
      ctx.warnings.add(
        "images-anchored",
        "Some floating images (overlapping or top-and-bottom wrap) were placed in the text flow."
      );
    }
  }
  return image;
}
function parseCustGeom(custGeom, ctx) {
  const pathLst = el(custGeom, "a:pathLst");
  const paths = pathLst ? els(pathLst, "a:path") : [];
  const path = paths[0];
  if (!path) return void 0;
  let simplified = paths.length > 1;
  const w = numAttr(path, "w") ?? 0;
  const h = numAttr(path, "h") ?? 0;
  if (w <= 0 || h <= 0) return void 0;
  const ptOf = (node) => ({
    x: (numAttr(node, "x") ?? 0) / w,
    y: (numAttr(node, "y") ?? 0) / h
  });
  const segments = [];
  for (const cmd of children(path)) {
    switch (cmd.tagName) {
      case "a:moveTo": {
        const p = el(cmd, "a:pt");
        if (p) segments.push({ type: "moveTo", ...ptOf(p) });
        else simplified = true;
        break;
      }
      case "a:lnTo": {
        const p = el(cmd, "a:pt");
        if (p) segments.push({ type: "lineTo", ...ptOf(p) });
        else simplified = true;
        break;
      }
      case "a:cubicBezTo": {
        const pts = els(cmd, "a:pt");
        if (pts.length === 3) {
          const c1 = ptOf(pts[0]), c2 = ptOf(pts[1]), end = ptOf(pts[2]);
          segments.push({ type: "cubicBezierTo", x1: c1.x, y1: c1.y, x2: c2.x, y2: c2.y, x: end.x, y: end.y });
        } else {
          simplified = true;
        }
        break;
      }
      case "a:close":
        segments.push({ type: "close" });
        break;
      default:
        simplified = true;
    }
  }
  if (simplified) {
    ctx.warnings.add(
      "custom-path-simplified",
      "A freeform shape's custom geometry used path commands we don't model (arcs, quadratic B\xE9ziers, malformed segments, or multiple sub-paths) \u2014 they were simplified out."
    );
  }
  return segments.length > 0 ? { segments } : void 0;
}
function parseWspCore(wsp, ctx) {
  const spPr = el(wsp, "wps:spPr");
  const prstGeom = spPr && el(spPr, "a:prstGeom");
  const prst = prstGeom && attr(prstGeom, "prst");
  const custGeom = spPr && el(spPr, "a:custGeom");
  if (!prst && !custGeom) return void 0;
  const core = { preset: prst ?? "rect" };
  if (custGeom) {
    const custom = parseCustGeom(custGeom, ctx);
    if (custom) core.custom = custom;
  }
  const avLst = prstGeom && el(prstGeom, "a:avLst");
  if (avLst) {
    const adjust = {};
    for (const gd of els(avLst, "a:gd")) {
      const name = attr(gd, "name");
      const fmla = attr(gd, "fmla");
      const m = fmla?.match(/^val\s+(-?\d+)$/);
      if (name && m) adjust[name] = Number(m[1]);
    }
    if (Object.keys(adjust).length > 0) core.adjust = adjust;
  }
  const rot = numAttr(spPr && el(spPr, "a:xfrm"), "rot");
  if (rot !== void 0 && rot !== 0) core.rotationDeg = rot / 6e4;
  const srgbVal = (parent) => drawingColorHex(parent && el(parent, "a:solidFill"), ctx.theme);
  if (spPr) {
    const fillVal = srgbVal(spPr);
    if (fillVal) core.fill = { color: `#${fillVal}` };
    else if (el(spPr, "a:noFill")) core.fill = { none: true };
    const ln = el(spPr, "a:ln");
    if (ln) {
      if (el(ln, "a:noFill")) {
        core.stroke = { none: true };
      } else {
        const lnVal = srgbVal(ln);
        if (lnVal) {
          const w = numAttr(ln, "w");
          const stroke = { color: `#${lnVal}`, widthPt: w !== void 0 ? w / 12700 : 1 };
          const prstDash = el(ln, "a:prstDash");
          const dash = prstDash && attr(prstDash, "val");
          if (dash) stroke.dash = dash;
          core.stroke = stroke;
        }
      }
    }
  }
  const txbxContent = el(wsp, "wps:txbx") && el(el(wsp, "wps:txbx"), "w:txbxContent");
  if (txbxContent) {
    const savedBlockStack = ctx.blockSdtStack;
    const savedTrackFields = ctx.trackFields;
    ctx.blockSdtStack = [];
    ctx.trackFields = false;
    const blocks = [];
    walkBlocks(children(txbxContent), blocks, ctx);
    ctx.blockSdtStack = savedBlockStack;
    ctx.trackFields = savedTrackFields;
    if (blocks.length > 0) core.text = blocks;
  }
  return core;
}
function parseShapeWsp(wsp, container, anchor, ctx) {
  const core = parseWspCore(wsp, ctx);
  if (!core) return void 0;
  const shape = { kind: "shape", ...core };
  const extent = el(container, "wp:extent");
  const cx = numAttr(extent, "cx");
  if (cx !== void 0) shape.widthEmu = cx;
  const cy = numAttr(extent, "cy");
  if (cy !== void 0) shape.heightEmu = cy;
  if (anchor) applyShapeAnchor(shape, anchor, ctx);
  applyDrawingIds(shape, container);
  return shape;
}
function xfrmRect(spPr) {
  const xfrm = spPr && el(spPr, "a:xfrm");
  const off = xfrm && el(xfrm, "a:off");
  const ext = xfrm && el(xfrm, "a:ext");
  return {
    xEmu: numAttr(off, "x") ?? 0,
    yEmu: numAttr(off, "y") ?? 0,
    cxEmu: numAttr(ext, "cx") ?? 0,
    cyEmu: numAttr(ext, "cy") ?? 0
  };
}
function parseGroupXfrm(wgp) {
  const grpSpPr = el(wgp, "wpg:grpSpPr");
  const xfrm = grpSpPr && el(grpSpPr, "a:xfrm");
  const off = xfrm && el(xfrm, "a:off");
  const ext = xfrm && el(xfrm, "a:ext");
  const chOff = xfrm && el(xfrm, "a:chOff");
  const chExt = xfrm && el(xfrm, "a:chExt");
  const rot = numAttr(xfrm, "rot");
  return {
    off: { x: numAttr(off, "x") ?? 0, y: numAttr(off, "y") ?? 0 },
    ext: { cx: numAttr(ext, "cx") ?? 0, cy: numAttr(ext, "cy") ?? 0 },
    chOff: { x: numAttr(chOff, "x") ?? 0, y: numAttr(chOff, "y") ?? 0 },
    chExt: { cx: numAttr(chExt, "cx") ?? 0, cy: numAttr(chExt, "cy") ?? 0 },
    ...rot !== void 0 && rot !== 0 ? { rotDeg: rot / 6e4 } : {}
  };
}
function parseShapeGroupData(wgp, ctx) {
  const xf = parseGroupXfrm(wgp);
  const kids = [];
  for (const node of children(wgp)) {
    if (node.tagName === "wps:wsp") {
      const core = parseWspCore(node, ctx);
      if (!core) continue;
      const rect = xfrmRect(el(node, "wps:spPr"));
      kids.push({ xEmu: rect.xEmu, yEmu: rect.yEmu, widthEmu: rect.cxEmu, heightEmu: rect.cyEmu, ...core });
    } else if (node.tagName === "wpg:grpSp") {
      const nested = parseShapeGroupData(node, ctx);
      if (!nested) continue;
      const gx = parseGroupXfrm(node);
      kids.push({
        xEmu: gx.off.x,
        yEmu: gx.off.y,
        widthEmu: gx.ext.cx,
        heightEmu: gx.ext.cy,
        preset: "rect",
        group: nested,
        ...gx.rotDeg !== void 0 ? { rotationDeg: gx.rotDeg } : {}
      });
    }
  }
  if (kids.length === 0) return void 0;
  return {
    childOffXEmu: xf.chOff.x,
    childOffYEmu: xf.chOff.y,
    childExtXEmu: xf.chExt.cx,
    childExtYEmu: xf.chExt.cy,
    children: kids
  };
}
function parseShapeGroupDrawing(wgp, container, anchor, ctx) {
  const group = parseShapeGroupData(wgp, ctx);
  if (!group) return void 0;
  const shape = { kind: "shape", preset: "rect", group };
  const extent = el(container, "wp:extent");
  const cx = numAttr(extent, "cx");
  if (cx !== void 0) shape.widthEmu = cx;
  const cy = numAttr(extent, "cy");
  if (cy !== void 0) shape.heightEmu = cy;
  const rotDeg = parseGroupXfrm(wgp).rotDeg;
  if (rotDeg !== void 0) shape.rotationDeg = rotDeg;
  if (anchor) applyShapeAnchor(shape, anchor, ctx);
  applyDrawingIds(shape, container);
  return shape;
}
function applyShapeAnchor(shape, anchor, ctx) {
  shape.anchored = true;
  const ap = parseAnchorProps(anchor);
  shape.anchorWrap = ap.wrap;
  if (ap.align) shape.anchorAlign = ap.align;
  if (ap.float) shape.anchorFloat = ap.float;
  else if (ap.unsupported) {
    ctx.warnings.add(
      "shapes-anchored",
      "Some floating shapes (overlapping or top-and-bottom wrap) were placed in the text flow."
    );
  }
}
function applyDrawingIds(shape, container) {
  const anchorId = attr(container, "wp14:anchorId");
  if (anchorId) shape.anchorId = anchorId;
  const editId = attr(container, "wp14:editId");
  if (editId) shape.editId = editId;
}
function posOffsetEmu(pos) {
  if (!pos) return 0;
  const off = el(pos, "wp:posOffset") ?? findDeep(pos, "wp:posOffset");
  const n = off ? Number(textOf(off).trim()) : NaN;
  return Number.isFinite(n) ? n : 0;
}
var REL_FROM_H = /* @__PURE__ */ new Set(["page", "margin", "column", "leftMargin", "rightMargin", "character"]);
var REL_FROM_V = /* @__PURE__ */ new Set(["page", "margin", "paragraph", "line", "topMargin", "bottomMargin"]);
function relFromH(pos) {
  const v = pos && attr(pos, "relativeFrom");
  return v && REL_FROM_H.has(v) ? v : "column";
}
function relFromV(pos) {
  const v = pos && attr(pos, "relativeFrom");
  return v && REL_FROM_V.has(v) ? v : "paragraph";
}
function parseVmlPict(pict, ctx) {
  const imagedata = findDeep(pict, "v:imagedata");
  const relId = imagedata && attr(imagedata, "r:id");
  if (relId) {
    const image = { kind: "image", relId, anchored: false };
    const shape2 = findDeep(pict, "v:shape");
    const w = vmlLengthToEmu(vmlStyle(shape2)["width"]);
    if (w !== void 0) image.widthEmu = w;
    const h = vmlLengthToEmu(vmlStyle(shape2)["height"]);
    if (h !== void 0) image.heightEmu = h;
    return image;
  }
  const shape = parseVmlShape(pict, ctx);
  if (shape) return shape;
  ctx.warnings.add("pict-skipped", "A legacy VML drawing that isn't a picture or a recognized shape was skipped.");
  return void 0;
}
function vmlStyle(node) {
  const out = {};
  for (const decl of (node ? attr(node, "style") ?? "" : "").split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const k = decl.slice(0, i).trim().toLowerCase();
    if (k) out[k] = decl.slice(i + 1).trim();
  }
  return out;
}
var EMU_PER = { pt: 12700, px: 9525, in: 914400, cm: 36e4, mm: 36e3, pc: 152400 };
function vmlLengthToEmu(raw) {
  const m = raw?.trim().match(/^(-?[\d.]+)(pt|px|in|cm|mm|pc)?$/);
  if (!m) return void 0;
  const n = Number(m[1]);
  if (!Number.isFinite(n)) return void 0;
  return Math.round(n * (m[2] ? EMU_PER[m[2]] : EMU_PER.pt));
}
var VML_NAMED_COLORS = {
  black: "000000",
  white: "ffffff",
  red: "ff0000",
  green: "008000",
  lime: "00ff00",
  blue: "0000ff",
  yellow: "ffff00",
  gray: "808080",
  grey: "808080",
  silver: "c0c0c0"
};
function vmlColor(raw) {
  const tok = raw?.trim().split(/\s+/)[0];
  if (!tok) return void 0;
  const named = VML_NAMED_COLORS[tok.toLowerCase()];
  let hex = tok.startsWith("#") ? tok.slice(1) : named;
  if (!hex) return void 0;
  if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
  return /^[0-9a-fA-F]{6}$/.test(hex) ? `#${hex.toLowerCase()}` : void 0;
}
function vmlBool(raw) {
  const v = raw?.trim().toLowerCase();
  if (v === "t" || v === "true" || v === "1" || v === "yes" || v === "on") return true;
  if (v === "f" || v === "false" || v === "0" || v === "no" || v === "off") return false;
  return void 0;
}
var VML_SPT_PRESET = {
  "1": "rect",
  "2": "roundRect",
  "3": "ellipse",
  "4": "diamond",
  "5": "triangle",
  "6": "triangle",
  "13": "rightArrow",
  "20": "line",
  "202": "rect"
  // text box
};
function vmlElementPreset(tagName) {
  switch (tagName) {
    case "v:rect":
      return "rect";
    case "v:roundrect":
      return "roundRect";
    case "v:oval":
      return "ellipse";
    case "v:line":
      return "line";
    default:
      return void 0;
  }
}
var VML_SHAPE_TAGS = /* @__PURE__ */ new Set(["v:rect", "v:roundrect", "v:oval", "v:line", "v:shape"]);
function countVmlShapes(node) {
  let n = 0;
  for (const c of children(node)) {
    if (VML_SHAPE_TAGS.has(c.tagName)) n++;
    n += countVmlShapes(c);
  }
  return n;
}
function vmlPoint(raw) {
  const parts = raw?.split(",");
  if (!parts || parts.length !== 2) return void 0;
  const x = vmlLengthToEmu(parts[0]);
  const y = vmlLengthToEmu(parts[1]);
  return x === void 0 || y === void 0 ? void 0 : [x, y];
}
function parseVmlShape(pict, ctx) {
  const node = findDeep(pict, "v:rect") ?? findDeep(pict, "v:roundrect") ?? findDeep(pict, "v:oval") ?? findDeep(pict, "v:line") ?? findDeep(pict, "v:shape");
  if (!node) return void 0;
  if (countVmlShapes(pict) > 1) {
    ctx.warnings.add("vml-group-flattened", "A VML shape group (or multiple VML shapes in one drawing) was found; only the first shape was imported.");
  }
  let preset = vmlElementPreset(node.tagName);
  if (preset === void 0) {
    const spt = attr(node, "o:spt") ?? attr(node, "type")?.match(/_t(\d+)/)?.[1];
    preset = spt !== void 0 && VML_SPT_PRESET[spt] || "rect";
  }
  const shape = { kind: "shape", preset };
  const style = vmlStyle(node);
  let widthEmu = vmlLengthToEmu(style["width"]);
  let heightEmu = vmlLengthToEmu(style["height"]);
  if (node.tagName === "v:line") {
    const from = vmlPoint(attr(node, "from")) ?? [0, 0];
    const to = vmlPoint(attr(node, "to")) ?? [0, 0];
    widthEmu ??= Math.max(Math.abs(to[0] - from[0]), EMU_PER.pt);
    heightEmu ??= Math.max(Math.abs(to[1] - from[1]), EMU_PER.pt);
  }
  if (widthEmu !== void 0) shape.widthEmu = widthEmu;
  if (heightEmu !== void 0) shape.heightEmu = heightEmu;
  const fillColor = vmlColor(attr(node, "fillcolor"));
  if (vmlBool(attr(node, "filled")) === false) shape.fill = { none: true };
  else if (fillColor) shape.fill = { color: fillColor };
  const strokeColor = vmlColor(attr(node, "strokecolor"));
  const strokeWeightEmu = vmlLengthToEmu(attr(node, "strokeweight"));
  if (vmlBool(attr(node, "stroked")) === false) {
    shape.stroke = { none: true };
  } else {
    shape.stroke = { color: strokeColor ?? "#000000", widthPt: strokeWeightEmu !== void 0 ? strokeWeightEmu / EMU_PER.pt : 0.75 };
  }
  const txbxContent = findDeep(node, "w:txbxContent") ?? findDeep(pict, "w:txbxContent");
  if (txbxContent) {
    const savedBlockStack = ctx.blockSdtStack;
    const savedTrackFields = ctx.trackFields;
    ctx.blockSdtStack = [];
    ctx.trackFields = false;
    const blocks = [];
    walkBlocks(children(txbxContent), blocks, ctx);
    ctx.blockSdtStack = savedBlockStack;
    ctx.trackFields = savedTrackFields;
    if (blocks.length > 0) shape.text = blocks;
  }
  return shape;
}
function decodeCellMargin(node) {
  if (!node) return void 0;
  const side = (name) => numAttr(el(node, name), "w:w");
  const m = {};
  const top = side("w:top");
  if (top !== void 0) m.top = top;
  const right = side("w:right");
  if (right !== void 0) m.right = right;
  const bottom = side("w:bottom");
  if (bottom !== void 0) m.bottom = bottom;
  const left = side("w:left");
  if (left !== void 0) m.left = left;
  return Object.keys(m).length > 0 ? m : void 0;
}
function parseRowProps(trPr) {
  if (!trPr) return void 0;
  const props = {};
  const trH = el(trPr, "w:trHeight");
  if (trH) {
    const h = numAttr(trH, "w:val");
    const rule = attr(trH, "w:hRule");
    if (h !== void 0 && h > 0 && (rule === "atLeast" || rule === "exact")) {
      props.heightTwips = h;
      props.heightRule = rule;
    }
  }
  if (onOff(el(trPr, "w:cantSplit"))) props.cantSplit = true;
  if (onOff(el(trPr, "w:tblHeader"))) props.tblHeader = true;
  return Object.keys(props).length > 0 ? props : void 0;
}
function parseTable(tbl, ctx) {
  const rows = [];
  for (const tr of els(tbl, "w:tr")) {
    const cells = [];
    for (const tc of els(tr, "w:tc")) {
      cells.push(parseCell(tc, ctx));
    }
    const row = { cells };
    const props = parseRowProps(el(tr, "w:trPr"));
    if (props) row.props = props;
    rows.push(row);
  }
  const table = { kind: "table", rows };
  const tblGrid = el(tbl, "w:tblGrid");
  if (tblGrid) {
    const widths = els(tblGrid, "w:gridCol").map((col) => numAttr(col, "w:w")).filter((w) => w !== void 0 && w > 0);
    if (widths.length > 0) table.colWidthsTwips = widths;
  }
  const tblPr = el(tbl, "w:tblPr");
  if (tblPr) {
    const styleId = val(tblPr, "w:tblStyle");
    if (styleId) table.styleId = styleId;
    const look = el(tblPr, "w:tblLook");
    if (look) {
      const on = (a) => {
        const v = attr(look, a);
        return v === "1" || v === "true";
      };
      table.look = {
        firstRow: on("w:firstRow"),
        lastRow: on("w:lastRow"),
        firstCol: on("w:firstColumn"),
        lastCol: on("w:lastColumn"),
        bandRows: !on("w:noHBand"),
        bandCols: !on("w:noVBand")
      };
    }
    if (el(tblPr, "w:tblBorders")) table.bordersSpecified = true;
    const borders = decodeBorders(el(tblPr, "w:tblBorders"));
    if (borders) table.borders = borders;
    const shd = decodeShdFill(el(tblPr, "w:shd"));
    if (shd !== void 0) table.shd = shd;
    const cellMar = decodeCellMargin(el(tblPr, "w:tblCellMar"));
    if (cellMar) table.cellMarginTwips = cellMar;
    const layoutEl = el(tblPr, "w:tblLayout");
    const layoutType = layoutEl ? attr(layoutEl, "w:type") : void 0;
    const tblW = el(tblPr, "w:tblW");
    const tblWType = tblW && attr(tblW, "w:type");
    const tblWVal = tblW ? numAttr(tblW, "w:w") : void 0;
    const isPct = tblWType === "pct" && (tblWVal ?? 0) > 0;
    if (layoutType === "autofit") table.widthMode = isPct ? "autofitWindow" : "autofitContents";
    else if (layoutType !== "fixed" && isPct) table.widthMode = "autofitWindow";
    if (!table.widthMode) {
      if (tblWType === "dxa" && tblWVal !== void 0 && tblWVal > 0) table.preferredWidthTwips = tblWVal;
      else if (isPct && layoutType === "fixed") table.preferredWidthPct = (tblWVal ?? 0) / 50;
    }
    const tblJc = el(tblPr, "w:jc");
    const tblJcVal = tblJc ? attr(tblJc, "w:val") : void 0;
    if (tblJcVal === "center") table.align = "center";
    else if (tblJcVal === "right" || tblJcVal === "end") table.align = "right";
    const tblInd = el(tblPr, "w:tblInd");
    if (tblInd) {
      const indType = attr(tblInd, "w:type");
      const indVal = numAttr(tblInd, "w:w");
      if (indVal !== void 0 && indVal !== 0 && (indType === "dxa" || indType === void 0)) {
        table.indentTwips = indVal;
      }
    }
    if (onOff(el(tblPr, "w:bidiVisual"))) table.bidiVisual = true;
    const overlapVal = val(tblPr, "w:tblOverlap");
    if (overlapVal === "never") table.overlap = "never";
    else if (overlapVal === "overlap") table.overlap = "overlap";
    const caption = val(tblPr, "w:tblCaption");
    if (caption) table.caption = caption;
    const description = val(tblPr, "w:tblDescription");
    if (description) table.description = description;
  }
  return table;
}
function parseCell(tc, ctx) {
  const tcPr = el(tc, "w:tcPr");
  const gridSpan = (tcPr && numAttr(el(tcPr, "w:gridSpan"), "w:val")) ?? 1;
  const vMerge = tcPr && el(tcPr, "w:vMerge");
  const vMergeContinue = !!vMerge && (attr(vMerge, "w:val") ?? "continue") === "continue";
  const blocks = [];
  const savedBlockStack = ctx.blockSdtStack;
  ctx.blockSdtStack = [];
  walkBlocks(children(tc), blocks, ctx);
  ctx.blockSdtStack = savedBlockStack;
  const cell = { blocks, gridSpan, vMergeContinue };
  if (tcPr) {
    if (el(tcPr, "w:tcBorders")) cell.bordersSpecified = true;
    const borders = decodeBorders(el(tcPr, "w:tcBorders"));
    if (borders) cell.borders = borders;
    const shd = decodeShdFill(el(tcPr, "w:shd"));
    if (shd !== void 0) cell.shd = shd;
    const cellMar = decodeCellMargin(el(tcPr, "w:tcMar"));
    if (cellMar) cell.marginTwips = cellMar;
    const tcW = el(tcPr, "w:tcW");
    const tcWVal = tcW ? numAttr(tcW, "w:w") : void 0;
    if (tcW && tcWVal !== void 0 && tcWVal > 0) {
      const tcWType = attr(tcW, "w:type");
      if (tcWType === "pct") cell.preferredWidth = { type: "pct", frac: tcWVal / 5e3 };
      else if (tcWType === "dxa" || tcWType === void 0) cell.preferredWidth = { type: "abs", twips: tcWVal };
    }
    const vAlignEl = el(tcPr, "w:vAlign");
    const vAlign = vAlignEl && attr(vAlignEl, "w:val");
    if (vAlign === "center" || vAlign === "bottom") cell.vAlign = vAlign;
    const textDir = val(tcPr, "w:textDirection");
    if (textDir === "tbRl" || textDir === "btLr" || textDir === "lrTbV" || textDir === "tbRlV" || textDir === "tbLrV") {
      cell.textDirection = textDir;
    }
    if (onOff(el(tcPr, "w:noWrap"))) cell.noWrap = true;
    if (onOff(el(tcPr, "w:tcFitText"))) cell.fitText = true;
    if (onOff(el(tcPr, "w:hideMark"))) cell.hideMark = true;
  }
  return cell;
}
function parseSdtPr(pr) {
  if (!pr) return null;
  const props = { type: "richText" };
  const alias = el(pr, "w:alias");
  const aliasVal = alias && attr(alias, "w:val");
  if (aliasVal) props.alias = aliasVal;
  const tag = el(pr, "w:tag");
  const tagVal = tag && attr(tag, "w:val");
  if (tagVal) props.tag = tagVal;
  if (el(pr, "w:text")) props.type = "plainText";
  const list = el(pr, "w:dropDownList") ?? el(pr, "w:comboBox");
  if (list) {
    props.type = list.tagName === "w:dropDownList" ? "dropDown" : "comboBox";
    props.listItems = els(list, "w:listItem").map((li) => ({
      display: attr(li, "w:displayText") ?? attr(li, "w:value") ?? "",
      value: attr(li, "w:value") ?? attr(li, "w:displayText") ?? ""
    }));
  }
  const date = el(pr, "w:date");
  if (date) {
    props.type = "date";
    const fmt = el(date, "w:dateFormat");
    const fmtVal = fmt && attr(fmt, "w:val");
    if (fmtVal) props.dateFormat = fmtVal;
  }
  const checkbox = el(pr, "w14:checkbox");
  if (checkbox) {
    props.type = "checkbox";
    const checked = el(checkbox, "w14:checked");
    const v = checked && attr(checked, "w14:val");
    props.checked = v === "1" || v === "true";
    const stateSym = (name) => {
      const s = el(checkbox, name);
      const font = s && attr(s, "w14:font");
      const val2 = s && attr(s, "w14:val");
      return font && val2 ? { font, val: val2.toUpperCase() } : void 0;
    };
    const checkedSym = stateSym("w14:checkedState");
    if (checkedSym) props.checkedSymbol = checkedSym;
    const uncheckedSym = stateSym("w14:uncheckedState");
    if (uncheckedSym) props.uncheckedSymbol = uncheckedSym;
  }
  if (el(pr, "w:showingPlcHdr")) props.placeholder = true;
  const lock = el(pr, "w:lock");
  const lockVal = lock && attr(lock, "w:val");
  if (lockVal === "contentLocked" || lockVal === "sdtContentLocked") props.lockContent = true;
  if (lockVal === "sdtLocked" || lockVal === "sdtContentLocked") props.lockControl = true;
  return props;
}
function parseSection(sectPr, warnings) {
  const section = {};
  const pgSz = el(sectPr, "w:pgSz");
  const w = numAttr(pgSz, "w:w");
  if (w !== void 0) section.pageWidthTwips = w;
  const h = numAttr(pgSz, "w:h");
  if (h !== void 0) section.pageHeightTwips = h;
  const pgMar = el(sectPr, "w:pgMar");
  if (pgMar) {
    const top = numAttr(pgMar, "w:top");
    const right = numAttr(pgMar, "w:right");
    const bottom = numAttr(pgMar, "w:bottom");
    const left = numAttr(pgMar, "w:left");
    if (top !== void 0 && right !== void 0 && bottom !== void 0 && left !== void 0) {
      section.marginTwips = { top, right, bottom, left };
    }
    const headerDist = numAttr(pgMar, "w:header");
    if (headerDist !== void 0) section.headerDistTwips = headerDist;
    const footerDist = numAttr(pgMar, "w:footer");
    if (footerDist !== void 0) section.footerDistTwips = footerDist;
  }
  const headerRefs = bandRefs(els(sectPr, "w:headerReference"));
  if (headerRefs) section.headerRefs = headerRefs;
  const footerRefs = bandRefs(els(sectPr, "w:footerReference"));
  if (footerRefs) section.footerRefs = footerRefs;
  if (el(sectPr, "w:titlePg")) section.titlePg = true;
  const cols = el(sectPr, "w:cols");
  if (cols) {
    const colEls = els(cols, "w:col");
    const count = numAttr(cols, "w:num") ?? (colEls.length > 1 ? colEls.length : 1);
    if (count > 1) {
      section.columns = { count };
      const space = numAttr(cols, "w:space");
      if (space !== void 0) section.columns.spaceTwips = space;
      if (attr(cols, "w:sep") === "1" || attr(cols, "w:sep") === "true") section.columns.sep = true;
      if (colEls.length === count) {
        const list = colEls.map((cel) => ({
          wTwips: numAttr(cel, "w:w") ?? 0,
          spaceTwips: numAttr(cel, "w:space") ?? 0
        }));
        if (list.some((c) => c.wTwips > 0)) section.columns.cols = list;
      }
    }
  }
  const pgBorders = el(sectPr, "w:pgBorders");
  if (pgBorders) {
    const offsetFrom = attr(pgBorders, "w:offsetFrom");
    const borders = {
      offsetFrom: offsetFrom === "text" ? "text" : "page"
    };
    const edge = (name) => {
      const e = el(pgBorders, "w:" + name);
      if (!e) return;
      const sz = numAttr(e, "w:sz");
      const space = numAttr(e, "w:space");
      const color = attr(e, "w:color");
      borders[name] = {
        style: attr(e, "w:val") ?? "single",
        ...sz !== void 0 ? { sz } : {},
        ...space !== void 0 ? { space } : {},
        ...color !== void 0 ? { color } : {}
      };
    };
    edge("top");
    edge("right");
    edge("bottom");
    edge("left");
    if (borders.top || borders.right || borders.bottom || borders.left) section.pageBorders = borders;
  }
  const pgNumStart = numAttr(el(sectPr, "w:pgNumType"), "w:start");
  if (pgNumStart !== void 0) section.pageNumberStart = pgNumStart;
  const lnNum = decodeLineNumbering(el(sectPr, "w:lnNumType"));
  if (lnNum) section.lineNumbering = lnNum;
  const bodyType = val(sectPr, "w:type");
  if (bodyType === "evenPage" || bodyType === "oddPage") section.breakType = bodyType;
  return section;
}
function bandRefs(refs) {
  if (refs.length === 0) return void 0;
  const out = {};
  for (const ref of refs) {
    const id = attr(ref, "r:id");
    if (!id) continue;
    const type = attr(ref, "w:type") ?? "default";
    if (type === "first") out.first = id;
    else if (type === "even") out.even = id;
    else out.default = id;
  }
  return Object.keys(out).length > 0 ? out : void 0;
}
function parseFootnotesXml(xmlText, partName, warnings, sdts = {}, theme = EMPTY_THEME) {
  const out = /* @__PURE__ */ new Map();
  const root = rootEl(parseXml(xmlText, partName), "w:footnotes");
  if (!root) return out;
  const ctx = {
    warnings,
    theme,
    fieldTokens: false,
    sdts,
    nextSdt: { n: Object.keys(sdts).length },
    blockSdtStack: [],
    inlineSdtStack: [],
    pendingBookmarks: [],
    currentBookmarks: null,
    pendingMarkers: [],
    currentMarkers: null,
    trackFields: false,
    fieldTrack: newFieldTrack()
  };
  for (const note of els(root, "w:footnote")) {
    const fnId = attr(note, "w:id");
    if (fnId === void 0) continue;
    const type = attr(note, "w:type");
    if (type) continue;
    const blocks = [];
    walkBlocks(children(note), blocks, ctx);
    out.set(fnId, blocks);
  }
  return out;
}
function parseEndnotesXml(xmlText, partName, warnings, sdts = {}, theme = EMPTY_THEME) {
  const out = /* @__PURE__ */ new Map();
  const root = rootEl(parseXml(xmlText, partName), "w:endnotes");
  if (!root) return out;
  const ctx = {
    warnings,
    theme,
    fieldTokens: false,
    sdts,
    nextSdt: { n: Object.keys(sdts).length },
    blockSdtStack: [],
    inlineSdtStack: [],
    pendingBookmarks: [],
    currentBookmarks: null,
    pendingMarkers: [],
    currentMarkers: null,
    trackFields: false,
    fieldTrack: newFieldTrack()
  };
  for (const note of els(root, "w:endnote")) {
    const enId = attr(note, "w:id");
    if (enId === void 0) continue;
    const type = attr(note, "w:type");
    if (type) continue;
    const blocks = [];
    walkBlocks(children(note), blocks, ctx);
    out.set(enId, blocks);
  }
  return out;
}

// src/import/docx/mapToModel.ts
var PAGE_BORDER_STYLES = /* @__PURE__ */ new Set(["single", "double", "dashed", "dotted", "thick", "none"]);
function irColumnsToModel(c) {
  const out = { count: c.count, gapPx: round2(twipsToPx(c.spaceTwips ?? 720)) };
  if (c.sep) out.sep = true;
  if (c.cols && c.cols.length === c.count) {
    out.cols = c.cols.map((col) => ({
      widthPx: round2(twipsToPx(col.wTwips)),
      spaceAfterPx: round2(twipsToPx(col.spaceTwips))
    }));
  }
  return out;
}
function irPageBordersToModel(b) {
  const edge = (e) => {
    if (!e) return void 0;
    const style = PAGE_BORDER_STYLES.has(e.style) ? e.style : "single";
    const out2 = {
      style,
      widthPx: e.sz !== void 0 ? round2(e.sz / 6) : 1,
      // w:sz is eighth-points
      color: !e.color || e.color === "auto" ? "#000000" : `#${e.color}`
    };
    if (e.space !== void 0) out2.spacePx = round2(e.space * 96 / 72);
    return out2;
  };
  const out = { offsetFrom: b.offsetFrom ?? "page" };
  const top = edge(b.top);
  if (top) out.top = top;
  const right = edge(b.right);
  if (right) out.right = right;
  const bottom = edge(b.bottom);
  if (bottom) out.bottom = bottom;
  const left = edge(b.left);
  if (left) out.left = left;
  return out;
}
function irLineNumberingToModel(ln) {
  const out = {};
  if (ln.countBy !== void 0) out.countBy = ln.countBy;
  if (ln.start !== void 0) out.start = ln.start;
  if (ln.restart !== void 0) out.restart = ln.restart;
  if (ln.distanceTwips !== void 0) out.distancePx = round2(twipsToPx(ln.distanceTwips));
  return out;
}
var NO_LINKS = () => void 0;
var DEFAULT_CHAR = {
  fontFamily: "Times New Roman, serif",
  fontSizePx: 16,
  // 12pt
  bold: false,
  italic: false,
  underline: false,
  strikethrough: false,
  color: "#000000"
};
var DEFAULT_PARA = {
  align: "left",
  lineHeight: 1,
  spaceBeforePx: 0,
  spaceAfterPx: 0,
  indentFirstLinePx: 0,
  indentLeftPx: 0
};
var WORD_CELL_MARGIN_TWIPS = { top: 0, right: 108, bottom: 0, left: 108 };
var DEFAULT_SECTION = {
  pageWidthPx: 816,
  pageHeightPx: 1056,
  marginPx: { top: 96, right: 96, bottom: 96, left: 96 }
};
function firstDefinedShd(...layers) {
  for (const l2 of layers) if (l2 !== void 0) return l2;
  return void 0;
}
function createMapper(warnings, resolver, sdts = {}, numbering = /* @__PURE__ */ new Map(), tableStyle = () => ({}), refPgSize, refSectionOwn) {
  let nextId = 0;
  const id = () => `i${nextId++}`;
  const bookmarkStarts = /* @__PURE__ */ new Map();
  const bookmarkEnds = /* @__PURE__ */ new Map();
  const footnoteNum = /* @__PURE__ */ new Map();
  const footnoteOrder = [];
  const footnoteNumber = (docxId) => {
    let num = footnoteNum.get(docxId);
    if (num === void 0) {
      num = String(footnoteNum.size + 1);
      footnoteNum.set(docxId, num);
      footnoteOrder.push(docxId);
    }
    return num;
  };
  const endnoteNum = /* @__PURE__ */ new Map();
  const endnoteOrder = [];
  const endnoteNumber = (docxId) => {
    let num = endnoteNum.get(docxId);
    if (num === void 0) {
      num = String(endnoteNum.size + 1);
      endnoteNum.set(docxId, num);
      endnoteOrder.push(docxId);
    }
    return num;
  };
  const usedLists = /* @__PURE__ */ new Map();
  const listDefFor = (numId) => {
    const cached = usedLists.get(numId);
    if (cached) return cached;
    const ir = numbering.get(numId);
    if (!ir) return void 0;
    const def = buildListDefinition(ir);
    usedLists.set(numId, def);
    return def;
  };
  const documentChar = mapCharStyle(resolver.run(void 0, {}));
  const documentPara = mapParaStyle(resolver.para({}));
  const emptyParagraph = () => ({
    kind: "paragraph",
    id: id(),
    revision: 0,
    runs: [{ text: "", style: { ...documentChar } }],
    style: { ...documentPara }
  });
  const applyListMembership = (style, ref) => {
    if (ref === null) {
      style.listCleared = true;
      return 0;
    }
    if (!ref) return 0;
    const def = listDefFor(ref.numId);
    if (!def) {
      warnings.add("list-missing", "A list reference had no matching definition \u2014 markers were dropped.");
      return 0;
    }
    style.list = { listId: ref.numId, level: ref.level };
    const lvl = def.levels[Math.min(ref.level, def.levels.length - 1)];
    const levelIndentPx = lvl ? lvl.indentLeftPx : 0;
    style.indentLeftPx = Math.max(0, round2(style.indentLeftPx - levelIndentPx));
    style.indentFirstLinePx = 0;
    return levelIndentPx;
  };
  const sectionChangesGeometry = (props) => {
    const sz = props.sectionPgSize;
    return !!sz && !!refPgSize && (sz.w !== refPgSize.w || sz.h !== refPgSize.h);
  };
  const sectionIsDistinct = (props) => sectionChangesGeometry(props) || !!props.sectionColumns || props.sectionPageNumberStart !== void 0 || !!props.sectionPgBorders || // An even/odd page-parity break or line numbering is a real, page-breaking
  // section even when the geometry is identical to the document section.
  props.sectionBreakType === "evenPage" || props.sectionBreakType === "oddPage" || !!props.sectionLineNumbering;
  const buildSectionPatch = (props) => {
    const patch = {};
    if (props.sectionPgSize) {
      patch.pageWidthPx = round2(twipsToPx(props.sectionPgSize.w));
      patch.pageHeightPx = round2(twipsToPx(props.sectionPgSize.h));
    }
    if (props.sectionMarginTwips) {
      patch.marginPx = marginTwipsToPx(props.sectionMarginTwips);
    }
    if (props.sectionColumns) patch.columns = irColumnsToModel(props.sectionColumns);
    if (props.sectionPageNumberStart !== void 0) patch.pageNumberStart = props.sectionPageNumberStart;
    if (props.sectionHeaderDistTwips !== void 0) patch.headerDistancePx = round2(twipsToPx(props.sectionHeaderDistTwips));
    if (props.sectionFooterDistTwips !== void 0) patch.footerDistancePx = round2(twipsToPx(props.sectionFooterDistTwips));
    if (props.sectionPgBorders) patch.pageBorders = irPageBordersToModel(props.sectionPgBorders);
    if (props.sectionLineNumbering) patch.lineNumbering = irLineNumberingToModel(props.sectionLineNumbering);
    return patch;
  };
  const lastParagraphOf = (mapped) => {
    for (let i = mapped.length - 1; i >= 0; i--) if (mapped[i].kind === "paragraph") return mapped[i];
    return void 0;
  };
  let tocAnchor;
  const mapBlocks = (blocks, media, resolveLink = NO_LINKS) => {
    const out = [];
    let pending = false;
    let pendingForce = false;
    let seenPageSection = false;
    let coverHasContent = false;
    const hasRealContent = (bs) => bs.some((b) => b.kind !== "paragraph" || b.runs.some((r) => r.text.trim().length > 0 && !r.style.hidden));
    let sectionStartBi = 0;
    let sectionFirstVisible = null;
    const firstVisiblePara = (bs) => {
      for (const b of bs)
        if (b.kind === "paragraph" && b.runs.some((r) => r.text.trim().length > 0 && !r.style.hidden)) return b;
      return void 0;
    };
    const nextSectionOwn = (afterIndex) => {
      for (let i = afterIndex + 1; i < blocks.length; i++) {
        const b = blocks[i];
        if (b.kind === "paragraph" && b.props.sectionBreak === "page") {
          return { lineNumbering: b.props.sectionLineNumbering, pageNumberStart: b.props.sectionPageNumberStart };
        }
      }
      return { lineNumbering: refSectionOwn?.lineNumbering, pageNumberStart: refSectionOwn?.pageNumberStart };
    };
    const sectionOwnBleeds = (props, bi) => {
      const next = nextSectionOwn(bi);
      return JSON.stringify(props.sectionLineNumbering ?? null) !== JSON.stringify(next.lineNumbering ?? null) || (props.sectionPageNumberStart ?? null) !== (next.pageNumberStart ?? null);
    };
    const isHeadingLedSection = (afterIndex) => {
      for (let i = afterIndex + 1; i < blocks.length; i++) {
        const b = blocks[i];
        if (b.kind !== "paragraph") return false;
        const visible = b.inlines.some(
          (inl) => inl.kind === "run" && inl.text.trim().length > 0 && !inl.props.vanish
        );
        if (!visible) continue;
        if (resolver.isHeading(b.props.styleId)) return true;
        return (b.bookmarks ?? []).some((n) => /toc/i.test(n));
      }
      return false;
    };
    for (let bi = 0; bi < blocks.length; bi++) {
      const irBlock = blocks[bi];
      const mapped = irBlock.kind === "paragraph" ? mapParagraph(irBlock, media, resolveLink) : irBlock.kind === "math" ? [{ kind: "equation", id: id(), revision: 0, equation: { root: irBlock.root, display: irBlock.display }, align: irBlock.align ?? "center", ...irBlock.scale !== void 0 ? { scale: irBlock.scale } : {} }] : [mapTable(irBlock, media, resolveLink)];
      if (irBlock.fieldId) for (const b of mapped) b.fieldId = irBlock.fieldId;
      if (irBlock.sdtPath) for (const b of mapped) b.sdtPath = irBlock.sdtPath;
      if (irBlock.kind === "paragraph" && irBlock.tocField !== void 0 && tocAnchor === void 0) {
        const p = mapped.find((b) => b.kind === "paragraph") ?? mapped[0];
        if (p) tocAnchor = { blockId: p.id, instruction: irBlock.tocField };
      }
      if (pending && mapped.length > 0) {
        const first = mapped[0];
        const empty = first.kind === "paragraph" && first.runs.every((r) => r.text.length === 0 || r.style.hidden);
        if (!empty) {
          const heading = irBlock.kind === "paragraph" && resolver.isHeading(irBlock.props.styleId);
          if (heading || pendingForce) {
            if (first.kind === "paragraph") first.style.pageBreakBefore = true;
            else mapped.unshift({ ...emptyParagraph(), style: { ...documentPara, pageBreakBefore: true } });
          }
          pending = false;
          pendingForce = false;
        }
      }
      if (irBlock.kind === "paragraph" && irBlock.props.sectionBreak === "page") {
        const props = irBlock.props;
        if (sectionStartBi > 0 && sectionFirstVisible && isHeadingLedSection(sectionStartBi - 1)) {
          sectionFirstVisible.style.pageBreakBefore = true;
        }
        if (sectionIsDistinct(props) || sectionOwnBleeds(props, bi)) {
          let carrier = lastParagraphOf(mapped);
          if (!carrier) {
            carrier = emptyParagraph();
            mapped.push(carrier);
          }
          const breakType = props.sectionBreakType ?? "nextPage";
          carrier.style.sectionBreak = { type: breakType, props: buildSectionPatch(props) };
          pending = false;
        } else {
          if (props.sectionHasBands) {
            warnings.add(
              "section-bands-flattened",
              "Per-section headers/footers on geometry-preserving section breaks were not applied (the document section's are used)."
            );
          }
          pending = true;
          pendingForce = !seenPageSection && coverHasContent || isHeadingLedSection(bi);
        }
        seenPageSection = true;
      }
      if (irBlock.kind === "paragraph" && irBlock.props.sectionBreak !== void 0) {
        sectionStartBi = bi + 1;
        sectionFirstVisible = null;
      } else if (!sectionFirstVisible) {
        sectionFirstVisible = firstVisiblePara(mapped) ?? null;
      }
      out.push(...mapped);
      if (!seenPageSection) coverHasContent ||= hasRealContent(mapped);
    }
    keepHeadingWithFollowingFigure(out);
    return out;
  };
  const keepHeadingWithFollowingFigure = (blocks) => {
    const isFigure = (b) => b.kind === "image" || b.kind === "table";
    const isBlank = (b) => b.kind === "paragraph" && b.runs.every((r) => r.text.trim().length === 0 || r.style.hidden);
    const textLen = (b) => b.kind === "paragraph" ? b.runs.reduce((s, r) => s + r.text.length, 0) : 0;
    for (let i = 0; i < blocks.length; i++) {
      const h = blocks[i];
      if (h.kind !== "paragraph" || !h.style.namedStyle || !resolver.isHeading(h.style.namedStyle)) continue;
      const between = [];
      let captions = 0;
      let figureAt = -1;
      for (let j = i + 1; j < blocks.length && j <= i + 6; j++) {
        const b = blocks[j];
        if (isFigure(b)) {
          figureAt = j;
          break;
        }
        if (b.kind !== "paragraph") break;
        if (isBlank(b)) continue;
        if (captions >= 2 || textLen(b) > 300) break;
        captions++;
        between.push(b);
      }
      if (figureAt < 0) continue;
      h.style.keepWithNext = true;
      for (const cap of between) cap.style.keepWithNext = true;
    }
  };
  function mapParagraph(ir, media, resolveLink) {
    const effPara = resolver.para(ir.props);
    const style = mapParaStyle(effPara);
    const listLevelIndentPx = applyListMembership(style, effPara.list);
    const markChar = mapCharStyle(resolver.run(ir.props.styleId, ir.props.markRunProps ?? {}));
    const blocks = [];
    let runs = [];
    let trailingBreak = false;
    let pendingPageBreak = false;
    let pendingColumnBreak = false;
    const paraOf = (paraRuns) => {
      const paraStyle = { ...style };
      if (pendingPageBreak) {
        paraStyle.pageBreakBefore = true;
        pendingPageBreak = false;
      }
      if (pendingColumnBreak) {
        paraStyle.columnBreakBefore = true;
        pendingColumnBreak = false;
      }
      return {
        kind: "paragraph",
        id: id(),
        revision: 0,
        runs: normalizeRuns(paraRuns, markChar),
        style: paraStyle
      };
    };
    const flushPara = () => {
      if (runs.length === 0) return;
      blocks.push(paraOf(runs));
      runs = [];
    };
    for (const inline of ir.inlines) {
      switch (inline.kind) {
        case "break":
          if (!inline.page && !inline.column) {
            warnings.add("soft-breaks", "Soft line breaks (Shift+Enter) became paragraph breaks.");
            if (runs.length > 0) flushPara();
            else blocks.push(paraOf([]));
          } else {
            if (runs.length > 0) flushPara();
            if (inline.page) pendingPageBreak = true;
            if (inline.column) pendingColumnBreak = true;
          }
          trailingBreak = true;
          break;
        case "image": {
          const image = mapImage(inline, media, style.align);
          if (image) {
            flushPara();
            if (pendingPageBreak || pendingColumnBreak) blocks.push(paraOf([]));
            blocks.push(image);
            trailingBreak = false;
          }
          break;
        }
        case "shape": {
          const shape = mapShape(inline, style.align, media, resolveLink);
          if (shape) {
            flushPara();
            if (pendingPageBreak || pendingColumnBreak) blocks.push(paraOf([]));
            blocks.push(shape);
            trailingBreak = false;
          }
          break;
        }
        case "run": {
          const effective = resolver.run(ir.props.styleId, inline.props);
          runs.push(mapRun(inline.text, effective, resolveLink, inline.sdtPath, inline.fieldId));
          trailingBreak = false;
          break;
        }
        case "mathInline": {
          const eqRun = mapRun("\uFFFC", resolver.run(ir.props.styleId, inline.props ?? {}), resolveLink);
          eqRun.style = { ...eqRun.style, equation: { root: inline.root, display: false } };
          runs.push(eqRun);
          trailingBreak = false;
          break;
        }
      }
    }
    flushPara();
    const onlyFloating = blocks.length > 0 && blocks.every((b) => (b.kind === "shape" || b.kind === "image") && b.anchor !== void 0);
    if (trailingBreak || blocks.length === 0 || onlyFloating) blocks.push(paraOf([]));
    const paragraphs = blocks.filter((b) => b.kind === "paragraph");
    paragraphs.forEach((p, i) => {
      if (i > 0) p.style.spaceBeforePx = 0;
      if (i < paragraphs.length - 1) p.style.spaceAfterPx = 0;
      if (i > 0 && p.style.list) {
        delete p.style.list;
        p.style.indentLeftPx = round2(p.style.indentLeftPx + listLevelIndentPx);
      }
    });
    if (paragraphs[0]) {
      if (ir.paraId) paragraphs[0].paraId = ir.paraId;
      if (ir.textId) paragraphs[0].textId = ir.textId;
    }
    if (ir.bookmarkMarkers && ir.bookmarkMarkers.length > 0 && blocks[0]) {
      const home = blocks[0];
      const homeLen = home.kind === "paragraph" ? home.runs.reduce((s, r) => s + r.text.length, 0) : 0;
      const shiftByIndex = [0];
      for (const inline of ir.inlines) {
        let delta = 0;
        if (inline.kind === "run") {
          if (inline.props.footnoteId !== void 0) delta = footnoteNumber(inline.props.footnoteId).length;
          else if (inline.props.endnoteId !== void 0) delta = endnoteNumber(inline.props.endnoteId).length;
        } else if (inline.kind === "mathInline") {
          delta = 1;
        }
        shiftByIndex.push(shiftByIndex[shiftByIndex.length - 1] + delta);
      }
      const shiftFor = (idx) => shiftByIndex[Math.min(idx ?? 0, ir.inlines.length)];
      for (const m of ir.bookmarkMarkers) {
        const pos = { blockId: home.id, offset: Math.min(m.offset + shiftFor(m.inlineIndex), homeLen) };
        if (m.kind === "start" && m.name) bookmarkStarts.set(m.id, { name: m.name, pos });
        else if (m.kind === "end") bookmarkEnds.set(m.id, pos);
      }
    }
    return blocks;
  }
  function mapImage(inline, media, paraAlign) {
    const src = media.resolve(inline.relId);
    if (!src) return void 0;
    if (inline.widthEmu === void 0 || inline.heightEmu === void 0) {
      warnings.add("images-unsized", "An image without explicit dimensions was skipped.");
      return void 0;
    }
    const image = {
      kind: "image",
      id: id(),
      revision: 0,
      src,
      widthPx: round2(emuToPx(inline.widthEmu)),
      heightPx: round2(emuToPx(inline.heightEmu)),
      align: inline.anchorAlign ?? (paraAlign === "justify" ? "left" : paraAlign)
    };
    const externalUrl = media.externalUrl(inline.relId);
    if (externalUrl) image.externalSrc = externalUrl;
    if (inline.crop) {
      image.crop = {
        left: round4(inline.crop.left),
        top: round4(inline.crop.top),
        right: round4(inline.crop.right),
        bottom: round4(inline.crop.bottom)
      };
    }
    if (inline.rotationDeg !== void 0) image.rotation = round2(inline.rotationDeg);
    if (inline.anchored && inline.anchorWrap === "square") image.wrap = "square";
    if (inline.anchorFloat) {
      const a = inline.anchorFloat;
      image.anchor = {
        behind: a.behind,
        offsetXPx: round2(emuToPx(a.offsetXEmu)),
        offsetYPx: round2(emuToPx(a.offsetYEmu)),
        relFromH: a.relFromH,
        relFromV: a.relFromV,
        ...a.decorative ? { decorative: true } : {},
        ...a.z !== void 0 ? { z: a.z } : {}
      };
    }
    if (inline.anchorId || inline.editId) {
      image.drawingId = {
        ...inline.anchorId ? { anchorId: inline.anchorId } : {},
        ...inline.editId ? { editId: inline.editId } : {}
      };
    }
    return image;
  }
  const KNOWN_PRESETS = /* @__PURE__ */ new Set(["rect", "roundRect", "ellipse", "triangle", "diamond", "rightArrow", "leftArrow", "line", "pentagon", "hexagon", "star5", "parallelogram", "trapezoid", "upArrow", "downArrow"]);
  const KNOWN_DASHES = /* @__PURE__ */ new Set(["solid", "dash", "dot", "dashDot", "lgDash"]);
  function buildShapeCore(parts, align, media, resolveLink) {
    let preset = "rect";
    if (KNOWN_PRESETS.has(parts.preset)) preset = parts.preset;
    else if (!parts.group) warnings.add("shape-preset-unsupported", `An unsupported shape preset "${parts.preset}" was imported as a rectangle.`);
    const geometry = { preset };
    if (parts.adjust && preset === parts.preset) geometry.adjust = parts.adjust;
    if (parts.custom) geometry.custom = parts.custom;
    const shape = {
      kind: "shape",
      id: id(),
      revision: 0,
      geometry,
      widthPx: round2(emuToPx(parts.widthEmu ?? 0)),
      heightPx: round2(emuToPx(parts.heightEmu ?? 0)),
      align
    };
    if (parts.rotationDeg !== void 0) shape.rotation = round2(parts.rotationDeg);
    if (parts.fill) shape.fill = parts.fill;
    if (parts.stroke) {
      if ("none" in parts.stroke) {
        shape.stroke = parts.stroke;
      } else {
        const stroke = { color: parts.stroke.color, widthPt: round2(parts.stroke.widthPt) };
        if (parts.stroke.dash && KNOWN_DASHES.has(parts.stroke.dash) && parts.stroke.dash !== "solid") {
          stroke.dash = parts.stroke.dash;
        }
        shape.stroke = stroke;
      }
    }
    if (parts.text && parts.text.length > 0) {
      const mapped = mapBlocks(parts.text, media, resolveLink);
      const paras = mapped.filter((b) => b.kind === "paragraph");
      if (paras.length < mapped.length) {
        warnings.add("shape-text-nonpara-dropped", "A text box contained non-paragraph content (e.g. a nested table) that was dropped \u2014 only paragraphs are supported.");
      }
      if (paras.length > 0) shape.text = { blocks: paras };
    }
    if (parts.group) {
      const g = parts.group;
      shape.group = {
        childOffsetXPx: round2(emuToPx(g.childOffXEmu)),
        childOffsetYPx: round2(emuToPx(g.childOffYEmu)),
        childExtentXPx: round2(emuToPx(g.childExtXEmu)),
        childExtentYPx: round2(emuToPx(g.childExtYEmu)),
        children: g.children.flatMap((c) => {
          if (!c.widthEmu || !c.heightEmu) {
            warnings.add("shape-group-child-unsized", "A grouped shape member without explicit dimensions (no a:xfrm/a:ext) was skipped.");
            return [];
          }
          return [{
            xPx: round2(emuToPx(c.xEmu)),
            yPx: round2(emuToPx(c.yEmu)),
            shape: buildShapeCore(c, "left", media, resolveLink)
          }];
        })
      };
    }
    return shape;
  }
  function mapShape(inline, paraAlign, media, resolveLink) {
    if (inline.widthEmu === void 0 || inline.heightEmu === void 0) {
      warnings.add("shapes-unsized", "A drawing shape without explicit dimensions was skipped.");
      return void 0;
    }
    const align = inline.anchorAlign ?? (paraAlign === "justify" ? "left" : paraAlign);
    const shape = buildShapeCore(inline, align, media, resolveLink);
    if (inline.anchored && inline.anchorWrap === "square") shape.wrap = "square";
    if (inline.anchorFloat) {
      const a = inline.anchorFloat;
      shape.anchor = {
        behind: a.behind,
        offsetXPx: round2(emuToPx(a.offsetXEmu)),
        offsetYPx: round2(emuToPx(a.offsetYEmu)),
        relFromH: a.relFromH,
        relFromV: a.relFromV,
        ...a.decorative ? { decorative: true } : {},
        ...a.z !== void 0 ? { z: a.z } : {}
      };
    }
    if (inline.anchorId || inline.editId) {
      shape.drawingId = {
        ...inline.anchorId ? { anchorId: inline.anchorId } : {},
        ...inline.editId ? { editId: inline.editId } : {}
      };
    }
    return shape;
  }
  function mapRun(rawText, effective, resolveLink, sdtPath, fieldId) {
    let text = rawText;
    const style = mapCharStyle(effective);
    if (effective.linkRelId) {
      const url = resolveLink(effective.linkRelId);
      if (url) style.link = url;
      else warnings.add("links-unresolved", "A hyperlink target could not be resolved and was dropped.");
    } else if (effective.linkAnchor) {
      style.link = `#${effective.linkAnchor}`;
    }
    if (effective.footnoteId !== void 0) {
      text = footnoteNumber(effective.footnoteId);
      style.footnoteRef = `fn${effective.footnoteId}`;
      style.verticalAlign = "super";
    }
    if (effective.endnoteId !== void 0) {
      text = endnoteNumber(effective.endnoteId);
      style.endnoteRef = `en${effective.endnoteId}`;
      style.verticalAlign = "super";
    }
    if (sdtPath && sdtPath.length > 0) {
      style.sdtPath = sdtPath;
      const sdt = sdts[sdtPath[sdtPath.length - 1]];
      if (sdt?.type === "checkbox" && text.length > 0) {
        text = sdt.checked ? "\u2612" : "\u2610";
        style.fontFamily = DEFAULT_CHAR.fontFamily;
      }
    }
    if (fieldId) style.fieldId = fieldId;
    if (effective.styleId) style.charStyleId = effective.styleId;
    return { text, style };
  }
  function styleCell(p, ir, styled, hasBorderInfo, width, rowCount) {
    const rowSpan = p.cell.rowSpan ?? 1;
    const pos = {
      top: p.startRow === 0,
      bottom: p.startRow + rowSpan - 1 === rowCount - 1,
      left: p.startCol === 0,
      right: p.startCol + p.colSpan - 1 === width - 1
    };
    const shd = firstDefinedShd(p.ir?.shd, ir.shd, styled.shd);
    if (shd === null) p.cell.shadingCleared = true;
    else if (shd) p.cell.shading = shd;
    if (hasBorderInfo) {
      const src = { cell: p.ir?.borders, table: ir.borders, style: styled.borders };
      p.cell.borders = resolveCellBorders(src, pos);
    }
  }
  function mapTable(ir, media, resolveLink) {
    const buildCell = (irCell) => {
      const blocks = [];
      for (const b of irCell.blocks) {
        const mapped = b.kind === "paragraph" ? mapParagraph(b, media, resolveLink) : b.kind === "math" ? [{ kind: "equation", id: id(), revision: 0, equation: { root: b.root, display: b.display }, align: b.align ?? "center", ...b.scale !== void 0 ? { scale: b.scale } : {} }] : [mapTable(b, media, resolveLink)];
        if (b.sdtPath) for (const mb of mapped) mb.sdtPath = b.sdtPath;
        blocks.push(...mapped);
      }
      const cell = { id: id(), blocks: blocks.length > 0 ? blocks : [emptyParagraph()] };
      if (irCell.gridSpan > 1) cell.colSpan = irCell.gridSpan;
      const side = (s) => irCell.marginTwips?.[s] ?? ir.cellMarginTwips?.[s] ?? WORD_CELL_MARGIN_TWIPS[s];
      cell.margin = marginTwipsToPx({ top: side("top"), right: side("right"), bottom: side("bottom"), left: side("left") });
      if (irCell.preferredWidth) {
        cell.preferredWidth = irCell.preferredWidth.type === "pct" ? { type: "pct", px: irCell.preferredWidth.frac } : { type: "abs", px: round2(twipsToPx(irCell.preferredWidth.twips)) };
      }
      if (irCell.vAlign) cell.vAlign = irCell.vAlign;
      if (irCell.textDirection) cell.textDirection = irCell.textDirection;
      if (irCell.noWrap) cell.noWrap = true;
      if (irCell.fitText) cell.fitText = true;
      if (irCell.hideMark) cell.hideMark = true;
      return cell;
    };
    const width = Math.max(1, ...ir.rows.map((r) => r.cells.reduce((s, c) => s + Math.max(1, c.gridSpan), 0)));
    const owner = new Array(width);
    const placedRows = ir.rows.map((irRow, ri) => {
      const placed = [];
      let col = 0;
      for (const irCell of irRow.cells) {
        if (col >= width) break;
        const span = Math.max(1, Math.min(irCell.gridSpan, width - col));
        if (irCell.vMergeContinue) {
          const o = owner[col];
          if (o) o.rowSpan = (o.rowSpan ?? 1) + 1;
          else warnings.add("cell-vmerge-orphan", "A merged-cell continuation had no cell above to extend.");
          col += span;
          continue;
        }
        const cell = buildCell(irCell);
        placed.push({ cell, ir: irCell, startRow: ri, startCol: col, colSpan: span });
        for (let k = 0; k < span && col + k < width; k++) owner[col + k] = cell;
        col += span;
      }
      while (col < width) {
        const cell = { id: id(), blocks: [emptyParagraph()] };
        placed.push({ cell, ir: null, startRow: ri, startCol: col, colSpan: 1 });
        owner[col] = cell;
        col += 1;
      }
      return placed;
    });
    const styled = ir.styleId ? tableStyle(ir.styleId) : {};
    const hasBorderInfo = !!styled.borders || !!ir.borders || !!ir.bordersSpecified || ir.rows.some((r) => r.cells.some((c) => c.borders || c.bordersSpecified));
    for (const row of placedRows) for (const p of row) styleCell(p, ir, styled, hasBorderInfo, width, ir.rows.length);
    const rows = placedRows.map((row, ri) => {
      const out = { cells: row.map((p) => p.cell) };
      const irProps = ir.rows[ri]?.props;
      if (irProps) {
        const props = {};
        if (irProps.heightTwips !== void 0 && irProps.heightRule) {
          props.height = { value: round2(twipsToPx(irProps.heightTwips)), rule: irProps.heightRule };
        }
        if (irProps.cantSplit) props.cantSplit = true;
        if (irProps.tblHeader) props.repeatHeader = true;
        if (Object.keys(props).length > 0) out.props = props;
      }
      return out;
    });
    const table = { kind: "table", id: id(), revision: 0, rows };
    if (ir.styleId) table.styleId = ir.styleId;
    if (ir.look) table.condOverrides = { ...ir.look };
    table.colFractions = columnFractions(ir.colWidthsTwips, width);
    if (ir.widthMode && ir.widthMode !== "fixed") table.widthMode = ir.widthMode;
    if (ir.preferredWidthTwips) table.preferredWidth = { type: "px", value: round2(twipsToPx(ir.preferredWidthTwips)) };
    else if (ir.preferredWidthPct) table.preferredWidth = { type: "pct", value: ir.preferredWidthPct };
    if (ir.align && ir.align !== "left") table.align = ir.align;
    if (ir.indentTwips) table.indentPx = round2(twipsToPx(ir.indentTwips));
    if (ir.bidiVisual) table.bidiVisual = true;
    if (ir.overlap) table.overlap = ir.overlap;
    if (ir.caption) table.caption = ir.caption;
    if (ir.description) table.description = ir.description;
    const defBorders = tableBordersFromIR(ir.borders);
    if (defBorders) table.defaultBorders = defBorders;
    else if (ir.bordersSpecified) table.defaultBorders = {};
    if (ir.shd) table.defaultShading = ir.shd;
    if (ir.cellMarginTwips) {
      const m = ir.cellMarginTwips;
      table.defaultCellMargin = marginTwipsToPx({
        top: m.top ?? WORD_CELL_MARGIN_TWIPS.top,
        right: m.right ?? WORD_CELL_MARGIN_TWIPS.right,
        bottom: m.bottom ?? WORD_CELL_MARGIN_TWIPS.bottom,
        left: m.left ?? WORD_CELL_MARGIN_TWIPS.left
      });
    }
    return table;
  }
  function mapSection(ir) {
    if (!ir) return { ...DEFAULT_SECTION, marginPx: { ...DEFAULT_SECTION.marginPx } };
    const section = {
      pageWidthPx: ir.pageWidthTwips !== void 0 ? round2(twipsToPx(ir.pageWidthTwips)) : DEFAULT_SECTION.pageWidthPx,
      pageHeightPx: ir.pageHeightTwips !== void 0 ? round2(twipsToPx(ir.pageHeightTwips)) : DEFAULT_SECTION.pageHeightPx,
      marginPx: ir.marginTwips ? marginTwipsToPx(ir.marginTwips) : { ...DEFAULT_SECTION.marginPx }
    };
    if (ir.columns) section.columns = irColumnsToModel(ir.columns);
    if (ir.pageNumberStart !== void 0) section.pageNumberStart = ir.pageNumberStart;
    if (ir.headerDistTwips !== void 0) section.headerDistancePx = round2(twipsToPx(ir.headerDistTwips));
    if (ir.footerDistTwips !== void 0) section.footerDistancePx = round2(twipsToPx(ir.footerDistTwips));
    if (ir.pageBorders) section.pageBorders = irPageBordersToModel(ir.pageBorders);
    if (ir.lineNumbering) section.lineNumbering = irLineNumberingToModel(ir.lineNumbering);
    if (ir.breakType) section.breakType = ir.breakType;
    return section;
  }
  return {
    mapBlocks,
    mapSection,
    emptyParagraph,
    // Realize EVERY defined numbering definition (not just referenced ones) so a
    // list style authored in the editor survives save→reopen before it's applied.
    lists: () => {
      for (const numId of numbering.keys()) listDefFor(numId);
      return Object.fromEntries(usedLists);
    },
    bookmarks: () => {
      const out = {};
      for (const [id2, s] of bookmarkStarts) {
        out[s.name] = { start: s.pos, end: bookmarkEnds.get(id2) ?? s.pos };
      }
      return out;
    },
    footnoteRefs: () => footnoteOrder.map((docxId) => ({ docxId, noteId: `fn${docxId}` })),
    endnoteRefs: () => endnoteOrder.map((docxId) => ({ docxId, noteId: `en${docxId}` })),
    tocField: () => tocAnchor
  };
}
var NUM_FORMAT_MAP = {
  decimal: "decimal",
  decimalZero: "decimal",
  lowerLetter: "lowerLetter",
  upperLetter: "upperLetter",
  lowerRoman: "lowerRoman",
  upperRoman: "upperRoman",
  bullet: "bullet"
};
function bulletGlyph(glyph) {
  if (glyph.length !== 1) return glyph;
  switch (glyph.charCodeAt(0)) {
    case 61623:
    // Symbol  (filled round bullet)
    case 183:
      return "\u2022";
    // •
    case 61607:
    // Wingdings  (filled square)
    case 167:
      return "\u25AA";
    // ▪
    case 61551:
      return "\u25AB";
    // ▫
    case 61656:
      return "\u2023";
    // ‣
    case 61692:
      return "\u2714";
    // ✔
    default:
      return glyph;
  }
}
function buildListDefinition(ir) {
  const levels = [];
  for (let i = 0; i < 9; i++) {
    levels.push(buildListLevel(ir.levels[i], i));
  }
  return { id: ir.id, levels };
}
function buildListLevel(ir, i) {
  if (!ir) {
    return { format: "decimal", text: `%${i + 1}.`, indentLeftPx: 24 + i * 24, hangingPx: 18, start: 1 };
  }
  const format = NUM_FORMAT_MAP[ir.format] ?? (ir.format === "none" ? "bullet" : "decimal");
  const level = {
    format,
    text: format === "bullet" ? "" : ir.lvlText,
    indentLeftPx: ir.indentLeftTwips !== void 0 ? round2(twipsToPx(ir.indentLeftTwips)) : 24 + i * 24,
    hangingPx: ir.hangingTwips !== void 0 ? round2(twipsToPx(ir.hangingTwips)) : 18,
    start: ir.start
  };
  if (format === "bullet") {
    level.bulletChar = ir.format === "none" ? "" : bulletGlyph(ir.lvlText);
  }
  if (ir.markerRunProps) {
    const marker = mapCharPatch(ir.markerRunProps);
    if (Object.keys(marker).length > 0) level.markerStyle = marker;
  }
  return level;
}
var TAB_ALIGN = {
  left: "left",
  start: "left",
  num: "left",
  center: "center",
  right: "right",
  end: "right",
  decimal: "decimal"
};
var TAB_LEADER = {
  dot: "dot",
  middleDot: "dot",
  hyphen: "dash",
  underscore: "underscore"
};
function mapTabStops(raw) {
  const stops = raw.map((t) => {
    if (t.val === "clear") return { posPx: round2(twipsToPx(t.posTwips)), cleared: true };
    const stop = { posPx: round2(twipsToPx(t.posTwips)) };
    const align = t.val ? TAB_ALIGN[t.val] : void 0;
    if (align && align !== "left") stop.align = align;
    const leader = t.leader ? TAB_LEADER[t.leader] : void 0;
    if (leader) stop.leader = leader;
    return stop;
  });
  stops.sort((a, b) => a.posPx - b.posPx);
  return stops;
}
function columnFractions(widthsTwips, width) {
  const fractions = widthsTwips && widthsTwips.length === width && widthsTwips.reduce((s, w) => s + w, 0) > 0 ? (() => {
    const total = widthsTwips.reduce((s, x) => s + x, 0);
    return widthsTwips.map((w) => Math.round(w / total * 1e4) / 1e4);
  })() : Array.from({ length: width }, () => Math.round(1 / width * 1e4) / 1e4);
  fractions[fractions.length - 1] = Math.round((1 - fractions.slice(0, -1).reduce((s, f) => s + f, 0)) * 1e4) / 1e4;
  return fractions;
}
function mapCharStyle(props) {
  const style = { ...DEFAULT_CHAR };
  applyRunProps(style, props);
  return style;
}
var UNDERLINE_STYLE_MAP = {
  double: "double",
  thick: "thick",
  dotted: "dotted",
  dottedHeavy: "dotted",
  dash: "dash",
  dashedHeavy: "dash",
  dashLong: "dash",
  dashLongHeavy: "dash",
  dotDash: "dotDash",
  dashDotHeavy: "dotDash",
  dotDotDash: "dotDotDash",
  dashDotDotHeavy: "dotDotDash",
  wave: "wave",
  wavyHeavy: "wave",
  wavyDouble: "wave"
};
function mapUnderlineStyle(raw) {
  return UNDERLINE_STYLE_MAP[raw];
}
function applyRunProps(style, props) {
  const latinFont = props.fontAscii ?? props.fontHAnsi;
  if (props.fontAscii) style.fontFamily = `${props.fontAscii}, serif`;
  else if (props.fontHAnsi) style.fontFamily = `${props.fontHAnsi}, serif`;
  if (props.fontCs && props.fontCs !== latinFont) style.fontFamilyComplexScript = `${props.fontCs}, serif`;
  if (props.fontEastAsia && props.fontEastAsia !== latinFont) style.fontFamilyEastAsia = `${props.fontEastAsia}, serif`;
  if (props.letterSpacingTwips !== void 0) style.letterSpacingPx = round2(twipsToPx(props.letterSpacingTwips));
  if (props.sizeHalfPoints !== void 0) style.fontSizePx = round2(halfPointsToPx(props.sizeHalfPoints));
  if (props.bold !== void 0) style.bold = props.bold;
  if (props.italic !== void 0) style.italic = props.italic;
  if (props.underline !== void 0) style.underline = props.underline;
  if (props.underline) {
    const us = props.underlineStyle ? mapUnderlineStyle(props.underlineStyle) : void 0;
    if (us) style.underlineStyle = us;
    if (props.underlineColor && props.underlineColor !== "auto") style.underlineColor = `#${props.underlineColor.toLowerCase()}`;
  }
  if (props.strikethrough !== void 0) style.strikethrough = props.strikethrough;
  if (props.color && props.color !== "auto") style.color = `#${props.color.toLowerCase()}`;
  if (props.highlight === null) style.highlightCleared = true;
  else if (props.highlight) {
    const hex = HIGHLIGHT_HEX[props.highlight];
    if (hex) style.highlightColor = hex;
  }
  if (props.vertAlign === "superscript") style.verticalAlign = "super";
  else if (props.vertAlign === "subscript") style.verticalAlign = "sub";
  if (props.vanish) style.hidden = true;
  if (props.caps !== void 0) style.caps = props.caps;
  if (props.smallCaps !== void 0) style.smallCaps = props.smallCaps;
  if (props.rtl !== void 0) style.rtl = props.rtl;
  if (props.doubleStrikethrough !== void 0) style.doubleStrikethrough = props.doubleStrikethrough;
  if (props.positionHalfPoints !== void 0) style.positionPx = round2(halfPointsToPx(props.positionHalfPoints));
  if (props.kerningHalfPoints !== void 0) style.kerningMinPx = round2(halfPointsToPx(props.kerningHalfPoints));
  if (props.widthScalePct !== void 0) style.widthScalePct = props.widthScalePct;
  if (props.emphasisMark) {
    const em = mapEmphasisMark(props.emphasisMark);
    if (em) style.emphasisMark = em;
  }
  if (props.outline !== void 0) style.outline = props.outline;
  if (props.shadow !== void 0) style.shadow = props.shadow;
  if (props.emboss !== void 0) style.emboss = props.emboss;
  if (props.imprint !== void 0) style.imprint = props.imprint;
  if (props.snapToGrid !== void 0) style.snapToGrid = props.snapToGrid;
  if (props.lang) style.lang = props.lang;
  if (props.runBorder) {
    const b = runBorderFromIR(props.runBorder);
    if (b) style.runBorder = b;
  }
  if (props.fitTextTwips !== void 0 && props.fitTextTwips > 0) style.fitTextPx = round2(twipsToPx(props.fitTextTwips));
  if (props.symbol) {
    style.symbol = { font: props.symbol.font, char: props.symbol.char };
    style.fontFamily = `${props.symbol.font}, sans-serif`;
  }
}
var EMPHASIS_MARK_MAP = {
  dot: "dot",
  comma: "comma",
  circle: "circle",
  underDot: "underDot"
};
function mapEmphasisMark(raw) {
  return EMPHASIS_MARK_MAP[raw];
}
function mapSdts(ir) {
  const out = {};
  for (const [id, p] of Object.entries(ir)) {
    const props = { type: p.type };
    if (p.alias !== void 0) props.alias = p.alias;
    if (p.tag !== void 0) props.tag = p.tag;
    if (p.placeholder) props.placeholder = true;
    if (p.listItems !== void 0) props.listItems = p.listItems;
    if (p.dateFormat !== void 0) props.dateFormat = p.dateFormat;
    if (p.checked !== void 0) props.checked = p.checked;
    if (p.checkedSymbol !== void 0) props.checkedSymbol = p.checkedSymbol;
    if (p.uncheckedSymbol !== void 0) props.uncheckedSymbol = p.uncheckedSymbol;
    if (p.lockContent) props.lockContent = true;
    if (p.lockControl) props.lockControl = true;
    out[id] = props;
  }
  return out;
}
function mapCharPatch(props) {
  const out = {};
  applyRunProps(out, props);
  return out;
}
function mapParaPatch(props) {
  const out = {};
  applyParaProps(out, props);
  return out;
}
function applyParaProps(out, props) {
  if (props.align) out.align = props.align;
  if (props.direction) out.direction = props.direction;
  if (props.lineHeight !== void 0) out.lineHeight = round2(props.lineHeight);
  if (props.lineRule === "exact" || props.lineRule === "atLeast") {
    out.lineRule = props.lineRule;
    if (props.lineExactTwips !== void 0) out.lineHeightPx = round2(twipsToPx(props.lineExactTwips));
  }
  if (props.spaceBeforeTwips !== void 0) out.spaceBeforePx = round2(twipsToPx(props.spaceBeforeTwips));
  if (props.spaceAfterTwips !== void 0) out.spaceAfterPx = round2(twipsToPx(props.spaceAfterTwips));
  if (props.spaceBeforeAuto !== void 0) {
    out.spaceBeforeAuto = props.spaceBeforeAuto;
    if (props.spaceBeforeAuto) out.spaceBeforePx = AUTO_PARA_SPACING_PX;
  }
  if (props.spaceAfterAuto !== void 0) {
    out.spaceAfterAuto = props.spaceAfterAuto;
    if (props.spaceAfterAuto) out.spaceAfterPx = AUTO_PARA_SPACING_PX;
  }
  if (props.indentLeftTwips !== void 0) out.indentLeftPx = round2(twipsToPx(props.indentLeftTwips));
  if (props.indentRightTwips !== void 0) out.indentRightPx = round2(twipsToPx(props.indentRightTwips));
  if (props.indentFirstLineTwips !== void 0)
    out.indentFirstLinePx = round2(twipsToPx(props.indentFirstLineTwips));
  if (props.keepWithNext) out.keepWithNext = true;
  if (props.keepLinesTogether) out.keepLinesTogether = true;
  if (props.contextualSpacing !== void 0) out.contextualSpacing = props.contextualSpacing;
  if (props.tabStops) out.tabStops = mapTabStops(props.tabStops);
  const pb = paraBordersFromIR(props.borders);
  if (pb) out.borders = pb;
  else if (props.bordersSpecified) out.bordersCleared = true;
  if (props.shd === null) out.shadingCleared = true;
  else if (props.shd !== void 0) out.shading = props.shd;
  mapMinorParaProps(props, out);
}
function mapMinorParaProps(props, out) {
  if (props.widowControl !== void 0) out.widowControl = props.widowControl;
  if (props.suppressLineNumbers !== void 0) out.suppressLineNumbers = props.suppressLineNumbers;
  if (props.textAlignment !== void 0) out.textAlignment = props.textAlignment;
  if (props.mirrorIndents !== void 0) out.mirrorIndents = props.mirrorIndents;
  if (props.adjustRightInd !== void 0) out.adjustRightInd = props.adjustRightInd;
  if (props.snapToGrid !== void 0) out.snapToGrid = props.snapToGrid;
  if (props.suppressAutoHyphens !== void 0) out.suppressAutoHyphens = props.suppressAutoHyphens;
  if (props.kinsoku !== void 0) out.kinsoku = props.kinsoku;
  if (props.overflowPunct !== void 0) out.overflowPunct = props.overflowPunct;
  if (props.wordWrap !== void 0) out.wordWrap = props.wordWrap;
  if (props.topLinePunct !== void 0) out.topLinePunct = props.topLinePunct;
  if (props.autoSpaceDE !== void 0) out.autoSpaceDE = props.autoSpaceDE;
  if (props.autoSpaceDN !== void 0) out.autoSpaceDN = props.autoSpaceDN;
}
function buildStylesheet(data) {
  if (data.styles.size === 0) return void 0;
  const include = /* @__PURE__ */ new Set();
  for (const def of data.styles.values()) {
    if (def.type === "paragraph" || def.type === "character") include.add(def.id);
  }
  if (include.size === 0) return void 0;
  const styles = [];
  for (const id of include) {
    const def = data.styles.get(id);
    const isChar = def.type === "character";
    const style = {
      id,
      name: def.name ?? id,
      type: isChar ? "character" : "paragraph",
      char: mapCharPatch(def.rPr),
      para: isChar ? {} : mapParaPatch(def.pPr)
    };
    if (def.basedOnId && include.has(def.basedOnId) && data.styles.get(def.basedOnId)?.type === def.type) {
      style.basedOn = def.basedOnId;
    }
    styles.push(style);
  }
  styles.sort(
    (a, b) => a.id === data.defaultParaStyleId ? -1 : b.id === data.defaultParaStyleId ? 1 : a.name.localeCompare(b.name)
  );
  return { styles, defaultStyleId: data.defaultParaStyleId ?? styles[0].id };
}
function buildTableStyles(data) {
  const include = /* @__PURE__ */ new Set();
  for (const def of data.styles.values()) if (def.type === "table") include.add(def.id);
  if (include.size === 0) return void 0;
  const condProps = (rPr, pPr, borders, shd) => {
    const cp = {};
    const char = mapCharPatch(rPr);
    if (Object.keys(char).length > 0) cp.char = char;
    const para = mapParaPatch(pPr);
    if (Object.keys(para).length > 0) cp.para = para;
    const cb = cellBordersFromIR(borders);
    if (cb) cp.borders = cb;
    if (shd !== void 0) cp.shading = shd;
    return cp;
  };
  const out = {};
  for (const id of include) {
    const def = data.styles.get(id);
    const conds = {
      wholeTable: condProps(def.rPr, def.pPr, def.tblBorders, def.tblShd)
    };
    for (const [cond, c] of Object.entries(def.tblStylePr ?? {})) {
      conds[cond] = condProps(c.rPr, c.pPr, c.borders, c.shd);
    }
    const style = { id, name: def.name ?? id, conds };
    if (def.basedOnId && include.has(def.basedOnId)) style.basedOn = def.basedOnId;
    if (def.rowBandSize !== void 0) style.rowBandSize = def.rowBandSize;
    if (def.colBandSize !== void 0) style.colBandSize = def.colBandSize;
    out[id] = style;
  }
  return out;
}
function mapParaStyle(props) {
  const style = { ...DEFAULT_PARA };
  applyParaProps(style, props);
  if (props.pageBreakBefore) style.pageBreakBefore = true;
  if (props.outlineLevel !== void 0) style.outlineLevel = props.outlineLevel;
  if (props.styleId) style.namedStyle = props.styleId;
  return style;
}

// src/import/docx/media.ts
var CONTENT_TYPES = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  bmp: "image/bmp",
  webp: "image/webp",
  svg: "image/svg+xml"
};
function createMediaStore(archive, rels, warnings, collect) {
  const byTarget = /* @__PURE__ */ new Map();
  const created = [];
  return {
    resolve(relId) {
      const rel = rels.get(relId);
      if (!rel) {
        warnings.add("media-missing", "An image reference had no matching relationship \u2014 skipped.");
        return void 0;
      }
      if (byTarget.has(rel.target)) return byTarget.get(rel.target);
      if (rel.external) {
        const loadable = /^https?:\/\//i.test(rel.target);
        if (!loadable) {
          warnings.add(
            "media-external-unreachable",
            "Linked images pointing at local files can't be loaded in the browser \u2014 skipped."
          );
        } else {
          warnings.add("media-external", "Linked (external) images load from their original URL.");
        }
        const src = loadable ? rel.target : void 0;
        byTarget.set(rel.target, src);
        return src;
      }
      let url;
      const ext = rel.target.slice(rel.target.lastIndexOf(".") + 1).toLowerCase();
      const contentType = CONTENT_TYPES[ext];
      if (!contentType) {
        warnings.add(
          "media-unsupported",
          `Some images use formats browsers can't display (.${ext}, typically metafiles) \u2014 skipped.`
        );
      } else {
        const bytes = archive.part(rel.target);
        if (!bytes) {
          warnings.add("media-missing", "An image reference had no matching relationship \u2014 skipped.");
        } else {
          const copy = new Uint8Array(bytes);
          if (collect) {
            url = collect.add(copy, contentType);
          } else {
            url = URL.createObjectURL(new Blob([copy], { type: contentType }));
            created.push(url);
          }
        }
      }
      byTarget.set(rel.target, url);
      return url;
    },
    externalUrl(relId) {
      const rel = rels.get(relId);
      return rel?.external && /^https?:\/\//i.test(rel.target) ? rel.target : void 0;
    },
    urls: () => [...created]
  };
}

// src/import/docx/numbering.ts
var EMPTY_NUMBERING = /* @__PURE__ */ new Map();
function parseNumberingXml(xmlText) {
  const out = /* @__PURE__ */ new Map();
  const root = rootEl(parseXml(xmlText, "numbering.xml"), "w:numbering");
  if (!root) return out;
  const abstracts = /* @__PURE__ */ new Map();
  for (const abs of els(root, "w:abstractNum")) {
    const absId = attr(abs, "w:abstractNumId");
    if (absId === void 0) continue;
    abstracts.set(absId, parseLevels(abs));
  }
  for (const num of els(root, "w:num")) {
    const numId = attr(num, "w:numId");
    if (numId === void 0) continue;
    const absId = val(num, "w:abstractNumId");
    const base = absId !== void 0 ? abstracts.get(absId) : void 0;
    if (!base) continue;
    const levels = base.map((l2) => ({ ...l2 }));
    for (const ovr of els(num, "w:lvlOverride")) {
      const ilvl = numAttr(ovr, "w:ilvl") ?? 0;
      const startOverride = numAttr(el(ovr, "w:startOverride"), "w:val");
      const lvlEl = el(ovr, "w:lvl");
      if (lvlEl && levels[ilvl]) levels[ilvl] = parseLevel(lvlEl, ilvl);
      if (startOverride !== void 0 && levels[ilvl]) levels[ilvl].start = startOverride;
    }
    out.set(numId, { id: numId, levels });
  }
  return out;
}
function parseLevels(abstractNum) {
  const levels = [];
  for (const lvl of els(abstractNum, "w:lvl")) {
    const ilvl = numAttr(lvl, "w:ilvl") ?? levels.length;
    levels[ilvl] = parseLevel(lvl, ilvl);
  }
  return levels;
}
function parseLevel(lvl, ilvl) {
  const lvlTextEl = el(lvl, "w:lvlText");
  const level = {
    format: val(lvl, "w:numFmt") ?? "decimal",
    lvlText: lvlTextEl ? attr(lvlTextEl, "w:val") ?? "" : `%${ilvl + 1}.`,
    start: numAttr(el(lvl, "w:start"), "w:val") ?? 1
  };
  const pPr = el(lvl, "w:pPr");
  const ind = pPr && el(pPr, "w:ind");
  if (ind) {
    const left = numAttr(ind, "w:left") ?? numAttr(ind, "w:start");
    if (left !== void 0) level.indentLeftTwips = left;
    const hanging = numAttr(ind, "w:hanging");
    if (hanging !== void 0) level.hangingTwips = hanging;
  }
  const rPr = el(lvl, "w:rPr");
  if (rPr) level.markerRunProps = decodeRunProps(rPr);
  return level;
}

// src/import/docx/relationships.ts
function parseRelationships(relsXml, sourcePart) {
  const baseDir = sourcePart.includes("/") ? sourcePart.slice(0, sourcePart.lastIndexOf("/")) : "";
  const out = /* @__PURE__ */ new Map();
  const root = rootEl(parseXml(relsXml, `${sourcePart} rels`), "Relationships");
  if (!root) return out;
  for (const rel of children(root)) {
    if (rel.tagName !== "Relationship") continue;
    const id = attr(rel, "Id");
    const type = attr(rel, "Type");
    const target = attr(rel, "Target");
    if (!id || !type || !target) continue;
    const external = attr(rel, "TargetMode") === "External";
    out.set(id, { id, type, target: external ? target : resolveTarget(baseDir, target), external });
  }
  return out;
}
function resolveTarget(baseDir, target) {
  if (target.startsWith("/")) return target.slice(1);
  const parts = baseDir === "" ? [] : baseDir.split("/");
  for (const seg of target.split("/")) {
    if (seg === "..") parts.pop();
    else if (seg !== "." && seg !== "") parts.push(seg);
  }
  return parts.join("/");
}
function findByType(rels, kind) {
  for (const rel of rels.values()) {
    if (rel.type.endsWith(`/${kind}`)) return rel;
  }
  return void 0;
}
function relsPartFor(partName) {
  const slash = partName.lastIndexOf("/");
  const dir = slash >= 0 ? partName.slice(0, slash + 1) : "";
  const name = slash >= 0 ? partName.slice(slash + 1) : partName;
  return `${dir}_rels/${name}.rels`;
}

// src/import/docx/styles.ts
var EMPTY_STYLES = { docDefaultsRun: {}, docDefaultsPara: {}, styles: /* @__PURE__ */ new Map() };
function parseStylesXml(xmlText, warnings) {
  const data = { docDefaultsRun: {}, docDefaultsPara: {}, styles: /* @__PURE__ */ new Map() };
  const root = rootEl(parseXml(xmlText, "styles.xml"), "w:styles");
  if (!root) return data;
  const docDefaults = el(root, "w:docDefaults");
  if (docDefaults) {
    const rPrDefault = el(docDefaults, "w:rPrDefault");
    const rPr = rPrDefault && el(rPrDefault, "w:rPr");
    if (rPr) data.docDefaultsRun = decodeRunProps(rPr);
    const pPrDefault = el(docDefaults, "w:pPrDefault");
    const pPr = pPrDefault && el(pPrDefault, "w:pPr");
    if (pPr) data.docDefaultsPara = decodeParaProps(pPr, warnings);
  }
  for (const style of els(root, "w:style")) {
    const id = attr(style, "w:styleId");
    const type = attr(style, "w:type");
    if (!id || !type) continue;
    const rPrEl = el(style, "w:rPr");
    const pPrEl = el(style, "w:pPr");
    const def = {
      id,
      type,
      rPr: rPrEl ? decodeRunProps(rPrEl) : {},
      pPr: pPrEl ? decodeParaProps(pPrEl, warnings) : {}
    };
    const name = val(style, "w:name");
    if (name) def.name = name;
    const basedOnId = val(style, "w:basedOn");
    if (basedOnId) def.basedOnId = basedOnId;
    if (type === "table") {
      const tblPr = el(style, "w:tblPr");
      if (tblPr) {
        const borders = decodeBorders(el(tblPr, "w:tblBorders"));
        if (borders) def.tblBorders = borders;
        const shd = decodeShdFill(el(tblPr, "w:shd"));
        if (shd) def.tblShd = shd;
        const rowBand = val(tblPr, "w:tblStyleRowBandSize");
        if (rowBand && Number.isFinite(Number(rowBand))) def.rowBandSize = Number(rowBand);
        const colBand = val(tblPr, "w:tblStyleColBandSize");
        if (colBand && Number.isFinite(Number(colBand))) def.colBandSize = Number(colBand);
      }
      const conds = {};
      for (const sp of els(style, "w:tblStylePr")) {
        const condType = attr(sp, "w:type");
        if (!condType) continue;
        const rPrEl2 = el(sp, "w:rPr");
        const pPrEl2 = el(sp, "w:pPr");
        const tcPr = el(sp, "w:tcPr");
        const cond = {
          rPr: rPrEl2 ? decodeRunProps(rPrEl2) : {},
          pPr: pPrEl2 ? decodeParaProps(pPrEl2, warnings) : {}
        };
        const cb = tcPr && decodeBorders(el(tcPr, "w:tcBorders"));
        if (cb) cond.borders = cb;
        const cs = tcPr && decodeShdFill(el(tcPr, "w:shd"));
        if (cs) cond.shd = cs;
        conds[condType] = cond;
      }
      if (Object.keys(conds).length > 0) def.tblStylePr = conds;
    }
    data.styles.set(id, def);
    const isDefault = attr(style, "w:default");
    if (type === "paragraph" && (isDefault === "1" || isDefault === "true")) {
      data.defaultParaStyleId = id;
    }
  }
  return data;
}
function resolveTableStyle(data, styleId) {
  let borders;
  let shd;
  const seen = /* @__PURE__ */ new Set();
  const chain = [];
  for (let cur = data.styles.get(styleId); cur && !seen.has(cur.id); cur = cur.basedOnId ? data.styles.get(cur.basedOnId) : void 0) {
    seen.add(cur.id);
    chain.unshift(cur);
  }
  for (const def of chain) {
    borders = mergeBorders(borders, def.tblBorders);
    if (def.tblShd !== void 0) shd = def.tblShd;
  }
  const out = {};
  if (borders) out.borders = borders;
  if (shd !== void 0) out.shd = shd;
  return out;
}
var RUN_TOGGLES = ["bold", "italic", "strikethrough", "vanish", "caps", "smallCaps"];
function createStyleResolver(data, theme) {
  const chainRunCache = /* @__PURE__ */ new Map();
  const chainParaCache = /* @__PURE__ */ new Map();
  const chainOf = (id) => {
    const chain = [];
    const seen = /* @__PURE__ */ new Set();
    for (let cur = data.styles.get(id); cur && !seen.has(cur.id); cur = cur.basedOnId ? data.styles.get(cur.basedOnId) : void 0) {
      seen.add(cur.id);
      chain.unshift(cur);
    }
    return chain;
  };
  const chainRun = (id) => {
    let out = chainRunCache.get(id);
    if (!out) {
      out = chainOf(id).reduce((acc, def) => mergeRun(acc, def.rPr), {});
      chainRunCache.set(id, out);
    }
    return out;
  };
  const chainPara = (id) => {
    let out = chainParaCache.get(id);
    if (!out) {
      out = chainOf(id).reduce((acc, def) => mergeProps(acc, def.pPr), {});
      chainParaCache.set(id, out);
    }
    return out;
  };
  const layerCache = /* @__PURE__ */ new Map();
  const styleLayerRun = (pStyleId, rStyleId) => {
    const key = `${pStyleId ?? ""}|${rStyleId ?? ""}`;
    let out = layerCache.get(key);
    if (out) return out;
    const p = pStyleId ? chainRun(pStyleId) : {};
    const r = rStyleId ? chainRun(rStyleId) : {};
    out = mergeRun(mergeRun(data.docDefaultsRun, p), r);
    for (const t of RUN_TOGGLES) {
      if (data.docDefaultsRun[t] === void 0 && p[t] === void 0 && r[t] === void 0) continue;
      const base = data.docDefaultsRun[t] ?? false;
      out[t] = base !== (p[t] === true) !== (r[t] === true);
    }
    layerCache.set(key, out);
    return out;
  };
  return {
    run(pStyleId, direct) {
      const effectivePid = pStyleId ?? data.defaultParaStyleId;
      const layer = styleLayerRun(effectivePid, direct.styleId);
      return translateTheme(mergeRun(layer, direct));
    },
    para(direct) {
      const pid = direct.styleId ?? data.defaultParaStyleId;
      const chain = pid ? chainPara(pid) : {};
      const eff = mergeProps(mergeProps(data.docDefaultsPara, chain), direct);
      if (direct.styleId) eff.styleId = direct.styleId;
      else delete eff.styleId;
      return eff;
    },
    isHeading(pStyleId) {
      if (!pStyleId) return false;
      const isHeadingLabel = (s) => s !== void 0 && /(^|\s)heading(\s|\d|$)/i.test(s);
      return chainOf(pStyleId).some((def) => isHeadingLabel(def.name) || isHeadingLabel(def.id));
    }
  };
  function translateTheme(props) {
    const out = { ...props };
    if (!out.fontAscii && out.fontThemeAscii) {
      const font = themeFont(theme, out.fontThemeAscii);
      if (font) out.fontAscii = font;
    }
    if (!out.fontHAnsi && out.fontThemeHAnsi) {
      const font = themeFont(theme, out.fontThemeHAnsi);
      if (font) out.fontHAnsi = font;
    }
    if (!out.fontCs && out.fontThemeCs) {
      const font = themeFont(theme, out.fontThemeCs);
      if (font) out.fontCs = font;
    }
    if (!out.fontEastAsia && out.fontThemeEastAsia) {
      const font = themeFont(theme, out.fontThemeEastAsia);
      if (font) out.fontEastAsia = font;
    }
    if ((out.color === void 0 || out.color === "auto") && out.colorTheme) {
      const base = themeColor(theme, out.colorTheme);
      if (base) out.color = applyTintShade(base, out.colorThemeTint, out.colorThemeShade);
    }
    if ((out.underlineColor === void 0 || out.underlineColor === "auto") && out.underlineColorTheme) {
      const color = themeColor(theme, out.underlineColorTheme);
      if (color) out.underlineColor = color;
    }
    return out;
  }
}
function mergeRun(base, add) {
  const out = { ...base };
  if (add.fontAscii !== void 0 || add.fontThemeAscii !== void 0) {
    delete out.fontAscii;
    delete out.fontThemeAscii;
  }
  if (add.fontHAnsi !== void 0 || add.fontThemeHAnsi !== void 0) {
    delete out.fontHAnsi;
    delete out.fontThemeHAnsi;
  }
  if (add.fontCs !== void 0 || add.fontThemeCs !== void 0) {
    delete out.fontCs;
    delete out.fontThemeCs;
  }
  if (add.fontEastAsia !== void 0 || add.fontThemeEastAsia !== void 0) {
    delete out.fontEastAsia;
    delete out.fontThemeEastAsia;
  }
  if (add.color !== void 0 || add.colorTheme !== void 0) {
    delete out.color;
    delete out.colorTheme;
    delete out.colorThemeTint;
    delete out.colorThemeShade;
  }
  if (add.underline !== void 0 || add.underlineStyle !== void 0 || add.underlineColor !== void 0 || add.underlineColorTheme !== void 0) {
    delete out.underlineStyle;
    delete out.underlineColor;
    delete out.underlineColorTheme;
  }
  return mergeProps(out, add);
}
function mergeProps(base, add) {
  const out = { ...base };
  for (const [k, v] of Object.entries(add)) {
    if (v !== void 0) out[k] = v;
  }
  return out;
}

// src/import/docx/zip.ts
var ZIP_MAGIC = [80, 75];
var OLE_MAGIC = [208, 207, 17, 224];
var startsWith = (bytes, magic) => magic.every((b, i) => bytes[i] === b);
function openArchive(bytes) {
  if (startsWith(bytes, OLE_MAGIC)) {
    throw new ImportError("ENCRYPTED", "Password-protected documents are not supported.");
  }
  if (!startsWith(bytes, ZIP_MAGIC)) {
    throw new ImportError("NOT_ZIP", "Not a .docx file (zip container signature missing).");
  }
  const isMedia = (name) => /^word\/media\//.test(name);
  let entries;
  let mediaNames;
  try {
    mediaNames = [];
    entries = unzipSync(bytes, {
      filter: (f) => {
        if (!isMedia(f.name)) return true;
        mediaNames.push(f.name);
        return false;
      }
    });
  } catch (e) {
    throw new ImportError("NOT_ZIP", `Corrupt zip container: ${e instanceof Error ? e.message : String(e)}`);
  }
  const texts = /* @__PURE__ */ new Map();
  let mediaBatchTried = false;
  const lazyExtract = (name) => {
    if (!mediaBatchTried) {
      mediaBatchTried = true;
      try {
        Object.assign(entries, unzipSync(bytes, { filter: (f) => isMedia(f.name) }));
        return entries[name];
      } catch {
      }
    }
    const extracted = unzipSync(bytes, { filter: (f) => f.name === name })[name];
    if (extracted) entries[name] = extracted;
    return extracted;
  };
  return {
    part: (name) => entries[name] ?? (isMedia(name) ? lazyExtract(name) : void 0),
    text(name) {
      const cached = texts.get(name);
      if (cached !== void 0) return cached;
      const raw = entries[name];
      if (!raw) return void 0;
      const decoded = strFromU8(raw);
      texts.set(name, decoded);
      return decoded;
    },
    names: () => [...Object.keys(entries), ...mediaNames.filter((n) => !(n in entries))]
  };
}

// src/import/docx/pipeline.ts
function runImport(bytes, onProgress, opts) {
  const progress = (phase, pct) => (opts?.onProgress ?? onProgress)?.(phase, pct);
  const warnings = new WarningSink();
  const mediaRecords = [];
  const collector = opts?.collectMediaBytes ? {
    add(b, mime) {
      const src = `cw-media:${mediaRecords.length}`;
      mediaRecords.push({ src, bytes: b, mime });
      return src;
    }
  } : void 0;
  progress("unzip", 0);
  const archive = openArchive(bytes);
  progress("unzip", 1);
  const contentTypes = archive.text("[Content_Types].xml");
  const mainPart = (contentTypes !== void 0 ? findMainDocumentPart(contentTypes) : void 0) ?? "word/document.xml";
  const documentXml = archive.text(mainPart);
  if (documentXml === void 0) {
    throw new ImportError("NO_DOCUMENT_PART", `Main document part "${mainPart}" not found in the archive.`);
  }
  const rels = relsOf(archive, mainPart);
  progress("styles", 0);
  const stylesXml = partByRelType(archive, rels, "styles") ?? archive.text("word/styles.xml");
  const styles = stylesXml !== void 0 ? parseStylesXml(stylesXml, warnings) : EMPTY_STYLES;
  const themeXml = partByRelType(archive, rels, "theme") ?? archive.text("word/theme/theme1.xml");
  const theme = themeXml !== void 0 ? parseThemeXml(themeXml) : EMPTY_THEME;
  const resolver = createStyleResolver(styles, theme);
  const numberingXml = partByRelType(archive, rels, "numbering") ?? archive.text("word/numbering.xml");
  const numbering = numberingXml !== void 0 ? parseNumberingXml(numberingXml) : EMPTY_NUMBERING;
  progress("styles", 1);
  progress("parse", 0);
  const ir = parseDocumentXml(documentXml, mainPart, warnings, theme);
  progress("parse", 1);
  progress("map", 0);
  const refPgSize = {
    w: ir.section?.pageWidthTwips ?? 12240,
    h: ir.section?.pageHeightTwips ?? 15840
  };
  const mapper = createMapper(
    warnings,
    resolver,
    ir.sdts,
    numbering,
    (styleId) => resolveTableStyle(styles, styleId),
    refPgSize,
    { lineNumbering: ir.section?.lineNumbering, pageNumberStart: ir.section?.pageNumberStart }
  );
  const mediaStores = [];
  const mediaFor = (partRels) => {
    const store = createMediaStore(archive, partRels, warnings, collector);
    mediaStores.push(store);
    return store;
  };
  const blocks = mapper.mapBlocks(ir.blocks, mediaFor(rels), linkResolverFor(rels));
  if (blocks.length === 0) blocks.push(mapper.emptyParagraph());
  const section = mapper.mapSection(ir.section);
  if (ir.pageColorHex) section.pageColorHex = `#${ir.pageColorHex}`;
  const settingsXml = partByRelType(archive, rels, "settings") ?? archive.text("word/settings.xml");
  const settings = settingsXml !== void 0 ? parseSettings(settingsXml) : { evenAndOdd: false };
  const evenAndOdd = settings.evenAndOdd;
  mapBands(section, "header", ir.section?.headerRefs, ir.section?.titlePg ?? false, evenAndOdd, archive, rels, mapper, mediaFor, warnings, ir.sdts, theme);
  mapBands(section, "footer", ir.section?.footerRefs, ir.section?.titlePg ?? false, evenAndOdd, archive, rels, mapper, mediaFor, warnings, ir.sdts, theme);
  const footnotePart = partNameByRelType(rels, "footnotes") ?? "word/footnotes.xml";
  const footnoteXml = archive.text(footnotePart);
  const footnoteIR = footnoteXml !== void 0 ? parseFootnotesXml(footnoteXml, footnotePart, warnings, ir.sdts, theme) : /* @__PURE__ */ new Map();
  const footnotes = {};
  if (footnoteIR.size > 0) {
    const footRels = relsOf(archive, footnotePart);
    const footMedia = mediaFor(footRels);
    const footLink = linkResolverFor(footRels);
    for (const { docxId, noteId } of mapper.footnoteRefs()) {
      const bodyIR = footnoteIR.get(docxId);
      if (!bodyIR) {
        warnings.add("footnote-missing", "A footnote reference had no matching note body.");
        continue;
      }
      const noteBlocks = mapper.mapBlocks(bodyIR, footMedia, footLink);
      const paras = noteBlocks.filter((b) => b.kind === "paragraph");
      if (paras.length < noteBlocks.length) {
        warnings.add("footnote-tables", "Tables inside footnotes were dropped (footnotes hold paragraphs only).");
      }
      if (paras.length > 0) footnotes[noteId] = paras;
    }
  }
  const endnotePart = partNameByRelType(rels, "endnotes") ?? "word/endnotes.xml";
  const endnoteXml = archive.text(endnotePart);
  const endnoteIR = endnoteXml !== void 0 ? parseEndnotesXml(endnoteXml, endnotePart, warnings, ir.sdts, theme) : /* @__PURE__ */ new Map();
  const endnotes = {};
  let endCtx;
  for (const { docxId, noteId } of mapper.endnoteRefs()) {
    const bodyIR = endnoteIR.get(docxId);
    if (!bodyIR) {
      warnings.add("endnote-missing", "An endnote reference had no matching note body.");
      continue;
    }
    if (!endCtx) {
      const endRels = relsOf(archive, endnotePart);
      endCtx = { media: mediaFor(endRels), link: linkResolverFor(endRels) };
    }
    const noteBlocks = mapper.mapBlocks(bodyIR, endCtx.media, endCtx.link);
    const paras = noteBlocks.filter((b) => b.kind === "paragraph");
    if (paras.length < noteBlocks.length) {
      warnings.add("endnote-tables", "Tables inside endnotes were dropped (endnotes hold paragraphs only).");
    }
    if (paras.length > 0) endnotes[noteId] = paras;
  }
  progress("map", 1);
  const doc = { section, blocks };
  if (Object.keys(footnotes).length > 0) doc.footnotes = footnotes;
  if (Object.keys(endnotes).length > 0) doc.endnotes = endnotes;
  const sdts = mapSdts(ir.sdts);
  if (Object.keys(sdts).length > 0) doc.sdts = sdts;
  const lists = mapper.lists();
  if (Object.keys(lists).length > 0) doc.lists = lists;
  const bookmarks = mapper.bookmarks();
  if (Object.keys(bookmarks).length > 0) doc.bookmarks = bookmarks;
  const stylesheet = buildStylesheet(styles);
  if (stylesheet) doc.stylesheet = stylesheet;
  const tableStyles = buildTableStyles(styles);
  if (tableStyles) doc.tableStyles = tableStyles;
  const toc = mapper.tocField();
  if (toc) {
    doc.tocInstruction = toc.instruction;
    if (markImportedTocEntries(doc) === 0) doc.tocAnchorBlockId = toc.blockId;
  }
  if (ir.fields) doc.fields = ir.fields;
  if (settings.defaultTabStopPx !== void 0) doc.defaultTabStopPx = settings.defaultTabStopPx;
  if (settings.compatSettings) doc.compatSettings = settings.compatSettings;
  if (settings.docId) doc.docId = settings.docId;
  return {
    doc,
    warnings: warnings.list,
    mediaUrls: mediaStores.flatMap((s) => s.urls()),
    media: mediaRecords
  };
}
function mapStory(archive, documentRels, relId, mapper, mediaFor, warnings, sdts, theme) {
  if (!relId) return void 0;
  const rel = documentRels.get(relId);
  const xml = rel && !rel.external ? archive.text(rel.target) : void 0;
  if (rel === void 0 || xml === void 0) {
    warnings.add("header-missing", "A referenced header/footer part was missing from the archive.");
    return void 0;
  }
  const partRels = relsOf(archive, rel.target);
  const ir = parseHeaderFooterXml(xml, rel.target, warnings, sdts, theme);
  const blocks = mapper.mapBlocks(ir, mediaFor(partRels), linkResolverFor(partRels));
  return blocks.length > 0 ? blocks : void 0;
}
function mapBands(section, kind, refs, titlePg, evenAndOdd, archive, rels, mapper, mediaFor, warnings, sdts, theme) {
  if (!refs) return;
  const slot2 = (variant) => `${kind}${variant}`;
  const set = (container, relId) => {
    const story = mapStory(archive, rels, relId, mapper, mediaFor, warnings, sdts, theme);
    if (story) section[container] = story;
  };
  set(slot2(""), refs.default);
  if (titlePg) set(slot2("First"), refs.first);
  if (evenAndOdd) set(slot2("Even"), refs.even);
}
function parseSettings(settingsXml) {
  const root = rootEl(parseXml(settingsXml, "settings.xml"), "w:settings");
  if (!root) return { evenAndOdd: false };
  const out = { evenAndOdd: !!el(root, "w:evenAndOddHeadersAndFooters") };
  const twips = numAttr(el(root, "w:defaultTabStop"), "w:val");
  if (twips !== void 0 && twips > 0 && twips !== 720) out.defaultTabStopPx = round2(twipsToPx(twips));
  const compat = el(root, "w:compat");
  if (compat) {
    const settings = els(compat, "w:compatSetting").map((c) => ({ name: attr(c, "w:name") ?? "", uri: attr(c, "w:uri") ?? "", val: attr(c, "w:val") ?? "" })).filter((c) => c.name !== "");
    if (settings.length > 0) out.compatSettings = settings;
  }
  const docId15 = el(root, "w15:docId");
  const docId14 = el(root, "w14:docId");
  const docId = (docId15 && attr(docId15, "w15:val")) ?? (docId14 && attr(docId14, "w14:val"));
  if (docId) out.docId = docId;
  return out;
}
function relsOf(archive, partName) {
  const relsXml = archive.text(relsPartFor(partName));
  return relsXml !== void 0 ? parseRelationships(relsXml, partName) : /* @__PURE__ */ new Map();
}
function linkResolverFor(rels) {
  return (relId) => {
    const rel = rels.get(relId);
    return rel?.external ? rel.target : void 0;
  };
}
function partByRelType(archive, rels, kind) {
  const rel = findByType(rels, kind);
  return rel && !rel.external ? archive.text(rel.target) : void 0;
}
function partNameByRelType(rels, kind) {
  const rel = findByType(rels, kind);
  return rel && !rel.external ? rel.target : void 0;
}

export {
  runImport
};
//# sourceMappingURL=chunk-DMJR2VWO.js.map
