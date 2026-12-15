import { a as k, D as P } from "./paintStyle-BQ5I26jn.js";
import { d as m, r as v } from "./stylesheet-DbPFofiY.js";
const S = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
function x(s) {
  let t = '"';
  for (const e of s) {
    const i = e.codePointAt(0);
    e === '"' ? t += '\\"' : e === "\\" ? t += "\\\\" : e === `
` ? t += "\\n" : e === "\r" ? t += "\\r" : e === "	" ? t += "\\t" : i < 32 ? t += "\\u" + i.toString(16).padStart(4, "0") : t += e;
  }
  return t + '"';
}
function d(s, t = "") {
  if (s === void 0) return "undefined";
  if (s === null) return "null";
  const e = typeof s;
  if (e === "string") return x(s);
  if (e === "boolean") return String(s);
  if (e === "number") {
    if (!Number.isFinite(s)) throw new Error(`cannot serialize non-finite number: ${String(s)}`);
    return String(s);
  }
  if (Array.isArray(s)) return y(s, t);
  if (e === "object") return $(s, t);
  throw new Error(`cannot serialize value of type ${e}`);
}
function y(s, t) {
  if (s.length === 0) return "[]";
  const e = t + "  ", i = s.map((o) => d(o, e)), n = `[${i.join(", ")}]`;
  return n.length <= 72 && !n.includes(`
`) ? n : `[
${i.map((o) => e + o).join(`,
`)},
${t}]`;
}
function $(s, t) {
  const e = Object.keys(s);
  if (e.length === 0) return "{}";
  const i = t + "  ", n = e.map((r) => `${S.test(r) ? r : x(r)}: ${d(s[r], i)}`), o = `{ ${n.join(", ")} }`;
  return o.length <= 72 && !o.includes(`
`) ? o : `{
${n.map((r) => i + r).join(`,
`)},
${t}}`;
}
function p(s, t) {
  if (s === t) return !0;
  if (typeof s != typeof t) return !1;
  if (s === null || t === null) return s === t;
  if (Array.isArray(s) || Array.isArray(t))
    return !Array.isArray(s) || !Array.isArray(t) || s.length !== t.length ? !1 : s.every((e, i) => p(e, t[i]));
  if (typeof s == "object") {
    const e = s, i = t, n = Object.keys(e).filter((r) => e[r] !== void 0), o = Object.keys(i).filter((r) => i[r] !== void 0);
    return n.length !== o.length ? !1 : n.every((r) => p(e[r], i[r]));
  }
  return !1;
}
function b(s, t) {
  const e = /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(t)]), i = [];
  for (const n of e)
    p(s[n], t[n]) || i.push(n);
  return i;
}
function u(s) {
  return !s || Object.keys(s).every((t) => s[t] === void 0);
}
class w {
  parts = [];
  depth = 0;
  line(t = "") {
    this.parts.push(t ? "  ".repeat(this.depth) + t : "");
  }
  indent() {
    this.depth++;
  }
  dedent() {
    this.depth = Math.max(0, this.depth - 1);
  }
  toString() {
    return this.parts.join(`
`);
  }
}
const A = ["footnoteRef", "endnoteRef", "fieldId", "sdtPath"];
function B(s, t) {
  const e = s.style, i = {}, n = [];
  for (const o of b(e, t)) {
    if (A.includes(o) && e[o] !== void 0) {
      n.push(o);
      continue;
    }
    i[o] = e[o];
  }
  return { patch: i, dropped: n };
}
class D {
  constructor(t) {
    this.doc = t, this.sheet = t.stylesheet ?? m();
    const e = v(this.sheet, this.sheet.defaultStyleId);
    this.charDefault = { ...k, ...e.char }, this.paraDefault = { ...P, ...e.para };
  }
  writer = new w();
  uncovered = [];
  /** The stylesheet the GENERATED code will resolve baselines against — the doc's
   *  own, or the default gallery `DocumentBuilder.create()` installs when the doc
   *  carries none (so our deltas match what the rebuilt document resolves). */
  sheet;
  charDefault;
  paraDefault;
  report(t, e, i, n) {
    const o = { path: t, field: e };
    i !== void 0 && (o.value = I(i)), n !== void 0 && (o.note = n), this.uncovered.push(o);
  }
  /** Resolved char/para baseline for a paragraph — the exact state the builder
   *  reaches after `.paragraph()` + optional `.withStyle(namedStyle)`. */
  baselineFor(t) {
    const e = t ? v(this.sheet, t) : { char: {}, para: {} };
    return {
      char: { ...this.charDefault, ...e.char },
      para: { ...this.paraDefault, ...e.para }
    };
  }
  emit(t) {
    const e = t.functionName ?? "buildDocument", i = t.importFrom ?? "@forevka/wordcanvas/builder", n = this.writer;
    n.line(`import { DocumentBuilder } from ${JSON.stringify(i)};`), n.line(`import type { Document } from ${JSON.stringify(i)};`), n.line(""), n.line(`export function ${e}(): Document {`), n.indent(), this.emitCreate(), this.emitDocLevel();
    for (const o of this.doc.blocks) this.emitBlock("b", o, "blocks");
    this.doc.section.lineNumbering !== void 0 && n.line(`b.pageSetup({ lineNumbering: ${d(this.doc.section.lineNumbering, "  ")} });`), n.line("return b.build();"), n.dedent(), n.line("}");
  }
  /** `const b = DocumentBuilder.create({...})` + page geometry via `.pageSetup`. */
  emitCreate() {
    const t = this.writer, e = {}, i = this.doc.stylesheet;
    i && !p(i, m()) && (e.stylesheet = i), t.line(`const b = DocumentBuilder.create(${u(e) ? "" : d(e, "  ")});`), this.emitPageSetup(this.doc.section);
  }
  emitPageSetup(t) {
    const e = this.writer, i = {
      pageSize: { pageWidthPx: t.pageWidthPx, pageHeightPx: t.pageHeightPx },
      margins: t.marginPx
    };
    t.columns && (i.columns = { count: t.columns.count, gapPx: t.columns.gapPx }, t.columns.sep && this.report("section", "columns.sep", !0, "column separator; no pageSetup option"), t.columns.cols && this.report("section", "columns.cols", t.columns.cols, "explicit per-column widths; no pageSetup option")), t.headerDistancePx !== void 0 && (i.headerDistancePx = t.headerDistancePx), t.footerDistancePx !== void 0 && (i.footerDistancePx = t.footerDistancePx), t.pageNumberStart !== void 0 && (i.pageNumberStart = t.pageNumberStart), t.breakType !== void 0 && (i.breakType = t.breakType), e.line(`b.pageSetup(${d(i, "  ")});`), t.pageColorHex !== void 0 && this.report("section", "pageColorHex", t.pageColorHex, "page background color; no builder method"), t.pageBorders !== void 0 && this.report("section", "pageBorders", t.pageBorders, "page border box; no builder method");
  }
  /** defaultTabStop, list definitions, table styles, header/footer bands, and the
   *  registries the fluent API cannot reconstruct (fields/sdts/notes/bookmarks). */
  emitDocLevel() {
    const t = this.writer, e = this.doc;
    e.defaultTabStopPx !== void 0 && t.line(`b.defaultTabStop(${d(e.defaultTabStopPx)});`);
    for (const [i, n] of Object.entries(e.lists ?? {}))
      t.line(`b.listDefinition(${d(i)}, ${d({ levels: n.levels }, "  ")});`);
    for (const i of Object.values(e.tableStyles ?? {}))
      t.line(`b.tableStyle(${d(i, "  ")});`);
    for (const i of ["header", "footer", "headerFirst", "footerFirst", "headerEven", "footerEven"]) {
      const n = e.section[i];
      if (!n || n.length === 0) continue;
      const o = i.endsWith("First") ? "first" : i.endsWith("Even") ? "even" : "default", r = i.startsWith("header") ? "header" : "footer", c = o === "default" ? "" : `, { variant: ${d(o)} }`;
      t.line(`b.${r}((s) => {`), t.indent();
      for (const a of n) this.emitBlock("s", a, `section.${i}`);
      t.dedent(), t.line(`}${c});`);
    }
    for (const i of Object.keys(e.fields ?? {})) this.report("fields", i, void 0, "inline/region field; reconstruct via .field()/.customField() (not yet automated)");
    for (const i of Object.keys(e.sdts ?? {})) this.report("sdts", i, void 0, "content control; reconstruct via .contentControl()/.contentControlRange() (not yet automated)");
    for (const i of Object.keys(e.footnotes ?? {})) this.report("footnotes", i, void 0, "footnote body; reconstruct via .footnote() (not yet automated)");
    for (const i of Object.keys(e.endnotes ?? {})) this.report("endnotes", i, void 0, "endnote body; reconstruct via .endnote() (not yet automated)");
    for (const i of Object.keys(e.bookmarks ?? {})) this.report("bookmarks", i, void 0, "bookmark range; reconstruct via .bookmark()/.bookmarkRange() (not yet automated)");
    e.tocInstruction !== void 0 && this.report("document", "tocInstruction", e.tocInstruction, "table of contents; reconstruct via .tableOfContents() (not yet automated)"), e.compatSettings !== void 0 && this.report("document", "compatSettings", e.compatSettings, "settings.xml compatibility triples; no builder method"), e.docId !== void 0 && this.report("document", "docId", e.docId, "persistent w15:docId; no builder method");
  }
  // ---- blocks -------------------------------------------------------------
  emitBlock(t, e, i) {
    switch (e.kind) {
      case "paragraph":
        this.emitParagraph(t, e, i);
        break;
      case "table":
        this.emitTable(t, e, i);
        break;
      case "image":
        this.emitImage(t, e, i);
        break;
      case "equation":
        this.emitEquation(t, e, i);
        break;
      case "custom":
        this.report(i, "custom", e.customType, "custom block; no builder method");
        break;
    }
  }
  emitParagraph(t, e, i) {
    const n = this.writer;
    e.paraId !== void 0 && this.report(i, "paraId", e.paraId, "Word w14:paraId identity; no builder method"), e.textId !== void 0 && this.report(i, "textId", e.textId, "Word w14:textId identity; no builder method"), e.fieldId !== void 0 && this.report(i, "fieldId", e.fieldId, "block-level field membership; not yet automated"), e.sdtPath !== void 0 && this.report(i, "sdtPath", e.sdtPath, "block-level content control; not yet automated"), e.style.pageBreakBefore && n.line(`${t}.pageBreak();`), e.style.columnBreakBefore && n.line(`${t}.columnBreak();`);
    const o = this.baselineFor(e.style.namedStyle), r = [];
    r.push("paragraph()"), e.style.namedStyle !== void 0 && r.push(`withStyle(${d(e.style.namedStyle)})`);
    for (let c = 0; c < e.runs.length; c++) {
      const a = e.runs[c], { patch: l, dropped: h } = B(a, o.char);
      for (const f of h) this.report(`${i}.runs[${c}]`, f, a.style[f], "registry-backed inline marker; not yet automated");
      r.push(u(l) ? `text(${d(a.text)})` : `text(${d(a.text)}, ${d(l, "  ")})`);
    }
    this.emitParaStyle(r, e.style, o.para, i), e.style.sectionBreak && this.emitSectionBreak(r, e.style.sectionBreak, i), n.line(`${t}.${r.join(".")};`);
  }
  /** Append paragraph-style method calls to `chain` for every changed field. */
  emitParaStyle(t, e, i, n) {
    const o = e, r = new Set(b(o, i)), c = ["namedStyle", "pageBreakBefore", "columnBreakBefore", "sectionBreak", "tocEntry"];
    for (const f of c) r.delete(f);
    r.has("align") && t.push(`align(${d(e.align)})`), r.delete("align");
    const a = {};
    e.spaceBeforeAuto ? a.beforeAuto = !0 : (r.has("spaceBeforeAuto") && e.spaceBeforeAuto === !1 && (a.beforeAuto = !1), r.has("spaceBeforePx") && (a.before = e.spaceBeforePx)), e.spaceAfterAuto ? a.afterAuto = !0 : (r.has("spaceAfterAuto") && e.spaceAfterAuto === !1 && (a.afterAuto = !1), r.has("spaceAfterPx") && (a.after = e.spaceAfterPx)), e.lineRule !== void 0 && (r.has("lineRule") || r.has("lineHeightPx")) ? (a.lineRule = e.lineRule, a.lineHeightPx = e.lineHeightPx) : r.has("lineHeight") && (a.lineHeight = e.lineHeight);
    for (const f of ["spaceBeforePx", "spaceAfterPx", "spaceBeforeAuto", "spaceAfterAuto", "lineHeight", "lineRule", "lineHeightPx"]) r.delete(f);
    u(a) || t.push(`spacing(${d(a, "  ")})`);
    const l = {};
    r.has("indentLeftPx") && (l.left = e.indentLeftPx), r.has("indentRightPx") && (l.right = e.indentRightPx), r.has("indentFirstLinePx") && (l.firstLine = e.indentFirstLinePx);
    for (const f of ["indentLeftPx", "indentRightPx", "indentFirstLinePx"]) r.delete(f);
    u(l) || t.push(`indent(${d(l, "  ")})`);
    const h = {
      keepWithNext: "keepWithNext",
      keepLinesTogether: "keepTogether",
      contextualSpacing: "contextualSpacing",
      widowControl: "widowControl",
      suppressLineNumbers: "suppressLineNumbers",
      mirrorIndents: "mirrorIndents",
      adjustRightInd: "adjustRightInd",
      snapToGrid: "snapToGrid",
      suppressAutoHyphens: "suppressAutoHyphens",
      kinsoku: "kinsoku",
      overflowPunct: "overflowPunct",
      wordWrap: "wordWrap",
      topLinePunct: "topLinePunct",
      autoSpaceDE: "autoSpaceDE",
      autoSpaceDN: "autoSpaceDN"
    };
    for (const [f, g] of Object.entries(h))
      r.has(f) && (t.push(`${g}(${d(o[f])})`), r.delete(f));
    r.has("direction") && (t.push(`direction(${d(e.direction)})`), r.delete("direction")), r.has("outlineLevel") && (t.push(`outlineLevel(${d(e.outlineLevel)})`), r.delete("outlineLevel")), r.has("textAlignment") && (t.push(`textAlignment(${d(e.textAlignment)})`), r.delete("textAlignment")), r.has("tabStops") && (t.push(`tabStops(${d(e.tabStops, "  ")})`), r.delete("tabStops")), r.has("shadingCleared") && e.shadingCleared ? (t.push("clearShading()"), r.delete("shadingCleared"), r.delete("shading")) : r.has("shading") && (t.push(`shading(${d(e.shading)})`), r.delete("shading"), r.delete("shadingCleared")), r.has("bordersCleared") && e.bordersCleared ? (t.push("clearBorders()"), r.delete("bordersCleared"), r.delete("borders")) : r.has("borders") && (t.push(`borders(${d(e.borders, "  ")})`), r.delete("borders"), r.delete("bordersCleared")), r.has("listCleared") && e.listCleared ? (t.push("clearList()"), r.delete("listCleared"), r.delete("list")) : r.has("list") && e.list && (t.push(`listItem(${d(e.list.listId)}${e.list.level ? `, ${d(e.list.level)}` : ""})`), r.delete("list"), r.delete("listCleared"));
    for (const f of r) this.report(n, f, o[f], "paragraph field with no fluent method");
  }
  emitSectionBreak(t, e, i) {
    const n = {}, o = e.props;
    e.type !== "nextPage" && (n.breakType = e.type), o.pageWidthPx !== void 0 && o.pageHeightPx !== void 0 && (n.pageSize = { pageWidthPx: o.pageWidthPx, pageHeightPx: o.pageHeightPx }), o.marginPx !== void 0 && (n.margins = o.marginPx), o.columns !== void 0 && (n.columns = o.columns === null ? null : { count: o.columns.count, gapPx: o.columns.gapPx }), o.pageNumberStart !== void 0 && (n.pageNumberStart = o.pageNumberStart), o.lineNumbering !== void 0 && (n.lineNumbering = o.lineNumbering);
    for (const r of ["header", "footer", "headerFirst", "footerFirst", "headerEven", "footerEven"])
      o[r] !== void 0 && this.report(i, `sectionBreak.${r}`, void 0, "per-section band story on a section break; not yet automated");
    o.pageColorHex !== void 0 && this.report(i, "sectionBreak.pageColorHex", o.pageColorHex, "no sectionBreak option"), o.pageBorders !== void 0 && this.report(i, "sectionBreak.pageBorders", o.pageBorders, "no sectionBreak option"), o.headerDistancePx !== void 0 && this.report(i, "sectionBreak.headerDistancePx", o.headerDistancePx, "no sectionBreak option"), o.footerDistancePx !== void 0 && this.report(i, "sectionBreak.footerDistancePx", o.footerDistancePx, "no sectionBreak option"), t.push(`sectionBreak(${u(n) ? "" : d(n, "  ")})`);
  }
  emitImage(t, e, i) {
    const n = this.writer, o = { widthPx: e.widthPx, heightPx: e.heightPx };
    e.align !== "left" && (o.align = e.align), e.wrap !== void 0 && (o.wrap = e.wrap), e.crop !== void 0 && (o.crop = e.crop), e.externalSrc !== void 0 && (o.linked = !0), e.anchor !== void 0 && this.report(i, "anchor", e.anchor, "absolutely-positioned image; no builder .image() option");
    const r = e.externalSrc ?? e.src;
    n.line(`${t}.image(${d(r)}, ${d(o, "  ")});`);
  }
  emitEquation(t, e, i) {
    const n = this.writer;
    this.report(i, "equation", void 0, "block equation; reconstruct via .equationMathml() (AST serializer not yet wired)"), n.line(`// TODO: block equation at ${i} — reconstruct via ${t}.equationMathml(...)`);
  }
  emitTable(t, e, i) {
    const n = this.writer;
    e.fieldId !== void 0 && this.report(i, "fieldId", e.fieldId, "table field membership; not yet automated"), e.sdtPath !== void 0 && this.report(i, "sdtPath", e.sdtPath, "table content control; not yet automated");
    const o = {};
    e.colFractions !== void 0 && (o.colFractions = e.colFractions), e.widthMode !== void 0 && e.widthMode !== "fixed" && (o.widthMode = e.widthMode), e.defaultBorders !== void 0 && (o.borders = e.defaultBorders), e.defaultShading !== void 0 && (o.shading = e.defaultShading), e.defaultCellMargin !== void 0 && (o.cellMargin = e.defaultCellMargin), e.indentPx !== void 0 && e.indentPx !== 0 && (o.indent = e.indentPx), e.bidiVisual && (o.bidiVisual = !0), e.overlap !== void 0 && (o.overlap = e.overlap), e.caption !== void 0 && (o.caption = e.caption), e.description !== void 0 && (o.description = e.description), e.styleId !== void 0 && (o.styleId = e.styleId, e.condOverrides !== void 0 && (o.condOverrides = e.condOverrides)), e.preferredWidth !== void 0 && this.report(i, "preferredWidth", e.preferredWidth, "table preferred width; no .table() option"), e.align !== void 0 && this.report(i, "align", e.align, "table alignment; no .table() option");
    const r = u(o) ? "" : `, ${d(o, "    ")}`;
    n.line(`${t}.table((t) => {`), n.indent(), e.rows.forEach((c, a) => {
      const l = {};
      c.props?.height && (l.height = c.props.height.value, l.heightRule = c.props.height.rule), c.props?.cantSplit && (l.cantSplit = !0), c.props?.repeatHeader && (l.header = !0);
      const h = u(l) ? "" : `, ${d(l, "    ")}`;
      n.line("t.row((r) => {"), n.indent(), c.cells.forEach((f, g) => this.emitCell("r", f, `${i}.rows[${a}].cells[${g}]`)), n.dedent(), n.line(`}${h});`);
    }), n.dedent(), n.line(`}${r});`);
  }
  emitCell(t, e, i) {
    const n = this.writer, o = {};
    e.colSpan !== void 0 && e.colSpan > 1 && (o.colSpan = e.colSpan), e.rowSpan !== void 0 && e.rowSpan > 1 && (o.rowSpan = e.rowSpan), e.shading !== void 0 ? o.shading = e.shading : e.shadingCleared && (o.shadingCleared = !0), e.borders !== void 0 && (o.borders = e.borders), e.margin !== void 0 && (o.margin = e.margin), e.preferredWidth !== void 0 && (o.preferredWidth = e.preferredWidth), e.vAlign !== void 0 && e.vAlign !== "top" && (o.vAlign = e.vAlign), e.textDirection !== void 0 && e.textDirection !== "lrTb" && (o.textDirection = e.textDirection), e.noWrap && (o.noWrap = !0), e.fitText && (o.fitText = !0), e.hideMark && (o.hideMark = !0);
    const r = u(o) ? "" : `, ${d(o, "      ")}`;
    n.line("r.cell((c) => {"), n.indent();
    for (const c of e.blocks) this.emitBlock("c", c, `${i}.blocks`);
    n.dedent(), n.line(`}${r});`);
  }
}
function I(s) {
  const t = (() => {
    try {
      return JSON.stringify(s);
    } catch {
      return "";
    }
  })();
  return t && t.length <= 120 ? s : `${(t || String(s)).slice(0, 100)}…`;
}
function j(s, t = {}) {
  const e = new D(s);
  return e.emit(t), { code: e.writer.toString() + `
`, uncovered: e.uncovered };
}
export {
  j as e
};
