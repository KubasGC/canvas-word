import { createRequire as __createRequire } from "node:module";
import { fileURLToPath as __fileURLToPath } from "node:url";
import { dirname as __pathDirname } from "node:path";
const require = __createRequire(import.meta.url);
const __filename = __fileURLToPath(import.meta.url);
const __dirname = __pathDirname(__filename);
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
import "./chunk-S4336G2U.js";

// src/recalc/patchTocDocx.ts
function pageByBookmark(doc, tree) {
  const pageOfBlock = pageOfBlockMap(tree);
  const out = {};
  for (const [name, range] of Object.entries(doc.bookmarks ?? {})) {
    const page = pageOfBlock.get(range.start.blockId);
    if (page !== void 0) out[name] = String(page);
  }
  return out;
}
var PAGEREF_RE = /\bPAGEREF\s+("[^"]+"|\S+)/;
var TOKEN_RE = /<w:fldChar\b[^>]*?w:fldCharType="(begin|separate|end)"[^>]*?\/?>|<w:instrText\b[^>]*?>([\s\S]*?)<\/w:instrText>|(<w:t\b[^>]*?>)([\s\S]*?)(<\/w:t>)/g;
function patchXml(xml, pages) {
  const stack = [];
  let out = "";
  let cursor = 0;
  let changed = 0;
  let skipped = 0;
  TOKEN_RE.lastIndex = 0;
  let m;
  while ((m = TOKEN_RE.exec(xml)) !== null) {
    const top = stack[stack.length - 1];
    let replacement = null;
    if (m[1] !== void 0) {
      if (m[1] === "begin") stack.push({ instr: "", sawSeparate: false, done: false, replaced: false });
      else if (m[1] === "separate") {
        if (top) top.sawSeparate = true;
      } else stack.pop();
    } else if (m[2] !== void 0) {
      if (top) {
        top.instr += m[2];
        const pm = top.instr.match(PAGEREF_RE);
        if (pm) top.anchor = pm[1].replace(/^"|"$/g, "");
      }
    } else {
      if (top?.anchor && top.sawSeparate) {
        if (!top.done) {
          top.done = true;
          const num = pages[top.anchor];
          if (num !== void 0 && /^\d+$/.test(m[4])) {
            if (m[4] !== num) {
              replacement = m[3] + num + m[5];
              changed++;
              top.replaced = true;
            }
          } else if (num !== void 0 && !/^\d+$/.test(m[4].trim()) && m[4].trim().length > 0) {
            skipped++;
          }
        } else if (top.replaced && m[4] !== "") {
          replacement = m[3] + m[5];
        }
      }
    }
    if (replacement !== null) {
      out += xml.slice(cursor, m.index) + replacement;
      cursor = m.index + m[0].length;
    }
  }
  out += xml.slice(cursor);
  return { xml: out, changed, skipped };
}
function patchTocPageNumbers(docxBytes, pages) {
  const parts = unzipSync(docxBytes);
  const ctXml = parts["[Content_Types].xml"];
  const mainPart = (ctXml ? findMainDocumentPart(strFromU8(ctXml)) : void 0) ?? "word/document.xml";
  const docPart = parts[mainPart];
  if (!docPart) return { bytes: docxBytes, changed: 0, skipped: 0 };
  const { xml, changed, skipped } = patchXml(strFromU8(docPart), pages);
  if (changed === 0) return { bytes: docxBytes, changed: 0, skipped };
  parts[mainPart] = strToU8(xml);
  return { bytes: zipSync(parts), changed, skipped };
}
function patchTocFromLayout(docxBytes, doc) {
  const tree = createLayoutEngine().layout(doc);
  return patchTocPageNumbers(docxBytes, pageByBookmark(doc, tree));
}
export {
  pageByBookmark,
  patchTocFromLayout,
  patchTocPageNumbers
};
//# sourceMappingURL=recalc-docx.js.map
