import { createRequire as __createRequire } from "node:module";
import { fileURLToPath as __fileURLToPath } from "node:url";
import { dirname as __pathDirname } from "node:path";
const require = __createRequire(import.meta.url);
const __filename = __fileURLToPath(import.meta.url);
const __dirname = __pathDirname(__filename);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../shared/src/model/document.ts
var AUTO_PARA_SPACING_PX = 14;
var BAND_CONTAINERS = [
  "header",
  "footer",
  "headerFirst",
  "headerEven",
  "footerFirst",
  "footerEven"
];

// ../shared/src/model/text.ts
var graphemes = new Intl.Segmenter(void 0, { granularity: "grapheme" });
var words = new Intl.Segmenter(void 0, { granularity: "word" });
var isHiddenParagraph = (p) => p.runs.some((r) => r.text.length > 0) && p.runs.every((r) => r.text.length === 0 || r.style.hidden === true);
var paragraphsInBlocks = (blocks, includeCells, includeShapeText = true) => {
  const out = [];
  for (const b of blocks) {
    if (b.kind === "paragraph") out.push(b);
    else if (b.kind === "table" && includeCells) {
      for (const row of b.rows) {
        for (const cell of row.cells) out.push(...paragraphsInBlocks(cell.blocks, includeCells, false));
      }
    } else if (b.kind === "shape" && includeCells && includeShapeText && b.text) {
      out.push(...b.text.blocks);
    }
  }
  return out;
};
var bodyParagraphs = (doc) => paragraphsInBlocks(doc.blocks, true);
var textOfRuns = (runs) => runs.map((r) => r.text).join("");

// ../shared/src/model/lists.ts
var ROMAN = [
  [1e3, "m"],
  [900, "cm"],
  [500, "d"],
  [400, "cd"],
  [100, "c"],
  [90, "xc"],
  [50, "l"],
  [40, "xl"],
  [10, "x"],
  [9, "ix"],
  [5, "v"],
  [4, "iv"],
  [1, "i"]
];
function toRoman(n) {
  let out = "";
  let v = Math.max(1, n);
  for (const [value, sym] of ROMAN) {
    while (v >= value) {
      out += sym;
      v -= value;
    }
  }
  return out;
}
function toLetter(n) {
  let out = "";
  let v = Math.max(1, n);
  while (v > 0) {
    v -= 1;
    out = String.fromCharCode(97 + v % 26) + out;
    v = Math.floor(v / 26);
  }
  return out;
}
function formatListNumber(n, format) {
  switch (format) {
    case "decimal":
      return String(n);
    case "lowerLetter":
      return toLetter(n);
    case "upperLetter":
      return toLetter(n).toUpperCase();
    case "lowerRoman":
      return toRoman(n);
    case "upperRoman":
      return toRoman(n).toUpperCase();
    case "bullet":
      return "";
  }
}
function markerText(def, level, counters) {
  const lvl = def.levels[Math.min(level, def.levels.length - 1)];
  if (!lvl) return "";
  if (lvl.format === "bullet") return lvl.bulletChar ?? DEFAULT_BULLET;
  return lvl.text.replace(/%(\d)/g, (_, d) => {
    const k = Number(d) - 1;
    const refLevel = def.levels[Math.min(k, def.levels.length - 1)];
    const value = counters[k] ?? refLevel?.start ?? 1;
    return formatListNumber(value, refLevel?.format ?? "decimal");
  });
}
var DEFAULT_BULLET = "\u2022";

// ../shared/src/model/sdt.ts
function sdtPathEq(a, b) {
  const al = a?.length ?? 0;
  const bl = b?.length ?? 0;
  if (al !== bl) return false;
  for (let i = 0; i < al; i++) if (a[i] !== b[i]) return false;
  return true;
}

// ../shared/src/model/defaults.ts
function makeDefaultCharStyle(t = {}) {
  return {
    fontFamily: t.fontFamily ?? "Georgia, serif",
    fontSizePx: t.fontSizePx ?? 16,
    bold: false,
    italic: false,
    underline: false,
    strikethrough: false,
    color: t.color ?? "#202124"
  };
}
function makeDefaultParaStyle(t = {}) {
  return {
    align: "left",
    lineHeight: t.lineHeight ?? 1.5,
    spaceBeforePx: 0,
    spaceAfterPx: 12,
    indentFirstLinePx: 0,
    indentLeftPx: 0
  };
}
var DEFAULT_CHAR_STYLE = makeDefaultCharStyle();
var DEFAULT_PARA_STYLE = makeDefaultParaStyle();

// ../shared/src/model/ops.ts
function symbolEq(a, b) {
  if (!a || !b) return !a === !b;
  return a.font === b.font && a.char === b.char;
}
function styleEq(a, b) {
  return a.fontFamily === b.fontFamily && a.fontFamilyComplexScript === b.fontFamilyComplexScript && a.fontFamilyEastAsia === b.fontFamilyEastAsia && a.fontSizePx === b.fontSizePx && a.bold === b.bold && a.italic === b.italic && a.underline === b.underline && a.underlineStyle === b.underlineStyle && a.underlineColor === b.underlineColor && a.strikethrough === b.strikethrough && a.color === b.color && !!a.hidden === !!b.hidden && // hidden runs must never merge with visible ones
  (a.letterSpacingPx ?? 0) === (b.letterSpacingPx ?? 0) && a.highlightColor === b.highlightColor && a.verticalAlign === b.verticalAlign && !!a.caps === !!b.caps && // case transforms change the rendered glyphs — never merge across
  !!a.smallCaps === !!b.smallCaps && a.link === b.link && a.footnoteRef === b.footnoteRef && // adjacent refs must never merge into one run
  sdtPathEq(a.sdtPath, b.sdtPath) && // content-control boundaries (incl. nesting) survive normalization
  a.fieldId === b.fieldId && // inline-field boundaries survive normalization
  a.equation === b.equation && // inline equations are atomic — never merge (reference identity)
  // Minor run typography & effects (w:rPr extras) — compared so styled runs never
  // merge with plain ones (and a struck-through pair keeps its boundary).
  !!a.doubleStrikethrough === !!b.doubleStrikethrough && (a.positionPx ?? 0) === (b.positionPx ?? 0) && (a.kerningMinPx ?? 0) === (b.kerningMinPx ?? 0) && (a.widthScalePct ?? 100) === (b.widthScalePct ?? 100) && a.emphasisMark === b.emphasisMark && !!a.outline === !!b.outline && !!a.shadow === !!b.shadow && !!a.emboss === !!b.emboss && !!a.imprint === !!b.imprint && // w:snapToGrid defaults ON, so compare with a true default — an explicit OFF
  // run must not merge with a plain (default-on) neighbour (issue #161).
  (a.snapToGrid ?? true) === (b.snapToGrid ?? true) && (a.fitTextPx ?? 0) === (b.fitTextPx ?? 0) && langEq(a.lang, b.lang) && // proofing language (w:lang) — runs with different tags must not merge
  runBorderEq(a.runBorder, b.runBorder) && symbolEq(a.symbol, b.symbol);
}
function langEq(a, b) {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.val === b.val && a.eastAsia === b.eastAsia && a.bidi === b.bidi;
}
function runBorderEq(a, b) {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.color === b.color && a.widthPx === b.widthPx && a.style === b.style;
}
function normalizeRuns(runs, fallback) {
  const nonEmpty = runs.filter((r) => r.text.length > 0);
  if (nonEmpty.length === 0) return [{ text: "", style: runs[0]?.style ?? fallback }];
  const out = [{ ...nonEmpty[0] }];
  for (let i = 1; i < nonEmpty.length; i++) {
    const r = nonEmpty[i];
    const last = out[out.length - 1];
    if (styleEq(last.style, r.style)) last.text += r.text;
    else out.push({ ...r });
  }
  return out;
}
function splitRunsAt(runs, offset) {
  const head = [];
  const tail = [];
  let cum = 0;
  for (const r of runs) {
    const end = cum + r.text.length;
    if (end <= offset) head.push(r);
    else if (cum >= offset) tail.push(r);
    else {
      head.push({ text: r.text.slice(0, offset - cum), style: r.style });
      tail.push({ text: r.text.slice(offset - cum), style: r.style });
    }
    cum = end;
  }
  return [head, tail];
}
function sliceRuns(runs, start, end) {
  const [, fromStart] = splitRunsAt(runs, start);
  const [middle] = splitRunsAt(fromStart, end - start);
  return middle;
}
function gridColumnCount(t) {
  let maxCols = 1;
  const rowsRemaining = [];
  for (const row of t.rows) {
    let col = 0;
    for (const cell of row.cells) {
      while ((rowsRemaining[col] ?? 0) > 0) col++;
      const span = Math.max(1, cell.colSpan ?? 1);
      const rowSpan = Math.max(1, cell.rowSpan ?? 1);
      if (rowSpan > 1) for (let k = 0; k < span; k++) rowsRemaining[col + k] = rowSpan;
      col += span;
    }
    maxCols = Math.max(maxCols, col);
    for (let c = 0; c < rowsRemaining.length; c++) if (rowsRemaining[c] > 0) rowsRemaining[c]--;
  }
  return maxCols;
}
function effectiveFractions(t) {
  const n = gridColumnCount(t);
  if (t.colFractions && t.colFractions.length === n) return t.colFractions;
  return Array.from({ length: n }, () => 1 / n);
}

// ../shared/src/model/sections.ts
function effectiveSection(base, patch) {
  const out = {
    pageWidthPx: patch.pageWidthPx ?? base.pageWidthPx,
    pageHeightPx: patch.pageHeightPx ?? base.pageHeightPx,
    marginPx: patch.marginPx ?? base.marginPx
  };
  const columns = patch.columns === void 0 ? base.columns : patch.columns ?? void 0;
  if (columns) out.columns = columns;
  if (patch.pageNumberStart !== void 0) out.pageNumberStart = patch.pageNumberStart;
  const headerDist = patch.headerDistancePx ?? base.headerDistancePx;
  if (headerDist !== void 0) out.headerDistancePx = headerDist;
  const footerDist = patch.footerDistancePx ?? base.footerDistancePx;
  if (footerDist !== void 0) out.footerDistancePx = footerDist;
  const pageColorHex = patch.pageColorHex ?? base.pageColorHex;
  if (pageColorHex !== void 0) out.pageColorHex = pageColorHex;
  const pageBorders = patch.pageBorders ?? base.pageBorders;
  if (pageBorders !== void 0) out.pageBorders = pageBorders;
  if (patch.lineNumbering !== void 0) out.lineNumbering = patch.lineNumbering;
  for (const key of BAND_CONTAINERS) {
    const blocks = patch[key] ?? base[key];
    if (blocks) out[key] = blocks;
  }
  return out;
}
function resolveSections(doc) {
  const out = [];
  let startBlock = 0;
  for (let i = 0; i < doc.blocks.length; i++) {
    const b = doc.blocks[i];
    if (b.kind === "paragraph" && b.style.sectionBreak) {
      out.push({
        index: out.length,
        props: effectiveSection(doc.section, b.style.sectionBreak.props),
        startBlock,
        endBlock: i,
        breakType: b.style.sectionBreak.type
      });
      startBlock = i + 1;
    }
  }
  out.push({
    index: out.length,
    props: doc.section,
    startBlock,
    endBlock: doc.blocks.length - 1,
    breakType: doc.section.breakType ?? "nextPage"
  });
  return out;
}

// ../shared/src/ids.ts
function createIdGenerator(siteId, start = 0) {
  let n = start;
  return {
    siteId,
    next: () => `${siteId}-${(n++).toString(36)}`,
    count: () => n
  };
}
var active = createIdGenerator("local");

// ../shared/src/toc.ts
var rangeOf = (s) => {
  if (!s) return void 0;
  const m = s.match(/^(\d+)\s*-\s*(\d+)$/);
  if (m) return { from: Number(m[1]), to: Number(m[2]) };
  const n = s.match(/^\d+$/) ? Number(s) : NaN;
  return Number.isNaN(n) ? void 0 : { from: n, to: n };
};
function parseTocInstruction(instr) {
  const sw = {
    useOutlineLevels: /\\u\b/.test(instr),
    hyperlinks: /\\h\b/.test(instr),
    hideInWeb: /\\z\b/.test(instr)
  };
  const oRange = rangeOf(instr.match(/\\o\s+"([^"]+)"/)?.[1]);
  if (oRange) sw.outlineRange = oRange;
  const nRange = rangeOf(instr.match(/\\n\s+"?([0-9-]+)"?/)?.[1]);
  if (nRange) sw.hidePageNumberRange = nRange;
  const sep = instr.match(/\\p\s+"([^"]*)"/)?.[1];
  if (sep !== void 0) sw.separator = sep;
  const t = instr.match(/\\t\s+"([^"]+)"/)?.[1];
  if (t) {
    const pairs = t.split(",");
    const map = {};
    for (let i = 0; i + 1 < pairs.length; i += 2) {
      const name = pairs[i].trim();
      const lvl = Number(pairs[i + 1].trim());
      if (name && lvl >= 1) map[name] = lvl;
    }
    if (Object.keys(map).length > 0) sw.customStyles = map;
  }
  return sw;
}
var inRange = (r, level) => !!r && level >= r.from && level <= r.to;
function styleNameOf(doc, id) {
  if (!id || !doc.stylesheet) return void 0;
  const byId = new Map(doc.stylesheet.styles.map((s) => [s.id, s]));
  let cur = byId.get(id);
  const seen = /* @__PURE__ */ new Set();
  while (cur && !seen.has(cur.id)) {
    if (cur.name && /(?:^|\s)heading\s*\d/i.test(cur.name)) return cur.name;
    seen.add(cur.id);
    cur = cur.basedOn ? byId.get(cur.basedOn) : void 0;
  }
  return byId.get(id)?.name;
}
function tocHeadingLevel(p, doc, sw) {
  const named = p.style.namedStyle;
  if (sw?.customStyles && named) {
    const lv = sw.customStyles[named] ?? sw.customStyles[styleNameOf(doc, named) ?? ""];
    if (lv) return lv;
  }
  if (p.style.outlineLevel !== void 0) return p.style.outlineLevel + 1;
  const direct = named?.match(/^heading\s*(\d)$/i);
  if (direct) return Number(direct[1]);
  const m = styleNameOf(doc, named)?.match(/(?:^|\s)heading\s*(\d)/i);
  return m ? Number(m[1]) : null;
}
function detectTocHeadings(doc, sw, maxLevel = 3) {
  const cap = sw?.outlineRange?.to ?? maxLevel;
  const out = [];
  for (const p of bodyParagraphs(doc)) {
    const level = tocHeadingLevel(p, doc, sw);
    if (level === null || level < 1 || level > cap) continue;
    if (sw?.outlineRange && (level < sw.outlineRange.from || level > sw.outlineRange.to)) continue;
    out.push({ block: p, level });
  }
  return out;
}
function markImportedTocEntries(doc, indentStepPx = 20) {
  if (!doc.bookmarks) return 0;
  const contentWidthPx = doc.section.pageWidthPx - doc.section.marginPx.left - doc.section.marginPx.right;
  let count = 0;
  for (const b of doc.blocks) {
    if (b.kind !== "paragraph" || b.style.tocEntry) continue;
    const anchor = b.runs.find((r) => r.style.link?.startsWith("#"))?.style.link?.slice(1);
    if (!anchor) continue;
    const targetId = doc.bookmarks[anchor]?.start.blockId;
    if (!targetId) continue;
    const full = textOfRuns(b.runs);
    const m = full.match(/\t\d+\s*$/);
    if (!m) continue;
    b.runs = sliceRuns(b.runs, 0, full.length - m[0].length);
    if (b.runs.length === 0) b.runs = [{ text: "", style: { ...TOC_BASE_CHAR } }];
    const level = Math.min(9, Math.max(1, Math.round((b.style.indentLeftPx || 0) / indentStepPx) + 1));
    b.style.tocEntry = { targetId, level };
    if (!b.style.tabStops?.length && contentWidthPx > 0) {
      b.style.tabStops = [{ posPx: contentWidthPx, align: "right", leader: "dot" }];
    }
    b.revision++;
    count++;
  }
  return count;
}
var TOC_BASE_CHAR = { ...DEFAULT_CHAR_STYLE, fontSizePx: 13 };
var TOC_INDENT_STEP_PX = 20;
function tocEntryStyle(opts, level, contentWidthPx, inherit) {
  const indentStep = opts.indentStepPx ?? TOC_INDENT_STEP_PX;
  const leader = opts.leader ?? "dot";
  const paraBase = { align: "left", lineHeight: 1.5, spaceBeforePx: 0, spaceAfterPx: 2, indentFirstLinePx: 0 };
  let char;
  let para;
  if (inherit && (inherit.char || inherit.para)) {
    char = { ...TOC_BASE_CHAR, ...inherit.char, ...opts.baseChar, ...opts.levels?.[level]?.char };
    const baseIndent = inherit.para?.indentLeftPx ?? 0;
    para = {
      ...paraBase,
      ...inherit.para,
      indentLeftPx: baseIndent + (level - 1) * indentStep,
      ...opts.levels?.[level]?.para
    };
  } else {
    const base = { ...TOC_BASE_CHAR, ...opts.baseChar };
    char = { ...base, fontSizePx: level === 1 ? 14 : 13, bold: level === 1, ...opts.levels?.[level]?.char };
    para = {
      ...paraBase,
      indentLeftPx: (level - 1) * indentStep,
      ...opts.levels?.[level]?.para
    };
  }
  if (leader !== "none" && contentWidthPx > 0) para.tabStops = [{ posPx: contentWidthPx, align: "right", leader }];
  else delete para.tabStops;
  return { char, para };
}

// ../shared/src/model/stylesheet.ts
function styleType(s) {
  return s.type ?? "paragraph";
}

// ../shared/src/model/math.ts
function emptyMathRow() {
  return { type: "row", children: [] };
}

// ../shared/src/model/highlight.ts
var HIGHLIGHT_HEX = {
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
};
var HIGHLIGHT_NAME = Object.fromEntries(
  Object.entries(HIGHLIGHT_HEX).map(([name, hex]) => [hex, name])
);

// ../shared/src/units.ts
var PX_PER_INCH = 96;
var PT_PER_INCH = 72;
var ptToPx = (pt) => pt * PX_PER_INCH / PT_PER_INCH;

// ../shared/src/fields.ts
var BUILTIN_FIELDS = /* @__PURE__ */ new Set([
  "TOC",
  "PAGE",
  "NUMPAGES",
  "PAGEREF",
  "HYPERLINK",
  "REF",
  "SEQ",
  "STYLEREF",
  "DATE",
  "TIME",
  "CREATEDATE",
  "SAVEDATE",
  "PRINTDATE",
  "EDITTIME",
  "FILENAME",
  "FILESIZE",
  "AUTHOR",
  "LASTSAVEDBY",
  "TITLE",
  "SUBJECT",
  "KEYWORDS",
  "COMMENTS",
  "NUMWORDS",
  "NUMCHARS",
  "TOA",
  "INDEX",
  "XE",
  "TC",
  "TA",
  "RD",
  "FORMTEXT",
  "FORMCHECKBOX",
  "FORMDROPDOWN",
  "SYMBOL",
  "QUOTE",
  "IF",
  "DOCPROPERTY",
  "DOCVARIABLE",
  "MERGEFIELD",
  "ADDRESSBLOCK",
  "GREETINGLINE",
  "FILLIN",
  "ASK",
  "SET",
  "GOTOBUTTON",
  "MACROBUTTON",
  "EQ",
  "LISTNUM",
  "BIBLIOGRAPHY",
  "CITATION",
  "SECTION",
  "SECTIONPAGES",
  "AUTONUM",
  "AUTONUMLGL",
  "AUTONUMOUT",
  "INCLUDETEXT",
  "INCLUDEPICTURE",
  "LINK",
  "NOTEREF"
]);
function isBuiltinField(name) {
  return BUILTIN_FIELDS.has(name.trim().toUpperCase());
}
function tokenizeField(instr) {
  const out = [];
  const re = /"([^"]*)"|(\S+)/g;
  let m;
  while ((m = re.exec(instr)) !== null) out.push(m[1] !== void 0 ? m[1] : m[2]);
  return out;
}
function parseFieldInstruction(instr) {
  const tokens = tokenizeField(instr);
  return { name: tokens.length > 0 ? tokens[0].toUpperCase() : "", args: tokens.slice(1), raw: instr };
}
function isCustomFieldInstruction(instr) {
  const name = parseFieldInstruction(instr).name;
  return name.length > 0 && !isBuiltinField(name);
}

// ../shared/src/fieldEval.ts
var IF_OPS = /* @__PURE__ */ new Set(["=", "<>", "<", ">", "<=", ">="]);
function numFmtFromInstr(raw) {
  if (/\\\*\s*ROMAN\b/.test(raw)) return "Roman";
  if (/\\\*\s*roman\b/.test(raw)) return "roman";
  if (/\\\*\s*ALPHABETIC\b/.test(raw)) return "Alpha";
  if (/\\\*\s*alphabetic\b/.test(raw)) return "alpha";
  return void 0;
}
function atFormat(raw) {
  return raw.match(/\\@\s*"([^"]*)"/)?.[1] ?? raw.match(/\\@\s*(\S+)/)?.[1];
}
function parseFieldSpec(parsed, baseStyle) {
  switch (parsed.name) {
    case "PAGE": {
      const f = numFmtFromInstr(parsed.raw);
      return f ? { type: "PAGE", numFmt: f } : { type: "PAGE" };
    }
    case "NUMPAGES": {
      const f = numFmtFromInstr(parsed.raw);
      return f ? { type: "NUMPAGES", numFmt: f } : { type: "NUMPAGES" };
    }
    case "DATE":
      return { type: "DATE", format: atFormat(parsed.raw) ?? "M/d/yyyy" };
    case "TIME":
      return { type: "TIME", format: atFormat(parsed.raw) ?? "h:mm AM/PM" };
    case "IF": {
      const [operandA, op, operandB, trueText, falseText] = parsed.args;
      if (operandA === void 0 || op === void 0 || operandB === void 0 || !IF_OPS.has(op)) return void 0;
      return {
        type: "IF",
        operandA,
        op,
        operandB,
        trueRuns: [{ text: trueText ?? "", style: { ...baseStyle } }],
        falseRuns: [{ text: falseText ?? "", style: { ...baseStyle } }]
      };
    }
    case "REF":
    case "PAGEREF": {
      const bookmark = parsed.args.find((a) => !a.startsWith("\\"));
      return bookmark ? { type: parsed.name, bookmark } : void 0;
    }
    default:
      return void 0;
  }
}

// src/fonts/customRegistry.ts
function normalizeFamily(family) {
  return family.trim().toLowerCase().replace(/^["']|["']$/g, "");
}
function isWoffUrl(url) {
  return /\.woff2?(\?|#|$)/i.test(url);
}
function sameDef(a, b) {
  return a.faces.regular === b.faces.regular && a.faces.bold === b.faces.bold && a.faces.italic === b.faces.italic && a.faces.boldItalic === b.faces.boldItalic && a.sizing.ascent === b.sizing.ascent && a.sizing.descent === b.sizing.descent;
}
function isRegistrableFontDef(def, warn = false) {
  if (!normalizeFamily(def.family)) return false;
  const { ascent, descent } = def.sizing ?? {};
  if (!(typeof ascent === "number" && ascent > 0 && typeof descent === "number" && descent >= 0)) {
    if (warn) console.warn(`[wordcanvas] custom font "${def.family}" has invalid sizing (need ascent > 0, descent >= 0); skipped`);
    return false;
  }
  if (!def.faces?.regular) {
    if (warn) console.warn(`[wordcanvas] custom font "${def.family}" is missing the required regular face; skipped`);
    return false;
  }
  if (isWoffUrl(def.faces.regular) || def.faces.bold && isWoffUrl(def.faces.bold) || def.faces.italic && isWoffUrl(def.faces.italic) || def.faces.boldItalic && isWoffUrl(def.faces.boldItalic)) {
    if (warn) console.warn(`[wordcanvas] custom font "${def.family}": WOFF/WOFF2 is not supported \u2014 use TTF/OTF; skipped`);
    return false;
  }
  return true;
}
var CustomFontRegistry = class {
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
  constructor(faceKeyPrefix = "") {
    this.faceKeyPrefix = faceKeyPrefix;
  }
  /** Merge defs into this registry (idempotent). Invalid defs are skipped (see
   *  isRegistrableFontDef); a family redefined with different faces/sizing warns and
   *  the latest wins. Clears the metrics cache when a def actually changes so stale
   *  line heights can't survive a re-register. */
  register(cfg) {
    if (!cfg?.fonts) return;
    let familiesChanged = false;
    for (const def of cfg.fonts) {
      if (!isRegistrableFontDef(def, true)) continue;
      const key = normalizeFamily(def.family);
      const existing = this.fonts.get(key);
      if (existing && !sameDef(existing, def)) {
        console.warn(`[wordcanvas] custom font "${def.family}" redefined with different faces/sizing; using the latest`);
        this.metricsCache.clear();
      }
      if (!existing) familiesChanged = true;
      this.fonts.set(key, def);
    }
    if (familiesChanged) this.charFontCache = /* @__PURE__ */ new WeakMap();
  }
  fontFor(family) {
    return this.fonts.get(normalizeFamily(family));
  }
  metricsFor(family) {
    return this.fonts.get(normalizeFamily(family))?.sizing;
  }
  all() {
    return [...this.fonts.values()];
  }
  /** fontkit-registry + pdfkit registration key for a custom face — the synthetic
   *  name that plays the role the bundled filename plays for clones. */
  faceKey(family, style) {
    return `__custom__${this.faceKeyPrefix}${normalizeFamily(family)}-${style}.ttf`;
  }
  clear() {
    this.fonts.clear();
    this.metricsCache.clear();
    this.charFontCache = /* @__PURE__ */ new WeakMap();
  }
};
var defaultRegistry = new CustomFontRegistry("");
var active2 = defaultRegistry;
var registrySeq = 0;
function createFontRegistry() {
  return new CustomFontRegistry(`r${++registrySeq}__`);
}
function activeFontRegistry() {
  return active2;
}
function setActiveFontRegistry(reg) {
  active2 = reg;
}
function defaultFontRegistry() {
  return defaultRegistry;
}
function customFontFor(family) {
  return active2.fontFor(family);
}
function customMetrics(family) {
  return active2.metricsFor(family);
}

// src/fonts/clones.ts
var CLONE_FAMILIES = ["Carlito", "Caladea", "Gelasio", "Arimo", "TimesNewRoman", "Cousine"];
var FALLBACK_CLONE = "Arimo";
var CLONE_OF = {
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
};
var MATH_FONT_FAMILY = "StixTwoMath";
var MATH_FONT_FILE = "StixTwoMath-Regular.ttf";
var CJK_FONT_FAMILY = "NotoSansSC";
var CJK_FONT_FILE = "NotoSansSC-Regular.ttf";
var ARABIC_FONT_FAMILY = "NotoSansArabic";
var ARABIC_FONT_FILE = "NotoSansArabic-Regular.ttf";
var HEBREW_FONT_FAMILY = "NotoSansHebrew";
var HEBREW_FONT_FILE = "NotoSansHebrew-Regular.ttf";
var SINGLE_FACE_FILES = {
  [MATH_FONT_FAMILY]: MATH_FONT_FILE,
  [CJK_FONT_FAMILY]: CJK_FONT_FILE,
  [ARABIC_FONT_FAMILY]: ARABIC_FONT_FILE,
  [HEBREW_FONT_FAMILY]: HEBREW_FONT_FILE
};
var CLONE_METRICS = {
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
function cloneFamilyFor(family) {
  const custom = customFontFor(family);
  if (custom) return { clone: custom.family, substituted: false };
  const key = family.trim().toLowerCase().replace(/^["']|["']$/g, "");
  const clone = CLONE_OF[key];
  return clone ? { clone, substituted: false } : { clone: FALLBACK_CLONE, substituted: true };
}
function metricsFor(name) {
  return customMetrics(name) ?? CLONE_METRICS[name] ?? { ascent: 0.9, descent: 0.25 };
}
var firstFamilyToken = (stack) => (stack.split(",")[0] ?? "").trim();
var FONT_STYLES = ["Regular", "Bold", "Italic", "BoldItalic"];
var FONT_FILES = CLONE_FAMILIES.flatMap(
  (fam) => FONT_STYLES.map((style) => `${fam}-${style}.ttf`)
);

// src/paint/paintStyle.ts
var DEFAULT_GRID_COLOR = "#c0c4c9";
var EXTERNAL_LINK_COLOR = "#0b57d0";
var ANCHOR_TEXT_COLOR = "#202124";
var FOOTNOTE_RULE_COLOR = "#80868b";
var TOC_LEADER_COLOR = "#9aa0a6";
var IMAGE_PLACEHOLDER_COLOR = "#f1f3f4";
var SHAPE_DEFAULT_FILL = "#d9e2f0";
var SHAPE_DEFAULT_STROKE_COLOR = "#41719c";
var SHAPE_DEFAULT_STROKE_WIDTH_PT = 1;
function shapeDashArray(dash, widthPx) {
  const w = Math.max(1, widthPx);
  switch (dash) {
    case "dot":
      return [w, 2 * w];
    case "dash":
      return [4 * w, 3 * w];
    case "lgDash":
      return [8 * w, 3 * w];
    case "dashDot":
      return [4 * w, 3 * w, w, 3 * w];
    default:
      return [];
  }
}
function resolveShapePaint(shape) {
  let fill;
  if (shape.fill && "none" in shape.fill) fill = null;
  else if (shape.fill && "color" in shape.fill) fill = shape.fill.color;
  else fill = shape.preset === "line" && !shape.custom ? null : SHAPE_DEFAULT_FILL;
  let stroke;
  if (shape.stroke && "none" in shape.stroke) {
    stroke = null;
  } else if (shape.stroke) {
    const widthPx = Math.max(0.5, ptToPx(shape.stroke.widthPt));
    stroke = { color: shape.stroke.color, widthPx, dash: shapeDashArray(shape.stroke.dash, widthPx) };
  } else {
    stroke = { color: SHAPE_DEFAULT_STROKE_COLOR, widthPx: ptToPx(SHAPE_DEFAULT_STROKE_WIDTH_PT), dash: [] };
  }
  return { fill, stroke };
}
var HYPERLINK_BLUES = /* @__PURE__ */ new Set([
  "#0563c1",
  "#0000ff",
  "#0000ee",
  "#0b57d0",
  "#0066cc",
  "#1155cc"
]);
var normalizeLinkBlue = (color) => HYPERLINK_BLUES.has(color.toLowerCase()) ? ANCHOR_TEXT_COLOR : color;
var SUB_SUPER_SCALE = 0.65;
var SUPER_SHIFT = -0.38;
var SUB_SHIFT = 0.16;
function verticalShift(vertical, fontSizePx) {
  if (vertical === "super") return SUPER_SHIFT * fontSizePx;
  if (vertical === "sub") return SUB_SHIFT * fontSizePx;
  return 0;
}
function runVerticalShift(style) {
  return verticalShift(style.verticalAlign, style.fontSizePx) - (style.positionPx ?? 0);
}
function widthScale(style) {
  const pct = style.widthScalePct;
  return pct !== void 0 && pct > 0 ? pct / 100 : 1;
}
function doubleStrikeOffsets(fontSizePx) {
  const base = strikeOffset(fontSizePx);
  const gap = Math.max(1.5, fontSizePx / 11);
  return [base - gap / 2, base + gap / 2];
}
var SMALL_CAPS_SCALE = 0.78;
var decorationThickness = (fontSizePx) => Math.max(1, fontSizePx / 14);
var UNDERLINE_OFFSET_PX = 1.5;
var strikeOffset = (fontSizePx) => -0.28 * fontSizePx;
function runPaint(style, linkColor = EXTERNAL_LINK_COLOR) {
  const anchor = style.link !== void 0 && style.link.startsWith("#");
  const externalLink = style.link !== void 0 && !anchor;
  let color = style.color;
  if (externalLink) color = linkColor;
  else if (anchor && HYPERLINK_BLUES.has(style.color.toLowerCase())) color = ANCHOR_TEXT_COLOR;
  const underline = externalLink || !!style.underline && !anchor;
  return {
    color,
    underline,
    underlineStyle: externalLink ? "single" : style.underline ? style.underlineStyle ?? "single" : "single",
    underlineColor: !externalLink && style.underline && style.underlineColor ? style.underlineColor : color,
    strike: !!style.strikethrough,
    externalLink
  };
}
var BULLET_DISC = "\u2022";
var BULLET_RING = "\u25E6";
var BULLET_SQUARE = "\u25AA";
var BULLET_CENTER_X_EM = 0.22;
var BULLET_CENTER_Y_EM = 0.31;
var DISC_RADIUS_EM = 0.135;
var RING_RADIUS_EM = 0.13;
var RING_STROKE_EM = 0.05;
var SQUARE_SIZE_EM = 0.22;
function bulletShapeFor(text, fontSizePx, x, baselineY) {
  const cx = x + fontSizePx * BULLET_CENTER_X_EM;
  const cy = baselineY - fontSizePx * BULLET_CENTER_Y_EM;
  switch (text) {
    case BULLET_DISC:
      return { kind: "disc", cx, cy, r: fontSizePx * DISC_RADIUS_EM };
    case BULLET_RING:
      return { kind: "ring", cx, cy, r: fontSizePx * RING_RADIUS_EM, lineWidth: fontSizePx * RING_STROKE_EM };
    case BULLET_SQUARE: {
      const size = fontSizePx * SQUARE_SIZE_EM;
      return { kind: "square", x: cx - size / 2, y: cy - size / 2, size };
    }
    default:
      return void 0;
  }
}
function underlinePlan(style, fontSizePx) {
  const w = decorationThickness(fontSizePx);
  switch (style) {
    case "double":
      return { dash: [], double: true, wave: false, thickness: w };
    case "thick":
      return { dash: [], double: false, wave: false, thickness: Math.max(2, w * 2) };
    case "dotted":
      return { dash: [w, w * 1.5], double: false, wave: false, thickness: w };
    case "dash":
      return { dash: [w * 3, w * 2], double: false, wave: false, thickness: w };
    case "dotDash":
      return { dash: [w * 3, w * 2, w, w * 2], double: false, wave: false, thickness: w };
    case "dotDotDash":
      return { dash: [w * 3, w * 2, w, w * 2, w, w * 2], double: false, wave: false, thickness: w };
    case "wave":
      return { dash: [], double: false, wave: true, thickness: w };
    default:
      return { dash: [], double: false, wave: false, thickness: w };
  }
}
var doubleUnderlineGap = (thickness) => thickness + 1;
function underlineWavePoints(x, yCenter, width, fontSizePx) {
  const amp = Math.max(0.75, fontSizePx / 18);
  const period = Math.max(4, fontSizePx / 3);
  const steps = Math.max(2, Math.ceil(width / period * 4));
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const px = x + width * i / steps;
    pts.push({ x: px, y: yCenter + amp * Math.sin(2 * Math.PI * (px - x) / period) });
  }
  return pts;
}
function leaderDash(kind) {
  return kind === "dot" ? [1, 3] : kind === "dash" ? [4, 3] : [];
}
var leaderWidth = (fontSizePx) => Math.max(1, fontSizePx / 14);
var TOC_LEADER_DASH = [1, 4];
var TOC_LEADER_GAP_PX = 8;
var FOOTNOTE_RULE_WIDTH_FRACTION = 1 / 3;
var COLUMN_SEPARATOR_COLOR = "#c0c4c9";
var PARA_BORDER_PAD_PX = 4;
function paraDecorBox(x, y, d) {
  const p = d.pad ?? 0;
  return { x: x - p, y: y - p, width: d.width + 2 * p, height: d.height + 2 * p };
}
var PAGE_BORDER_DEFAULT_SPACE = 24;
function pageBorderSegments(borders, pageW, pageH, margin) {
  const fromText = borders.offsetFrom === "text";
  const sp = (e) => e?.spacePx ?? PAGE_BORDER_DEFAULT_SPACE;
  const xL = fromText ? margin.left - sp(borders.left) : sp(borders.left);
  const xR = fromText ? pageW - margin.right + sp(borders.right) : pageW - sp(borders.right);
  const yT = fromText ? margin.top - sp(borders.top) : sp(borders.top);
  const yB = fromText ? pageH - margin.bottom + sp(borders.bottom) : pageH - sp(borders.bottom);
  const out = [];
  const push = (e, x1, y1, x2, y2) => {
    if (!e || e.style === "none") return;
    const w = e.style === "thick" ? Math.max(2, e.widthPx) : Math.max(0.5, e.widthPx);
    const color = e.color === "auto" ? "#000000" : e.color;
    const dash = e.style === "dashed" ? [w * 3, w * 2] : e.style === "dotted" ? [w, w * 1.5] : [];
    out.push({ x1, y1, x2, y2, widthPx: w, color, dash });
    if (e.style === "double") {
      const g = w + 1;
      const horizontal = y1 === y2;
      if (horizontal) {
        const dy = y1 < pageH / 2 ? g : -g;
        out.push({ x1, y1: y1 + dy, x2, y2: y2 + dy, widthPx: w, color, dash: [] });
      } else {
        const dx = x1 < pageW / 2 ? g : -g;
        out.push({ x1: x1 + dx, y1, x2: x2 + dx, y2, widthPx: w, color, dash: [] });
      }
    }
  };
  push(borders.top, xL, yT, xR, yT);
  push(borders.bottom, xL, yB, xR, yB);
  push(borders.left, xL, yT, xL, yB);
  push(borders.right, xR, yT, xR, yB);
  return out;
}
var cellBorderWidth = (widthPx) => Math.max(0.5, widthPx);
function cellBorderDash(style, w) {
  return style === "dashed" ? [w * 3, w * 2] : style === "dotted" ? [w, w * 1.5] : [];
}
var doubleBorderGap = (w) => w + 1;

// src/layout/metrics.ts
var injectedCtx = null;
var browserCtx = null;
function setMeasureContext(ctx) {
  injectedCtx = ctx;
}
function measureContext() {
  if (injectedCtx) return injectedCtx;
  if (!browserCtx) {
    browserCtx = document.createElement("canvas").getContext("2d");
  }
  return browserCtx;
}
function charStyleToFont(s) {
  const cache = activeFontRegistry().charFontCache;
  const hit = cache.get(s);
  if (hit !== void 0) return hit;
  const italic = s.italic ? "italic " : "";
  const weight = s.bold ? "700" : "400";
  const size = s.verticalAlign ? Math.round(s.fontSizePx * SUB_SUPER_SCALE) : s.fontSizePx;
  const family = cloneFamilyFor(firstFamilyToken(s.fontFamily)).clone;
  const font = `${italic}${weight} ${size}px ${family}`;
  cache.set(s, font);
  return font;
}
function measureTextWidth(text, font) {
  const ctx = measureContext();
  ctx.font = font;
  return ctx.measureText(text).width;
}
function fontMetrics(font) {
  const metricsCache = activeFontRegistry().metricsCache;
  let m = metricsCache.get(font);
  if (!m) {
    const sizeMatch = /(\d+(?:\.\d+)?)px/.exec(font);
    const size = sizeMatch ? parseFloat(sizeMatch[1]) : 16;
    const family = font.slice(font.indexOf("px ") + 3).trim();
    const r = metricsFor(cloneFamilyFor(family).clone);
    m = { ascent: Math.round(r.ascent * size), descent: Math.round(r.descent * size) };
    metricsCache.set(font, m);
  }
  return m;
}

export {
  __require,
  __esm,
  __commonJS,
  __export,
  __toESM,
  __toCommonJS,
  AUTO_PARA_SPACING_PX,
  isHiddenParagraph,
  textOfRuns,
  DEFAULT_CHAR_STYLE,
  styleType,
  formatListNumber,
  markerText,
  normalizeRuns,
  effectiveFractions,
  effectiveSection,
  resolveSections,
  emptyMathRow,
  HIGHLIGHT_HEX,
  HIGHLIGHT_NAME,
  parseTocInstruction,
  inRange,
  detectTocHeadings,
  markImportedTocEntries,
  tocEntryStyle,
  parseFieldInstruction,
  isCustomFieldInstruction,
  parseFieldSpec,
  createFontRegistry,
  activeFontRegistry,
  setActiveFontRegistry,
  defaultFontRegistry,
  customFontFor,
  MATH_FONT_FAMILY,
  MATH_FONT_FILE,
  CJK_FONT_FAMILY,
  CJK_FONT_FILE,
  ARABIC_FONT_FAMILY,
  ARABIC_FONT_FILE,
  HEBREW_FONT_FAMILY,
  HEBREW_FONT_FILE,
  SINGLE_FACE_FILES,
  cloneFamilyFor,
  firstFamilyToken,
  FONT_FILES,
  DEFAULT_GRID_COLOR,
  FOOTNOTE_RULE_COLOR,
  TOC_LEADER_COLOR,
  IMAGE_PLACEHOLDER_COLOR,
  resolveShapePaint,
  normalizeLinkBlue,
  SUB_SUPER_SCALE,
  runVerticalShift,
  widthScale,
  doubleStrikeOffsets,
  SMALL_CAPS_SCALE,
  decorationThickness,
  UNDERLINE_OFFSET_PX,
  strikeOffset,
  runPaint,
  bulletShapeFor,
  underlinePlan,
  doubleUnderlineGap,
  underlineWavePoints,
  leaderDash,
  leaderWidth,
  TOC_LEADER_DASH,
  TOC_LEADER_GAP_PX,
  FOOTNOTE_RULE_WIDTH_FRACTION,
  COLUMN_SEPARATOR_COLOR,
  PARA_BORDER_PAD_PX,
  paraDecorBox,
  pageBorderSegments,
  cellBorderWidth,
  cellBorderDash,
  doubleBorderGap,
  setMeasureContext,
  charStyleToFont,
  measureTextWidth,
  fontMetrics
};
//# sourceMappingURL=chunk-S4336G2U.js.map
