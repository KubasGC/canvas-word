import { t as T, A as C, B as I, b as E, g as H } from "./paintStyle-BQ5I26jn.js";
import { s as M, r as W, d as q } from "./stylesheet-DbPFofiY.js";
import { d as b, D as j, a as $, b as K, n as U, m as G } from "./lists-BVCy5dMa.js";
import { p as z, D as _, b as V, B } from "./parse-DrrxH6Hx.js";
import { l as X } from "./latex-VLiTKTgE.js";
import { b as R, e as Z, r as J } from "./pipeline-BvUXvhV0.js";
function D(a, t) {
  return { root: X(a), display: t };
}
function L(a, t) {
  return { ...z(a), display: t };
}
function Q(a) {
  let t = "";
  for (let i = 0; i < a.length; i += 32768)
    t += String.fromCharCode(...a.subarray(i, i + 32768));
  return btoa(t);
}
function F(a, t) {
  const e = a instanceof ArrayBuffer ? new Uint8Array(a) : a;
  return `data:${t};base64,${Q(e)}`;
}
function Y(a, t) {
  const e = Object.keys(a);
  if (e.length !== Object.keys(t).length) return !1;
  const i = a, r = t;
  for (const s of e)
    if (!Object.is(i[s], r[s])) return !1;
  return !0;
}
class tt {
  constructor(t, e, i) {
    this.parent = t, this.ctx = e, this.para = i;
  }
  /** Char formatting accrued in this scope — future text() runs inherit it. */
  charPatch = {};
  // ---- paragraph scope -----------------------------------------------------
  /** Apply a named style from the stylesheet: sets the reference and patches
   *  exactly the fields the style defines (direct formatting applied AFTER this
   *  call wins — call order is precedence, like applying a style in the editor). */
  withStyle(t) {
    const e = this.ctx.lookupStyle(t);
    if (!e) return this;
    this.para.style.namedStyle = t, Object.assign(this.para.style, e.para), e.para.shading !== void 0 ? delete this.para.style.shadingCleared : e.para.shadingCleared && delete this.para.style.shading, e.para.borders !== void 0 ? delete this.para.style.bordersCleared : e.para.bordersCleared && delete this.para.style.borders;
    const i = Object.keys(e.char);
    for (const r of this.para.runs)
      Object.assign(r.style, e.char), this.markRunCharKeys(r, i);
    return Object.assign(this.charPatch, e.char), this;
  }
  /** Append a run, swapping out the empty placeholder a textless paragraph holds.
   *  Shared by text() and every inline-content emitter (field/sdt/footnote/…).
   *  Coalesces into the previous run when the two styles are structurally
   *  identical (see identicalStyles — field/SDT/footnote/equation boundaries can
   *  never merge, since those fields differ): the model's invariant is that
   *  adjacent equal-styled runs are merged on every edit, and builder output
   *  should be canonical from the start instead of shipping fragmented runs
   *  from consecutive same-style text(). */
  pushRun(t) {
    const e = this.para.runs;
    if (e.length === 1 && e[0].text === "")
      return e[0] = t, this;
    const i = e[e.length - 1];
    if (i && i.text.length > 0 && t.text.length > 0 && Y(i.style, t.style)) {
      i.text += t.text;
      const r = this.ctx.explicitCharKeys.get(t);
      return r && r.size > 0 && this.markRunCharKeys(i, r), this;
    }
    return e.push(t), this;
  }
  /** Append a run. Inherits the scope's accrued char formatting; `style` wins. */
  text(t, e) {
    return this.pushRun(this.ctx.run(t, { ...this.charPatch, ...e }));
  }
  applyChar(t) {
    const e = Object.keys(t);
    if (e.length === 0) return this;
    Object.assign(this.charPatch, t);
    for (const i of this.para.runs)
      Object.assign(i.style, t), this.markRunCharKeys(i, e);
    return this;
  }
  /** Merge `keys` into a run's explicit-char provenance (issue #45 — mirrors the
   *  data-driven cell path, where author-set CharStyle keys are tracked so an
   *  explicit value equal to the resolved default survives a conflicting band).
   *  Mutates the run's existing Set in place — each run owns its Set (minted in
   *  ctx.run / here), so chained formatting doesn't reallocate one per call. */
  markRunCharKeys(t, e) {
    const i = this.ctx.explicitCharKeys.get(t);
    if (i) {
      for (const r of e) i.add(r);
      return;
    }
    this.ctx.explicitCharKeys.set(t, new Set(e));
  }
  bold(t = !0) {
    return this.applyChar({ bold: t });
  }
  italic(t = !0) {
    return this.applyChar({ italic: t });
  }
  /** Underline the paragraph's runs. `opts.style` selects the line style
   *  (double/dotted/dash/dotDash/dotDotDash/wave/thick; default a plain single
   *  line); `opts.color` paints a colored rule (CSS hex), else it follows the text. */
  underline(t = !0, e) {
    const i = { underline: t };
    return t && e?.style && (i.underlineStyle = e.style), t && e?.color && (i.underlineColor = e.color), this.applyChar(i);
  }
  strikethrough(t = !0) {
    return this.applyChar({ strikethrough: t });
  }
  /** Minor run typography & effects (OOXML w:rPr extras): double strikethrough
   *  (w:dstrike), baseline raise/lower in px (w:position; +up/−down), character
   *  width scaling as a percentage (w:w; 100 = normal), a kerning threshold in px
   *  (w:kern), emphasis marks (w:em), the outline/shadow/emboss/imprint text
   *  effects, document-grid snapping (w:snapToGrid), a run border (w:bdr), and a
   *  fitText target width in px (w:fitText). Additive — only the provided fields
   *  are applied. */
  effects(t) {
    const e = {};
    return t.doubleStrikethrough !== void 0 && (e.doubleStrikethrough = t.doubleStrikethrough), t.positionPx !== void 0 && (e.positionPx = t.positionPx), t.widthScalePct !== void 0 && (t.widthScalePct <= 0 || t.widthScalePct > 600 ? this.ctx.warn("effects-width-scale-invalid", ".effects({ widthScalePct }) must be in 1..600; ignored.") : e.widthScalePct = t.widthScalePct), t.kerningMinPx !== void 0 && (e.kerningMinPx = t.kerningMinPx), t.emphasisMark !== void 0 && (e.emphasisMark = t.emphasisMark), t.outline !== void 0 && (e.outline = t.outline), t.shadow !== void 0 && (e.shadow = t.shadow), t.emboss !== void 0 && (e.emboss = t.emboss), t.imprint !== void 0 && (e.imprint = t.imprint), t.snapToGrid !== void 0 && (e.snapToGrid = t.snapToGrid), t.border !== void 0 && (e.runBorder = t.border), t.fitTextPx !== void 0 && (t.fitTextPx <= 0 ? this.ctx.warn("effects-fit-text-invalid", ".effects({ fitTextPx }) must be greater than 0; ignored.") : e.fitTextPx = t.fitTextPx), this.applyChar(e);
  }
  color(t) {
    return this.applyChar({ color: t });
  }
  highlight(t) {
    return this.applyChar({ highlightColor: t, highlightCleared: void 0 });
  }
  /** Explicitly clear the run highlight (OOXML `<w:highlight w:val="none"/>`) —
   *  overrides a highlight the run's character style carries, so the clear survives
   *  export/re-import instead of the style's highlight silently returning (issue #155). */
  clearHighlight() {
    return this.applyChar({ highlightColor: void 0, highlightCleared: !0 });
  }
  fontSize(t) {
    return this.applyChar({ fontSizePx: t });
  }
  font(t) {
    return this.applyChar({ fontFamily: t });
  }
  /** Set the complex-script (bidi) font — OOXML w:rFonts/@w:cs. Preserved through
   *  the .docx round-trip; layout/paint still use the main font(). */
  fontComplexScript(t) {
    return this.applyChar({ fontFamilyComplexScript: t });
  }
  /** Set the East-Asian (CJK) font — OOXML w:rFonts/@w:eastAsia. Preserved through
   *  the .docx round-trip; layout/paint still use the main font(). */
  fontEastAsia(t) {
    return this.applyChar({ fontFamilyEastAsia: t });
  }
  /** Set the run's proofing language (OOXML w:lang — @w:val/@w:eastAsia/@w:bidi),
   *  each a BCP-47 tag (e.g. "en-US"). Round-trip only; no layout/paint effect.
   *  Replaces any existing lang on the run; omitted fields are cleared. */
  lang(t) {
    const e = {};
    return t.val !== void 0 && (e.val = t.val), t.eastAsia !== void 0 && (e.eastAsia = t.eastAsia), t.bidi !== void 0 && (e.bidi = t.bidi), this.applyChar({ lang: e });
  }
  /** Make the paragraph's text a hyperlink (painted blue+underlined, Ctrl+click). */
  link(t) {
    return this.applyChar({ link: t });
  }
  /** Remove a char property from the scope default AND every existing run (the
   *  exactOptional-safe way to toggle an optional CharStyle field off). */
  clearChar(t) {
    delete this.charPatch[t];
    for (const e of this.para.runs)
      delete e.style[t], this.ctx.explicitCharKeys.get(e)?.delete(t);
    return this;
  }
  superscript(t = !0) {
    return t ? this.applyChar({ verticalAlign: "super" }) : this.clearChar("verticalAlign");
  }
  subscript(t = !0) {
    return t ? this.applyChar({ verticalAlign: "sub" }) : this.clearChar("verticalAlign");
  }
  letterSpacing(t) {
    return this.applyChar({ letterSpacingPx: t });
  }
  /** Hidden text — kept in the model + .docx, never laid out/painted. */
  hidden(t = !0) {
    return t ? this.applyChar({ hidden: !0 }) : this.clearChar("hidden");
  }
  /** All-caps display (OOXML w:caps): every letter renders UPPERCASED while the
   *  model text stays as authored (offset-transparent). Common on headings. An
   *  explicit `caps(false)` writes the OFF override (w:caps="0"), so it can clear
   *  casing inherited from a character style — mirroring bold(false). */
  caps(t = !0) {
    return this.applyChar({ caps: t });
  }
  /** Small-capitals display (OOXML w:smallCaps): letters render uppercased, with the
   *  originally-lowercase ones drawn smaller. Takes precedence over caps(). An
   *  explicit `smallCaps(false)` writes the OFF override (w:smallCaps="0"). */
  smallCaps(t = !0) {
    return this.applyChar({ smallCaps: t });
  }
  /** Force this run's text to a right-to-left embedding (OOXML w:rtl), regardless
   *  of its characters. For the paragraph's base direction use .direction("rtl"). */
  rtl(t = !0) {
    return t ? this.applyChar({ rtl: !0 }) : this.clearChar("rtl");
  }
  /** Append a symbol-font glyph (OOXML w:sym). `font` is the symbol font (e.g.
   *  "Wingdings"); `charHex` is the hex code point Word stores (e.g. "F0E0", usually
   *  a Private-Use value). The run renders the decoded glyph in `font` and re-emits
   *  w:sym on export. */
  symbol(t, e) {
    const i = parseInt(e, 16), r = Number.isFinite(i) && i > 0 && i <= 1114111 ? String.fromCodePoint(i) : "�";
    return this.pushRun(this.ctx.run(r, { ...this.charPatch, fontFamily: `${t}, sans-serif`, symbol: { font: t, char: e.toUpperCase() } }));
  }
  /** Apply a registered character style (a type:"character" NamedStyle): bakes its
   *  formatting onto the runs AND sets the w:rStyle reference (kept for round-trip).
   *  Ids that are unknown OR refer to a paragraph style are ignored with a warning
   *  (w:rStyle must reference a character style), like .withStyle() for unknowns. */
  charStyle(t) {
    const e = this.ctx.doc.stylesheet, i = e ? M(e, t) : void 0;
    return !e || !i || i.type !== "character" ? (this.ctx.warn(
      `char-style-invalid:${t}`,
      `.charStyle("${t}") — no such character style (it is missing or a paragraph style); ignored.`
    ), this) : this.applyChar({ ...W(e, t).char, charStyleId: t });
  }
  /** Append an INLINE equation from a LaTeX source — a single replaced glyph in the
   *  run flow (e.g. "the identity ", inlineEquation("e^{i\\pi}+1=0"), "."). */
  inlineEquation(t, e) {
    return this.pushRun(this.ctx.run("￼", { ...this.charPatch, ...e, equation: D(t, !1) }));
  }
  /** Append an inline equation from a presentation-MathML string. */
  inlineEquationMathml(t, e) {
    return this.pushRun(this.ctx.run("￼", { ...this.charPatch, ...e, equation: L(t, !1) }));
  }
  // ---- inline fields -------------------------------------------------------
  /** Register a built-in field def and append its (fieldId-tagged) result run.
   *  PAGE/NUMPAGES emit a live `{page}`/`{pages}` token; DATE/TIME/IF materialize
   *  via the shared evaluator so the builder agrees with the editor. */
  emitField(t, e) {
    const i = this.ctx.doc.fields ??= {}, r = this.ctx.ids.next();
    i[r] = { id: r, instruction: R(t), name: t.type, kind: "builtin", spec: t };
    const s = Z(t, this.ctx.charDefault, { now: e?.now ?? /* @__PURE__ */ new Date() }), n = s.kind === "token" ? s.token : s.runs.map((o) => o.text).join("");
    return this.pushRun(this.ctx.run(n, { ...this.charPatch, ...e?.style, fieldId: r }));
  }
  /** Insert any built-in field from its typed spec. */
  field(t, e) {
    return this.emitField(t, e);
  }
  pageField(t, e) {
    return this.emitField(t ? { type: "PAGE", numFmt: t } : { type: "PAGE" }, e);
  }
  numPagesField(t, e) {
    return this.emitField(t ? { type: "NUMPAGES", numFmt: t } : { type: "NUMPAGES" }, e);
  }
  dateField(t = "M/d/yyyy", e) {
    return this.emitField({ type: "DATE", format: t }, e);
  }
  timeField(t = "h:mm AM/PM", e) {
    return this.emitField({ type: "TIME", format: t }, e);
  }
  /** Conditional field. Branch results are plain text (matching the editor's
   *  field constructor — rich branch content stays raw-model only). */
  ifField(t, e, i, r, s) {
    return this.emitField({
      type: "IF",
      operandA: t,
      op: e,
      operandB: i,
      trueRuns: [this.ctx.run(r)],
      falseRuns: [this.ctx.run(s)]
    });
  }
  /** A non-built-in (host-resolved) field: verbatim instruction + cached result.
   *  The escape hatch for PAGEREF/REF/SEQ/STYLEREF/etc. (see crossReference). */
  customField(t, e, i) {
    const r = this.ctx.doc.fields ??= {}, s = this.ctx.ids.next(), n = i?.name ?? t.trim().split(/\s+/)[0]?.toUpperCase() ?? "FIELD";
    return r[s] = { id: s, instruction: t, name: n, kind: "custom" }, this.pushRun(this.ctx.run(e, { ...this.charPatch, ...i?.style, fieldId: s }));
  }
  /** A cross-reference to a bookmark, as a typed REF/PAGEREF built-in field. REF
   *  shows the bookmarked text, PAGEREF its page number; the actual value is
   *  resolved live in the editor (and refreshed via Update Field), so the builder
   *  bakes a cached `resultText` (default: the bookmark name / "1"). */
  crossReference(t, e) {
    const i = e?.kind ?? "ref", r = i === "pageRef" ? { type: "PAGEREF", bookmark: t } : { type: "REF", bookmark: t }, s = e?.resultText ?? (i === "pageRef" ? "1" : t), n = this.ctx.doc.fields ??= {}, o = this.ctx.ids.next();
    return n[o] = { id: o, instruction: R(r), name: r.type, kind: "builtin", spec: r }, this.pushRun(this.ctx.run(s, { ...this.charPatch, fieldId: o }));
  }
  // ---- inline content controls (SDT) ---------------------------------------
  emitSdt(t, e, i) {
    const r = this.ctx.doc.sdts ??= {}, s = this.ctx.ids.next();
    return r[s] = t, this.pushRun(this.ctx.run(e, { ...this.charPatch, ...i, sdtPath: [s] }));
  }
  /** Insert any content control from its props. */
  contentControl(t, e, i) {
    return this.emitSdt(t, e, i);
  }
  richTextControl(t, e) {
    return this.emitSdt({ type: "richText", ...e }, t);
  }
  plainTextControl(t, e) {
    return this.emitSdt({ type: "plainText", ...e }, t);
  }
  /** Insert a checkbox content control in the given `checked` state (the visible
   *  glyph is ☒/☐). `opts.checkedSymbol`/`uncheckedSymbol` pin the exact
   *  checked/unchecked marks Word stores (w14:checkedState/uncheckedState); omit
   *  them to keep the default glyphs. */
  checkbox(t, e) {
    return this.emitSdt({ type: "checkbox", checked: t, ...e }, t ? "☒" : "☐");
  }
  dropDown(t, e, i) {
    return this.emitSdt({ type: "dropDown", listItems: e, ...i }, t);
  }
  comboBox(t, e, i) {
    return this.emitSdt({ type: "comboBox", listItems: e, ...i }, t);
  }
  dateControl(t, e = "M/d/yyyy", i) {
    return this.emitSdt({ type: "date", dateFormat: e, ...i }, t);
  }
  // ---- footnotes + bookmarks -----------------------------------------------
  /** Shared body of footnote()/endnote() — the two differ only in which registry
   *  and counter they use and which ref key marks the reference run. */
  emitNote(t, e) {
    const i = this.ctx.doc[t === "footnote" ? "footnotes" : "endnotes"] ??= {}, r = t === "footnote" ? this.ctx.nextFootnoteNumber() : this.ctx.nextEndnoteNumber(), s = this.ctx.ids.next();
    let n;
    if (typeof e == "string")
      n = [this.ctx.paragraph([this.ctx.run(e, { fontSizePx: 12 })], { spaceAfterPx: 0 })];
    else {
      const h = [];
      e(new g(this.ctx, h)), n = h.filter((l) => l.kind === "paragraph"), n.length < h.length && this.ctx.warn(`${t}-non-paragraph`, `${t === "footnote" ? "Footnote" : "Endnote"} bodies hold paragraphs only — non-paragraph blocks were dropped.`), n.length === 0 && (n = [this.ctx.paragraph([])]);
    }
    i[s] = n;
    const o = t === "footnote" ? { footnoteRef: s } : { endnoteRef: s };
    return this.pushRun(this.ctx.run(String(r), { ...o, verticalAlign: "super", fontSizePx: 11 }));
  }
  /** Append an auto-numbered footnote reference; the note body is a string (one
   *  paragraph) or a StoryBuilder callback (rich, multi-paragraph). */
  footnote(t) {
    return this.emitNote("footnote", t);
  }
  /** Append an auto-numbered endnote reference; the note body is a string (one
   *  paragraph) or a StoryBuilder callback (rich, multi-paragraph). Endnotes
   *  collect at the END of the document instead of the page bottom. */
  endnote(t) {
    return this.emitNote("endnote", t);
  }
  /** Append `text` and bookmark exactly that run's range in this paragraph. */
  bookmark(t, e, i) {
    const r = this.ctx.doc.bookmarks ??= {}, s = T(this.para.runs).length;
    return this.pushRun(this.ctx.run(e, { ...this.charPatch, ...i })), r[t] = { start: { blockId: this.para.id, offset: s }, end: { blockId: this.para.id, offset: s + e.length } }, this;
  }
  align(t) {
    this.para.style.align = t;
    const e = this.ctx.explicitParaKeys.get(this.para);
    return this.ctx.explicitParaKeys.set(this.para, new Set(e).add("align")), this;
  }
  spacing(t) {
    return t.before !== void 0 && (this.para.style.spaceBeforePx = t.before), t.after !== void 0 && (this.para.style.spaceAfterPx = t.after), t.beforeAuto !== void 0 && (this.para.style.spaceBeforeAuto = t.beforeAuto, t.beforeAuto && (this.para.style.spaceBeforePx = C)), t.afterAuto !== void 0 && (this.para.style.spaceAfterAuto = t.afterAuto, t.afterAuto && (this.para.style.spaceAfterPx = C)), t.lineRule !== void 0 ? t.lineHeightPx === void 0 ? this.ctx.warn("spacing-line-height-missing", ".spacing({ lineRule }) requires lineHeightPx; ignored.") : (this.para.style.lineRule = t.lineRule, this.para.style.lineHeightPx = t.lineHeightPx) : t.lineHeight !== void 0 && (delete this.para.style.lineRule, delete this.para.style.lineHeightPx), t.lineHeight !== void 0 && (this.para.style.lineHeight = t.lineHeight), this;
  }
  indent(t) {
    return t.left !== void 0 && (this.para.style.indentLeftPx = t.left), t.right !== void 0 && (this.para.style.indentRightPx = t.right), t.firstLine !== void 0 && (this.para.style.indentFirstLinePx = t.firstLine), this;
  }
  keepWithNext(t = !0) {
    return this.para.style.keepWithNext = t, this;
  }
  /** Never split this paragraph across pages/columns (docx w:keepLines). */
  keepTogether(t = !0) {
    return this.para.style.keepLinesTogether = t, this;
  }
  /** Suppress before/after spacing between this paragraph and an adjacent
   *  same-style paragraph (docx w:contextualSpacing) — Word's list-style default. */
  contextualSpacing(t = !0) {
    return this.para.style.contextualSpacing = t, this;
  }
  /** Base writing direction (OOXML w:bidi). "rtl" lays the paragraph out
   *  right-to-left and mirrors start/end alignment + indents. */
  direction(t) {
    return this.para.style.direction = t, this;
  }
  /** Outline level 0..8 (TOC levels 1..9; docx w:outlineLvl) — makes a paragraph a
   *  TOC entry without a heading style. Clamped to range. */
  outlineLevel(t) {
    return this.para.style.outlineLevel = Math.max(0, Math.min(8, Math.floor(t))), this;
  }
  /** Explicit tab stops (docx w:tabs); a `\t` in run text advances to the next.
   *  Stored sorted by position, matching the layout engine's expectation. */
  tabStops(t) {
    return this.para.style.tabStops = [...t].sort((e, i) => e.posPx - i.posPx), this;
  }
  /** Paragraph borders (OOXML w:pBdr) — a box around the paragraph. Each edge
   *  reuses the table border value type (color + widthPx + optional line style);
   *  omit an edge to leave that side open. `between` round-trips but is not drawn
   *  for a standalone paragraph. */
  borders(t) {
    return this.para.style.borders = t, delete this.para.style.bordersCleared, this;
  }
  /** Explicitly clear the paragraph border box (OOXML empty `<w:pBdr/>`) — overrides a
   *  box the paragraph's named style carries, so the clear survives export/re-import
   *  instead of the style's box silently returning (issue #153). */
  clearBorders() {
    return delete this.para.style.borders, this.para.style.bordersCleared = !0, this;
  }
  /** Paragraph shading — a CSS fill painted behind the paragraph (OOXML w:shd). */
  shading(t) {
    return this.para.style.shading = t, delete this.para.style.shadingCleared, this;
  }
  /** Explicitly clear paragraph shading (OOXML `<w:shd w:val="clear" w:fill="auto"/>`,
   *  Word's "Shading → No Color") — overrides a fill the paragraph's named style
   *  carries, so the clear survives export/re-import instead of the style's fill
   *  silently returning (issue #147). Distinct from simply not setting shading. */
  clearShading() {
    return delete this.para.style.shading, this.para.style.shadingCleared = !0, this;
  }
  /** Make THIS paragraph a member of a list (OOXML w:numPr) at `level` (0..8).
   *  The single-paragraph counterpart to the story-level `.list()` (which mints a
   *  fresh paragraph per item): use it when a list item carries formatting `.list()`
   *  cannot express — rich multi-run text, a named style, its own spacing/indent, a
   *  page break. `listId` must reference a definition already registered via
   *  DocumentBuilder.listDefinition() (or one carried by a template); an unknown id
   *  registers a default bullet definition under it and warns, mirroring `.list()`. */
  listItem(t, e = 0) {
    const i = this.ctx.doc.lists ??= {};
    return i[t] || (this.ctx.warn(
      `list-missing:${t}`,
      `List definition "${t}" is not in the document — a default bullet definition was registered under that id.`
    ), i[t] = { ...b("bullet"), id: t }), this.para.style.list = { listId: t, level: Math.max(0, Math.min(8, Math.floor(e))) }, delete this.para.style.listCleared, this;
  }
  /** Explicitly remove list membership (OOXML `<w:numPr><w:numId w:val="0"/>`,
   *  Word's "opt out of the list") — overrides a list the paragraph's named style
   *  carries, so the opt-out survives export/re-import instead of the style's list
   *  silently returning (issue #152). Distinct from simply not being in a list. */
  clearList() {
    return delete this.para.style.list, this.para.style.listCleared = !0, this;
  }
  /** Widow/orphan control (OOXML w:widowControl). Word's default is ON; pass
   *  `false` to let a lone first/last line break across a page boundary. */
  widowControl(t = !0) {
    return this.para.style.widowControl = t, this;
  }
  /** Exclude this paragraph from line numbering (OOXML w:suppressLineNumbers). */
  suppressLineNumbers(t = !0) {
    return this.para.style.suppressLineNumbers = t, this;
  }
  /** Vertical alignment of text within each line box (OOXML w:textAlignment):
   *  "top"/"center"/"bottom" hug the edge, "baseline" (default) rides the baseline. */
  textAlignment(t) {
    return this.para.style.textAlignment = t, this;
  }
  /** Symmetric (mirrored) indents for facing-page layouts (OOXML w:mirrorIndents). */
  mirrorIndents(t = !0) {
    return this.para.style.mirrorIndents = t, this;
  }
  /** Auto-adjust the right indent to the document grid (OOXML w:adjustRightInd). */
  adjustRightInd(t = !0) {
    return this.para.style.adjustRightInd = t, this;
  }
  /** Snap this paragraph's glyphs to the section's document grid (OOXML
   *  w:snapToGrid). Word's default is ON; pass `false` to opt out. Round-trip only. */
  snapToGrid(t = !0) {
    return this.para.style.snapToGrid = t, this;
  }
  /** Disable automatic hyphenation for this paragraph (OOXML w:suppressAutoHyphens). */
  suppressAutoHyphens(t = !0) {
    return this.para.style.suppressAutoHyphens = t, this;
  }
  /** East-Asian line-breaking (kinsoku shori) on/off toggle (OOXML w:kinsoku).
   *  Word's default is ON; pass `false` to disable the line-break rules. */
  kinsoku(t = !0) {
    return this.para.style.kinsoku = t, this;
  }
  /** Allow punctuation to hang past the margin (OOXML w:overflowPunct, East-Asian). */
  overflowPunct(t = !0) {
    return this.para.style.overflowPunct = t, this;
  }
  /** Allow a Latin word to break at any character (OOXML w:wordWrap). Word's default
   *  is ON; pass `false` to permit mid-word breaks. Round-trip only. */
  wordWrap(t = !0) {
    return this.para.style.wordWrap = t, this;
  }
  /** Compress punctuation at the start of a line (OOXML w:topLinePunct, East-Asian). */
  topLinePunct(t = !0) {
    return this.para.style.topLinePunct = t, this;
  }
  /** Auto-space between East-Asian and Latin text (OOXML w:autoSpaceDE). Default ON. */
  autoSpaceDE(t = !0) {
    return this.para.style.autoSpaceDE = t, this;
  }
  /** Auto-space between East-Asian text and numbers (OOXML w:autoSpaceDN). Default ON. */
  autoSpaceDN(t = !0) {
    return this.para.style.autoSpaceDN = t, this;
  }
  /** Escape the paragraph scope explicitly (rarely needed — any block-starting
   *  call below does it implicitly). */
  end() {
    return this.parent;
  }
  // ---- delegated block-starting surface (pops this scope) -------------------
  paragraph(t, e) {
    return this.parent.paragraph(t, e);
  }
  table(t, e) {
    return this.parent.table(t, e);
  }
  image(t, e) {
    return this.parent.image(t, e);
  }
  shape(t, e) {
    return this.parent.shape(t, e);
  }
  list(t, e) {
    return this.parent.list(t, e);
  }
  bulletList(t) {
    return this.parent.bulletList(t);
  }
  equation(t, e) {
    return this.parent.equation(t, e);
  }
  equationMathml(t, e) {
    return this.parent.equationMathml(t, e);
  }
  numberedList(t) {
    return this.parent.numberedList(t);
  }
  pageBreak() {
    return this.parent.pageBreak();
  }
  columnBreak() {
    return this.parent.columnBreak();
  }
  bookmarkRange(t, e) {
    return this.parent.bookmarkRange(t, e);
  }
  contentControlRange(t, e) {
    return this.parent.contentControlRange(t, e);
  }
  // ---- document-level delegators (only when the parent is the root builder) -
  header(t, e) {
    return this.parent.header(t, e);
  }
  footer(t, e) {
    return this.parent.footer(t, e);
  }
  pageSetup(t) {
    return this.parent.pageSetup(t);
  }
  style(t) {
    return this.parent.style(t);
  }
  build() {
    return this.parent.build();
  }
  tableOfContents(t) {
    return this.parent.tableOfContents(t);
  }
  sectionBreak(t) {
    return this.parent.sectionBreak(t);
  }
  defaultStyle(t) {
    return this.parent.defaultStyle(t);
  }
  listDefinition(t, e) {
    return this.parent.listDefinition(t, e);
  }
  tableStylePreset(t, e) {
    return this.parent.tableStylePreset(t, e);
  }
  tableStyle(t) {
    return this.parent.tableStyle(t);
  }
}
function et(a) {
  if (!a) return;
  const t = {};
  return a.height !== void 0 && a.height > 0 && (t.height = { value: a.height, rule: a.heightRule ?? "atLeast" }), a.cantSplit && (t.cantSplit = !0), a.header && (t.repeatHeader = !0), Object.keys(t).length > 0 ? t : void 0;
}
const A = { spaceAfterPx: 0, lineHeight: 1.35 };
class it {
  constructor(t, e = {}) {
    this.ctx = t, this.opts = e, this.fractions = e.colFractions;
  }
  tableRows = [];
  fractions;
  row(t, e) {
    const i = new rt(this.ctx);
    if (typeof t == "function") t(i);
    else for (const n of t) i.cell(n);
    const r = { cells: i.cells }, s = et(e);
    return s && (r.props = s), this.tableRows.push(r), this;
  }
  rows(t) {
    for (const e of t) this.row(e);
    return this;
  }
  colFractions(t) {
    return this.fractions = t, this;
  }
  /** Materialize the TableBlock (called by the owning scope's .table()). */
  toBlock() {
    this.tableRows.length === 0 && (this.ctx.warn("table-empty", "A table was built with no rows — a single empty cell was inserted."), this.row([""])), this.opts.style && this.opts.styleId !== void 0 && this.ctx.warn(
      "table-style-conflict",
      "Both `style` (preset) and `styleId` (real table style) were passed to .table() — `styleId` wins; the preset was ignored."
    );
    const t = this.opts.styleId === void 0 && this.opts.style ? this.ctx.tableStyle(this.opts.style) : void 0, e = this.opts.headerRow ?? t?.headerRow ?? !1;
    this.tableRows.forEach((r, s) => {
      const n = e && s === 0;
      for (const o of r.cells) {
        if (n) {
          const h = { bold: !0, ...t?.headerChar };
          for (const l of o.blocks)
            if (l.kind === "paragraph") for (const c of l.runs) Object.assign(c.style, h);
        }
        if (o.shading === void 0 && !o.shadingCleared) {
          const h = n ? t?.headerShading : (s % 2 === 1 ? t?.stripeShading : void 0) ?? t?.shading;
          h !== void 0 && (o.shading = h);
        }
        o.borders === void 0 && t?.borders && (o.borders = t.borders);
      }
    });
    const i = { kind: "table", id: this.ctx.ids.next(), revision: 0, rows: this.tableRows };
    if (this.fractions && this.fractions.length > 0) {
      const r = this.fractions.reduce((s, n) => s + n, 0);
      r > 0 && (i.colFractions = this.fractions.map((s) => s / r));
    }
    return this.opts.widthMode && this.opts.widthMode !== "fixed" && (i.widthMode = this.opts.widthMode), this.opts.styleId !== void 0 && this.applyTableStyleRef(i, this.opts.styleId, this.opts.condOverrides), this.applyTableDefaults(i), this.opts.indent !== void 0 && this.opts.indent !== 0 && (i.indentPx = this.opts.indent), this.opts.bidiVisual && (i.bidiVisual = !0), this.opts.overlap !== void 0 && (i.overlap = this.opts.overlap), this.opts.caption !== void 0 && (i.caption = this.opts.caption), this.opts.description !== void 0 && (i.description = this.opts.description), i;
  }
  /** Record the table-level defaults (w:tblBorders/w:shd/w:tblCellMar) on the model
   *  so export re-emits them at tblPr level (issue #48), and cascade borders +
   *  shading + cell-margin onto cells that didn't set their own — the layout engine
   *  reads concrete per-cell props, so this makes the table-wide defaults render
   *  headlessly while explicit per-cell values still win. */
  applyTableDefaults(t) {
    const { borders: e, shading: i, cellMargin: r } = this.opts;
    if (e && (t.defaultBorders = e), i !== void 0 && (t.defaultShading = i), r && (t.defaultCellMargin = r), !(!e && i === void 0 && !r)) {
      for (const s of t.rows)
        for (const n of s.cells)
          i !== void 0 && n.shading === void 0 && !n.shadingCleared && (n.shading = i), r && n.margin === void 0 && (n.margin = { ...r });
      e && this.cascadeBordersOntoCells(t, e);
    }
  }
  /** Resolve the table-level border box onto each cell that set no borders of its
   *  own, mirroring Word's cascade: a cell edge on the table boundary takes the
   *  matching OUTER edge (top/left/bottom/right); an edge between cells takes the
   *  INTERIOR edge (insideH/insideV). Cells are placed on an occupancy grid so
   *  colSpan/rowSpan land on the right boundaries. */
  cascadeBordersOntoCells(t, e) {
    const i = t.rows, r = Math.max(1, ...i.map((h) => h.cells.reduce((l, c) => l + (c.colSpan ?? 1), 0))), s = i.length - 1, n = i.map(() => new Array(r).fill(!1)), o = (h) => {
      for (; n.length <= h; ) n.push(new Array(r).fill(!1));
    };
    i.forEach((h, l) => {
      let c = 0;
      for (const f of h.cells) {
        for (; c < r && n[l][c]; ) c++;
        if (c >= r) break;
        const N = Math.max(1, f.colSpan ?? 1), O = Math.max(1, f.rowSpan ?? 1), k = c, x = Math.min(r - 1, c + N - 1), P = l + O - 1;
        for (let d = l; d <= P; d++) {
          o(d);
          for (let u = k; u <= x; u++) n[d][u] = !0;
        }
        if (f.borders === void 0) {
          const d = {}, u = l === 0 ? e.top : e.insideH, w = P >= s ? e.bottom : e.insideH, v = k === 0 ? e.left : e.insideV, S = x === r - 1 ? e.right : e.insideV;
          u && (d.top = u), w && (d.bottom = w), v && (d.left = v), S && (d.right = S), Object.keys(d).length > 0 && (f.borders = d);
        }
        c = x + 1;
      }
    });
  }
  applyTableStyleRef(t, e, i) {
    const r = i ?? _, s = this.ctx.doc.tableStyles ?? {}, n = s[e];
    if (t.styleId = e, t.condOverrides = r, !n) {
      this.ctx.warn(
        `table-style-ref-missing:${e}`,
        `Table style "${e}" is not registered (DocumentBuilder.tableStyle) — the reference was set but no formatting was baked.`
      );
      return;
    }
    t.rows = V(t, n, s, r, {
      char: this.ctx.charDefault,
      para: this.ctx.paraDefault,
      explicitChar: this.ctx.explicitCharKeys,
      explicitPara: this.ctx.explicitParaKeys
    });
  }
}
class rt {
  constructor(t) {
    this.ctx = t;
  }
  cells = [];
  cell(t, e) {
    const i = [];
    let r;
    if (typeof t == "function")
      t(new g(this.ctx, i)), r = e ?? {};
    else {
      r = typeof t == "string" ? { ...e, text: t } : { ...t, ...e };
      const n = { ...A };
      r.align !== void 0 && (n.align = r.align);
      const o = this.ctx.run(r.text ?? "", r.style ?? {}), h = this.ctx.paragraph([o], n);
      r.align !== void 0 && this.ctx.explicitParaKeys.set(h, /* @__PURE__ */ new Set(["align"])), i.push(h);
    }
    i.length === 0 && i.push(this.ctx.paragraph([], A));
    const s = { id: this.ctx.ids.next(), blocks: i };
    return r.colSpan !== void 0 && r.colSpan > 1 && (s.colSpan = r.colSpan), r.rowSpan !== void 0 && r.rowSpan > 1 && (s.rowSpan = r.rowSpan), r.shading !== void 0 ? s.shading = r.shading : r.shadingCleared && (s.shadingCleared = !0), r.borders !== void 0 && (s.borders = r.borders), r.margin !== void 0 && (s.margin = r.margin), r.preferredWidth !== void 0 && (s.preferredWidth = r.preferredWidth), r.vAlign !== void 0 && r.vAlign !== "top" && (s.vAlign = r.vAlign), r.textDirection !== void 0 && r.textDirection !== "lrTb" && (s.textDirection = r.textDirection), r.noWrap && (s.noWrap = !0), r.fitText && (s.fitText = !0), r.hideMark && (s.hideMark = !0), this.cells.push(s), this;
  }
}
class g {
  ctx;
  blocks;
  pendingPageBreak = !1;
  pendingColumnBreak = !1;
  constructor(t, e) {
    this.ctx = t, this.blocks = e;
  }
  /** Append a block, honoring a pending page/column break(). Only paragraphs
   *  carry the break flag, so a break before a table/image lands on an injected
   *  empty paragraph (same trick as the docx import mapper). */
  push(t) {
    if (this.pendingPageBreak || this.pendingColumnBreak) {
      if (t.kind === "paragraph")
        this.pendingPageBreak && (t.style.pageBreakBefore = !0), this.pendingColumnBreak && (t.style.columnBreakBefore = !0);
      else {
        const e = {};
        this.pendingPageBreak && (e.pageBreakBefore = !0), this.pendingColumnBreak && (e.columnBreakBefore = !0), this.blocks.push(this.ctx.paragraph([], e));
      }
      this.pendingPageBreak = !1, this.pendingColumnBreak = !1;
    }
    this.blocks.push(t);
  }
  /** Start a paragraph. The returned scope styles THIS paragraph and delegates
   *  block-starting calls back here, so the chain continues seamlessly. */
  paragraph(t, e) {
    const i = t !== void 0 ? [this.ctx.run(t, e ?? {})] : [], r = this.ctx.paragraph(i);
    return this.push(r), new tt(this, this.ctx, r);
  }
  table(t, e) {
    const i = new it(this.ctx, e);
    return typeof t == "function" ? t(i) : i.rows(t), this.push(i.toBlock()), this;
  }
  /** Insert an image from a URL (https:/data:) or raw bytes (inlined as data:). */
  image(t, e) {
    if (!Number.isFinite(e?.widthPx) || !Number.isFinite(e?.heightPx) || e.widthPx <= 0 || e.heightPx <= 0)
      return this.ctx.warn("image-size-invalid", ".image() requires positive widthPx and heightPx (no DOM to auto-measure in Node); image skipped."), this;
    const i = typeof t == "string" ? t : F(t.data, t.mime), r = e.linked && typeof t == "string" ? i : void 0;
    return this.push(this.ctx.image(i, e.widthPx, e.heightPx, e.align ?? "left", e.wrap, e.crop, r, e.rotation)), this;
  }
  /** Insert a drawing shape (a preset geometry: rect/roundRect/ellipse/triangle/
   *  diamond/right|leftArrow/line, or a freeform `path` custom geometry) with an
   *  optional fill, outline (with dash), rotation, adjust handles, a wrap or absolute
   *  float `anchor`, and an editable text box body. Like `.image()`, the size is
   *  required (the builder runs in Node too, with no DOM). */
  shape(t, e) {
    return !Number.isFinite(e?.widthPx) || !Number.isFinite(e?.heightPx) || e.widthPx <= 0 || e.heightPx <= 0 ? (this.ctx.warn("shape-size-invalid", ".shape() requires positive widthPx and heightPx; shape skipped."), this) : (this.push(this.ctx.shape(t, e.widthPx, e.heightPx, e.align ?? "left", e.fill, e.stroke, e.rotation, e.adjust, e.text, e.wrap, e.path, e.anchor)), this);
  }
  /** Insert a grouped-shapes container (OOXML wpg:wgp): a box holding member shapes
   *  that move and scale together as one selectable object. Members are positioned by
   *  their local rect within the group box (`children[].xPx/yPx/widthPx/heightPx`). */
  shapeGroup(t) {
    return !Number.isFinite(t?.widthPx) || !Number.isFinite(t?.heightPx) || t.widthPx <= 0 || t.heightPx <= 0 ? (this.ctx.warn("shape-group-size-invalid", ".shapeGroup() requires positive widthPx and heightPx; group skipped."), this) : !t.children || t.children.length === 0 ? (this.ctx.warn("shape-group-empty", ".shapeGroup() requires at least one child shape; group skipped."), this) : (this.push(this.ctx.shapeGroup(t.widthPx, t.heightPx, t.align ?? "left", t.children, t.wrap)), this);
  }
  /** One paragraph per item, marked as list members. Definitions resolve to the
   *  template's (via listId), or the editor-default bullet/number definitions
   *  registered on demand. */
  list(t, e = {}) {
    const i = e.kind ?? "bullet", r = this.ctx.doc.lists ??= {};
    let s = e.listId;
    s !== void 0 ? r[s] || (this.ctx.warn(
      `list-missing:${s}`,
      `List definition "${s}" is not in the document — a default ${i} definition was registered under that id.`
    ), r[s] = { ...b(i === "number" ? "decimal" : "bullet"), id: s }) : (s = i === "number" ? j : $, r[s] || (r[s] = b(i === "number" ? "decimal" : "bullet")));
    for (const n of t) {
      const o = typeof n == "string" ? { text: n } : n, h = Math.max(0, Math.min(8, o.level ?? e.level ?? 0));
      this.push(this.ctx.paragraph([this.ctx.run(o.text, o.style ?? {})], { list: { listId: s, level: h } }));
    }
    return this;
  }
  /** A display (block) equation from a LaTeX source (e.g. `\frac{a}{b}`) — its own
   *  centered line. Uses the same LaTeX→math parser as the visual editor. */
  equation(t, e = {}) {
    return this.push(this.ctx.equation(D(t, !0), e.align, e.scale)), this;
  }
  /** A display (block) equation from a presentation-MathML string. */
  equationMathml(t, e = {}) {
    return this.push(this.ctx.equation(L(t, !0), e.align, e.scale)), this;
  }
  bulletList(t) {
    return this.list(t, { kind: "bullet" });
  }
  numberedList(t) {
    return this.list(t, { kind: "number" });
  }
  /** The NEXT block starts a new page. */
  pageBreak() {
    return this.pendingPageBreak = !0, this;
  }
  /** The NEXT block starts a new newspaper column (Ctrl+Shift+Enter). A trailing
   *  column break with no following block is a no-op, matching Word. */
  columnBreak() {
    return this.pendingColumnBreak = !0, this;
  }
  /** Bookmark everything the callback appends to this story (multi-paragraph
   *  span). For a precise inline span use ParagraphBuilder.bookmark(name, text). */
  bookmarkRange(t, e) {
    const i = this.blocks.length;
    e(this);
    const r = this.blocks.slice(i).filter((h) => h.kind === "paragraph");
    if (r.length === 0)
      return this.ctx.warn(`bookmark-empty:${t}`, `bookmarkRange("${t}") wrapped no paragraphs — no bookmark was recorded.`), this;
    const s = r[0], n = r[r.length - 1], o = this.ctx.doc.bookmarks ??= {};
    return o[t] = {
      start: { blockId: s.id, offset: 0 },
      end: { blockId: n.id, offset: T(n.runs).length }
    }, this;
  }
  /** Wrap every block the callback appends in a BLOCK-LEVEL content control
   *  (OOXML block-level w:sdt) — the whole-paragraph(s)/table analog of an inline
   *  control. Properties go in Document.sdts; each wrapped block carries the id on
   *  Block.sdtPath (outer→inner, so nesting composes). Used by report scrape /
   *  write-back to tag editable regions. */
  contentControlRange(t, e) {
    const i = this.ctx.doc.sdts ??= {}, r = this.ctx.ids.next();
    i[r] = t;
    const s = this.blocks.length;
    if (e(this), this.blocks.length === s)
      return this.ctx.warn(`sdt-range-empty:${r}`, "contentControlRange() wrapped no blocks — no control was recorded."), delete i[r], this;
    for (let n = s; n < this.blocks.length; n++) {
      const o = this.blocks[n];
      o.sdtPath = o.sdtPath ? [r, ...o.sdtPath] : [r];
    }
    return this;
  }
  /** A trailing pageBreak() with no following block still needs to exist —
   *  materialize it as an empty page-broken paragraph (called by build()). A
   *  pending column break alone is dropped (Word ignores a trailing one). */
  flushPendingPageBreak() {
    this.pendingPageBreak && (this.blocks.push(this.ctx.paragraph([], { pageBreakBefore: !0 })), this.pendingPageBreak = !1, this.pendingColumnBreak = !1);
  }
}
function st(a, t) {
  const e = a instanceof Uint8Array ? a : new Uint8Array(a), i = J(e, void 0, { collectMediaBytes: !0 }), r = i.doc, s = new Map(i.media.map((n) => [n.src, F(n.bytes, n.mime)]));
  if (s.size > 0) {
    const n = (o) => {
      for (const h of o ?? [])
        if (h.kind === "image") {
          const l = s.get(h.src);
          l && (h.src = l);
        } else if (h.kind === "table")
          for (const l of h.rows) for (const c of l.cells) n(c.blocks);
    };
    n(r.blocks);
    for (const o of I) n(r.section[o]);
  }
  return t || (r.blocks = [], delete r.footnotes, nt(r)), { doc: r, warnings: i.warnings };
}
function nt(a) {
  const t = /* @__PURE__ */ new Set(), e = /* @__PURE__ */ new Set(), i = (r) => {
    for (const s of r ?? []) {
      t.add(s.id);
      for (const n of s.sdtPath ?? []) e.add(n);
      if (s.kind === "paragraph")
        for (const n of s.runs) for (const o of n.style.sdtPath ?? []) e.add(o);
      else if (s.kind === "table")
        for (const n of s.rows) for (const o of n.cells) i(o.blocks);
    }
  };
  i(a.blocks);
  for (const r of I) i(a.section[r]);
  if (a.bookmarks) {
    for (const [r, s] of Object.entries(a.bookmarks))
      (!t.has(s.start.blockId) || !t.has(s.end.blockId)) && delete a.bookmarks[r];
    Object.keys(a.bookmarks).length === 0 && delete a.bookmarks;
  }
  if (a.sdts) {
    for (const r of Object.keys(a.sdts))
      e.has(r) || delete a.sdts[r];
    Object.keys(a.sdts).length === 0 && delete a.sdts;
  }
}
const ft = (a) => a * 96, pt = (a) => a * 96 / 2.54, gt = (a) => a * 96 / 72, xt = (a) => a / 15, at = {
  Letter: { pageWidthPx: 816, pageHeightPx: 1056 },
  Legal: { pageWidthPx: 816, pageHeightPx: 1344 },
  A4: { pageWidthPx: 794, pageHeightPx: 1123 },
  A3: { pageWidthPx: 1123, pageHeightPx: 1587 },
  Tabloid: { pageWidthPx: 1056, pageHeightPx: 1632 }
}, p = 96;
function y(a) {
  return typeof a == "string" ? at[a] : a;
}
class m extends g {
  /** Start from a blank document (default stylesheet, US Letter, 1in margins). */
  static create(t = {}) {
    const e = y(t.pageSize ?? "Letter"), i = {
      section: {
        pageWidthPx: e.pageWidthPx,
        pageHeightPx: e.pageHeightPx,
        marginPx: { top: p, right: p, bottom: p, left: p, ...t.margins }
      },
      blocks: [],
      stylesheet: t.stylesheet ?? q()
    };
    return new m(new B(i, t.idSeed));
  }
  /** Start from a .docx template: its stylesheet, list definitions, page setup,
   *  and header/footer bands carry over (body content is discarded unless
   *  keepBody). Import warnings surface on `builder.warnings`. */
  static async fromTemplate(t, e = {}) {
    const { doc: i, warnings: r } = st(t, e.keepBody ?? !1), s = new m(new B(i, e.idSeed));
    for (const n of r) s.ctx.warn(n.code, n.message);
    return s;
  }
  /** Set when .tableOfContents() ran — build() splices entries at the anchor. */
  tocRequested = !1;
  tocOpts = {};
  constructor(t) {
    super(t, t.doc.blocks);
  }
  /** Lossy decisions made while building (unknown style ids, template import
   *  warnings, …) — surfaced, not swallowed. */
  get warnings() {
    return this.ctx.warnings;
  }
  /** Compose a header band. Replaces the variant's existing story (including
   *  one carried over from the template). */
  header(t, e = {}) {
    return this.band("header", t, e);
  }
  /** Compose a footer band. Same variant semantics as header(). */
  footer(t, e = {}) {
    return this.band("footer", t, e);
  }
  band(t, e, i) {
    const r = i.variant ?? "default", s = r === "default" ? t : `${t}${r === "first" ? "First" : "Even"}`;
    return this.ctx.doc.section[s] = this.compileBand(e), this;
  }
  /** Build one band story from its callback; an empty story gets a placeholder
   *  paragraph. Shared by header()/footer() and sectionBreak()'s band options. */
  compileBand(t) {
    const e = [];
    return t(new g(this.ctx, e)), e.length === 0 && e.push(this.ctx.paragraph([])), e;
  }
  /** Merge page geometry onto the section (template values are the base). */
  pageSetup(t) {
    const e = this.ctx.doc.section;
    if (t.pageSize !== void 0) {
      const i = y(t.pageSize);
      e.pageWidthPx = i.pageWidthPx, e.pageHeightPx = i.pageHeightPx;
    }
    if (t.orientation !== void 0) {
      const i = t.orientation === "landscape", [r, s] = [e.pageWidthPx, e.pageHeightPx];
      i !== r > s && (e.pageWidthPx = s, e.pageHeightPx = r);
    }
    return t.margins !== void 0 && (e.marginPx = { ...e.marginPx, ...t.margins }), t.columns !== void 0 && (e.columns = { count: t.columns.count, gapPx: t.columns.gapPx ?? 48 }), t.headerDistancePx !== void 0 && (e.headerDistancePx = t.headerDistancePx), t.footerDistancePx !== void 0 && (e.footerDistancePx = t.footerDistancePx), t.pageNumberStart !== void 0 && (e.pageNumberStart = t.pageNumberStart), t.lineNumbering !== void 0 && (e.lineNumbering = t.lineNumbering), t.breakType !== void 0 && (e.breakType = t.breakType), this;
  }
  /** Set the document's default tab interval in px (OOXML settings.xml
   *  w:defaultTabStop). A `\t` running past the last explicit tab stop advances to
   *  the next multiple of this. Non-positive values are ignored. */
  defaultTabStop(t) {
    return t > 0 && (this.ctx.doc.defaultTabStopPx = t), this;
  }
  /** Register (or override) a named style. Register BEFORE applying it —
   *  withStyle() resolves at call time, not at build(). */
  style(t) {
    const e = this.ctx.stylesheet(), i = e.styles.findIndex((r) => r.id === t.id);
    return i >= 0 ? e.styles[i] = t : e.styles.push(t), this;
  }
  /** Make `id` the document's default style and refresh the run/paragraph
   *  defaults from it. Call EARLY — only content added afterwards inherits it. */
  defaultStyle(t) {
    const e = this.ctx.stylesheet();
    return M(e, t) ? (e.defaultStyleId = t, this.ctx.refreshDefaults(), this) : (this.ctx.warn(`default-style-missing:${t}`, `.defaultStyle("${t}") — no such style in the stylesheet; default unchanged.`), this);
  }
  /** Register a custom list definition; reference it via .list(items,{listId:id}). */
  listDefinition(t, e) {
    const i = this.ctx.doc.lists ??= {};
    return "levels" in e ? i[t] = { id: t, levels: e.levels } : e.kind === "bullet" ? i[t] = K(t, e.char) : e.kind === "number" ? i[t] = U(t, e.format, e.suffix ?? ".") : i[t] = { ...G(), id: t }, this;
  }
  /** Register (or override) a builder-only table-style preset — reusable cell
   *  formatting applied via .table(rows, { style: name }). Resolved to concrete
   *  cell properties at build time; nothing style-id-like enters the model. */
  tableStylePreset(t, e) {
    return this.ctx.tableStyles.set(t, e), this;
  }
  /** Register (or override) a REAL table style (OOXML w:style[type=table]) in
   *  Document.tableStyles — conditional bands (wholeTable/firstRow/band1Horz/…),
   *  banding sizes, basedOn. Reference it from .table(rows, { styleId: def.id });
   *  the docx export emits the style and tables keep their w:tblStyle reference.
   *
   *  Register BEFORE referencing it: .table({ styleId }) resolves and bakes the
   *  style at call time, so re-registering or overriding a style afterwards does
   *  NOT rebake already-built tables (same call-order contract as .style() /
   *  .withStyle() and .listDefinition()). */
  tableStyle(t) {
    const e = this.ctx.doc.tableStyles ??= {};
    return e[t.id] = t, this;
  }
  /** Insert a table of contents, built from the document's headings at build()
   *  time (so headings added AFTER this call are still included). Pushes a
   *  placeholder anchor now; build() replaces it with the entries. */
  tableOfContents(t = {}) {
    this.tocRequested = !0, this.tocOpts = t;
    const e = {
      useOutlineLevels: !0,
      hyperlinks: t.hyperlink ?? !0,
      hideInWeb: !0,
      outlineRange: { from: 1, to: t.maxLevel ?? 3 }
    };
    this.ctx.doc.tocInstruction = E(e);
    const i = this.ctx.paragraph([]);
    return this.push(i), this.ctx.doc.tocAnchorBlockId = i.id, this;
  }
  /** End the current section and start a new one on the next page, with the
   *  given per-section overrides (page size/orientation/margins, newspaper
   *  columns, page-number restart, and its own header/footer bands). */
  sectionBreak(t = {}) {
    const e = this.compileSectionPatch(t), i = t.breakType ?? "nextPage", r = this.ctx.doc.blocks, s = r[r.length - 1];
    return s && s.kind === "paragraph" ? s.style.sectionBreak = { type: i, props: e } : r.push(this.ctx.paragraph([], { sectionBreak: { type: i, props: e } })), this;
  }
  compileSectionPatch(t) {
    const e = {}, i = this.ctx.doc.section;
    if (t.pageSize !== void 0 || t.orientation !== void 0) {
      let s = i.pageWidthPx, n = i.pageHeightPx;
      if (t.pageSize !== void 0) {
        const o = y(t.pageSize);
        s = o.pageWidthPx, n = o.pageHeightPx;
      }
      t.orientation !== void 0 && t.orientation === "landscape" != s > n && ([s, n] = [n, s]), e.pageWidthPx = s, e.pageHeightPx = n;
    }
    t.margins !== void 0 && (e.marginPx = { ...i.marginPx, ...t.margins }), t.columns !== void 0 && (e.columns = t.columns === null ? null : { count: t.columns.count, gapPx: t.columns.gapPx ?? 48 }), t.pageNumberStart !== void 0 && (e.pageNumberStart = t.pageNumberStart), t.lineNumbering !== void 0 ? e.lineNumbering = { ...t.lineNumbering } : i.lineNumbering !== void 0 && (e.lineNumbering = { ...i.lineNumbering });
    const r = ["header", "footer", "headerFirst", "footerFirst", "headerEven", "footerEven"];
    for (const s of r) {
      const n = t[s];
      n && (e[s] = this.compileBand(n));
    }
    return e;
  }
  /** Snapshot the document: deep clone, guaranteed at least one paragraph.
   *  The builder remains usable (and unaffected by mutations of the result). */
  build() {
    this.flushPendingPageBreak();
    let t = structuredClone(this.ctx.doc);
    return this.tocRequested && t.tocAnchorBlockId !== void 0 && (t = H(t, this.tocOpts).doc), t.blocks.length === 0 && t.blocks.push(this.ctx.paragraph([])), t;
  }
}
export {
  m as DocumentBuilder,
  at as PAGE_SIZES,
  tt as ParagraphBuilder,
  rt as RowBuilder,
  g as StoryBuilder,
  it as TableBuilder,
  F as bytesToDataUrl,
  pt as cm,
  ft as inches,
  gt as pt,
  xt as twips
};
