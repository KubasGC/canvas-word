import { createRequire as __createRequire } from "node:module";
import { fileURLToPath as __fileURLToPath } from "node:url";
import { dirname as __pathDirname } from "node:path";
const require = __createRequire(import.meta.url);
const __filename = __fileURLToPath(import.meta.url);
const __dirname = __pathDirname(__filename);
import {
  runImport
} from "./chunk-DMJR2VWO.js";
import {
  PPR_ORDER,
  el,
  escapeText,
  orderChildren,
  paraCoreXml,
  runPropsXml,
  textEl
} from "./chunk-BYO7FVMC.js";
import {
  findMainDocumentPart
} from "./chunk-BVW66O2C.js";
import {
  pageOfBlockMap
} from "./chunk-TBSXA2I4.js";
import {
  strFromU8,
  strToU8,
  unzipSync,
  zipSync
} from "./chunk-5PUCGN47.js";
import {
  createLayoutEngine
} from "./chunk-VI7S4V7R.js";
import "./chunk-V5UAOCT5.js";
import {
  detectTocHeadings,
  inRange,
  parseTocInstruction,
  textOfRuns,
  tocEntryStyle
} from "./chunk-S4336G2U.js";

// src/recalc/generateTocDocx.ts
var fld = (t) => el("w:r", void 0, el("w:fldChar", { "w:fldCharType": t }));
var instrRun = (i) => el("w:r", void 0, el("w:instrText", { "xml:space": "preserve" }, escapeText(i)));
function pagerefXml(anchor, num, rPr) {
  return fld("begin") + instrRun(` PAGEREF ${anchor} \\h `) + fld("separate") + el("w:r", void 0, rPr + (num ? textEl(num) : "")) + fld("end");
}
function entryXml(e, opts, contentWidthPx, ctx) {
  const { char, para } = tocEntryStyle(opts, e.level, contentWidthPx);
  const rPr = runPropsXml(char);
  let body = el("w:pPr", void 0, orderChildren(paraCoreXml(para), PPR_ORDER).join(""));
  if (ctx.first) body += fld("begin") + instrRun(ctx.instr) + fld("separate");
  const sep = ctx.separator && ctx.separator !== "	" ? el("w:r", void 0, rPr + textEl(ctx.separator)) : el("w:r", void 0, rPr + el("w:tab"));
  const num = e.numText ? e.anchor ? pagerefXml(e.anchor, e.numText, rPr) : el("w:r", void 0, rPr + textEl(e.numText)) : "";
  let entry = el("w:r", void 0, rPr + textEl(e.label)) + (num ? sep + num : "");
  if (ctx.hyperlink && e.anchor) entry = el("w:hyperlink", { "w:anchor": e.anchor, "w:history": "1" }, entry);
  body += entry;
  if (ctx.last) body += fld("end");
  return el("w:p", void 0, body);
}
var FIELD_TOKEN = /<w:fldChar\b[^>]*?w:fldCharType="(begin|separate|end)"[^>]*?\/?>|<w:instrText\b[^>]*?>([\s\S]*?)<\/w:instrText>/g;
var P_OPEN = /<w:p(?:\s[^>]*)?>/g;
function findTocRegion(xml) {
  const stack = [];
  let beginIdx = -1, endIdx = -1, instr = "";
  FIELD_TOKEN.lastIndex = 0;
  let m;
  while ((m = FIELD_TOKEN.exec(xml)) !== null) {
    if (m[1] === "begin") stack.push({ instr: "", beginIdx: m.index });
    else if (m[1] === "end") {
      const f = stack.pop();
      if (f && beginIdx < 0 && /\bTOC\b/.test(f.instr)) {
        beginIdx = f.beginIdx;
        endIdx = m.index + m[0].length;
        instr = f.instr;
      }
    } else if (m[2] !== void 0) {
      const top = stack[stack.length - 1];
      if (top) top.instr += m[2];
    }
  }
  if (beginIdx < 0) return null;
  let pStart = -1;
  P_OPEN.lastIndex = 0;
  let pm;
  while ((pm = P_OPEN.exec(xml)) !== null) {
    if (pm.index < beginIdx) pStart = pm.index;
    else break;
  }
  if (pStart < 0) return null;
  const close = xml.indexOf("</w:p>", endIdx);
  if (close < 0) return null;
  return { pStart, pEnd: close + "</w:p>".length, instr };
}
var applyEdits = (xml, edits) => {
  const sorted = [...edits].sort((a, b) => b.start - a.start);
  let out = xml;
  for (const e of sorted) out = out.slice(0, e.start) + e.text + out.slice(e.end);
  return out;
};
function bookmarkInjections(xml, headingStyleIds, wants) {
  if (wants.size === 0) return [];
  const edits = [];
  const pRe = /<w:p(?:\s[^>]*)?>([\s\S]*?)<\/w:p>/g;
  let order = -1;
  let m;
  while ((m = pRe.exec(xml)) !== null) {
    const inner = m[1];
    const styleId = inner.match(/<w:pStyle\b[^>]*\bw:val="([^"]+)"/)?.[1];
    if (!styleId || !headingStyleIds.has(styleId)) continue;
    order++;
    const want = wants.get(order);
    if (!want) continue;
    const pprEnd = inner.indexOf("</w:pPr>");
    const innerStart = m.index + m[0].indexOf(inner);
    const startMark = el("w:bookmarkStart", { "w:id": want.id, "w:name": want.name });
    const endMark = el("w:bookmarkEnd", { "w:id": want.id });
    if (pprEnd >= 0) {
      const at = innerStart + pprEnd + "</w:pPr>".length;
      edits.push({ start: at, end: at, text: startMark });
    } else {
      edits.push({ start: innerStart, end: innerStart, text: startMark });
    }
    const endAt = innerStart + inner.length;
    edits.push({ start: endAt, end: endAt, text: endMark });
  }
  return edits;
}
function generateTocInDocx(docxBytes, opts = {}) {
  const parts = unzipSync(docxBytes);
  const ctXml = parts["[Content_Types].xml"];
  const mainPart = (ctXml ? findMainDocumentPart(strFromU8(ctXml)) : void 0) ?? "word/document.xml";
  const docPart = parts[mainPart];
  if (!docPart) return { bytes: docxBytes, generated: 0, headings: 0, bookmarksSynthesized: 0 };
  const xml0 = strFromU8(docPart);
  const region = findTocRegion(xml0);
  if (!region) return { bytes: docxBytes, generated: 0, headings: 0, bookmarksSynthesized: 0 };
  const switches = parseTocInstruction(region.instr);
  const doc = runImport(docxBytes).doc;
  const maxLevel = switches.outlineRange?.to ?? opts.maxLevel ?? 3;
  const headings = detectTocHeadings(doc, switches, maxLevel);
  const contentWidthPx = doc.section.pageWidthPx - doc.section.marginPx.left - doc.section.marginPx.right;
  const hyperlink = opts.hyperlink ?? switches.hyperlinks;
  const showNumbers = opts.includePageNumbers ?? true;
  const nameByBlock = /* @__PURE__ */ new Map();
  for (const [name, range] of Object.entries(doc.bookmarks ?? {})) {
    const cur = nameByBlock.get(range.start.blockId);
    if (!cur || !cur.startsWith("_Toc") && name.startsWith("_Toc")) nameByBlock.set(range.start.blockId, name);
  }
  const headingStyleIds = /* @__PURE__ */ new Set();
  for (const h of headings) if (h.block.style.namedStyle) headingStyleIds.add(h.block.style.namedStyle);
  const synth = /* @__PURE__ */ new Map();
  let bmId = 9e5;
  let synthN = 0;
  const plans = headings.map((h, i) => {
    const label = textOfRuns(h.block.runs).replace(/\v/g, " ").trim();
    const wantNumber = showNumbers && !inRange(switches.hidePageNumberRange, h.level);
    let anchor;
    if (wantNumber || hyperlink) {
      anchor = nameByBlock.get(h.block.id);
      if (!anchor) {
        anchor = `_CwToc${synthN++}`;
        synth.set(i, { name: anchor, id: bmId++ });
      }
    }
    return { label, level: h.level, anchor, numText: wantNumber ? "1" : "" };
  }).filter((p) => p.label.length > 0);
  if (plans.length === 0) return { bytes: docxBytes, generated: 0, headings: headings.length, bookmarksSynthesized: 0 };
  const bmEdits = bookmarkInjections(xml0, headingStyleIds, synth);
  const renderField = (entries) => entries.map((e, i) => entryXml(e, opts, contentWidthPx, {
    instr: region.instr,
    first: i === 0,
    last: i === entries.length - 1,
    hyperlink,
    ...switches.separator !== void 0 ? { separator: switches.separator } : {}
  })).join("");
  const splice = (entries) => applyEdits(xml0, [{ start: region.pStart, end: region.pEnd, text: renderField(entries) }, ...bmEdits]);
  const xml1 = splice(plans);
  const parts1 = { ...parts, [mainPart]: strToU8(xml1) };
  const bytes1 = zipSync(parts1);
  const doc2 = runImport(bytes1).doc;
  const pageOfBlock = pageOfBlockMap(createLayoutEngine().layout(doc2));
  const blockByBookmark = /* @__PURE__ */ new Map();
  for (const [name, range] of Object.entries(doc2.bookmarks ?? {})) blockByBookmark.set(name, range.start.blockId);
  for (const p of plans) {
    if (!p.numText || !p.anchor) continue;
    const blk = blockByBookmark.get(p.anchor);
    const page = blk !== void 0 ? pageOfBlock.get(blk) : void 0;
    p.numText = page !== void 0 ? String(page) : "";
  }
  parts[mainPart] = strToU8(splice(plans));
  return {
    bytes: zipSync(parts),
    generated: plans.length,
    headings: headings.length,
    bookmarksSynthesized: synth.size
  };
}
export {
  generateTocInDocx
};
//# sourceMappingURL=generate-toc.js.map
