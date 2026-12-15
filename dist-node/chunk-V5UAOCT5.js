import { createRequire as __createRequire } from "node:module";
import { fileURLToPath as __fileURLToPath } from "node:url";
import { dirname as __pathDirname } from "node:path";
const require = __createRequire(import.meta.url);
const __filename = __fileURLToPath(import.meta.url);
const __dirname = __pathDirname(__filename);
import {
  MATH_FONT_FAMILY,
  cloneFamilyFor,
  firstFamilyToken,
  fontMetrics,
  measureTextWidth
} from "./chunk-S4336G2U.js";

// src/layout/math/mathBox.ts
var emptyBox = () => ({
  width: 0,
  ascent: 0,
  descent: 0,
  glyphs: [],
  rules: [],
  italicCorrection: 0
});
function shiftBox(b, dx, dy) {
  return {
    width: b.width,
    ascent: b.ascent - dy,
    descent: b.descent + dy,
    italicCorrection: b.italicCorrection,
    glyphs: b.glyphs.map((g) => ({ ...g, x: g.x + dx, y: g.y + dy })),
    rules: b.rules.map((r) => ({ ...r, x: r.x + dx, y: r.y + dy }))
  };
}
function hbox(boxes, gaps = []) {
  let x = 0;
  let ascent = 0;
  let descent = 0;
  const glyphs = [];
  const rules = [];
  for (let i = 0; i < boxes.length; i++) {
    x += gaps[i] ?? 0;
    const b = boxes[i];
    for (const g of b.glyphs) glyphs.push({ ...g, x: g.x + x });
    for (const r of b.rules) rules.push({ ...r, x: r.x + x });
    ascent = Math.max(ascent, b.ascent);
    descent = Math.max(descent, b.descent);
    x += b.width;
  }
  const last = boxes[boxes.length - 1];
  return { width: x, ascent, descent, glyphs, rules, italicCorrection: last?.italicCorrection ?? 0 };
}
function overlayCentered(boxes, _align = "left") {
  const glyphs = [];
  const rules = [];
  let ascent = 0;
  let descent = 0;
  let width = 0;
  let italicCorrection = 0;
  for (const b of boxes) {
    glyphs.push(...b.glyphs);
    rules.push(...b.rules);
    ascent = Math.max(ascent, b.ascent);
    descent = Math.max(descent, b.descent);
    width = Math.max(width, b.width);
    italicCorrection = b.italicCorrection;
  }
  return { width, ascent, descent, glyphs, rules, italicCorrection };
}
function ruleBox(width, thickness, topAboveBaseline) {
  const ruleTop = -topAboveBaseline - thickness;
  const ruleBottom = -topAboveBaseline;
  return {
    width,
    ascent: Math.max(0, -ruleTop),
    descent: Math.max(0, ruleBottom),
    italicCorrection: 0,
    glyphs: [],
    rules: [{ x: 0, y: ruleTop, w: width, h: thickness }]
  };
}
var spaceBox = (width) => ({
  width,
  ascent: 0,
  descent: 0,
  glyphs: [],
  rules: [],
  italicCorrection: 0
});

// src/layout/math/mathAlpha.ts
var A = 65;
var Z = 90;
var a = 97;
var z = 122;
var isAsciiUpper = (c) => c >= A && c <= Z;
var isAsciiLower = (c) => c >= a && c <= z;
var BASE = {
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
};
var HOLES = {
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
};
var GREEK_UPPER = 913;
var GREEK_LOWER = 945;
var GREEK_LAST_LOWER = 969;
var GREEK_BASE = {
  italic: { upper: 120546, lower: 120572 },
  "bold-italic": { upper: 120604, lower: 120630 },
  bold: { upper: 120488, lower: 120514 }
};
function styledMathCodePoint(ch, variant) {
  const cp = ch.codePointAt(0) ?? 0;
  const v = variant ?? "italic";
  if (v === "normal") return cp;
  if (isAsciiUpper(cp) || isAsciiLower(cp)) {
    const hole = HOLES[v]?.[ch];
    if (hole) return hole;
    const base = BASE[v];
    if (base === void 0) return cp;
    return isAsciiUpper(cp) ? base + (cp - A) : base + 26 + (cp - a);
  }
  const gb = GREEK_BASE[v];
  if (gb) {
    if (cp >= GREEK_UPPER && cp <= GREEK_UPPER + 24) return gb.upper + (cp - GREEK_UPPER);
    if (cp >= GREEK_LOWER && cp <= GREEK_LAST_LOWER) return gb.lower + (cp - GREEK_LOWER);
  }
  return cp;
}
function styledMathText(text, variant) {
  if ([...text].length !== 1) return text;
  return String.fromCodePoint(styledMathCodePoint(text, variant));
}

// src/layout/math/layoutMath.ts
var UPRIGHT = { italic: false, bold: false };
function layoutMathRow(children, ctx) {
  return rowBox(children, ctx);
}
function layoutMathNode(n, ctx) {
  switch (n.type) {
    case "row":
      return rowBox(n.children, ctx);
    case "ident":
      return atom(styledMathText(n.text, n.variant), UPRIGHT, ctx);
    case "number":
      return atom(n.text, UPRIGHT, ctx);
    case "op":
      return opAtom(n.text, ctx);
    case "text":
      return atom(n.text, UPRIGHT, ctx);
    case "space":
      return spaceBox((n.widthEm ?? 0) * ctx.style.sizePx);
    case "frac":
      return fracBox(n.num, n.den, ctx, n.thickness === "0", n.bevelled === true);
    case "script":
      if (ctx.style.display && n.base.type === "op" && LIMITS_OPS.has(n.base.text)) {
        return layoutMathNode(
          { type: "limit", base: n.base, ...n.sub ? { under: n.sub } : {}, ...n.sup ? { over: n.sup } : {} },
          ctx
        );
      }
      return scriptBox(n.base, n.sub, n.sup, ctx);
    case "radical":
      return radicalBox(n.radicand, n.index, ctx);
    case "fenced":
      return fencedBox(n.open, n.close, n.child, ctx);
    case "limit":
      return limitBox(n.base, n.under, n.over, ctx);
    case "nary":
      return naryBox(n, ctx);
    case "matrix":
      return matrixBox(n.rows, ctx);
    case "phantom": {
      const b = layoutMathNode(n.child, ctx);
      return { ...emptyBox(), width: b.width, ascent: b.ascent, descent: b.descent };
    }
    case "unknown":
      return atom("\u25AF", { italic: false, bold: false }, ctx);
  }
}
function atom(text, face, ctx) {
  if (text === "") return emptyBox();
  const m = ctx.font.measure(text, ctx.style.sizePx, face.italic, face.bold);
  return {
    width: m.width,
    ascent: m.ascent,
    descent: m.descent,
    italicCorrection: m.italicCorrection,
    glyphs: [{ x: 0, y: 0, text, sizePx: ctx.style.sizePx, italic: face.italic, bold: face.bold }],
    rules: []
  };
}
var REL = new Set("=\u2260<>\u2264\u2265\u2248\u2261\u2208\u2209\u2282\u2286\u2283\u2287\u2192\u2190\u2194\u21D2\u21D0\u21D4\u223C\u2245\u221D".split(""));
var BIN = new Set("+\u2212-\xB1\u2213\xD7\xF7\xB7\u2217\u22C5\u222A\u2229\u2228\u2227\u2295\u2297\u2216".split(""));
var PUNCT = new Set(",;".split(""));
var OPEN = new Set("([{\u27E8".split(""));
var CLOSE = new Set(")]}\u27E9".split(""));
function classOf(n) {
  if (n.type === "op") {
    const t = n.text;
    if (REL.has(t)) return "rel";
    if (BIN.has(t)) return "bin";
    if (PUNCT.has(t)) return "punct";
    if (OPEN.has(t)) return "open";
    if (CLOSE.has(t)) return "close";
  }
  if (n.type === "fenced") return "close";
  return "ord";
}
function gapBetween(prev, cur, c) {
  let a2 = classOf(prev);
  const b = classOf(cur);
  const operandBefore = a2 === "ord" || a2 === "close" || a2 === "punct";
  const bb = b === "bin" && !operandBefore ? "ord" : b;
  if (a2 === "bin" && !["ord", "close"].includes(b)) a2 = "ord";
  if (a2 === "rel" || bb === "rel") return c.thickSpace;
  if (a2 === "bin" || bb === "bin") return c.medSpace;
  if (a2 === "op" || bb === "op") return c.thinSpace;
  if (a2 === "punct") return c.thinSpace;
  return 0;
}
function rowBox(children, ctx) {
  if (children.length === 0) return placeholderSlot(ctx);
  const c = ctx.font.constants(ctx.style.sizePx);
  const boxes = children.map((ch) => layoutMathNode(ch, ctx));
  const gaps = [0];
  for (let i = 1; i < children.length; i++) gaps.push(gapBetween(children[i - 1], children[i], c));
  return hbox(boxes, gaps);
}
function placeholderSlot(ctx) {
  const s = ctx.style.sizePx;
  return { width: 0.5 * s, ascent: 0.7 * s, descent: 0, italicCorrection: 0, glyphs: [], rules: [] };
}
function scriptCtx(ctx, cramped) {
  const c = ctx.font.constants(ctx.style.sizePx);
  return {
    font: ctx.font,
    style: {
      sizePx: Math.max(6, ctx.style.sizePx * c.scriptPercent),
      cramped: cramped ?? ctx.style.cramped,
      display: false
      // scripts are never display style
    }
  };
}
var LIMITS_OPS = new Set("\u2211\u220F\u2210\u22C0\u22C1\u22C2\u22C3\u2A00\u2A01\u2A02\u2A04\u2A06\u2A05".split(""));
var BIG_OPS = /* @__PURE__ */ new Set([...LIMITS_OPS, ..."\u222B\u222C\u222D\u222E\u222F\u2230\u2231\u2232\u2233\u2A0B\u2A0D\u2A0E\u2A0F"]);
function axisCenteredGlyph(chr, size, ctx, c) {
  const m = ctx.font.measure(chr, size, false, false);
  const dy = (m.ascent - m.descent) / 2 - c.axisHeight;
  return {
    width: m.width,
    ascent: m.ascent - dy,
    descent: m.descent + dy,
    italicCorrection: 0,
    glyphs: [{ x: 0, y: dy, text: chr, sizePx: size, italic: false, bold: false }],
    rules: []
  };
}
function opAtom(text, ctx) {
  if (ctx.style.display && BIG_OPS.has(text)) {
    const c = ctx.font.constants(ctx.style.sizePx);
    return axisCenteredGlyph(text, c.displayOperatorMinHeight / 0.62, ctx, c);
  }
  return atom(text, UPRIGHT, ctx);
}
function scriptBox(base, sub, sup, ctx) {
  const c = ctx.font.constants(ctx.style.sizePx);
  const baseBox = layoutMathNode(base, ctx);
  const sctx = scriptCtx(ctx);
  const supBox = sup ? layoutMathNode(sup, scriptCtx(ctx, true)) : void 0;
  const subBox = sub ? layoutMathNode(sub, sctx) : void 0;
  const parts = [baseBox];
  let scriptWidth = 0;
  if (supBox) {
    const raise = Math.max(c.supShiftUp, baseBox.ascent - 0.25 * sctx.style.sizePx);
    parts.push(shiftBox(slideX(supBox, baseBox.width + baseBox.italicCorrection), 0, -raise));
    scriptWidth = Math.max(scriptWidth, baseBox.italicCorrection + supBox.width);
  }
  if (subBox) {
    let drop = Math.max(c.subShiftDown, baseBox.descent + 0.2 * sctx.style.sizePx);
    if (supBox) {
      const supBottom = -Math.max(c.supShiftUp, baseBox.ascent - 0.25 * sctx.style.sizePx) + supBox.descent;
      const subTop = drop - subBox.ascent;
      if (subTop - supBottom < c.supSubGapMin) drop = supBottom + c.supSubGapMin + subBox.ascent;
    }
    parts.push(shiftBox(slideX(subBox, baseBox.width), 0, drop));
    scriptWidth = Math.max(scriptWidth, subBox.width);
  }
  const merged = overlayCentered(parts, "left");
  return { ...merged, width: baseBox.width + scriptWidth + c.spaceAfterScript };
}
function slideX(b, dx) {
  return {
    ...b,
    glyphs: b.glyphs.map((g) => ({ ...g, x: g.x + dx })),
    rules: b.rules.map((r) => ({ ...r, x: r.x + dx }))
  };
}
function fracBox(numN, denN, ctx, noBar, bevelled) {
  const c = ctx.font.constants(ctx.style.sizePx);
  const num = layoutMathNode(numN, ctx);
  const den = layoutMathNode(denN, { font: ctx.font, style: { ...ctx.style, cramped: true } });
  if (bevelled) {
    return hbox([num, atom("/", { italic: false, bold: false }, ctx), den]);
  }
  const t = noBar ? 0 : c.ruleThickness;
  const axis = c.axisHeight;
  const W = Math.max(num.width, den.width) + 2 * c.thinSpace;
  const numBaseline = Math.min(
    -c.fracNumShiftUp,
    -(axis + t / 2) - c.fracNumGapMin - num.descent
  );
  const denBaseline = Math.max(
    c.fracDenShiftDown,
    -(axis - t / 2) + c.fracDenGapMin + den.ascent
  );
  const numPlaced = shiftBox(center(num, W), 0, numBaseline);
  const denPlaced = shiftBox(center(den, W), 0, denBaseline);
  const parts = [numPlaced, denPlaced];
  if (t > 0) parts.push(ruleBox(W, t, axis - t / 2));
  const merged = overlayCentered(parts, "left");
  return { ...merged, width: W, italicCorrection: 0 };
}
function center(b, W) {
  return slideX(b, (W - b.width) / 2);
}
function radicalBox(radicandN, indexN, ctx) {
  const c = ctx.font.constants(ctx.style.sizePx);
  const rad = layoutMathNode(radicandN, { font: ctx.font, style: { ...ctx.style, cramped: true } });
  const t = c.radicalRuleThickness;
  const gap = c.radicalVerticalGap;
  const extra = c.radicalExtraAscender;
  const surdHeight = rad.ascent + rad.descent + gap + t;
  const surd = ctx.font.measure("\u221A", Math.max(ctx.style.sizePx, surdHeight * 0.9), false, false);
  const surdBox = {
    width: surd.width,
    ascent: rad.ascent + gap + t + extra,
    descent: rad.descent,
    italicCorrection: 0,
    glyphs: [{ x: 0, y: 0, text: "\u221A", sizePx: Math.max(ctx.style.sizePx, surdHeight * 0.9), italic: false, bold: false }],
    rules: []
  };
  const radShift = slideX(rad, surd.width);
  const vinculum = slideX(ruleBox(rad.width, t, rad.ascent + gap), surd.width);
  const body = overlayCentered([surdBox, radShift, vinculum], "left");
  const bodyBox = { ...body, width: surd.width + rad.width };
  if (!indexN) return bodyBox;
  const deg = layoutMathNode(indexN, scriptCtx(scriptCtx(ctx)));
  const degRaise = c.radicalDegreeRaise * surdHeight;
  const degPlaced = shiftBox(deg, 0, -degRaise);
  const shiftedBody = slideX(bodyBox, deg.width);
  const combined = overlayCentered([degPlaced, shiftedBody], "left");
  return { ...combined, width: deg.width + bodyBox.width };
}
function fencedBox(open, close, childN, ctx) {
  const c = ctx.font.constants(ctx.style.sizePx);
  const child = layoutMathNode(childN, ctx);
  const boxes = [];
  if (open) boxes.push(delimiterBox(open, child, ctx, c));
  boxes.push(child);
  if (close) boxes.push(delimiterBox(close, child, ctx, c));
  return hbox(boxes);
}
function delimiterBox(chr, child, ctx, c) {
  const base = ctx.style.sizePx;
  const contentH = child.ascent + child.descent;
  if (contentH <= base * 1.05) return atom(chr, UPRIGHT, ctx);
  const size = Math.min(base * 3.5, contentH + 2 * c.ruleThickness);
  return axisCenteredGlyph(chr, size, ctx, c);
}
function limitBox(baseN, underN, overN, ctx) {
  const c = ctx.font.constants(ctx.style.sizePx);
  const base = layoutMathNode(baseN, ctx);
  const sctx = scriptCtx(ctx);
  const W = Math.max(base.width, underN ? layoutMathNode(underN, sctx).width : 0, overN ? layoutMathNode(overN, sctx).width : 0);
  const parts = [center(base, W)];
  if (overN) {
    const over = center(layoutMathNode(overN, sctx), W);
    parts.push(shiftBox(over, 0, -(base.ascent + c.thinSpace + over.descent)));
  }
  if (underN) {
    const under = center(layoutMathNode(underN, sctx), W);
    parts.push(shiftBox(under, 0, base.descent + c.thinSpace + under.ascent));
  }
  const merged = overlayCentered(parts, "left");
  return { ...merged, width: W };
}
function naryBox(n, ctx) {
  const c = ctx.font.constants(ctx.style.sizePx);
  const opNode = { type: "op", text: n.hideOp ? "" : n.op };
  const limits = ctx.style.display === true && LIMITS_OPS.has(n.op);
  const opCluster = limits ? { type: "limit", base: opNode, ...n.sub ? { under: n.sub } : {}, ...n.sup ? { over: n.sup } : {} } : { type: "script", base: opNode, ...n.sub ? { sub: n.sub } : {}, ...n.sup ? { sup: n.sup } : {} };
  return hbox([layoutMathNode(opCluster, ctx), layoutMathNode(n.body, ctx)], [0, n.hideOp ? 0 : c.thinSpace]);
}
function matrixBox(rows, ctx) {
  const c = ctx.font.constants(ctx.style.sizePx);
  const colGap = 2 * c.thickSpace;
  const rowGap = c.thinSpace * 3;
  if (rows.length === 0) return emptyBox();
  const cells = rows.map((r) => r.map((cell) => layoutMathNode(cell, ctx)));
  const nCols = Math.max(...cells.map((r) => r.length));
  if (nCols === 0) return emptyBox();
  const colW = [];
  for (let j = 0; j < nCols; j++) colW[j] = Math.max(0, ...cells.map((r) => r[j] ? r[j].width : 0));
  const rowH = cells.map((r) => ({
    ascent: Math.max(0, ...r.map((b) => b.ascent)),
    descent: Math.max(0, ...r.map((b) => b.descent))
  }));
  const totalH = rowH.reduce((s, h) => s + h.ascent + h.descent, 0) + rowGap * (rows.length - 1);
  const axis = c.axisHeight;
  let y = -(totalH / 2) - axis;
  const parts = [];
  for (let i = 0; i < cells.length; i++) {
    const h = rowH[i];
    const baseline = y + h.ascent;
    let x = 0;
    for (let j = 0; j < nCols; j++) {
      const b = cells[i][j];
      if (b) parts.push(shiftBox(slideX(center(b, colW[j]), x), 0, baseline));
      x += colW[j] + colGap;
    }
    y += h.ascent + h.descent + rowGap;
  }
  const width = colW.reduce((s, w) => s + w, 0) + colGap * (nCols - 1);
  const merged = overlayCentered(parts, "left");
  return { ...merged, width };
}

// src/layout/math/stixMathConstants.ts
var STIX_MATH_CONSTANTS = {
  "axisHeight": 0.258,
  "ruleThickness": 0.068,
  "scriptPercent": 0.7,
  "scriptScriptPercent": 0.55,
  "fracNumShiftUp": 0.585,
  "fracDenShiftDown": 0.585,
  "fracNumGapMin": 0.068,
  "fracDenGapMin": 0.068,
  "supShiftUp": 0.36,
  "supShiftUpCramped": 0.252,
  "subShiftDown": 0.21,
  "supSubGapMin": 0.15,
  "spaceAfterScript": 0.04,
  "upperLimitGapMin": 0.135,
  "upperLimitBaselineRiseMin": 0.3,
  "lowerLimitGapMin": 0.135,
  "lowerLimitBaselineDropMin": 0.67,
  "stackGapMin": 0.15,
  "radicalVerticalGap": 0.085,
  "radicalRuleThickness": 0.068,
  "radicalExtraAscender": 0.078,
  "radicalKernBeforeDegree": 0.065,
  "radicalKernAfterDegree": -0.335,
  "radicalDegreeRaise": 0.55,
  "overbarVerticalGap": 0.175,
  "overbarRuleThickness": 0.068,
  "overbarExtraAscender": 0.068,
  "underbarVerticalGap": 0.175,
  "accentBaseHeight": 0.48,
  "displayOperatorMinHeight": 1.8,
  "delimitedSubFormulaMinHeight": 1.325,
  "mathLeading": 0.15
};

// src/layout/math/mathFont.ts
function defaultMathConstants(sizePx) {
  const mu = sizePx / 18;
  const rule = Math.max(0.5, 0.04 * sizePx);
  return {
    axisHeight: 0.25 * sizePx,
    ruleThickness: rule,
    scriptPercent: 0.7,
    scriptScriptPercent: 0.5,
    fracNumShiftUp: 0.45 * sizePx,
    fracDenShiftDown: 0.55 * sizePx,
    fracNumGapMin: 3 * rule,
    fracDenGapMin: 3 * rule,
    supShiftUp: 0.42 * sizePx,
    subShiftDown: 0.2 * sizePx,
    supSubGapMin: 4 * rule,
    spaceAfterScript: 0.5 * mu,
    radicalRuleThickness: rule,
    radicalVerticalGap: 1.5 * rule,
    radicalExtraAscender: rule,
    radicalDegreeRaise: 0.6,
    thinSpace: 3 * mu,
    medSpace: 4 * mu,
    thickSpace: 5 * mu,
    displayOperatorMinHeight: 1.8 * sizePx,
    upperLimitGapMin: 0.2 * sizePx,
    lowerLimitGapMin: 0.2 * sizePx,
    upperLimitBaselineRise: 0.3 * sizePx,
    lowerLimitBaselineDrop: 0.6 * sizePx
  };
}
function stixMathConstants(sizePx) {
  const s = STIX_MATH_CONSTANTS;
  const mu = sizePx / 18;
  return {
    axisHeight: s.axisHeight * sizePx,
    ruleThickness: s.ruleThickness * sizePx,
    scriptPercent: s.scriptPercent,
    scriptScriptPercent: s.scriptScriptPercent,
    fracNumShiftUp: s.fracNumShiftUp * sizePx,
    fracDenShiftDown: s.fracDenShiftDown * sizePx,
    fracNumGapMin: s.fracNumGapMin * sizePx,
    fracDenGapMin: s.fracDenGapMin * sizePx,
    supShiftUp: s.supShiftUp * sizePx,
    subShiftDown: s.subShiftDown * sizePx,
    supSubGapMin: s.supSubGapMin * sizePx,
    spaceAfterScript: s.spaceAfterScript * sizePx,
    radicalRuleThickness: s.radicalRuleThickness * sizePx,
    radicalVerticalGap: s.radicalVerticalGap * sizePx,
    radicalExtraAscender: s.radicalExtraAscender * sizePx,
    radicalDegreeRaise: s.radicalDegreeRaise,
    thinSpace: 3 * mu,
    medSpace: 4 * mu,
    thickSpace: 5 * mu,
    displayOperatorMinHeight: s.displayOperatorMinHeight * sizePx,
    upperLimitGapMin: s.upperLimitGapMin * sizePx,
    lowerLimitGapMin: s.lowerLimitGapMin * sizePx,
    upperLimitBaselineRise: s.upperLimitBaselineRiseMin * sizePx,
    lowerLimitBaselineDrop: s.lowerLimitBaselineDropMin * sizePx
  };
}
function createMathFont(family) {
  const clone = cloneFamilyFor(firstFamilyToken(family)).clone;
  const fontStr = (sizePx, italic, bold) => `${italic ? "italic " : ""}${bold ? "700" : "400"} ${sizePx}px ${clone}`;
  const constants = clone === MATH_FONT_FAMILY ? stixMathConstants : defaultMathConstants;
  return {
    family: clone,
    measure(text, sizePx, italic, bold) {
      const font = fontStr(sizePx, italic, bold);
      const width = measureTextWidth(text, font);
      const fm = fontMetrics(font);
      const italicCorrection = italic ? Math.min(0.12 * sizePx, 0.15 * width) : 0;
      return { width, ascent: fm.ascent, descent: fm.descent, italicCorrection };
    },
    constants
  };
}

// src/layout/math/equationLayout.ts
var EQUATION_DISPLAY_PX = 22;
var fontCache = /* @__PURE__ */ new Map();
var boxCache = /* @__PURE__ */ new WeakMap();
function fontFor(family) {
  let f = fontCache.get(family);
  if (!f) {
    f = createMathFont(family);
    fontCache.set(family, f);
  }
  return f;
}
function equationBox(eq, family, sizePx) {
  const key = `${family}|${sizePx}`;
  let byKey = boxCache.get(eq);
  if (byKey) {
    const hit = byKey.get(key);
    if (hit) return hit;
  } else {
    byKey = /* @__PURE__ */ new Map();
    boxCache.set(eq, byKey);
  }
  const box = layoutMathRow(eq.root.children, {
    font: fontFor(family),
    style: { sizePx, cramped: false, display: eq.display }
  });
  byKey.set(key, box);
  return box;
}

export {
  EQUATION_DISPLAY_PX,
  equationBox
};
//# sourceMappingURL=chunk-V5UAOCT5.js.map
