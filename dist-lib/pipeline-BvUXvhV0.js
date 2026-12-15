import { t as le, aU as nn, A as fe, a0 as on, aV as sn } from "./paintStyle-BQ5I26jn.js";
import { l as rn, e as u, b as m, n as k, i as De, o as z, c as rt, v as gt, r as Tt, p as At, d as st, I as Nt, g as ut, t as Bt, f as an, W as cn } from "./contentTypes-CURyJGOC.js";
import { E as dn } from "./equationLayout-CVRW6qSo.js";
import { u as ee, s as ln } from "./browser-ODPzT3Lm.js";
function He() {
  return { type: "row", children: [] };
}
function ue(t) {
  switch (t.type) {
    case "row":
      return t.children;
    case "frac":
      return [t.num, t.den];
    case "script":
      return [t.base, ...t.sub ? [t.sub] : [], ...t.sup ? [t.sup] : []];
    case "radical":
      return [t.radicand, ...t.index ? [t.index] : []];
    case "fenced":
      return [t.child];
    case "limit":
      return [t.base, ...t.under ? [t.under] : [], ...t.over ? [t.over] : []];
    case "nary":
      return [...t.sub ? [t.sub] : [], ...t.sup ? [t.sup] : [], t.body];
    case "matrix":
      return t.rows.flat();
    case "phantom":
      return [t.child];
    default:
      return [];
  }
}
function Ot(t) {
  switch (t.type) {
    case "ident":
    case "number":
    case "op":
    case "text":
      return t.text;
    case "space":
      return " ";
    case "frac":
      return `${Ot(t.num)}/${Ot(t.den)}`;
    case "fenced":
      return `${t.open}${Ot(t.child)}${t.close}`;
    case "nary":
      return t.op + ue(t).map(Ot).join("");
    default:
      return ue(t).map(Ot).join("");
  }
}
const fn = /* @__PURE__ */ new Set([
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
function un(t) {
  return fn.has(t.trim().toUpperCase());
}
function pn(t) {
  const e = [], n = /"([^"]*)"|(\S+)/g;
  let o;
  for (; (o = n.exec(t)) !== null; ) e.push(o[1] !== void 0 ? o[1] : o[2]);
  return e;
}
function ce(t) {
  const e = pn(t);
  return { name: e.length > 0 ? e[0].toUpperCase() : "", args: e.slice(1), raw: t };
}
function hn(t) {
  const e = ce(t).name;
  return e.length > 0 && !un(e);
}
const pe = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], he = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], mn = (t) => t.map((e) => ({ text: e.text, style: { ...e.style } })), gn = (t) => t && t !== "arabic" ? `:${t}` : "", wn = (t) => t === "roman" ? " \\* roman" : t === "Roman" ? " \\* ROMAN" : t === "alpha" ? " \\* alphabetic" : t === "Alpha" ? " \\* ALPHABETIC" : "";
function me(t, e) {
  const n = (c, r = 2) => String(c).padStart(r, "0"), o = (t.getHours() + 11) % 12 + 1;
  let i = "", s = 0;
  for (; s < e.length; ) {
    if (e[s] === "'") {
      const d = e.indexOf("'", s + 1);
      if (d < 0) {
        i += e.slice(s + 1);
        break;
      }
      i += e.slice(s + 1, d), s = d + 1;
      continue;
    }
    const c = e.slice(s), r = (d) => c.startsWith(d);
    r("yyyy") ? (i += n(t.getFullYear(), 4), s += 4) : r("yy") ? (i += n(t.getFullYear() % 100), s += 2) : r("MMMM") ? (i += pe[t.getMonth()], s += 4) : r("MMM") ? (i += pe[t.getMonth()].slice(0, 3), s += 3) : r("MM") ? (i += n(t.getMonth() + 1), s += 2) : r("M") ? (i += String(t.getMonth() + 1), s += 1) : r("dddd") ? (i += he[t.getDay()], s += 4) : r("ddd") ? (i += he[t.getDay()].slice(0, 3), s += 3) : r("dd") ? (i += n(t.getDate()), s += 2) : r("d") ? (i += String(t.getDate()), s += 1) : r("HH") ? (i += n(t.getHours()), s += 2) : r("H") ? (i += String(t.getHours()), s += 1) : r("hh") ? (i += n(o), s += 2) : r("h") ? (i += String(o), s += 1) : r("mm") ? (i += n(t.getMinutes()), s += 2) : r("m") ? (i += String(t.getMinutes()), s += 1) : r("ss") ? (i += n(t.getSeconds()), s += 2) : r("s") ? (i += String(t.getSeconds()), s += 1) : r("AM/PM") ? (i += t.getHours() < 12 ? "AM" : "PM", s += 5) : r("am/pm") ? (i += t.getHours() < 12 ? "am" : "pm", s += 5) : (i += e[s], s += 1);
  }
  return i;
}
function bn(t, e, n) {
  const o = Number(t), i = Number(n), s = t.trim() !== "" && n.trim() !== "" && Number.isFinite(o) && Number.isFinite(i), [c, r] = s ? [o, i] : [t, n];
  switch (e) {
    case "=":
      return c === r;
    case "<>":
      return c !== r;
    case "<":
      return c < r;
    case ">":
      return c > r;
    case "<=":
      return c <= r;
    case ">=":
      return c >= r;
  }
}
function kn(t) {
  return mn(bn(t.operandA, t.op, t.operandB) ? t.trueRuns : t.falseRuns);
}
function bi(t, e, n) {
  switch (t.type) {
    case "PAGE":
      return { kind: "token", token: `{page${gn(t.numFmt)}}` };
    case "NUMPAGES":
      return { kind: "token", token: "{pages}" };
    case "DATE":
      return { kind: "runs", runs: [{ text: me(n.now, t.format), style: { ...e } }] };
    case "TIME":
      return { kind: "runs", runs: [{ text: me(n.now, t.format), style: { ...e } }] };
    case "IF":
      return { kind: "runs", runs: kn(t) };
    case "REF":
      return { kind: "runs", runs: [{ text: n.refText?.(t.bookmark) ?? t.bookmark, style: { ...e } }] };
    case "PAGEREF": {
      const o = n.pageRef?.(t.bookmark);
      return { kind: "runs", runs: [{ text: o != null ? String(o) : "?", style: { ...e } }] };
    }
  }
}
const vn = /* @__PURE__ */ new Set(["=", "<>", "<", ">", "<=", ">="]);
function ge(t) {
  if (/\\\*\s*ROMAN\b/.test(t)) return "Roman";
  if (/\\\*\s*roman\b/.test(t)) return "roman";
  if (/\\\*\s*ALPHABETIC\b/.test(t)) return "Alpha";
  if (/\\\*\s*alphabetic\b/.test(t)) return "alpha";
}
function we(t) {
  return t.match(/\\@\s*"([^"]*)"/)?.[1] ?? t.match(/\\@\s*(\S+)/)?.[1];
}
function yn(t, e) {
  switch (t.name) {
    case "PAGE": {
      const n = ge(t.raw);
      return n ? { type: "PAGE", numFmt: n } : { type: "PAGE" };
    }
    case "NUMPAGES": {
      const n = ge(t.raw);
      return n ? { type: "NUMPAGES", numFmt: n } : { type: "NUMPAGES" };
    }
    case "DATE":
      return { type: "DATE", format: we(t.raw) ?? "M/d/yyyy" };
    case "TIME":
      return { type: "TIME", format: we(t.raw) ?? "h:mm AM/PM" };
    case "IF": {
      const [n, o, i, s, c] = t.args;
      return n === void 0 || o === void 0 || i === void 0 || !vn.has(o) ? void 0 : {
        type: "IF",
        operandA: n,
        op: o,
        operandB: i,
        trueRuns: [{ text: s ?? "", style: { ...e } }],
        falseRuns: [{ text: c ?? "", style: { ...e } }]
      };
    }
    case "REF":
    case "PAGEREF": {
      const n = t.args.find((o) => !o.startsWith("\\"));
      return n ? { type: t.name, bookmark: n } : void 0;
    }
    default:
      return;
  }
}
function ki(t) {
  switch (t.type) {
    case "PAGE":
      return ` PAGE${wn(t.numFmt)} \\* MERGEFORMAT `;
    case "NUMPAGES":
      return " NUMPAGES \\* MERGEFORMAT ";
    case "DATE":
      return ` DATE \\@ "${t.format}" `;
    case "TIME":
      return ` TIME \\@ "${t.format}" `;
    case "IF":
      return ` IF ${t.operandA} ${t.op} ${t.operandB} "${le(t.trueRuns)}" "${le(t.falseRuns)}" `;
    case "REF":
      return ` REF ${t.bookmark} \\h `;
    case "PAGEREF":
      return ` PAGEREF ${t.bookmark} \\h `;
  }
}
const Et = (t) => {
  const e = t.indexOf(":");
  return e === -1 ? t : t.slice(e + 1);
}, ct = (t) => t.children.filter(rn), ht = (t, e) => ct(t).find((n) => Et(n.tagName) === e), vi = (t) => {
  let e = "";
  for (const n of t.children) typeof n == "string" && (e += n);
  return e.trim();
}, Zt = (t, e) => {
  const n = t.attributes[e];
  return n === void 0 ? void 0 : n ?? "";
}, yt = (t, e) => {
  const n = ht(t, e);
  if (n)
    return Zt(n, "m:val") ?? Zt(n, "w:val") ?? "";
}, ne = (t, e) => {
  const n = ht(t, e);
  if (!n) return !1;
  const o = Zt(n, "m:val") ?? Zt(n, "w:val");
  return o === void 0 || !["0", "false", "off"].includes(o);
}, _ = (t) => t / 15, Xt = (t) => t * 2 / 3, mt = (t) => t / 9525, Sn = (t) => t / 240, M = (t) => Math.round(t * 100) / 100, jt = (t) => Math.round(t * 1e4) / 1e4, $t = (t) => ({
  top: M(_(t.top)),
  right: M(_(t.right)),
  bottom: M(_(t.bottom)),
  left: M(_(t.left))
}), Tn = [
  ["top", "w:top"],
  ["left", "w:left"],
  ["bottom", "w:bottom"],
  ["right", "w:right"],
  ["insideH", "w:insideH"],
  ["insideV", "w:insideV"]
];
function Qt(t) {
  if (!t) return;
  const e = {};
  for (const [n, o] of Tn) {
    const i = u(t, o);
    if (!i) continue;
    const s = { val: m(i, "w:val") ?? "single" }, c = k(i, "w:sz");
    c !== void 0 && (s.sizeEighthPt = c);
    const r = m(i, "w:color");
    r && (s.color = r), e[n] = s;
  }
  return Object.keys(e).length > 0 ? e : void 0;
}
function Wt(t) {
  if (!t) return;
  const e = m(t, "w:fill");
  if (e && e !== "auto") return `#${e.toLowerCase()}`;
  const n = m(t, "w:val"), o = m(t, "w:color");
  return n && n !== "clear" && n !== "nil" && o && o !== "auto" ? `#${o.toLowerCase()}` : null;
}
function Pn(t, e) {
  return t ? e ? { ...t, ...e } : t : e;
}
function xn(t, e) {
  const n = (d, f, p) => (
    // Cell edges are named directly; the table/style layers use the named edge
    // on the boundary and the inside edge between cells.
    t.cell?.[d] ?? t.table?.[p ? d : f] ?? t.style?.[p ? d : f]
  ), o = {}, i = at(n("top", "insideH", e.top));
  i && (o.top = i);
  const s = at(n("bottom", "insideH", e.bottom));
  s && (o.bottom = s);
  const c = at(n("left", "insideV", e.left));
  c && (o.left = c);
  const r = at(n("right", "insideV", e.right));
  return r && (o.right = r), o;
}
function En(t) {
  if (!t) return;
  const e = {}, n = at(t.top);
  n && (e.top = n);
  const o = at(t.right);
  o && (e.right = o);
  const i = at(t.bottom);
  i && (e.bottom = i);
  const s = at(t.left);
  return s && (e.left = s), Object.keys(e).length > 0 ? e : void 0;
}
function In(t) {
  if (!t) return;
  const e = {}, n = at(t.top);
  n && (e.top = n);
  const o = at(t.right);
  o && (e.right = o);
  const i = at(t.bottom);
  i && (e.bottom = i);
  const s = at(t.left);
  s && (e.left = s);
  const c = at(t.insideH);
  c && (e.insideH = c);
  const r = at(t.insideV);
  return r && (e.insideV = r), Object.keys(e).length > 0 ? e : void 0;
}
function An(t) {
  if (!t) return;
  const e = {}, n = at(t.top);
  n && (e.top = n);
  const o = at(t.right);
  o && (e.right = o);
  const i = at(t.bottom);
  i && (e.bottom = i);
  const s = at(t.left);
  s && (e.left = s);
  const c = at(t.between);
  return c && (e.between = c), Object.keys(e).length > 0 ? e : void 0;
}
function Mn(t) {
  return at(t);
}
function at(t) {
  if (!t || t.val === "nil" || t.val === "none") return;
  const e = M(Math.max(0.5, (t.sizeEighthPt ?? 4) / 6)), o = { color: !t.color || t.color === "auto" ? "#000000" : `#${t.color.toLowerCase()}`, widthPx: e }, i = Fn(t.val);
  return i !== "single" && (o.style = i), o;
}
function Fn(t) {
  return t === "double" ? "double" : /dash/i.test(t) ? "dashed" : /dot/i.test(t) ? "dotted" : "single";
}
const Mt = (t, e) => {
  const n = t.get(e);
  return n ? m(n, "w:val") : void 0;
};
function Ft(t) {
  const e = De(t), n = {}, o = Mt(e, "w:rStyle");
  o && (n.styleId = o);
  const i = z(e.get("w:b"));
  i !== void 0 && (n.bold = i);
  const s = z(e.get("w:i"));
  s !== void 0 && (n.italic = s);
  const c = z(e.get("w:strike"));
  c !== void 0 && (n.strikethrough = c);
  const r = e.get("w:u");
  if (r) {
    const j = m(r, "w:val");
    n.underline = j !== "none", n.underline && j && j !== "single" && (n.underlineStyle = j);
    const Y = m(r, "w:color");
    Y && (n.underlineColor = Y);
    const U = m(r, "w:themeColor");
    U && (n.underlineColorTheme = U);
  }
  const d = e.get("w:color");
  if (d) {
    const j = m(d, "w:val");
    j && (n.color = j);
    const Y = m(d, "w:themeColor");
    Y && (n.colorTheme = Y);
    const U = m(d, "w:themeTint");
    U && (n.colorThemeTint = U);
    const O = m(d, "w:themeShade");
    O && (n.colorThemeShade = O);
  }
  const f = k(e.get("w:sz"), "w:val");
  f !== void 0 && (n.sizeHalfPoints = f);
  const p = k(e.get("w:spacing"), "w:val");
  p !== void 0 && (n.letterSpacingTwips = p);
  const l = e.get("w:rFonts");
  if (l) {
    const j = m(l, "w:ascii");
    j && (n.fontAscii = j);
    const Y = m(l, "w:asciiTheme");
    Y && (n.fontThemeAscii = Y);
    const U = m(l, "w:hAnsi");
    U && (n.fontHAnsi = U);
    const O = m(l, "w:hAnsiTheme");
    O && (n.fontThemeHAnsi = O);
    const J = m(l, "w:cs");
    J && (n.fontCs = J);
    const et = m(l, "w:cstheme");
    et && (n.fontThemeCs = et);
    const Z = m(l, "w:eastAsia");
    Z && (n.fontEastAsia = Z);
    const G = m(l, "w:eastAsiaTheme");
    G && (n.fontThemeEastAsia = G);
  }
  const h = Mt(e, "w:highlight");
  h === "none" ? n.highlight = null : h && (n.highlight = h);
  const g = Mt(e, "w:vertAlign");
  g && (n.vertAlign = g);
  const y = z(e.get("w:vanish"));
  y !== void 0 && (n.vanish = y);
  const T = z(e.get("w:caps"));
  T !== void 0 && (n.caps = T);
  const E = z(e.get("w:smallCaps"));
  E !== void 0 && (n.smallCaps = E);
  const I = z(e.get("w:rtl"));
  I !== void 0 && (n.rtl = I);
  const C = z(e.get("w:dstrike"));
  C !== void 0 && (n.doubleStrikethrough = C);
  const F = k(e.get("w:position"), "w:val");
  F !== void 0 && (n.positionHalfPoints = F);
  const K = k(e.get("w:kern"), "w:val");
  K !== void 0 && (n.kerningHalfPoints = K);
  const W = e.get("w:w");
  if (W) {
    const j = m(W, "w:val");
    if (j !== void 0) {
      const Y = Number(j.replace("%", ""));
      Number.isFinite(Y) && Y > 0 && (n.widthScalePct = Y);
    }
  }
  const dt = Mt(e, "w:em");
  dt && dt !== "none" && (n.emphasisMark = dt);
  const q = z(e.get("w:outline"));
  q !== void 0 && (n.outline = q);
  const lt = z(e.get("w:shadow"));
  lt !== void 0 && (n.shadow = lt);
  const pt = z(e.get("w:emboss"));
  pt !== void 0 && (n.emboss = pt);
  const St = z(e.get("w:imprint"));
  St !== void 0 && (n.imprint = St);
  const ft = z(e.get("w:snapToGrid"));
  ft !== void 0 && (n.snapToGrid = ft);
  const wt = e.get("w:lang");
  if (wt) {
    const j = {}, Y = m(wt, "w:val");
    Y && (j.val = Y);
    const U = m(wt, "w:eastAsia");
    U && (j.eastAsia = U);
    const O = m(wt, "w:bidi");
    O && (j.bidi = O), (j.val !== void 0 || j.eastAsia !== void 0 || j.bidi !== void 0) && (n.lang = j);
  }
  const bt = e.get("w:bdr");
  if (bt) {
    const j = { val: m(bt, "w:val") ?? "single" }, Y = k(bt, "w:sz");
    Y !== void 0 && (j.sizeEighthPt = Y);
    const U = m(bt, "w:color");
    U && (j.color = U), n.runBorder = j;
  }
  const vt = k(e.get("w:fitText"), "w:val");
  return vt !== void 0 && (n.fitTextTwips = vt), n;
}
const Rn = {
  left: "left",
  start: "left",
  center: "center",
  right: "right",
  end: "right",
  both: "justify",
  distribute: "justify"
};
function Yt(t, e) {
  const n = De(t), o = {}, i = Mt(n, "w:pStyle");
  i && (o.styleId = i);
  const s = Mt(n, "w:jc"), c = s !== void 0 ? Rn[s] : void 0;
  c && (o.align = c);
  const r = n.get("w:spacing");
  if (r) {
    const O = k(r, "w:before");
    O !== void 0 && (o.spaceBeforeTwips = O);
    const J = k(r, "w:after");
    J !== void 0 && (o.spaceAfterTwips = J);
    const et = m(r, "w:beforeAutospacing");
    et !== void 0 && (o.spaceBeforeAuto = et !== "0" && et !== "false");
    const Z = m(r, "w:afterAutospacing");
    Z !== void 0 && (o.spaceAfterAuto = Z !== "0" && Z !== "false");
    const G = k(r, "w:line"), nt = m(r, "w:lineRule") ?? "auto";
    G !== void 0 && (nt === "exact" || nt === "atLeast" && G > 0 ? (o.lineRule = nt, o.lineExactTwips = G) : nt === "auto" && (o.lineRule = "auto", o.lineHeight = Sn(G)));
  }
  const d = n.get("w:ind");
  if (d) {
    const O = k(d, "w:left") ?? k(d, "w:start");
    O !== void 0 && (o.indentLeftTwips = O);
    const J = k(d, "w:right") ?? k(d, "w:end");
    J !== void 0 && (o.indentRightTwips = J);
    const et = k(d, "w:firstLine"), Z = k(d, "w:hanging");
    et !== void 0 ? o.indentFirstLineTwips = et : Z !== void 0 && (o.indentFirstLineTwips = -Z);
  }
  const f = z(n.get("w:keepNext"));
  f !== void 0 && (o.keepWithNext = f);
  const p = z(n.get("w:keepLines"));
  p !== void 0 && (o.keepLinesTogether = p);
  const l = z(n.get("w:contextualSpacing"));
  l !== void 0 && (o.contextualSpacing = l);
  const h = z(n.get("w:bidi"));
  h !== void 0 && (o.direction = h ? "rtl" : "ltr");
  const g = n.get("w:tabs");
  if (g) {
    const O = [];
    for (const J of rt(g, "w:tab")) {
      const et = k(J, "w:pos"), Z = m(J, "w:val");
      if (et === void 0 || Z === "bar") continue;
      const G = { posTwips: et };
      Z && (G.val = Z);
      const nt = m(J, "w:leader");
      nt && (G.leader = nt), O.push(G);
    }
    O.length > 0 && (o.tabStops = O);
  }
  const y = z(n.get("w:pageBreakBefore"));
  y !== void 0 && (o.pageBreakBefore = y);
  const T = Mt(n, "w:outlineLvl");
  if (T !== void 0) {
    const O = Number(T);
    Number.isFinite(O) && O >= 0 && O <= 8 && (o.outlineLevel = O);
  }
  const E = n.get("w:numPr");
  if (E) {
    const O = gt(E, "w:numId");
    O !== void 0 && (o.list = O === "0" ? null : { numId: O, level: k(u(E, "w:ilvl"), "w:val") ?? 0 });
  }
  const I = n.get("w:pBdr");
  if (I) {
    const O = {}, J = (et, Z) => {
      const G = u(I, Z);
      if (!G) return;
      const nt = { val: m(G, "w:val") ?? "single" }, a = k(G, "w:sz");
      a !== void 0 && (nt.sizeEighthPt = a);
      const b = m(G, "w:color");
      b && (nt.color = b), O[et] = nt;
    };
    J("top", "w:top"), J("left", "w:left"), J("bottom", "w:bottom"), J("right", "w:right"), J("between", "w:between"), o.borders = O, o.bordersSpecified = !0;
  }
  const C = Wt(n.get("w:shd"));
  C !== void 0 && (o.shd = C);
  const F = z(n.get("w:widowControl"));
  F !== void 0 && (o.widowControl = F);
  const K = z(n.get("w:suppressLineNumbers"));
  K !== void 0 && (o.suppressLineNumbers = K);
  const W = Mt(n, "w:textAlignment");
  (W === "top" || W === "center" || W === "bottom" || W === "baseline") && (o.textAlignment = W);
  const dt = z(n.get("w:mirrorIndents"));
  dt !== void 0 && (o.mirrorIndents = dt);
  const q = z(n.get("w:adjustRightInd"));
  q !== void 0 && (o.adjustRightInd = q);
  const lt = z(n.get("w:snapToGrid"));
  lt !== void 0 && (o.snapToGrid = lt);
  const pt = z(n.get("w:suppressAutoHyphens"));
  pt !== void 0 && (o.suppressAutoHyphens = pt);
  const St = z(n.get("w:kinsoku"));
  St !== void 0 && (o.kinsoku = St);
  const ft = z(n.get("w:overflowPunct"));
  ft !== void 0 && (o.overflowPunct = ft);
  const wt = z(n.get("w:wordWrap"));
  wt !== void 0 && (o.wordWrap = wt);
  const bt = z(n.get("w:topLinePunct"));
  bt !== void 0 && (o.topLinePunct = bt);
  const vt = z(n.get("w:autoSpaceDE"));
  vt !== void 0 && (o.autoSpaceDE = vt);
  const j = z(n.get("w:autoSpaceDN"));
  j !== void 0 && (o.autoSpaceDN = j);
  const Y = n.get("w:rPr");
  Y && (o.markRunProps = Ft(Y));
  const U = n.get("w:sectPr");
  if (U) {
    const O = gt(U, "w:type");
    o.sectionBreak = O === "continuous" ? "continuous" : "page", (O === "evenPage" || O === "oddPage") && (o.sectionBreakType = O);
    const J = Ge(u(U, "w:lnNumType"));
    J && (o.sectionLineNumbering = J);
    const et = u(U, "w:pgSz"), Z = k(et, "w:w"), G = k(et, "w:h");
    Z !== void 0 && G !== void 0 && (o.sectionPgSize = { w: Z, h: G });
    const nt = u(U, "w:pgMar");
    if (nt) {
      const N = k(nt, "w:top"), S = k(nt, "w:right"), P = k(nt, "w:bottom"), v = k(nt, "w:left");
      N !== void 0 && S !== void 0 && P !== void 0 && v !== void 0 && (o.sectionMarginTwips = { top: N, right: S, bottom: P, left: v });
      const x = k(nt, "w:header");
      x !== void 0 && (o.sectionHeaderDistTwips = x);
      const H = k(nt, "w:footer");
      H !== void 0 && (o.sectionFooterDistTwips = H);
    }
    const a = u(U, "w:cols");
    if (a) {
      const N = rt(a, "w:col"), S = k(a, "w:num") ?? (N.length > 1 ? N.length : 1);
      if (S > 1) {
        o.sectionColumns = { count: S };
        const P = k(a, "w:space");
        if (P !== void 0 && (o.sectionColumns.spaceTwips = P), (m(a, "w:sep") === "1" || m(a, "w:sep") === "true") && (o.sectionColumns.sep = !0), N.length === S) {
          const v = N.map((x) => ({
            wTwips: k(x, "w:w") ?? 0,
            spaceTwips: k(x, "w:space") ?? 0
          }));
          v.some((x) => x.wTwips > 0) && (o.sectionColumns.cols = v);
        }
      }
    }
    const b = u(U, "w:pgBorders");
    if (b) {
      const S = { offsetFrom: m(b, "w:offsetFrom") === "text" ? "text" : "page" }, P = (v) => {
        const x = u(b, "w:" + v);
        if (!x) return;
        const H = k(x, "w:sz"), $ = k(x, "w:space"), B = m(x, "w:color");
        S[v] = {
          style: m(x, "w:val") ?? "single",
          ...H !== void 0 ? { sz: H } : {},
          ...$ !== void 0 ? { space: $ } : {},
          ...B !== void 0 ? { color: B } : {}
        };
      };
      P("top"), P("right"), P("bottom"), P("left"), (S.top || S.right || S.bottom || S.left) && (o.sectionPgBorders = S);
    }
    const D = k(u(U, "w:pgNumType"), "w:start");
    D !== void 0 && (o.sectionPageNumberStart = D), (rt(U, "w:headerReference").length > 0 || rt(U, "w:footerReference").length > 0) && (o.sectionHasBands = !0);
  }
  return o;
}
function Ge(t) {
  if (!t) return;
  const e = {}, n = k(t, "w:countBy");
  n !== void 0 && (e.countBy = n);
  const o = k(t, "w:start");
  o !== void 0 && (e.start = o);
  const i = k(t, "w:distance");
  i !== void 0 && (e.distanceTwips = i);
  const s = m(t, "w:restart");
  return (s === "continuous" || s === "newPage" || s === "newSection") && (e.restart = s), e;
}
const zt = { colors: /* @__PURE__ */ new Map() }, Cn = {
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
function be(t, e) {
  return t.colors.get(Cn[e] ?? e);
}
function _t(t, e) {
  const n = e.startsWith("major");
  if (!(!n && !e.startsWith("minor")))
    return e.endsWith("EastAsia") ? n ? t.majorEastAsia : t.minorEastAsia : e.endsWith("Bidi") ? n ? t.majorComplexScript : t.minorComplexScript : n ? t.majorLatin : t.minorLatin;
}
function Bn(t, e, n) {
  const o = We(t);
  if (!o) return t;
  let [i, s, c] = o;
  const r = ke(e), d = ke(n);
  if (r !== void 0) {
    const f = (p) => Math.round(p * r + 255 * (1 - r));
    [i, s, c] = [f(i), f(s), f(c)];
  } else d !== void 0 && ([i, s, c] = [Math.round(i * d), Math.round(s * d), Math.round(c * d)]);
  return Lt(i) + Lt(s) + Lt(c);
}
function We(t) {
  if (/^[0-9a-fA-F]{6}$/.test(t))
    return [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)];
}
function ke(t) {
  if (!(!t || !/^[0-9a-fA-F]{1,2}$/.test(t)))
    return parseInt(t, 16) / 255;
}
const Lt = (t) => Math.max(0, Math.min(255, t)).toString(16).padStart(2, "0");
function Nn(t) {
  const e = { colors: /* @__PURE__ */ new Map() }, n = Tt(At(t, "theme"), "a:theme"), o = n && u(n, "a:themeElements");
  if (!o) return e;
  const i = u(o, "a:fontScheme");
  if (i) {
    const c = u(i, "a:majorFont"), r = u(i, "a:minorFont"), d = (f, p, l, h) => {
      if (!f) return;
      const g = (y, T) => {
        const E = Ln(u(f, y));
        E && (e[T] = E);
      };
      g("a:latin", p), g("a:ea", l), g("a:cs", h);
    };
    d(c, "majorLatin", "majorEastAsia", "majorComplexScript"), d(r, "minorLatin", "minorEastAsia", "minorComplexScript");
  }
  const s = u(o, "a:clrScheme");
  if (s)
    for (const c of st(s)) {
      const r = c.tagName.replace(/^a:/, ""), d = u(c, "a:srgbClr"), f = u(c, "a:sysClr"), p = (d && m(d, "val")) ?? (f && m(f, "lastClr"));
      p && e.colors.set(r, p);
    }
  return e;
}
function Ln(t) {
  return t && m(t, "typeface") || void 0;
}
const On = { bg1: "lt1", tx1: "dk1", bg2: "lt2", tx2: "dk2" };
function Dn(t, e) {
  if (!t) return;
  let n, o;
  if (o = u(t, "a:srgbClr")) n = m(o, "val");
  else if (o = u(t, "a:schemeClr")) {
    const d = m(o, "val");
    d && (n = e.colors.get(On[d] ?? d));
  } else (o = u(t, "a:sysClr")) && (n = m(o, "lastClr"));
  const i = n !== void 0 ? We(n) : void 0;
  if (!o || !i) return;
  let [s, c, r] = i;
  for (const d of st(o)) {
    const f = Number(m(d, "val"));
    if (!Number.isFinite(f)) continue;
    const p = f / 1e5;
    switch (d.tagName) {
      case "a:lumMod":
      case "a:lumOff": {
        const [l, h, g] = Hn(s, c, r), y = d.tagName === "a:lumMod" ? g * p : g + p;
        [s, c, r] = Gn(l, h, Math.min(1, Math.max(0, y)));
        break;
      }
      case "a:shade":
        [s, c, r] = [s * p, c * p, r * p];
        break;
      case "a:tint":
        [s, c, r] = [s * p + 255 * (1 - p), c * p + 255 * (1 - p), r * p + 255 * (1 - p)];
        break;
    }
  }
  return (Lt(Math.round(s)) + Lt(Math.round(c)) + Lt(Math.round(r))).toLowerCase();
}
function Hn(t, e, n) {
  const [o, i, s] = [t / 255, e / 255, n / 255], c = Math.max(o, i, s), r = Math.min(o, i, s), d = (c + r) / 2;
  if (c === r) return [0, 0, d];
  const f = c - r, p = d > 0.5 ? f / (2 - c - r) : f / (c + r);
  return [(c === o ? (i - s) / f + (i < s ? 6 : 0) : c === i ? (s - o) / f + 2 : (o - i) / f + 4) / 6, p, d];
}
function Gn(t, e, n) {
  if (e === 0) return [n * 255, n * 255, n * 255];
  const o = n < 0.5 ? n * (1 + e) : n + e - n * e, i = 2 * n - o, s = (c) => {
    const r = c < 0 ? c + 1 : c > 1 ? c - 1 : c;
    return r < 1 / 6 ? i + (o - i) * 6 * r : r < 1 / 2 ? o : r < 2 / 3 ? i + (o - i) * (2 / 3 - r) * 6 : i;
  };
  return [s(t + 1 / 3) * 255, s(t) * 255, s(t - 1 / 3) * 255];
}
function ie(t) {
  const e = Et(t.tagName) === "oMathPara" ? ht(t, "oMath") ?? t : t;
  return xt(ct(e));
}
const Wn = /^[^\p{L}\p{N}\s]+$/u, zn = (t) => Et(t.tagName).endsWith("Pr");
function xt(t) {
  return { type: "row", children: t.filter((e) => !zn(e)).map(Vn) };
}
function X(t, e) {
  const n = ht(t, e);
  return n ? xt(ct(n)) : He();
}
function ve(t) {
  return t.type === "row" && t.children.length === 1 ? t.children[0] : void 0;
}
function jn(t, e) {
  const n = e ?? ",";
  if (n.length === 0) return t;
  const o = [];
  return t.forEach((i, s) => {
    s > 0 && o.push({ type: "op", text: n[(s - 1) % n.length] }), o.push(i);
  }), o;
}
function $n(t) {
  let e = "";
  for (const n of ct(t))
    if (Et(n.tagName) === "t")
      for (const o of n.children) typeof o == "string" && (e += o);
  return e;
}
function _n(t) {
  switch (t) {
    case "b":
      return "bold";
    case "bi":
      return "bold-italic";
    case "p":
      return "normal";
    default:
      return;
  }
}
function ye(t, e) {
  const n = t === "b" || t === "bi";
  switch (e) {
    case "double-struck":
      return "double-struck";
    case "fraktur":
      return n ? "bold-fraktur" : "fraktur";
    case "script":
      return n ? "bold-script" : "script";
    case "sans-serif":
      return t === "bi" ? "sans-serif-bold-italic" : t === "i" ? "sans-serif-italic" : t === "b" ? "bold-sans-serif" : "sans-serif";
    case "monospace":
      return "monospace";
    default:
      return _n(t);
  }
}
function Un(t) {
  const e = $n(t), n = ht(t, "rPr"), o = n ? yt(n, "sty") : void 0, i = n ? yt(n, "scr") : void 0;
  if (e.length > 0 && /^\s+$/.test(e)) return { type: "space", widthEm: e.length * 0.25 };
  if (/^[0-9]+([.,][0-9]+)?$/.test(e)) {
    const s = ye(o, i) ?? (o === "i" ? "italic" : void 0);
    return { type: "number", text: e, ...s && s !== "normal" ? { variant: s } : {} };
  }
  if (e.length > 0 && Wn.test(e)) return { type: "op", text: e };
  if (/\p{L}/u.test(e)) {
    const s = ye(o, i);
    return { type: "ident", text: e, ...s ? { variant: s } : {} };
  }
  return { type: "text", text: e };
}
function Vn(t) {
  switch (Et(t.tagName)) {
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
      return xt(ct(t));
    case "r":
      return Un(t);
    case "f": {
      const e = ht(t, "fPr"), n = e ? yt(e, "type") : void 0;
      return {
        type: "frac",
        num: X(t, "num"),
        den: X(t, "den"),
        ...n === "skw" ? { bevelled: !0 } : {},
        ...n === "noBar" || n === "lin" ? { thickness: "0" } : {}
      };
    }
    case "sSup":
      return { type: "script", base: X(t, "e"), sup: X(t, "sup") };
    case "sSub":
      return { type: "script", base: X(t, "e"), sub: X(t, "sub") };
    case "sSubSup":
      return { type: "script", base: X(t, "e"), sub: X(t, "sub"), sup: X(t, "sup") };
    case "sPre":
      return { type: "script", base: X(t, "e"), sub: X(t, "sub"), sup: X(t, "sup") };
    case "rad": {
      const e = ht(t, "radPr"), n = e ? ne(e, "degHide") : !1, o = ht(t, "deg"), i = !n && o !== void 0 && ct(o).length > 0;
      return {
        type: "radical",
        radicand: X(t, "e"),
        ...i ? { index: X(t, "deg") } : {}
      };
    }
    case "d": {
      const e = ht(t, "dPr"), n = e ? yt(e, "begChr") : void 0, o = e ? yt(e, "endChr") : void 0, i = e ? yt(e, "sepChr") : void 0, s = ct(t).filter((r) => Et(r.tagName) === "e").map((r) => xt(ct(r))), c = s.length <= 1 ? s[0] ?? He() : { type: "row", children: jn(s, i) };
      return {
        type: "fenced",
        open: n ?? "(",
        close: o ?? ")",
        child: c
      };
    }
    case "nary": {
      const e = ht(t, "naryPr"), n = (e ? yt(e, "chr") : void 0) ?? "∫", o = e ? ne(e, "subHide") : !1, i = e ? ne(e, "supHide") : !1, s = ht(t, "sub"), c = ht(t, "sup"), r = !o && s && ct(s).length > 0 ? xt(ct(s)) : void 0, d = !i && c && ct(c).length > 0 ? xt(ct(c)) : void 0;
      return {
        type: "nary",
        op: n,
        ...r ? { sub: r } : {},
        ...d ? { sup: d } : {},
        body: X(t, "e")
      };
    }
    case "limLow": {
      const e = X(t, "e"), n = X(t, "lim"), o = ve(e);
      return o && o.type === "limit" && o.over && !o.under && !o.accent ? { type: "limit", base: o.base, under: n, over: o.over } : { type: "limit", base: e, under: n };
    }
    case "limUpp": {
      const e = X(t, "e"), n = X(t, "lim"), o = ve(e);
      return o && o.type === "limit" && o.under && !o.over && !o.accent ? { type: "limit", base: o.base, under: o.under, over: n } : { type: "limit", base: e, over: n };
    }
    case "acc": {
      const e = ht(t, "accPr"), n = (e ? yt(e, "chr") : void 0) ?? "̂";
      return { type: "limit", base: X(t, "e"), over: { type: "op", text: n }, accent: !0 };
    }
    case "bar": {
      const e = ht(t, "barPr"), n = e ? yt(e, "pos") : "top", o = { type: "op", text: n === "bot" ? "_" : "‾", stretchy: !0 };
      return n === "bot" ? { type: "limit", base: X(t, "e"), under: o } : { type: "limit", base: X(t, "e"), over: o };
    }
    case "groupChr": {
      const e = ht(t, "groupChrPr"), n = (e ? yt(e, "chr") : void 0) ?? "⏟", o = e ? yt(e, "pos") : "bot", i = { type: "op", text: n, stretchy: !0 };
      return o === "top" ? { type: "limit", base: X(t, "e"), over: i } : { type: "limit", base: X(t, "e"), under: i };
    }
    case "func":
      return { type: "row", children: [X(t, "fName"), X(t, "e")] };
    case "phant":
      return { type: "phantom", child: X(t, "e") };
    case "box":
    case "borderBox":
      return X(t, "e");
    case "eqArr":
      return { type: "matrix", rows: ct(t).filter((n) => Et(n.tagName) === "e").map((n) => [xt(ct(n))]) };
    case "m":
      return Xn(t);
    default:
      return ct(t).length ? xt(ct(t)) : { type: "unknown" };
  }
}
function Xn(t) {
  const e = [];
  for (const n of ct(t))
    Et(n.tagName) === "mr" && e.push(ct(n).filter((o) => Et(o.tagName) === "e").map((o) => xt(ct(o))));
  return { type: "matrix", rows: e };
}
const te = () => ({ depth: 0, topInstr: "", openId: null, markBlock: null, next: { n: 0 }, registry: {} });
function Se(t) {
  const e = t.fieldTrack;
  if (e.openId !== null || !hn(e.topInstr)) return;
  const n = `field${e.next.n++}`;
  e.registry[n] = { id: n, instruction: e.topInstr, name: ce(e.topInstr).name, kind: "custom" }, e.openId = n, e.markBlock = n;
}
function Te(t) {
  let e = 0;
  for (const n of t)
    n.kind === "run" ? e += n.text.length : n.kind === "break" && (e += 1);
  return e;
}
function Yn(t, e, n, o = zt) {
  const i = Tt(At(t, e), "w:document"), s = i && u(i, "w:body");
  if (!s)
    throw new Nt("MALFORMED_XML", `${e} has no w:document/w:body root.`);
  const c = {}, r = { warnings: n, theme: o, fieldTokens: !1, sdts: c, nextSdt: { n: 0 }, blockSdtStack: [], inlineSdtStack: [], pendingBookmarks: [], currentBookmarks: null, pendingMarkers: [], currentMarkers: null, trackFields: !0, fieldTrack: te() }, d = [];
  It(st(s), d, r);
  const f = u(s, "w:sectPr"), p = f ? Eo(f) : null, l = i ? u(i, "w:background") : void 0, h = l ? m(l, "w:color") : void 0, g = h && h !== "auto" ? h : void 0, y = r.fieldTrack.registry, T = Object.keys(y).length > 0 ? { blocks: d, section: p, sdts: c, fields: y } : { blocks: d, section: p, sdts: c };
  return g && (T.pageColorHex = g), T;
}
function qn(t, e, n, o = {}, i = zt) {
  const s = At(t, e), c = Tt(s, "w:hdr") ?? Tt(s, "w:ftr");
  if (!c)
    throw new Nt("MALFORMED_XML", `${e} has no w:hdr/w:ftr root.`);
  const r = { warnings: n, theme: i, fieldTokens: !0, sdts: o, nextSdt: { n: Object.keys(o).length }, blockSdtStack: [], inlineSdtStack: [], pendingBookmarks: [], currentBookmarks: null, pendingMarkers: [], currentMarkers: null, trackFields: !1, fieldTrack: te() }, d = [];
  return It(st(c), d, r), d;
}
const Kn = /* @__PURE__ */ new Set(["_GoBack", "_Toc_Placeholder"]);
function ze(t) {
  const e = m(t, "w:name");
  return e && !Kn.has(e) ? e : null;
}
function Pe(t) {
  const e = u(t, "m:oMathParaPr"), n = e ? u(e, "m:jc") : void 0, o = n ? m(n, "m:val") : void 0;
  if (o === "left" || o === "right") return o;
  if (o === "center" || o === "centerGroup") return "center";
}
function Jn(t) {
  const e = u(t, "w:pPr"), n = e ? u(e, "w:rPr") : void 0, o = n ? u(n, "w:sz") : void 0, i = o ? Number(m(o, "w:val")) : NaN;
  if (!Number.isFinite(i) || i <= 0) return;
  const s = Xt(i) / dn;
  return Math.abs(s - 1) < 0.02 ? void 0 : s;
}
function It(t, e, n) {
  for (const o of t)
    switch (n.trackFields && (n.fieldTrack.markBlock = n.fieldTrack.openId), o.tagName) {
      case "w:p": {
        const i = u(o, "m:oMathPara");
        if (i) {
          const c = Pe(i), r = { kind: "math", root: ie(i), display: !0 };
          c && (r.align = c);
          const d = Jn(o);
          d !== void 0 && (r.scale = d), n.trackFields && n.fieldTrack.markBlock && (r.fieldId = n.fieldTrack.markBlock), n.blockSdtStack.length && (r.sdtPath = [...n.blockSdtStack]), e.push(r);
          break;
        }
        const s = Zn(o, n);
        n.trackFields && n.fieldTrack.markBlock && (s.fieldId = n.fieldTrack.markBlock), n.blockSdtStack.length && (s.sdtPath = [...n.blockSdtStack]), e.push(s);
        break;
      }
      case "w:tbl": {
        const i = Po(o, n);
        n.trackFields && n.fieldTrack.markBlock && (i.fieldId = n.fieldTrack.markBlock), n.blockSdtStack.length && (i.sdtPath = [...n.blockSdtStack]), e.push(i);
        break;
      }
      case "w:sdt": {
        const i = u(o, "w:sdtContent");
        if (!i) break;
        const s = qe(u(o, "w:sdtPr"));
        if (!s) {
          n.warnings.add("sdt-unwrapped", "Content controls were unwrapped to their content."), It(st(i), e, n);
          break;
        }
        const c = `sdt${n.nextSdt.n++}`;
        n.sdts[c] = s, n.blockSdtStack.push(c), It(st(i), e, n), n.blockSdtStack.pop();
        break;
      }
      case "w:bookmarkStart": {
        const i = ze(o), s = m(o, "w:id");
        i && (n.pendingBookmarks.push(i), s && n.pendingMarkers.push({ id: s, name: i, kind: "start", offset: 0, inlineIndex: 0 }));
        break;
      }
      case "w:bookmarkEnd": {
        const i = m(o, "w:id");
        i && n.pendingMarkers.push({ id: i, kind: "end", offset: 0, inlineIndex: 0 });
        break;
      }
      case "m:oMathPara": {
        const i = Pe(o), s = { kind: "math", root: ie(o), display: !0 };
        i && (s.align = i), n.trackFields && n.fieldTrack.markBlock && (s.fieldId = n.fieldTrack.markBlock), n.blockSdtStack.length && (s.sdtPath = [...n.blockSdtStack]), e.push(s);
        break;
      }
    }
}
function Zn(t, e) {
  const n = u(t, "w:pPr"), o = n ? Yt(n, e.warnings) : {}, i = [], s = e.pendingBookmarks;
  e.pendingBookmarks = [], e.currentBookmarks = s;
  const c = e.pendingMarkers;
  e.pendingMarkers = [], e.currentMarkers = c;
  const r = { depth: 0, instr: "", suppressResult: !1 };
  Ct(st(t), i, e, r), e.currentBookmarks = null, e.currentMarkers = null;
  const d = { kind: "paragraph", props: o, inlines: i };
  s.length > 0 && (d.bookmarks = s), c.length > 0 && (d.bookmarkMarkers = c), r.tocInstr !== void 0 && (d.tocField = r.tocInstr);
  const f = m(t, "w14:paraId");
  f && (d.paraId = f);
  const p = m(t, "w14:textId");
  return p && (d.textId = p), d;
}
const Qn = /* @__PURE__ */ new Set(["PAGE", "NUMPAGES", "DATE", "TIME", "IF", "REF", "PAGEREF"]), to = { fontFamily: "", fontSizePx: 16, bold: !1, italic: !1, underline: !1, strikethrough: !1, color: "#000000" };
function eo(t) {
  return t.type === "NUMPAGES" ? "{pages}" : t.type === "PAGE" ? `{page${t.numFmt && t.numFmt !== "arabic" ? `:${t.numFmt}` : ""}}` : "";
}
function se(t) {
  if (/\bNUMPAGES\b/.test(t)) return "{pages}";
  if (/\bPAGE\b/.test(t)) return "{page}";
}
function no(t) {
  const e = t.match(/\bPAGEREF\s+("[^"]+"|\S+)/) ?? t.match(/\bHYPERLINK\s+\\l\s+("[^"]+"|\S+)/);
  return e ? e[1].replace(/^"|"$/g, "") : void 0;
}
function Ct(t, e, n, o) {
  for (const i of t)
    switch (i.tagName) {
      case "w:r":
        io(i, e, n, o);
        break;
      case "w:hyperlink": {
        const s = m(i, "r:id"), c = m(i, "w:anchor"), r = e.length;
        if (Ct(st(i), e, n, o), s || c)
          for (let d = r; d < e.length; d++) {
            const f = e[d], p = f.kind === "run" ? f.props : f.kind === "mathInline" ? f.props ??= {} : void 0;
            p && (s ? p.linkRelId = s : c && (p.linkAnchor = c));
          }
        break;
      }
      case "w:sdt": {
        const s = u(i, "w:sdtContent");
        if (!s) break;
        const c = qe(u(i, "w:sdtPr"));
        if (!c) {
          n.warnings.add("sdt-unwrapped", "Content controls were unwrapped to their content."), Ct(st(s), e, n, o);
          break;
        }
        const r = `sdt${n.nextSdt.n++}`;
        n.sdts[r] = c, n.inlineSdtStack.push(r), Ct(st(s), e, n, o), n.inlineSdtStack.pop();
        break;
      }
      case "w:fldSimple": {
        const s = m(i, "w:instr") ?? "", c = n.fieldTokens ? se(s) : void 0;
        c ? e.push({ kind: "run", text: c, props: oo(i) }) : Ct(st(i), e, n, o);
        break;
      }
      case "w:smartTag":
      case "w:ins":
        Ct(st(i), e, n, o);
        break;
      case "w:del":
        break;
      case "w:bookmarkStart": {
        const s = ze(i), c = m(i, "w:id");
        s && n.currentBookmarks && n.currentBookmarks.push(s), s && c && n.currentMarkers && n.currentMarkers.push({ id: c, name: s, kind: "start", offset: Te(e), inlineIndex: e.length });
        break;
      }
      case "w:bookmarkEnd": {
        const s = m(i, "w:id");
        s && n.currentMarkers && n.currentMarkers.push({ id: s, kind: "end", offset: Te(e), inlineIndex: e.length });
        break;
      }
      case "m:oMath": {
        e.push({ kind: "mathInline", root: ie(i) });
        break;
      }
    }
}
function oo(t) {
  const e = ut(t, "w:r"), n = e && u(e, "w:rPr");
  return n ? Ft(n) : {};
}
function io(t, e, n, o) {
  const i = u(t, "w:rPr"), s = i ? Ft(i) : {}, c = e.length, r = n.inlineSdtStack.length ? [...n.inlineSdtStack] : void 0;
  let d = "";
  const f = () => {
    d.length > 0 && (o.pagerefAnchor && s.linkAnchor === void 0 && s.linkRelId === void 0 && (s.linkAnchor = o.pagerefAnchor), e.push({ kind: "run", text: d, props: s, ...o.resultFieldId ? { fieldId: o.resultFieldId } : {} })), d = "";
  }, p = (l) => {
    for (const h of l)
      switch (h.tagName) {
        case "w:t":
          o.suppressResult || (d += Bt(h));
          break;
        case "w:tab":
          o.suppressResult || (d += "	");
          break;
        case "w:br": {
          f();
          const g = m(h, "w:type");
          g === "page" ? e.push({ kind: "break", page: !0 }) : g === "column" ? e.push({ kind: "break", column: !0 }) : e.push({ kind: "break" });
          break;
        }
        case "w:cr":
          f(), e.push({ kind: "break" });
          break;
        case "w:noBreakHyphen":
          d += "‑";
          break;
        case "w:sym": {
          const g = m(h, "w:font"), y = m(h, "w:char");
          g && y && (f(), e.push({
            kind: "run",
            text: ro(y),
            props: { ...s, symbol: { font: g, char: y.toUpperCase() } },
            ...o.resultFieldId ? { fieldId: o.resultFieldId } : {}
          }));
          break;
        }
        case "w:drawing": {
          f();
          const g = ao(h, n);
          g && e.push(g);
          break;
        }
        case "w:pict": {
          f();
          const g = wo(h, n);
          g && e.push(g);
          break;
        }
        case "w:object":
          n.warnings.add("objects-skipped", "Embedded OLE objects are not imported.");
          break;
        case "w:instrText":
          if (o.depth > 0) {
            o.instr += Bt(h);
            const g = no(o.instr);
            g && (o.pagerefAnchor = g);
            const y = Bt(h);
            o.tocInstr === void 0 && /\bTOC\b/.test(y) && (o.tocInstr = y);
          }
          n.trackFields && n.fieldTrack.depth === 1 && (n.fieldTrack.topInstr += Bt(h));
          break;
        case "w:fldChar":
          so(h, s, e, n, o);
          break;
        case "mc:AlternateContent": {
          const g = u(h, "mc:Choice") ?? u(h, "mc:Fallback");
          g && p(st(g));
          break;
        }
        case "w:footnoteReference": {
          const g = m(h, "w:id");
          g !== void 0 && (f(), e.push({ kind: "run", text: "", props: { ...s, footnoteId: g } }));
          break;
        }
        case "w:endnoteReference": {
          const g = m(h, "w:id");
          g !== void 0 && (f(), e.push({ kind: "run", text: "", props: { ...s, endnoteId: g } }));
          break;
        }
      }
  };
  if (p(st(t)), f(), r)
    for (let l = c; l < e.length; l++) {
      const h = e[l];
      h.kind === "run" && (h.sdtPath = r);
    }
}
function so(t, e, n, o, i) {
  const s = o.fieldTrack;
  switch (m(t, "w:fldCharType")) {
    case "begin":
      i.depth++, i.depth === 1 && (i.instr = "", i.suppressResult = !1, i.pagerefAnchor = void 0, i.resultFieldId = void 0), o.trackFields && (s.depth++, s.depth === 1 && (s.topInstr = "", s.openId = null));
      break;
    case "separate": {
      if (o.trackFields && s.depth === 1 && Se(o), i.depth !== 1) break;
      if (o.trackFields) {
        const r = ce(i.instr);
        if (Qn.has(r.name)) {
          const d = yn(r, to), f = d !== void 0 && (d.type === "REF" || d.type === "PAGEREF") && /^_Toc\d+$/i.test(d.bookmark);
          if (d && !f) {
            const p = `field${s.next.n++}`;
            s.registry[p] = { id: p, instruction: i.instr, name: r.name, kind: "builtin", spec: d }, d.type === "PAGE" || d.type === "NUMPAGES" ? (n.push({ kind: "run", text: eo(d), props: e, fieldId: p }), i.suppressResult = !0) : i.resultFieldId = p;
            break;
          }
        }
      }
      const c = o.fieldTokens ? se(i.instr) : void 0;
      c && (n.push({ kind: "run", text: c, props: e }), i.suppressResult = !0);
      break;
    }
    case "end":
      if (o.trackFields && s.depth > 0 && (s.depth === 1 && (Se(o), s.openId = null, s.topInstr = ""), s.depth--), i.depth > 0 && i.depth--, i.depth === 0) {
        if (!i.suppressResult) {
          const c = o.fieldTokens ? se(i.instr) : void 0;
          c && n.push({ kind: "run", text: c, props: e });
        }
        i.instr = "", i.suppressResult = !1, i.pagerefAnchor = void 0, i.resultFieldId = void 0;
      }
      break;
  }
}
function ro(t) {
  const e = parseInt(t, 16);
  return Number.isFinite(e) && e > 0 && e <= 1114111 ? String.fromCodePoint(e) : "�";
}
function je(t) {
  const e = u(t, "wp:wrapSquare") ?? u(t, "wp:wrapTight") ?? u(t, "wp:wrapThrough"), n = u(t, "wp:wrapNone"), o = u(t, "wp:positionH"), i = u(t, "wp:positionV"), s = o && u(o, "wp:align"), c = s && Bt(s), r = { wrap: e ? "square" : "block", unsupported: !n && !e };
  if ((c === "left" || c === "right" || c === "center") && (r.align = c), n) {
    const d = ut(t, "adec:decorative"), f = k(t, "relativeHeight");
    r.float = {
      behind: m(t, "behindDoc") === "1",
      offsetXEmu: xe(o),
      offsetYEmu: xe(i),
      relFromH: mo(o),
      relFromV: go(i),
      decorative: !!d && m(d, "val") !== "0",
      ...f !== void 0 ? { z: f } : {}
    };
  }
  return r;
}
function ao(t, e) {
  const n = u(t, "wp:anchor"), o = u(t, "wp:inline") ?? n;
  if (!o) return;
  const i = ut(o, "wpg:wgp");
  if (i) {
    const I = uo(i, o, n, e);
    if (I) return I;
    e.warnings.add("shape-skipped", "A grouped drawing without any supported member shapes was skipped.");
    return;
  }
  const s = ut(o, "wps:wsp");
  if (s) {
    const I = lo(s, o, n, e);
    if (I) return I;
    e.warnings.add("shape-skipped", "A drawing shape without a supported geometry (no preset or custom path) was skipped.");
    return;
  }
  const c = ut(o, "a:blip"), r = c && (m(c, "r:embed") ?? m(c, "r:link"));
  if (!r) {
    e.warnings.add("images-skipped", "A drawing without an embedded image reference was skipped.");
    return;
  }
  const d = u(o, "wp:extent"), f = { kind: "image", relId: r, anchored: !!n }, p = m(o, "wp14:anchorId");
  p && (f.anchorId = p);
  const l = m(o, "wp14:editId");
  l && (f.editId = l);
  const h = k(d, "cx");
  h !== void 0 && (f.widthEmu = h);
  const g = k(d, "cy");
  g !== void 0 && (f.heightEmu = g);
  const y = ut(o, "a:srcRect");
  if (y) {
    const I = (F) => {
      const K = k(y, F);
      return K !== void 0 && Number.isFinite(K) ? K / 1e5 : 0;
    }, C = { left: I("l"), top: I("t"), right: I("r"), bottom: I("b") };
    (C.left || C.top || C.right || C.bottom) && C.left + C.right < 1 && C.top + C.bottom < 1 && (f.crop = C);
  }
  const T = ut(o, "pic:spPr"), E = k(T && u(T, "a:xfrm"), "rot");
  if (E !== void 0 && E !== 0 && (f.rotationDeg = E / 6e4), n) {
    const I = je(n);
    f.anchorWrap = I.wrap, I.align && (f.anchorAlign = I.align), I.float ? f.anchorFloat = I.float : I.unsupported && e.warnings.add(
      "images-anchored",
      "Some floating images (overlapping or top-and-bottom wrap) were placed in the text flow."
    );
  }
  return f;
}
function co(t, e) {
  const n = u(t, "a:pathLst"), o = n ? rt(n, "a:path") : [], i = o[0];
  if (!i) return;
  let s = o.length > 1;
  const c = k(i, "w") ?? 0, r = k(i, "h") ?? 0;
  if (c <= 0 || r <= 0) return;
  const d = (p) => ({
    x: (k(p, "x") ?? 0) / c,
    y: (k(p, "y") ?? 0) / r
  }), f = [];
  for (const p of st(i))
    switch (p.tagName) {
      case "a:moveTo": {
        const l = u(p, "a:pt");
        l ? f.push({ type: "moveTo", ...d(l) }) : s = !0;
        break;
      }
      case "a:lnTo": {
        const l = u(p, "a:pt");
        l ? f.push({ type: "lineTo", ...d(l) }) : s = !0;
        break;
      }
      case "a:cubicBezTo": {
        const l = rt(p, "a:pt");
        if (l.length === 3) {
          const h = d(l[0]), g = d(l[1]), y = d(l[2]);
          f.push({ type: "cubicBezierTo", x1: h.x, y1: h.y, x2: g.x, y2: g.y, x: y.x, y: y.y });
        } else
          s = !0;
        break;
      }
      case "a:close":
        f.push({ type: "close" });
        break;
      default:
        s = !0;
    }
  return s && e.warnings.add(
    "custom-path-simplified",
    "A freeform shape's custom geometry used path commands we don't model (arcs, quadratic Béziers, malformed segments, or multiple sub-paths) — they were simplified out."
  ), f.length > 0 ? { segments: f } : void 0;
}
function $e(t, e) {
  const n = u(t, "wps:spPr"), o = n && u(n, "a:prstGeom"), i = o && m(o, "prst"), s = n && u(n, "a:custGeom");
  if (!i && !s) return;
  const c = { preset: i ?? "rect" };
  if (s) {
    const l = co(s, e);
    l && (c.custom = l);
  }
  const r = o && u(o, "a:avLst");
  if (r) {
    const l = {};
    for (const h of rt(r, "a:gd")) {
      const g = m(h, "name"), T = m(h, "fmla")?.match(/^val\s+(-?\d+)$/);
      g && T && (l[g] = Number(T[1]));
    }
    Object.keys(l).length > 0 && (c.adjust = l);
  }
  const d = k(n && u(n, "a:xfrm"), "rot");
  d !== void 0 && d !== 0 && (c.rotationDeg = d / 6e4);
  const f = (l) => Dn(l && u(l, "a:solidFill"), e.theme);
  if (n) {
    const l = f(n);
    l ? c.fill = { color: `#${l}` } : u(n, "a:noFill") && (c.fill = { none: !0 });
    const h = u(n, "a:ln");
    if (h)
      if (u(h, "a:noFill"))
        c.stroke = { none: !0 };
      else {
        const g = f(h);
        if (g) {
          const y = k(h, "w"), T = { color: `#${g}`, widthPt: y !== void 0 ? y / 12700 : 1 }, E = u(h, "a:prstDash"), I = E && m(E, "val");
          I && (T.dash = I), c.stroke = T;
        }
      }
  }
  const p = u(t, "wps:txbx") && u(u(t, "wps:txbx"), "w:txbxContent");
  if (p) {
    const l = e.blockSdtStack, h = e.trackFields;
    e.blockSdtStack = [], e.trackFields = !1;
    const g = [];
    It(st(p), g, e), e.blockSdtStack = l, e.trackFields = h, g.length > 0 && (c.text = g);
  }
  return c;
}
function lo(t, e, n, o) {
  const i = $e(t, o);
  if (!i) return;
  const s = { kind: "shape", ...i }, c = u(e, "wp:extent"), r = k(c, "cx");
  r !== void 0 && (s.widthEmu = r);
  const d = k(c, "cy");
  return d !== void 0 && (s.heightEmu = d), n && Ue(s, n, o), Ve(s, e), s;
}
function fo(t) {
  const e = t && u(t, "a:xfrm"), n = e && u(e, "a:off"), o = e && u(e, "a:ext");
  return {
    xEmu: k(n, "x") ?? 0,
    yEmu: k(n, "y") ?? 0,
    cxEmu: k(o, "cx") ?? 0,
    cyEmu: k(o, "cy") ?? 0
  };
}
function re(t) {
  const e = u(t, "wpg:grpSpPr"), n = e && u(e, "a:xfrm"), o = n && u(n, "a:off"), i = n && u(n, "a:ext"), s = n && u(n, "a:chOff"), c = n && u(n, "a:chExt"), r = k(n, "rot");
  return {
    off: { x: k(o, "x") ?? 0, y: k(o, "y") ?? 0 },
    ext: { cx: k(i, "cx") ?? 0, cy: k(i, "cy") ?? 0 },
    chOff: { x: k(s, "x") ?? 0, y: k(s, "y") ?? 0 },
    chExt: { cx: k(c, "cx") ?? 0, cy: k(c, "cy") ?? 0 },
    ...r !== void 0 && r !== 0 ? { rotDeg: r / 6e4 } : {}
  };
}
function _e(t, e) {
  const n = re(t), o = [];
  for (const i of st(t))
    if (i.tagName === "wps:wsp") {
      const s = $e(i, e);
      if (!s) continue;
      const c = fo(u(i, "wps:spPr"));
      o.push({ xEmu: c.xEmu, yEmu: c.yEmu, widthEmu: c.cxEmu, heightEmu: c.cyEmu, ...s });
    } else if (i.tagName === "wpg:grpSp") {
      const s = _e(i, e);
      if (!s) continue;
      const c = re(i);
      o.push({
        xEmu: c.off.x,
        yEmu: c.off.y,
        widthEmu: c.ext.cx,
        heightEmu: c.ext.cy,
        preset: "rect",
        group: s,
        ...c.rotDeg !== void 0 ? { rotationDeg: c.rotDeg } : {}
      });
    }
  if (o.length !== 0)
    return {
      childOffXEmu: n.chOff.x,
      childOffYEmu: n.chOff.y,
      childExtXEmu: n.chExt.cx,
      childExtYEmu: n.chExt.cy,
      children: o
    };
}
function uo(t, e, n, o) {
  const i = _e(t, o);
  if (!i) return;
  const s = { kind: "shape", preset: "rect", group: i }, c = u(e, "wp:extent"), r = k(c, "cx");
  r !== void 0 && (s.widthEmu = r);
  const d = k(c, "cy");
  d !== void 0 && (s.heightEmu = d);
  const f = re(t).rotDeg;
  return f !== void 0 && (s.rotationDeg = f), n && Ue(s, n, o), Ve(s, e), s;
}
function Ue(t, e, n) {
  t.anchored = !0;
  const o = je(e);
  t.anchorWrap = o.wrap, o.align && (t.anchorAlign = o.align), o.float ? t.anchorFloat = o.float : o.unsupported && n.warnings.add(
    "shapes-anchored",
    "Some floating shapes (overlapping or top-and-bottom wrap) were placed in the text flow."
  );
}
function Ve(t, e) {
  const n = m(e, "wp14:anchorId");
  n && (t.anchorId = n);
  const o = m(e, "wp14:editId");
  o && (t.editId = o);
}
function xe(t) {
  if (!t) return 0;
  const e = u(t, "wp:posOffset") ?? ut(t, "wp:posOffset"), n = e ? Number(Bt(e).trim()) : NaN;
  return Number.isFinite(n) ? n : 0;
}
const po = /* @__PURE__ */ new Set(["page", "margin", "column", "leftMargin", "rightMargin", "character"]), ho = /* @__PURE__ */ new Set(["page", "margin", "paragraph", "line", "topMargin", "bottomMargin"]);
function mo(t) {
  const e = t && m(t, "relativeFrom");
  return e && po.has(e) ? e : "column";
}
function go(t) {
  const e = t && m(t, "relativeFrom");
  return e && ho.has(e) ? e : "paragraph";
}
function wo(t, e) {
  const n = ut(t, "v:imagedata"), o = n && m(n, "r:id");
  if (o) {
    const s = { kind: "image", relId: o, anchored: !1 }, c = ut(t, "v:shape"), r = Rt(ae(c).width);
    r !== void 0 && (s.widthEmu = r);
    const d = Rt(ae(c).height);
    return d !== void 0 && (s.heightEmu = d), s;
  }
  const i = So(t, e);
  if (i) return i;
  e.warnings.add("pict-skipped", "A legacy VML drawing that isn't a picture or a recognized shape was skipped.");
}
function ae(t) {
  const e = {};
  for (const n of (t ? m(t, "style") ?? "" : "").split(";")) {
    const o = n.indexOf(":");
    if (o < 0) continue;
    const i = n.slice(0, o).trim().toLowerCase();
    i && (e[i] = n.slice(o + 1).trim());
  }
  return e;
}
const Gt = { pt: 12700, px: 9525, in: 914400, cm: 36e4, mm: 36e3, pc: 152400 };
function Rt(t) {
  const e = t?.trim().match(/^(-?[\d.]+)(pt|px|in|cm|mm|pc)?$/);
  if (!e) return;
  const n = Number(e[1]);
  if (Number.isFinite(n))
    return Math.round(n * (e[2] ? Gt[e[2]] : Gt.pt));
}
const bo = {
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
function Ee(t) {
  const e = t?.trim().split(/\s+/)[0];
  if (!e) return;
  const n = bo[e.toLowerCase()];
  let o = e.startsWith("#") ? e.slice(1) : n;
  if (o)
    return o.length === 3 && (o = o.split("").map((i) => i + i).join("")), /^[0-9a-fA-F]{6}$/.test(o) ? `#${o.toLowerCase()}` : void 0;
}
function Ie(t) {
  const e = t?.trim().toLowerCase();
  if (e === "t" || e === "true" || e === "1" || e === "yes" || e === "on") return !0;
  if (e === "f" || e === "false" || e === "0" || e === "no" || e === "off") return !1;
}
const ko = {
  1: "rect",
  2: "roundRect",
  3: "ellipse",
  4: "diamond",
  5: "triangle",
  6: "triangle",
  13: "rightArrow",
  20: "line",
  202: "rect"
  // text box
};
function vo(t) {
  switch (t) {
    case "v:rect":
      return "rect";
    case "v:roundrect":
      return "roundRect";
    case "v:oval":
      return "ellipse";
    case "v:line":
      return "line";
    default:
      return;
  }
}
const yo = /* @__PURE__ */ new Set(["v:rect", "v:roundrect", "v:oval", "v:line", "v:shape"]);
function Xe(t) {
  let e = 0;
  for (const n of st(t))
    yo.has(n.tagName) && e++, e += Xe(n);
  return e;
}
function Ae(t) {
  const e = t?.split(",");
  if (!e || e.length !== 2) return;
  const n = Rt(e[0]), o = Rt(e[1]);
  return n === void 0 || o === void 0 ? void 0 : [n, o];
}
function So(t, e) {
  const n = ut(t, "v:rect") ?? ut(t, "v:roundrect") ?? ut(t, "v:oval") ?? ut(t, "v:line") ?? ut(t, "v:shape");
  if (!n) return;
  Xe(t) > 1 && e.warnings.add("vml-group-flattened", "A VML shape group (or multiple VML shapes in one drawing) was found; only the first shape was imported.");
  let o = vo(n.tagName);
  if (o === void 0) {
    const h = m(n, "o:spt") ?? m(n, "type")?.match(/_t(\d+)/)?.[1];
    o = h !== void 0 && ko[h] || "rect";
  }
  const i = { kind: "shape", preset: o }, s = ae(n);
  let c = Rt(s.width), r = Rt(s.height);
  if (n.tagName === "v:line") {
    const h = Ae(m(n, "from")) ?? [0, 0], g = Ae(m(n, "to")) ?? [0, 0];
    c ??= Math.max(Math.abs(g[0] - h[0]), Gt.pt), r ??= Math.max(Math.abs(g[1] - h[1]), Gt.pt);
  }
  c !== void 0 && (i.widthEmu = c), r !== void 0 && (i.heightEmu = r);
  const d = Ee(m(n, "fillcolor"));
  Ie(m(n, "filled")) === !1 ? i.fill = { none: !0 } : d && (i.fill = { color: d });
  const f = Ee(m(n, "strokecolor")), p = Rt(m(n, "strokeweight"));
  Ie(m(n, "stroked")) === !1 ? i.stroke = { none: !0 } : i.stroke = { color: f ?? "#000000", widthPt: p !== void 0 ? p / Gt.pt : 0.75 };
  const l = ut(n, "w:txbxContent") ?? ut(t, "w:txbxContent");
  if (l) {
    const h = e.blockSdtStack, g = e.trackFields;
    e.blockSdtStack = [], e.trackFields = !1;
    const y = [];
    It(st(l), y, e), e.blockSdtStack = h, e.trackFields = g, y.length > 0 && (i.text = y);
  }
  return i;
}
function Ye(t) {
  if (!t) return;
  const e = (r) => k(u(t, r), "w:w"), n = {}, o = e("w:top");
  o !== void 0 && (n.top = o);
  const i = e("w:right");
  i !== void 0 && (n.right = i);
  const s = e("w:bottom");
  s !== void 0 && (n.bottom = s);
  const c = e("w:left");
  return c !== void 0 && (n.left = c), Object.keys(n).length > 0 ? n : void 0;
}
function To(t) {
  if (!t) return;
  const e = {}, n = u(t, "w:trHeight");
  if (n) {
    const o = k(n, "w:val"), i = m(n, "w:hRule");
    o !== void 0 && o > 0 && (i === "atLeast" || i === "exact") && (e.heightTwips = o, e.heightRule = i);
  }
  return z(u(t, "w:cantSplit")) && (e.cantSplit = !0), z(u(t, "w:tblHeader")) && (e.tblHeader = !0), Object.keys(e).length > 0 ? e : void 0;
}
function Po(t, e) {
  const n = [];
  for (const c of rt(t, "w:tr")) {
    const r = [];
    for (const p of rt(c, "w:tc"))
      r.push(xo(p, e));
    const d = { cells: r }, f = To(u(c, "w:trPr"));
    f && (d.props = f), n.push(d);
  }
  const o = { kind: "table", rows: n }, i = u(t, "w:tblGrid");
  if (i) {
    const c = rt(i, "w:gridCol").map((r) => k(r, "w:w")).filter((r) => r !== void 0 && r > 0);
    c.length > 0 && (o.colWidthsTwips = c);
  }
  const s = u(t, "w:tblPr");
  if (s) {
    const c = gt(s, "w:tblStyle");
    c && (o.styleId = c);
    const r = u(s, "w:tblLook");
    if (r) {
      const q = (lt) => {
        const pt = m(r, lt);
        return pt === "1" || pt === "true";
      };
      o.look = {
        firstRow: q("w:firstRow"),
        lastRow: q("w:lastRow"),
        firstCol: q("w:firstColumn"),
        lastCol: q("w:lastColumn"),
        bandRows: !q("w:noHBand"),
        bandCols: !q("w:noVBand")
      };
    }
    u(s, "w:tblBorders") && (o.bordersSpecified = !0);
    const d = Qt(u(s, "w:tblBorders"));
    d && (o.borders = d);
    const f = Wt(u(s, "w:shd"));
    f !== void 0 && (o.shd = f);
    const p = Ye(u(s, "w:tblCellMar"));
    p && (o.cellMarginTwips = p);
    const l = u(s, "w:tblLayout"), h = l ? m(l, "w:type") : void 0, g = u(s, "w:tblW"), y = g && m(g, "w:type"), T = g ? k(g, "w:w") : void 0, E = y === "pct" && (T ?? 0) > 0;
    h === "autofit" ? o.widthMode = E ? "autofitWindow" : "autofitContents" : h !== "fixed" && E && (o.widthMode = "autofitWindow"), o.widthMode || (y === "dxa" && T !== void 0 && T > 0 ? o.preferredWidthTwips = T : E && h === "fixed" && (o.preferredWidthPct = (T ?? 0) / 50));
    const I = u(s, "w:jc"), C = I ? m(I, "w:val") : void 0;
    C === "center" ? o.align = "center" : (C === "right" || C === "end") && (o.align = "right");
    const F = u(s, "w:tblInd");
    if (F) {
      const q = m(F, "w:type"), lt = k(F, "w:w");
      lt !== void 0 && lt !== 0 && (q === "dxa" || q === void 0) && (o.indentTwips = lt);
    }
    z(u(s, "w:bidiVisual")) && (o.bidiVisual = !0);
    const K = gt(s, "w:tblOverlap");
    K === "never" ? o.overlap = "never" : K === "overlap" && (o.overlap = "overlap");
    const W = gt(s, "w:tblCaption");
    W && (o.caption = W);
    const dt = gt(s, "w:tblDescription");
    dt && (o.description = dt);
  }
  return o;
}
function xo(t, e) {
  const n = u(t, "w:tcPr"), o = (n && k(u(n, "w:gridSpan"), "w:val")) ?? 1, i = n && u(n, "w:vMerge"), s = !!i && (m(i, "w:val") ?? "continue") === "continue", c = [], r = e.blockSdtStack;
  e.blockSdtStack = [], It(st(t), c, e), e.blockSdtStack = r;
  const d = { blocks: c, gridSpan: o, vMergeContinue: s };
  if (n) {
    u(n, "w:tcBorders") && (d.bordersSpecified = !0);
    const f = Qt(u(n, "w:tcBorders"));
    f && (d.borders = f);
    const p = Wt(u(n, "w:shd"));
    p !== void 0 && (d.shd = p);
    const l = Ye(u(n, "w:tcMar"));
    l && (d.marginTwips = l);
    const h = u(n, "w:tcW"), g = h ? k(h, "w:w") : void 0;
    if (h && g !== void 0 && g > 0) {
      const I = m(h, "w:type");
      I === "pct" ? d.preferredWidth = { type: "pct", frac: g / 5e3 } : (I === "dxa" || I === void 0) && (d.preferredWidth = { type: "abs", twips: g });
    }
    const y = u(n, "w:vAlign"), T = y && m(y, "w:val");
    (T === "center" || T === "bottom") && (d.vAlign = T);
    const E = gt(n, "w:textDirection");
    (E === "tbRl" || E === "btLr" || E === "lrTbV" || E === "tbRlV" || E === "tbLrV") && (d.textDirection = E), z(u(n, "w:noWrap")) && (d.noWrap = !0), z(u(n, "w:tcFitText")) && (d.fitText = !0), z(u(n, "w:hideMark")) && (d.hideMark = !0);
  }
  return d;
}
function qe(t) {
  if (!t) return null;
  const e = { type: "richText" }, n = u(t, "w:alias"), o = n && m(n, "w:val");
  o && (e.alias = o);
  const i = u(t, "w:tag"), s = i && m(i, "w:val");
  s && (e.tag = s), u(t, "w:text") && (e.type = "plainText");
  const c = u(t, "w:dropDownList") ?? u(t, "w:comboBox");
  c && (e.type = c.tagName === "w:dropDownList" ? "dropDown" : "comboBox", e.listItems = rt(c, "w:listItem").map((l) => ({
    display: m(l, "w:displayText") ?? m(l, "w:value") ?? "",
    value: m(l, "w:value") ?? m(l, "w:displayText") ?? ""
  })));
  const r = u(t, "w:date");
  if (r) {
    e.type = "date";
    const l = u(r, "w:dateFormat"), h = l && m(l, "w:val");
    h && (e.dateFormat = h);
  }
  const d = u(t, "w14:checkbox");
  if (d) {
    e.type = "checkbox";
    const l = u(d, "w14:checked"), h = l && m(l, "w14:val");
    e.checked = h === "1" || h === "true";
    const g = (E) => {
      const I = u(d, E), C = I && m(I, "w14:font"), F = I && m(I, "w14:val");
      return C && F ? { font: C, val: F.toUpperCase() } : void 0;
    }, y = g("w14:checkedState");
    y && (e.checkedSymbol = y);
    const T = g("w14:uncheckedState");
    T && (e.uncheckedSymbol = T);
  }
  u(t, "w:showingPlcHdr") && (e.placeholder = !0);
  const f = u(t, "w:lock"), p = f && m(f, "w:val");
  return (p === "contentLocked" || p === "sdtContentLocked") && (e.lockContent = !0), (p === "sdtLocked" || p === "sdtContentLocked") && (e.lockControl = !0), e;
}
function Eo(t, e) {
  const n = {}, o = u(t, "w:pgSz"), i = k(o, "w:w");
  i !== void 0 && (n.pageWidthTwips = i);
  const s = k(o, "w:h");
  s !== void 0 && (n.pageHeightTwips = s);
  const c = u(t, "w:pgMar");
  if (c) {
    const y = k(c, "w:top"), T = k(c, "w:right"), E = k(c, "w:bottom"), I = k(c, "w:left");
    y !== void 0 && T !== void 0 && E !== void 0 && I !== void 0 && (n.marginTwips = { top: y, right: T, bottom: E, left: I });
    const C = k(c, "w:header");
    C !== void 0 && (n.headerDistTwips = C);
    const F = k(c, "w:footer");
    F !== void 0 && (n.footerDistTwips = F);
  }
  const r = Me(rt(t, "w:headerReference"));
  r && (n.headerRefs = r);
  const d = Me(rt(t, "w:footerReference"));
  d && (n.footerRefs = d), u(t, "w:titlePg") && (n.titlePg = !0);
  const f = u(t, "w:cols");
  if (f) {
    const y = rt(f, "w:col"), T = k(f, "w:num") ?? (y.length > 1 ? y.length : 1);
    if (T > 1) {
      n.columns = { count: T };
      const E = k(f, "w:space");
      if (E !== void 0 && (n.columns.spaceTwips = E), (m(f, "w:sep") === "1" || m(f, "w:sep") === "true") && (n.columns.sep = !0), y.length === T) {
        const I = y.map((C) => ({
          wTwips: k(C, "w:w") ?? 0,
          spaceTwips: k(C, "w:space") ?? 0
        }));
        I.some((C) => C.wTwips > 0) && (n.columns.cols = I);
      }
    }
  }
  const p = u(t, "w:pgBorders");
  if (p) {
    const T = {
      offsetFrom: m(p, "w:offsetFrom") === "text" ? "text" : "page"
    }, E = (I) => {
      const C = u(p, "w:" + I);
      if (!C) return;
      const F = k(C, "w:sz"), K = k(C, "w:space"), W = m(C, "w:color");
      T[I] = {
        style: m(C, "w:val") ?? "single",
        ...F !== void 0 ? { sz: F } : {},
        ...K !== void 0 ? { space: K } : {},
        ...W !== void 0 ? { color: W } : {}
      };
    };
    E("top"), E("right"), E("bottom"), E("left"), (T.top || T.right || T.bottom || T.left) && (n.pageBorders = T);
  }
  const l = k(u(t, "w:pgNumType"), "w:start");
  l !== void 0 && (n.pageNumberStart = l);
  const h = Ge(u(t, "w:lnNumType"));
  h && (n.lineNumbering = h);
  const g = gt(t, "w:type");
  return (g === "evenPage" || g === "oddPage") && (n.breakType = g), n;
}
function Me(t) {
  if (t.length === 0) return;
  const e = {};
  for (const n of t) {
    const o = m(n, "r:id");
    if (!o) continue;
    const i = m(n, "w:type") ?? "default";
    i === "first" ? e.first = o : i === "even" ? e.even = o : e.default = o;
  }
  return Object.keys(e).length > 0 ? e : void 0;
}
function Io(t, e, n, o = {}, i = zt) {
  const s = /* @__PURE__ */ new Map(), c = Tt(At(t, e), "w:footnotes");
  if (!c) return s;
  const r = {
    warnings: n,
    theme: i,
    fieldTokens: !1,
    sdts: o,
    nextSdt: { n: Object.keys(o).length },
    blockSdtStack: [],
    inlineSdtStack: [],
    pendingBookmarks: [],
    currentBookmarks: null,
    pendingMarkers: [],
    currentMarkers: null,
    trackFields: !1,
    fieldTrack: te()
  };
  for (const d of rt(c, "w:footnote")) {
    const f = m(d, "w:id");
    if (f === void 0 || m(d, "w:type")) continue;
    const l = [];
    It(st(d), l, r), s.set(f, l);
  }
  return s;
}
function Ao(t, e, n, o = {}, i = zt) {
  const s = /* @__PURE__ */ new Map(), c = Tt(At(t, e), "w:endnotes");
  if (!c) return s;
  const r = {
    warnings: n,
    theme: i,
    fieldTokens: !1,
    sdts: o,
    nextSdt: { n: Object.keys(o).length },
    blockSdtStack: [],
    inlineSdtStack: [],
    pendingBookmarks: [],
    currentBookmarks: null,
    pendingMarkers: [],
    currentMarkers: null,
    trackFields: !1,
    fieldTrack: te()
  };
  for (const d of rt(c, "w:endnote")) {
    const f = m(d, "w:id");
    if (f === void 0 || m(d, "w:type")) continue;
    const l = [];
    It(st(d), l, r), s.set(f, l);
  }
  return s;
}
const Mo = /* @__PURE__ */ new Set(["single", "double", "dashed", "dotted", "thick", "none"]);
function Fe(t) {
  const e = { count: t.count, gapPx: M(_(t.spaceTwips ?? 720)) };
  return t.sep && (e.sep = !0), t.cols && t.cols.length === t.count && (e.cols = t.cols.map((n) => ({
    widthPx: M(_(n.wTwips)),
    spaceAfterPx: M(_(n.spaceTwips))
  }))), e;
}
function Re(t) {
  const e = (r) => {
    if (!r) return;
    const f = {
      style: Mo.has(r.style) ? r.style : "single",
      widthPx: r.sz !== void 0 ? M(r.sz / 6) : 1,
      // w:sz is eighth-points
      color: !r.color || r.color === "auto" ? "#000000" : `#${r.color}`
    };
    return r.space !== void 0 && (f.spacePx = M(r.space * 96 / 72)), f;
  }, n = { offsetFrom: t.offsetFrom ?? "page" }, o = e(t.top);
  o && (n.top = o);
  const i = e(t.right);
  i && (n.right = i);
  const s = e(t.bottom);
  s && (n.bottom = s);
  const c = e(t.left);
  return c && (n.left = c), n;
}
function Ce(t) {
  const e = {};
  return t.countBy !== void 0 && (e.countBy = t.countBy), t.start !== void 0 && (e.start = t.start), t.restart !== void 0 && (e.restart = t.restart), t.distanceTwips !== void 0 && (e.distancePx = M(_(t.distanceTwips))), e;
}
const Fo = () => {
}, Ke = {
  fontFamily: "Times New Roman, serif",
  fontSizePx: 16,
  // 12pt
  bold: !1,
  italic: !1,
  underline: !1,
  strikethrough: !1,
  color: "#000000"
}, Ro = {
  align: "left",
  lineHeight: 1,
  spaceBeforePx: 0,
  spaceAfterPx: 0,
  indentFirstLinePx: 0,
  indentLeftPx: 0
}, Dt = { top: 0, right: 108, bottom: 0, left: 108 }, Ht = {
  pageWidthPx: 816,
  pageHeightPx: 1056,
  marginPx: { top: 96, right: 96, bottom: 96, left: 96 }
};
function Co(...t) {
  for (const e of t) if (e !== void 0) return e;
}
function Bo(t, e, n = {}, o = /* @__PURE__ */ new Map(), i = () => ({}), s, c) {
  let r = 0;
  const d = () => `i${r++}`, f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), h = [], g = (a) => {
    let b = l.get(a);
    return b === void 0 && (b = String(l.size + 1), l.set(a, b), h.push(a)), b;
  }, y = /* @__PURE__ */ new Map(), T = [], E = (a) => {
    let b = y.get(a);
    return b === void 0 && (b = String(y.size + 1), y.set(a, b), T.push(a)), b;
  }, I = /* @__PURE__ */ new Map(), C = (a) => {
    const b = I.get(a);
    if (b) return b;
    const D = o.get(a);
    if (!D) return;
    const N = Oo(D);
    return I.set(a, N), N;
  }, F = oe(e.run(void 0, {})), K = Be(e.para({})), W = () => ({
    kind: "paragraph",
    id: d(),
    revision: 0,
    runs: [{ text: "", style: { ...F } }],
    style: { ...K }
  }), dt = (a, b) => {
    if (b === null)
      return a.listCleared = !0, 0;
    if (!b) return 0;
    const D = C(b.numId);
    if (!D)
      return t.add("list-missing", "A list reference had no matching definition — markers were dropped."), 0;
    a.list = { listId: b.numId, level: b.level };
    const N = D.levels[Math.min(b.level, D.levels.length - 1)], S = N ? N.indentLeftPx : 0;
    return a.indentLeftPx = Math.max(0, M(a.indentLeftPx - S)), a.indentFirstLinePx = 0, S;
  }, q = (a) => {
    const b = a.sectionPgSize;
    return !!b && !!s && (b.w !== s.w || b.h !== s.h);
  }, lt = (a) => q(a) || !!a.sectionColumns || a.sectionPageNumberStart !== void 0 || !!a.sectionPgBorders || // An even/odd page-parity break or line numbering is a real, page-breaking
  // section even when the geometry is identical to the document section.
  a.sectionBreakType === "evenPage" || a.sectionBreakType === "oddPage" || !!a.sectionLineNumbering, pt = (a) => {
    const b = {};
    return a.sectionPgSize && (b.pageWidthPx = M(_(a.sectionPgSize.w)), b.pageHeightPx = M(_(a.sectionPgSize.h))), a.sectionMarginTwips && (b.marginPx = $t(a.sectionMarginTwips)), a.sectionColumns && (b.columns = Fe(a.sectionColumns)), a.sectionPageNumberStart !== void 0 && (b.pageNumberStart = a.sectionPageNumberStart), a.sectionHeaderDistTwips !== void 0 && (b.headerDistancePx = M(_(a.sectionHeaderDistTwips))), a.sectionFooterDistTwips !== void 0 && (b.footerDistancePx = M(_(a.sectionFooterDistTwips))), a.sectionPgBorders && (b.pageBorders = Re(a.sectionPgBorders)), a.sectionLineNumbering && (b.lineNumbering = Ce(a.sectionLineNumbering)), b;
  }, St = (a) => {
    for (let b = a.length - 1; b >= 0; b--) if (a[b].kind === "paragraph") return a[b];
  };
  let ft;
  const wt = (a, b, D = Fo) => {
    const N = [];
    let S = !1, P = !1, v = !1, x = !1;
    const H = (R) => R.some((w) => w.kind !== "paragraph" || w.runs.some((A) => A.text.trim().length > 0 && !A.style.hidden));
    let $ = 0, B = null;
    const kt = (R) => {
      for (const w of R)
        if (w.kind === "paragraph" && w.runs.some((A) => A.text.trim().length > 0 && !A.style.hidden)) return w;
    }, L = (R) => {
      for (let w = R + 1; w < a.length; w++) {
        const A = a[w];
        if (A.kind === "paragraph" && A.props.sectionBreak === "page")
          return { lineNumbering: A.props.sectionLineNumbering, pageNumberStart: A.props.sectionPageNumberStart };
      }
      return { lineNumbering: c?.lineNumbering, pageNumberStart: c?.pageNumberStart };
    }, Q = (R, w) => {
      const A = L(w);
      return JSON.stringify(R.sectionLineNumbering ?? null) !== JSON.stringify(A.lineNumbering ?? null) || (R.sectionPageNumberStart ?? null) !== (A.pageNumberStart ?? null);
    }, it = (R) => {
      for (let w = R + 1; w < a.length; w++) {
        const A = a[w];
        if (A.kind !== "paragraph") return !1;
        if (A.inlines.some(
          (ot) => ot.kind === "run" && ot.text.trim().length > 0 && !ot.props.vanish
        ))
          return e.isHeading(A.props.styleId) ? !0 : (A.bookmarks ?? []).some((ot) => /toc/i.test(ot));
      }
      return !1;
    };
    for (let R = 0; R < a.length; R++) {
      const w = a[R], A = w.kind === "paragraph" ? vt(w, b, D) : w.kind === "math" ? [{ kind: "equation", id: d(), revision: 0, equation: { root: w.root, display: w.display }, align: w.align ?? "center", ...w.scale !== void 0 ? { scale: w.scale } : {} }] : [G(w, b, D)];
      if (w.fieldId) for (const V of A) V.fieldId = w.fieldId;
      if (w.sdtPath) for (const V of A) V.sdtPath = w.sdtPath;
      if (w.kind === "paragraph" && w.tocField !== void 0 && ft === void 0) {
        const V = A.find((ot) => ot.kind === "paragraph") ?? A[0];
        V && (ft = { blockId: V.id, instruction: w.tocField });
      }
      if (S && A.length > 0) {
        const V = A[0];
        V.kind === "paragraph" && V.runs.every((tt) => tt.text.length === 0 || tt.style.hidden) || ((w.kind === "paragraph" && e.isHeading(w.props.styleId) || P) && (V.kind === "paragraph" ? V.style.pageBreakBefore = !0 : A.unshift({ ...W(), style: { ...K, pageBreakBefore: !0 } })), S = !1, P = !1);
      }
      if (w.kind === "paragraph" && w.props.sectionBreak === "page") {
        const V = w.props;
        if ($ > 0 && B && it($ - 1) && (B.style.pageBreakBefore = !0), lt(V) || Q(V, R)) {
          let ot = St(A);
          ot || (ot = W(), A.push(ot));
          const tt = V.sectionBreakType ?? "nextPage";
          ot.style.sectionBreak = { type: tt, props: pt(V) }, S = !1;
        } else
          V.sectionHasBands && t.add(
            "section-bands-flattened",
            "Per-section headers/footers on geometry-preserving section breaks were not applied (the document section's are used)."
          ), S = !0, P = !v && x || it(R);
        v = !0;
      }
      w.kind === "paragraph" && w.props.sectionBreak !== void 0 ? ($ = R + 1, B = null) : B || (B = kt(A) ?? null), N.push(...A), v || (x ||= H(A));
    }
    return bt(N), N;
  }, bt = (a) => {
    const b = (S) => S.kind === "image" || S.kind === "table", D = (S) => S.kind === "paragraph" && S.runs.every((P) => P.text.trim().length === 0 || P.style.hidden), N = (S) => S.kind === "paragraph" ? S.runs.reduce((P, v) => P + v.text.length, 0) : 0;
    for (let S = 0; S < a.length; S++) {
      const P = a[S];
      if (P.kind !== "paragraph" || !P.style.namedStyle || !e.isHeading(P.style.namedStyle)) continue;
      const v = [];
      let x = 0, H = -1;
      for (let $ = S + 1; $ < a.length && $ <= S + 6; $++) {
        const B = a[$];
        if (b(B)) {
          H = $;
          break;
        }
        if (B.kind !== "paragraph") break;
        if (!D(B)) {
          if (x >= 2 || N(B) > 300) break;
          x++, v.push(B);
        }
      }
      if (!(H < 0)) {
        P.style.keepWithNext = !0;
        for (const $ of v) $.style.keepWithNext = !0;
      }
    }
  };
  function vt(a, b, D) {
    const N = e.para(a.props), S = Be(N), P = dt(S, N.list), v = oe(e.run(a.props.styleId, a.props.markRunProps ?? {})), x = [];
    let H = [], $ = !1, B = !1, kt = !1;
    const L = (w) => {
      const A = { ...S };
      return B && (A.pageBreakBefore = !0, B = !1), kt && (A.columnBreakBefore = !0, kt = !1), {
        kind: "paragraph",
        id: d(),
        revision: 0,
        runs: on(w, v),
        style: A
      };
    }, Q = () => {
      H.length !== 0 && (x.push(L(H)), H = []);
    };
    for (const w of a.inlines)
      switch (w.kind) {
        case "break":
          !w.page && !w.column ? (t.add("soft-breaks", "Soft line breaks (Shift+Enter) became paragraph breaks."), H.length > 0 ? Q() : x.push(L([]))) : (H.length > 0 && Q(), w.page && (B = !0), w.column && (kt = !0)), $ = !0;
          break;
        case "image": {
          const A = j(w, b, S.align);
          A && (Q(), (B || kt) && x.push(L([])), x.push(A), $ = !1);
          break;
        }
        case "shape": {
          const A = J(w, S.align, b, D);
          A && (Q(), (B || kt) && x.push(L([])), x.push(A), $ = !1);
          break;
        }
        case "run": {
          const A = e.run(a.props.styleId, w.props);
          H.push(et(w.text, A, D, w.sdtPath, w.fieldId)), $ = !1;
          break;
        }
        case "mathInline": {
          const A = et("￼", e.run(a.props.styleId, w.props ?? {}), D);
          A.style = { ...A.style, equation: { root: w.root, display: !1 } }, H.push(A), $ = !1;
          break;
        }
      }
    Q();
    const it = x.length > 0 && x.every((w) => (w.kind === "shape" || w.kind === "image") && w.anchor !== void 0);
    ($ || x.length === 0 || it) && x.push(L([]));
    const R = x.filter((w) => w.kind === "paragraph");
    if (R.forEach((w, A) => {
      A > 0 && (w.style.spaceBeforePx = 0), A < R.length - 1 && (w.style.spaceAfterPx = 0), A > 0 && w.style.list && (delete w.style.list, w.style.indentLeftPx = M(w.style.indentLeftPx + P));
    }), R[0] && (a.paraId && (R[0].paraId = a.paraId), a.textId && (R[0].textId = a.textId)), a.bookmarkMarkers && a.bookmarkMarkers.length > 0 && x[0]) {
      const w = x[0], A = w.kind === "paragraph" ? w.runs.reduce((tt, Pt) => tt + Pt.text.length, 0) : 0, V = [0];
      for (const tt of a.inlines) {
        let Pt = 0;
        tt.kind === "run" ? tt.props.footnoteId !== void 0 ? Pt = g(tt.props.footnoteId).length : tt.props.endnoteId !== void 0 && (Pt = E(tt.props.endnoteId).length) : tt.kind === "mathInline" && (Pt = 1), V.push(V[V.length - 1] + Pt);
      }
      const ot = (tt) => V[Math.min(tt ?? 0, a.inlines.length)];
      for (const tt of a.bookmarkMarkers) {
        const Pt = { blockId: w.id, offset: Math.min(tt.offset + ot(tt.inlineIndex), A) };
        tt.kind === "start" && tt.name ? f.set(tt.id, { name: tt.name, pos: Pt }) : tt.kind === "end" && p.set(tt.id, Pt);
      }
    }
    return x;
  }
  function j(a, b, D) {
    const N = b.resolve(a.relId);
    if (!N) return;
    if (a.widthEmu === void 0 || a.heightEmu === void 0) {
      t.add("images-unsized", "An image without explicit dimensions was skipped.");
      return;
    }
    const S = {
      kind: "image",
      id: d(),
      revision: 0,
      src: N,
      widthPx: M(mt(a.widthEmu)),
      heightPx: M(mt(a.heightEmu)),
      align: a.anchorAlign ?? (D === "justify" ? "left" : D)
    }, P = b.externalUrl(a.relId);
    if (P && (S.externalSrc = P), a.crop && (S.crop = {
      left: jt(a.crop.left),
      top: jt(a.crop.top),
      right: jt(a.crop.right),
      bottom: jt(a.crop.bottom)
    }), a.rotationDeg !== void 0 && (S.rotation = M(a.rotationDeg)), a.anchored && a.anchorWrap === "square" && (S.wrap = "square"), a.anchorFloat) {
      const v = a.anchorFloat;
      S.anchor = {
        behind: v.behind,
        offsetXPx: M(mt(v.offsetXEmu)),
        offsetYPx: M(mt(v.offsetYEmu)),
        relFromH: v.relFromH,
        relFromV: v.relFromV,
        ...v.decorative ? { decorative: !0 } : {},
        ...v.z !== void 0 ? { z: v.z } : {}
      };
    }
    return (a.anchorId || a.editId) && (S.drawingId = {
      ...a.anchorId ? { anchorId: a.anchorId } : {},
      ...a.editId ? { editId: a.editId } : {}
    }), S;
  }
  const Y = /* @__PURE__ */ new Set(["rect", "roundRect", "ellipse", "triangle", "diamond", "rightArrow", "leftArrow", "line", "pentagon", "hexagon", "star5", "parallelogram", "trapezoid", "upArrow", "downArrow"]), U = /* @__PURE__ */ new Set(["solid", "dash", "dot", "dashDot", "lgDash"]);
  function O(a, b, D, N) {
    let S = "rect";
    Y.has(a.preset) ? S = a.preset : a.group || t.add("shape-preset-unsupported", `An unsupported shape preset "${a.preset}" was imported as a rectangle.`);
    const P = { preset: S };
    a.adjust && S === a.preset && (P.adjust = a.adjust), a.custom && (P.custom = a.custom);
    const v = {
      kind: "shape",
      id: d(),
      revision: 0,
      geometry: P,
      widthPx: M(mt(a.widthEmu ?? 0)),
      heightPx: M(mt(a.heightEmu ?? 0)),
      align: b
    };
    if (a.rotationDeg !== void 0 && (v.rotation = M(a.rotationDeg)), a.fill && (v.fill = a.fill), a.stroke)
      if ("none" in a.stroke)
        v.stroke = a.stroke;
      else {
        const x = { color: a.stroke.color, widthPt: M(a.stroke.widthPt) };
        a.stroke.dash && U.has(a.stroke.dash) && a.stroke.dash !== "solid" && (x.dash = a.stroke.dash), v.stroke = x;
      }
    if (a.text && a.text.length > 0) {
      const x = wt(a.text, D, N), H = x.filter(($) => $.kind === "paragraph");
      H.length < x.length && t.add("shape-text-nonpara-dropped", "A text box contained non-paragraph content (e.g. a nested table) that was dropped — only paragraphs are supported."), H.length > 0 && (v.text = { blocks: H });
    }
    if (a.group) {
      const x = a.group;
      v.group = {
        childOffsetXPx: M(mt(x.childOffXEmu)),
        childOffsetYPx: M(mt(x.childOffYEmu)),
        childExtentXPx: M(mt(x.childExtXEmu)),
        childExtentYPx: M(mt(x.childExtYEmu)),
        children: x.children.flatMap((H) => !H.widthEmu || !H.heightEmu ? (t.add("shape-group-child-unsized", "A grouped shape member without explicit dimensions (no a:xfrm/a:ext) was skipped."), []) : [{
          xPx: M(mt(H.xEmu)),
          yPx: M(mt(H.yEmu)),
          shape: O(H, "left", D, N)
        }])
      };
    }
    return v;
  }
  function J(a, b, D, N) {
    if (a.widthEmu === void 0 || a.heightEmu === void 0) {
      t.add("shapes-unsized", "A drawing shape without explicit dimensions was skipped.");
      return;
    }
    const S = a.anchorAlign ?? (b === "justify" ? "left" : b), P = O(a, S, D, N);
    if (a.anchored && a.anchorWrap === "square" && (P.wrap = "square"), a.anchorFloat) {
      const v = a.anchorFloat;
      P.anchor = {
        behind: v.behind,
        offsetXPx: M(mt(v.offsetXEmu)),
        offsetYPx: M(mt(v.offsetYEmu)),
        relFromH: v.relFromH,
        relFromV: v.relFromV,
        ...v.decorative ? { decorative: !0 } : {},
        ...v.z !== void 0 ? { z: v.z } : {}
      };
    }
    return (a.anchorId || a.editId) && (P.drawingId = {
      ...a.anchorId ? { anchorId: a.anchorId } : {},
      ...a.editId ? { editId: a.editId } : {}
    }), P;
  }
  function et(a, b, D, N, S) {
    let P = a;
    const v = oe(b);
    if (b.linkRelId) {
      const x = D(b.linkRelId);
      x ? v.link = x : t.add("links-unresolved", "A hyperlink target could not be resolved and was dropped.");
    } else b.linkAnchor && (v.link = `#${b.linkAnchor}`);
    if (b.footnoteId !== void 0 && (P = g(b.footnoteId), v.footnoteRef = `fn${b.footnoteId}`, v.verticalAlign = "super"), b.endnoteId !== void 0 && (P = E(b.endnoteId), v.endnoteRef = `en${b.endnoteId}`, v.verticalAlign = "super"), N && N.length > 0) {
      v.sdtPath = N;
      const x = n[N[N.length - 1]];
      x?.type === "checkbox" && P.length > 0 && (P = x.checked ? "☒" : "☐", v.fontFamily = Ke.fontFamily);
    }
    return S && (v.fieldId = S), b.styleId && (v.charStyleId = b.styleId), { text: P, style: v };
  }
  function Z(a, b, D, N, S, P) {
    const v = a.cell.rowSpan ?? 1, x = {
      top: a.startRow === 0,
      bottom: a.startRow + v - 1 === P - 1,
      left: a.startCol === 0,
      right: a.startCol + a.colSpan - 1 === S - 1
    }, H = Co(a.ir?.shd, b.shd, D.shd);
    if (H === null ? a.cell.shadingCleared = !0 : H && (a.cell.shading = H), N) {
      const $ = { cell: a.ir?.borders, table: b.borders, style: D.borders };
      a.cell.borders = xn($, x);
    }
  }
  function G(a, b, D) {
    const N = (L) => {
      const Q = [];
      for (const w of L.blocks) {
        const A = w.kind === "paragraph" ? vt(w, b, D) : w.kind === "math" ? [{ kind: "equation", id: d(), revision: 0, equation: { root: w.root, display: w.display }, align: w.align ?? "center", ...w.scale !== void 0 ? { scale: w.scale } : {} }] : [G(w, b, D)];
        if (w.sdtPath) for (const V of A) V.sdtPath = w.sdtPath;
        Q.push(...A);
      }
      const it = { id: d(), blocks: Q.length > 0 ? Q : [W()] };
      L.gridSpan > 1 && (it.colSpan = L.gridSpan);
      const R = (w) => L.marginTwips?.[w] ?? a.cellMarginTwips?.[w] ?? Dt[w];
      return it.margin = $t({ top: R("top"), right: R("right"), bottom: R("bottom"), left: R("left") }), L.preferredWidth && (it.preferredWidth = L.preferredWidth.type === "pct" ? { type: "pct", px: L.preferredWidth.frac } : { type: "abs", px: M(_(L.preferredWidth.twips)) }), L.vAlign && (it.vAlign = L.vAlign), L.textDirection && (it.textDirection = L.textDirection), L.noWrap && (it.noWrap = !0), L.fitText && (it.fitText = !0), L.hideMark && (it.hideMark = !0), it;
    }, S = Math.max(1, ...a.rows.map((L) => L.cells.reduce((Q, it) => Q + Math.max(1, it.gridSpan), 0))), P = new Array(S), v = a.rows.map((L, Q) => {
      const it = [];
      let R = 0;
      for (const w of L.cells) {
        if (R >= S) break;
        const A = Math.max(1, Math.min(w.gridSpan, S - R));
        if (w.vMergeContinue) {
          const ot = P[R];
          ot ? ot.rowSpan = (ot.rowSpan ?? 1) + 1 : t.add("cell-vmerge-orphan", "A merged-cell continuation had no cell above to extend."), R += A;
          continue;
        }
        const V = N(w);
        it.push({ cell: V, ir: w, startRow: Q, startCol: R, colSpan: A });
        for (let ot = 0; ot < A && R + ot < S; ot++) P[R + ot] = V;
        R += A;
      }
      for (; R < S; ) {
        const w = { id: d(), blocks: [W()] };
        it.push({ cell: w, ir: null, startRow: Q, startCol: R, colSpan: 1 }), P[R] = w, R += 1;
      }
      return it;
    }), x = a.styleId ? i(a.styleId) : {}, H = !!x.borders || !!a.borders || !!a.bordersSpecified || a.rows.some((L) => L.cells.some((Q) => Q.borders || Q.bordersSpecified));
    for (const L of v) for (const Q of L) Z(Q, a, x, H, S, a.rows.length);
    const $ = v.map((L, Q) => {
      const it = { cells: L.map((w) => w.cell) }, R = a.rows[Q]?.props;
      if (R) {
        const w = {};
        R.heightTwips !== void 0 && R.heightRule && (w.height = { value: M(_(R.heightTwips)), rule: R.heightRule }), R.cantSplit && (w.cantSplit = !0), R.tblHeader && (w.repeatHeader = !0), Object.keys(w).length > 0 && (it.props = w);
      }
      return it;
    }), B = { kind: "table", id: d(), revision: 0, rows: $ };
    a.styleId && (B.styleId = a.styleId), a.look && (B.condOverrides = { ...a.look }), B.colFractions = zo(a.colWidthsTwips, S), a.widthMode && a.widthMode !== "fixed" && (B.widthMode = a.widthMode), a.preferredWidthTwips ? B.preferredWidth = { type: "px", value: M(_(a.preferredWidthTwips)) } : a.preferredWidthPct && (B.preferredWidth = { type: "pct", value: a.preferredWidthPct }), a.align && a.align !== "left" && (B.align = a.align), a.indentTwips && (B.indentPx = M(_(a.indentTwips))), a.bidiVisual && (B.bidiVisual = !0), a.overlap && (B.overlap = a.overlap), a.caption && (B.caption = a.caption), a.description && (B.description = a.description);
    const kt = In(a.borders);
    if (kt ? B.defaultBorders = kt : a.bordersSpecified && (B.defaultBorders = {}), a.shd && (B.defaultShading = a.shd), a.cellMarginTwips) {
      const L = a.cellMarginTwips;
      B.defaultCellMargin = $t({
        top: L.top ?? Dt.top,
        right: L.right ?? Dt.right,
        bottom: L.bottom ?? Dt.bottom,
        left: L.left ?? Dt.left
      });
    }
    return B;
  }
  function nt(a) {
    if (!a) return { ...Ht, marginPx: { ...Ht.marginPx } };
    const b = {
      pageWidthPx: a.pageWidthTwips !== void 0 ? M(_(a.pageWidthTwips)) : Ht.pageWidthPx,
      pageHeightPx: a.pageHeightTwips !== void 0 ? M(_(a.pageHeightTwips)) : Ht.pageHeightPx,
      marginPx: a.marginTwips ? $t(a.marginTwips) : { ...Ht.marginPx }
    };
    return a.columns && (b.columns = Fe(a.columns)), a.pageNumberStart !== void 0 && (b.pageNumberStart = a.pageNumberStart), a.headerDistTwips !== void 0 && (b.headerDistancePx = M(_(a.headerDistTwips))), a.footerDistTwips !== void 0 && (b.footerDistancePx = M(_(a.footerDistTwips))), a.pageBorders && (b.pageBorders = Re(a.pageBorders)), a.lineNumbering && (b.lineNumbering = Ce(a.lineNumbering)), a.breakType && (b.breakType = a.breakType), b;
  }
  return {
    mapBlocks: wt,
    mapSection: nt,
    emptyParagraph: W,
    // Realize EVERY defined numbering definition (not just referenced ones) so a
    // list style authored in the editor survives save→reopen before it's applied.
    lists: () => {
      for (const a of o.keys()) C(a);
      return Object.fromEntries(I);
    },
    bookmarks: () => {
      const a = {};
      for (const [b, D] of f)
        a[D.name] = { start: D.pos, end: p.get(b) ?? D.pos };
      return a;
    },
    footnoteRefs: () => h.map((a) => ({ docxId: a, noteId: `fn${a}` })),
    endnoteRefs: () => T.map((a) => ({ docxId: a, noteId: `en${a}` })),
    tocField: () => ft
  };
}
const No = {
  decimal: "decimal",
  decimalZero: "decimal",
  lowerLetter: "lowerLetter",
  upperLetter: "upperLetter",
  lowerRoman: "lowerRoman",
  upperRoman: "upperRoman",
  bullet: "bullet"
};
function Lo(t) {
  if (t.length !== 1) return t;
  switch (t.charCodeAt(0)) {
    case 61623:
    // Symbol  (filled round bullet)
    case 183:
      return "•";
    // •
    case 61607:
    // Wingdings  (filled square)
    case 167:
      return "▪";
    // ▪
    case 61551:
      return "▫";
    // ▫
    case 61656:
      return "‣";
    // ‣
    case 61692:
      return "✔";
    // ✔
    default:
      return t;
  }
}
function Oo(t) {
  const e = [];
  for (let n = 0; n < 9; n++)
    e.push(Do(t.levels[n], n));
  return { id: t.id, levels: e };
}
function Do(t, e) {
  if (!t)
    return { format: "decimal", text: `%${e + 1}.`, indentLeftPx: 24 + e * 24, hangingPx: 18, start: 1 };
  const n = No[t.format] ?? (t.format === "none" ? "bullet" : "decimal"), o = {
    format: n,
    text: n === "bullet" ? "" : t.lvlText,
    indentLeftPx: t.indentLeftTwips !== void 0 ? M(_(t.indentLeftTwips)) : 24 + e * 24,
    hangingPx: t.hangingTwips !== void 0 ? M(_(t.hangingTwips)) : 18,
    start: t.start
  };
  if (n === "bullet" && (o.bulletChar = t.format === "none" ? "" : Lo(t.lvlText)), t.markerRunProps) {
    const i = de(t.markerRunProps);
    Object.keys(i).length > 0 && (o.markerStyle = i);
  }
  return o;
}
const Ho = {
  left: "left",
  start: "left",
  num: "left",
  center: "center",
  right: "right",
  end: "right",
  decimal: "decimal"
}, Go = {
  dot: "dot",
  middleDot: "dot",
  hyphen: "dash",
  underscore: "underscore"
};
function Wo(t) {
  const e = t.map((n) => {
    if (n.val === "clear") return { posPx: M(_(n.posTwips)), cleared: !0 };
    const o = { posPx: M(_(n.posTwips)) }, i = n.val ? Ho[n.val] : void 0;
    i && i !== "left" && (o.align = i);
    const s = n.leader ? Go[n.leader] : void 0;
    return s && (o.leader = s), o;
  });
  return e.sort((n, o) => n.posPx - o.posPx), e;
}
function zo(t, e) {
  const n = t && t.length === e && t.reduce((o, i) => o + i, 0) > 0 ? (() => {
    const o = t.reduce((i, s) => i + s, 0);
    return t.map((i) => Math.round(i / o * 1e4) / 1e4);
  })() : Array.from({ length: e }, () => Math.round(1 / e * 1e4) / 1e4);
  return n[n.length - 1] = Math.round((1 - n.slice(0, -1).reduce((o, i) => o + i, 0)) * 1e4) / 1e4, n;
}
function oe(t) {
  const e = { ...Ke };
  return Je(e, t), e;
}
const jo = {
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
function $o(t) {
  return jo[t];
}
function Je(t, e) {
  const n = e.fontAscii ?? e.fontHAnsi;
  if (e.fontAscii ? t.fontFamily = `${e.fontAscii}, serif` : e.fontHAnsi && (t.fontFamily = `${e.fontHAnsi}, serif`), e.fontCs && e.fontCs !== n && (t.fontFamilyComplexScript = `${e.fontCs}, serif`), e.fontEastAsia && e.fontEastAsia !== n && (t.fontFamilyEastAsia = `${e.fontEastAsia}, serif`), e.letterSpacingTwips !== void 0 && (t.letterSpacingPx = M(_(e.letterSpacingTwips))), e.sizeHalfPoints !== void 0 && (t.fontSizePx = M(Xt(e.sizeHalfPoints))), e.bold !== void 0 && (t.bold = e.bold), e.italic !== void 0 && (t.italic = e.italic), e.underline !== void 0 && (t.underline = e.underline), e.underline) {
    const o = e.underlineStyle ? $o(e.underlineStyle) : void 0;
    o && (t.underlineStyle = o), e.underlineColor && e.underlineColor !== "auto" && (t.underlineColor = `#${e.underlineColor.toLowerCase()}`);
  }
  if (e.strikethrough !== void 0 && (t.strikethrough = e.strikethrough), e.color && e.color !== "auto" && (t.color = `#${e.color.toLowerCase()}`), e.highlight === null) t.highlightCleared = !0;
  else if (e.highlight) {
    const o = nn[e.highlight];
    o && (t.highlightColor = o);
  }
  if (e.vertAlign === "superscript" ? t.verticalAlign = "super" : e.vertAlign === "subscript" && (t.verticalAlign = "sub"), e.vanish && (t.hidden = !0), e.caps !== void 0 && (t.caps = e.caps), e.smallCaps !== void 0 && (t.smallCaps = e.smallCaps), e.rtl !== void 0 && (t.rtl = e.rtl), e.doubleStrikethrough !== void 0 && (t.doubleStrikethrough = e.doubleStrikethrough), e.positionHalfPoints !== void 0 && (t.positionPx = M(Xt(e.positionHalfPoints))), e.kerningHalfPoints !== void 0 && (t.kerningMinPx = M(Xt(e.kerningHalfPoints))), e.widthScalePct !== void 0 && (t.widthScalePct = e.widthScalePct), e.emphasisMark) {
    const o = Uo(e.emphasisMark);
    o && (t.emphasisMark = o);
  }
  if (e.outline !== void 0 && (t.outline = e.outline), e.shadow !== void 0 && (t.shadow = e.shadow), e.emboss !== void 0 && (t.emboss = e.emboss), e.imprint !== void 0 && (t.imprint = e.imprint), e.snapToGrid !== void 0 && (t.snapToGrid = e.snapToGrid), e.lang && (t.lang = e.lang), e.runBorder) {
    const o = Mn(e.runBorder);
    o && (t.runBorder = o);
  }
  e.fitTextTwips !== void 0 && e.fitTextTwips > 0 && (t.fitTextPx = M(_(e.fitTextTwips))), e.symbol && (t.symbol = { font: e.symbol.font, char: e.symbol.char }, t.fontFamily = `${e.symbol.font}, sans-serif`);
}
const _o = {
  dot: "dot",
  comma: "comma",
  circle: "circle",
  underDot: "underDot"
};
function Uo(t) {
  return _o[t];
}
function Vo(t) {
  const e = {};
  for (const [n, o] of Object.entries(t)) {
    const i = { type: o.type };
    o.alias !== void 0 && (i.alias = o.alias), o.tag !== void 0 && (i.tag = o.tag), o.placeholder && (i.placeholder = !0), o.listItems !== void 0 && (i.listItems = o.listItems), o.dateFormat !== void 0 && (i.dateFormat = o.dateFormat), o.checked !== void 0 && (i.checked = o.checked), o.checkedSymbol !== void 0 && (i.checkedSymbol = o.checkedSymbol), o.uncheckedSymbol !== void 0 && (i.uncheckedSymbol = o.uncheckedSymbol), o.lockContent && (i.lockContent = !0), o.lockControl && (i.lockControl = !0), e[n] = i;
  }
  return e;
}
function de(t) {
  const e = {};
  return Je(e, t), e;
}
function Ze(t) {
  const e = {};
  return Qe(e, t), e;
}
function Qe(t, e) {
  e.align && (t.align = e.align), e.direction && (t.direction = e.direction), e.lineHeight !== void 0 && (t.lineHeight = M(e.lineHeight)), (e.lineRule === "exact" || e.lineRule === "atLeast") && (t.lineRule = e.lineRule, e.lineExactTwips !== void 0 && (t.lineHeightPx = M(_(e.lineExactTwips)))), e.spaceBeforeTwips !== void 0 && (t.spaceBeforePx = M(_(e.spaceBeforeTwips))), e.spaceAfterTwips !== void 0 && (t.spaceAfterPx = M(_(e.spaceAfterTwips))), e.spaceBeforeAuto !== void 0 && (t.spaceBeforeAuto = e.spaceBeforeAuto, e.spaceBeforeAuto && (t.spaceBeforePx = fe)), e.spaceAfterAuto !== void 0 && (t.spaceAfterAuto = e.spaceAfterAuto, e.spaceAfterAuto && (t.spaceAfterPx = fe)), e.indentLeftTwips !== void 0 && (t.indentLeftPx = M(_(e.indentLeftTwips))), e.indentRightTwips !== void 0 && (t.indentRightPx = M(_(e.indentRightTwips))), e.indentFirstLineTwips !== void 0 && (t.indentFirstLinePx = M(_(e.indentFirstLineTwips))), e.keepWithNext && (t.keepWithNext = !0), e.keepLinesTogether && (t.keepLinesTogether = !0), e.contextualSpacing !== void 0 && (t.contextualSpacing = e.contextualSpacing), e.tabStops && (t.tabStops = Wo(e.tabStops));
  const n = An(e.borders);
  n ? t.borders = n : e.bordersSpecified && (t.bordersCleared = !0), e.shd === null ? t.shadingCleared = !0 : e.shd !== void 0 && (t.shading = e.shd), Xo(e, t);
}
function Xo(t, e) {
  t.widowControl !== void 0 && (e.widowControl = t.widowControl), t.suppressLineNumbers !== void 0 && (e.suppressLineNumbers = t.suppressLineNumbers), t.textAlignment !== void 0 && (e.textAlignment = t.textAlignment), t.mirrorIndents !== void 0 && (e.mirrorIndents = t.mirrorIndents), t.adjustRightInd !== void 0 && (e.adjustRightInd = t.adjustRightInd), t.snapToGrid !== void 0 && (e.snapToGrid = t.snapToGrid), t.suppressAutoHyphens !== void 0 && (e.suppressAutoHyphens = t.suppressAutoHyphens), t.kinsoku !== void 0 && (e.kinsoku = t.kinsoku), t.overflowPunct !== void 0 && (e.overflowPunct = t.overflowPunct), t.wordWrap !== void 0 && (e.wordWrap = t.wordWrap), t.topLinePunct !== void 0 && (e.topLinePunct = t.topLinePunct), t.autoSpaceDE !== void 0 && (e.autoSpaceDE = t.autoSpaceDE), t.autoSpaceDN !== void 0 && (e.autoSpaceDN = t.autoSpaceDN);
}
function Yo(t) {
  if (t.styles.size === 0) return;
  const e = /* @__PURE__ */ new Set();
  for (const o of t.styles.values())
    (o.type === "paragraph" || o.type === "character") && e.add(o.id);
  if (e.size === 0) return;
  const n = [];
  for (const o of e) {
    const i = t.styles.get(o), s = i.type === "character", c = {
      id: o,
      name: i.name ?? o,
      type: s ? "character" : "paragraph",
      char: de(i.rPr),
      para: s ? {} : Ze(i.pPr)
    };
    i.basedOnId && e.has(i.basedOnId) && t.styles.get(i.basedOnId)?.type === i.type && (c.basedOn = i.basedOnId), n.push(c);
  }
  return n.sort(
    (o, i) => o.id === t.defaultParaStyleId ? -1 : i.id === t.defaultParaStyleId ? 1 : o.name.localeCompare(i.name)
  ), { styles: n, defaultStyleId: t.defaultParaStyleId ?? n[0].id };
}
function qo(t) {
  const e = /* @__PURE__ */ new Set();
  for (const i of t.styles.values()) i.type === "table" && e.add(i.id);
  if (e.size === 0) return;
  const n = (i, s, c, r) => {
    const d = {}, f = de(i);
    Object.keys(f).length > 0 && (d.char = f);
    const p = Ze(s);
    Object.keys(p).length > 0 && (d.para = p);
    const l = En(c);
    return l && (d.borders = l), r !== void 0 && (d.shading = r), d;
  }, o = {};
  for (const i of e) {
    const s = t.styles.get(i), c = {
      wholeTable: n(s.rPr, s.pPr, s.tblBorders, s.tblShd)
    };
    for (const [d, f] of Object.entries(s.tblStylePr ?? {}))
      c[d] = n(f.rPr, f.pPr, f.borders, f.shd);
    const r = { id: i, name: s.name ?? i, conds: c };
    s.basedOnId && e.has(s.basedOnId) && (r.basedOn = s.basedOnId), s.rowBandSize !== void 0 && (r.rowBandSize = s.rowBandSize), s.colBandSize !== void 0 && (r.colBandSize = s.colBandSize), o[i] = r;
  }
  return o;
}
function Be(t) {
  const e = { ...Ro };
  return Qe(e, t), t.pageBreakBefore && (e.pageBreakBefore = !0), t.outlineLevel !== void 0 && (e.outlineLevel = t.outlineLevel), t.styleId && (e.namedStyle = t.styleId), e;
}
const Ko = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  bmp: "image/bmp",
  webp: "image/webp",
  svg: "image/svg+xml"
};
function Jo(t, e, n, o) {
  const i = /* @__PURE__ */ new Map(), s = [];
  return {
    resolve(c) {
      const r = e.get(c);
      if (!r) {
        n.add("media-missing", "An image reference had no matching relationship — skipped.");
        return;
      }
      if (i.has(r.target)) return i.get(r.target);
      if (r.external) {
        const l = /^https?:\/\//i.test(r.target);
        l ? n.add("media-external", "Linked (external) images load from their original URL.") : n.add(
          "media-external-unreachable",
          "Linked images pointing at local files can't be loaded in the browser — skipped."
        );
        const h = l ? r.target : void 0;
        return i.set(r.target, h), h;
      }
      let d;
      const f = r.target.slice(r.target.lastIndexOf(".") + 1).toLowerCase(), p = Ko[f];
      if (!p)
        n.add(
          "media-unsupported",
          `Some images use formats browsers can't display (.${f}, typically metafiles) — skipped.`
        );
      else {
        const l = t.part(r.target);
        if (!l)
          n.add("media-missing", "An image reference had no matching relationship — skipped.");
        else {
          const h = new Uint8Array(l);
          o ? d = o.add(h, p) : (d = URL.createObjectURL(new Blob([h], { type: p })), s.push(d));
        }
      }
      return i.set(r.target, d), d;
    },
    externalUrl(c) {
      const r = e.get(c);
      return r?.external && /^https?:\/\//i.test(r.target) ? r.target : void 0;
    },
    urls: () => [...s]
  };
}
const Zo = /* @__PURE__ */ new Map();
function Qo(t) {
  const e = /* @__PURE__ */ new Map(), n = Tt(At(t, "numbering.xml"), "w:numbering");
  if (!n) return e;
  const o = /* @__PURE__ */ new Map();
  for (const i of rt(n, "w:abstractNum")) {
    const s = m(i, "w:abstractNumId");
    s !== void 0 && o.set(s, ti(i));
  }
  for (const i of rt(n, "w:num")) {
    const s = m(i, "w:numId");
    if (s === void 0) continue;
    const c = gt(i, "w:abstractNumId"), r = c !== void 0 ? o.get(c) : void 0;
    if (!r) continue;
    const d = r.map((f) => ({ ...f }));
    for (const f of rt(i, "w:lvlOverride")) {
      const p = k(f, "w:ilvl") ?? 0, l = k(u(f, "w:startOverride"), "w:val"), h = u(f, "w:lvl");
      h && d[p] && (d[p] = tn(h, p)), l !== void 0 && d[p] && (d[p].start = l);
    }
    e.set(s, { id: s, levels: d });
  }
  return e;
}
function ti(t) {
  const e = [];
  for (const n of rt(t, "w:lvl")) {
    const o = k(n, "w:ilvl") ?? e.length;
    e[o] = tn(n, o);
  }
  return e;
}
function tn(t, e) {
  const n = u(t, "w:lvlText"), o = {
    format: gt(t, "w:numFmt") ?? "decimal",
    lvlText: n ? m(n, "w:val") ?? "" : `%${e + 1}.`,
    start: k(u(t, "w:start"), "w:val") ?? 1
  }, i = u(t, "w:pPr"), s = i && u(i, "w:ind");
  if (s) {
    const r = k(s, "w:left") ?? k(s, "w:start");
    r !== void 0 && (o.indentLeftTwips = r);
    const d = k(s, "w:hanging");
    d !== void 0 && (o.hangingTwips = d);
  }
  const c = u(t, "w:rPr");
  return c && (o.markerRunProps = Ft(c)), o;
}
function ei(t, e) {
  const n = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "", o = /* @__PURE__ */ new Map(), i = Tt(At(t, `${e} rels`), "Relationships");
  if (!i) return o;
  for (const s of st(i)) {
    if (s.tagName !== "Relationship") continue;
    const c = m(s, "Id"), r = m(s, "Type"), d = m(s, "Target");
    if (!c || !r || !d) continue;
    const f = m(s, "TargetMode") === "External";
    o.set(c, { id: c, type: r, target: f ? d : ni(n, d), external: f });
  }
  return o;
}
function ni(t, e) {
  if (e.startsWith("/")) return e.slice(1);
  const n = t === "" ? [] : t.split("/");
  for (const o of e.split("/"))
    o === ".." ? n.pop() : o !== "." && o !== "" && n.push(o);
  return n.join("/");
}
function en(t, e) {
  for (const n of t.values())
    if (n.type.endsWith(`/${e}`)) return n;
}
function oi(t) {
  const e = t.lastIndexOf("/"), n = e >= 0 ? t.slice(0, e + 1) : "", o = e >= 0 ? t.slice(e + 1) : t;
  return `${n}_rels/${o}.rels`;
}
const ii = { docDefaultsRun: {}, docDefaultsPara: {}, styles: /* @__PURE__ */ new Map() };
function si(t, e) {
  const n = { docDefaultsRun: {}, docDefaultsPara: {}, styles: /* @__PURE__ */ new Map() }, o = Tt(At(t, "styles.xml"), "w:styles");
  if (!o) return n;
  const i = u(o, "w:docDefaults");
  if (i) {
    const s = u(i, "w:rPrDefault"), c = s && u(s, "w:rPr");
    c && (n.docDefaultsRun = Ft(c));
    const r = u(i, "w:pPrDefault"), d = r && u(r, "w:pPr");
    d && (n.docDefaultsPara = Yt(d));
  }
  for (const s of rt(o, "w:style")) {
    const c = m(s, "w:styleId"), r = m(s, "w:type");
    if (!c || !r) continue;
    const d = u(s, "w:rPr"), f = u(s, "w:pPr"), p = {
      id: c,
      type: r,
      rPr: d ? Ft(d) : {},
      pPr: f ? Yt(f) : {}
    }, l = gt(s, "w:name");
    l && (p.name = l);
    const h = gt(s, "w:basedOn");
    if (h && (p.basedOnId = h), r === "table") {
      const y = u(s, "w:tblPr");
      if (y) {
        const E = Qt(u(y, "w:tblBorders"));
        E && (p.tblBorders = E);
        const I = Wt(u(y, "w:shd"));
        I && (p.tblShd = I);
        const C = gt(y, "w:tblStyleRowBandSize");
        C && Number.isFinite(Number(C)) && (p.rowBandSize = Number(C));
        const F = gt(y, "w:tblStyleColBandSize");
        F && Number.isFinite(Number(F)) && (p.colBandSize = Number(F));
      }
      const T = {};
      for (const E of rt(s, "w:tblStylePr")) {
        const I = m(E, "w:type");
        if (!I) continue;
        const C = u(E, "w:rPr"), F = u(E, "w:pPr"), K = u(E, "w:tcPr"), W = {
          rPr: C ? Ft(C) : {},
          pPr: F ? Yt(F) : {}
        }, dt = K && Qt(u(K, "w:tcBorders"));
        dt && (W.borders = dt);
        const q = K && Wt(u(K, "w:shd"));
        q && (W.shd = q), T[I] = W;
      }
      Object.keys(T).length > 0 && (p.tblStylePr = T);
    }
    n.styles.set(c, p);
    const g = m(s, "w:default");
    r === "paragraph" && (g === "1" || g === "true") && (n.defaultParaStyleId = c);
  }
  return n;
}
function ri(t, e) {
  let n, o;
  const i = /* @__PURE__ */ new Set(), s = [];
  for (let r = t.styles.get(e); r && !i.has(r.id); r = r.basedOnId ? t.styles.get(r.basedOnId) : void 0)
    i.add(r.id), s.unshift(r);
  for (const r of s)
    n = Pn(n, r.tblBorders), r.tblShd !== void 0 && (o = r.tblShd);
  const c = {};
  return n && (c.borders = n), o !== void 0 && (c.shd = o), c;
}
const ai = ["bold", "italic", "strikethrough", "vanish", "caps", "smallCaps"];
function ci(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), i = (p) => {
    const l = [], h = /* @__PURE__ */ new Set();
    for (let g = t.styles.get(p); g && !h.has(g.id); g = g.basedOnId ? t.styles.get(g.basedOnId) : void 0)
      h.add(g.id), l.unshift(g);
    return l;
  }, s = (p) => {
    let l = n.get(p);
    return l || (l = i(p).reduce((h, g) => Ut(h, g.rPr), {}), n.set(p, l)), l;
  }, c = (p) => {
    let l = o.get(p);
    return l || (l = i(p).reduce((h, g) => qt(h, g.pPr), {}), o.set(p, l)), l;
  }, r = /* @__PURE__ */ new Map(), d = (p, l) => {
    const h = `${p ?? ""}|${l ?? ""}`;
    let g = r.get(h);
    if (g) return g;
    const y = p ? s(p) : {}, T = l ? s(l) : {};
    g = Ut(Ut(t.docDefaultsRun, y), T);
    for (const E of ai) {
      if (t.docDefaultsRun[E] === void 0 && y[E] === void 0 && T[E] === void 0) continue;
      const I = t.docDefaultsRun[E] ?? !1;
      g[E] = I !== (y[E] === !0) != (T[E] === !0);
    }
    return r.set(h, g), g;
  };
  return {
    run(p, l) {
      const h = p ?? t.defaultParaStyleId, g = d(h, l.styleId);
      return f(Ut(g, l));
    },
    para(p) {
      const l = p.styleId ?? t.defaultParaStyleId, h = l ? c(l) : {}, g = qt(qt(t.docDefaultsPara, h), p);
      return p.styleId ? g.styleId = p.styleId : delete g.styleId, g;
    },
    isHeading(p) {
      if (!p) return !1;
      const l = (h) => h !== void 0 && /(^|\s)heading(\s|\d|$)/i.test(h);
      return i(p).some((h) => l(h.name) || l(h.id));
    }
  };
  function f(p) {
    const l = { ...p };
    if (!l.fontAscii && l.fontThemeAscii) {
      const h = _t(e, l.fontThemeAscii);
      h && (l.fontAscii = h);
    }
    if (!l.fontHAnsi && l.fontThemeHAnsi) {
      const h = _t(e, l.fontThemeHAnsi);
      h && (l.fontHAnsi = h);
    }
    if (!l.fontCs && l.fontThemeCs) {
      const h = _t(e, l.fontThemeCs);
      h && (l.fontCs = h);
    }
    if (!l.fontEastAsia && l.fontThemeEastAsia) {
      const h = _t(e, l.fontThemeEastAsia);
      h && (l.fontEastAsia = h);
    }
    if ((l.color === void 0 || l.color === "auto") && l.colorTheme) {
      const h = be(e, l.colorTheme);
      h && (l.color = Bn(h, l.colorThemeTint, l.colorThemeShade));
    }
    if ((l.underlineColor === void 0 || l.underlineColor === "auto") && l.underlineColorTheme) {
      const h = be(e, l.underlineColorTheme);
      h && (l.underlineColor = h);
    }
    return l;
  }
}
function Ut(t, e) {
  const n = { ...t };
  return (e.fontAscii !== void 0 || e.fontThemeAscii !== void 0) && (delete n.fontAscii, delete n.fontThemeAscii), (e.fontHAnsi !== void 0 || e.fontThemeHAnsi !== void 0) && (delete n.fontHAnsi, delete n.fontThemeHAnsi), (e.fontCs !== void 0 || e.fontThemeCs !== void 0) && (delete n.fontCs, delete n.fontThemeCs), (e.fontEastAsia !== void 0 || e.fontThemeEastAsia !== void 0) && (delete n.fontEastAsia, delete n.fontThemeEastAsia), (e.color !== void 0 || e.colorTheme !== void 0) && (delete n.color, delete n.colorTheme, delete n.colorThemeTint, delete n.colorThemeShade), (e.underline !== void 0 || e.underlineStyle !== void 0 || e.underlineColor !== void 0 || e.underlineColorTheme !== void 0) && (delete n.underlineStyle, delete n.underlineColor, delete n.underlineColorTheme), qt(n, e);
}
function qt(t, e) {
  const n = { ...t };
  for (const [o, i] of Object.entries(e))
    i !== void 0 && (n[o] = i);
  return n;
}
const di = [80, 75], li = [208, 207, 17, 224], Ne = (t, e) => e.every((n, o) => t[o] === n);
function fi(t) {
  if (Ne(t, li))
    throw new Nt("ENCRYPTED", "Password-protected documents are not supported.");
  if (!Ne(t, di))
    throw new Nt("NOT_ZIP", "Not a .docx file (zip container signature missing).");
  const e = (r) => /^word\/media\//.test(r);
  let n, o;
  try {
    o = [], n = ee(t, {
      filter: (r) => e(r.name) ? (o.push(r.name), !1) : !0
    });
  } catch (r) {
    throw new Nt("NOT_ZIP", `Corrupt zip container: ${r instanceof Error ? r.message : String(r)}`);
  }
  const i = /* @__PURE__ */ new Map();
  let s = !1;
  const c = (r) => {
    if (!s) {
      s = !0;
      try {
        return Object.assign(n, ee(t, { filter: (f) => e(f.name) })), n[r];
      } catch {
      }
    }
    const d = ee(t, { filter: (f) => f.name === r })[r];
    return d && (n[r] = d), d;
  };
  return {
    part: (r) => n[r] ?? (e(r) ? c(r) : void 0),
    text(r) {
      const d = i.get(r);
      if (d !== void 0) return d;
      const f = n[r];
      if (!f) return;
      const p = ln(f);
      return i.set(r, p), p;
    },
    names: () => [...Object.keys(n), ...o.filter((r) => !(r in n))]
  };
}
function yi(t, e, n) {
  const o = (P, v) => (n?.onProgress ?? e)?.(P, v), i = new cn(), s = [], c = n?.collectMediaBytes ? {
    add(P, v) {
      const x = `cw-media:${s.length}`;
      return s.push({ src: x, bytes: P, mime: v }), x;
    }
  } : void 0;
  o("unzip", 0);
  const r = fi(t);
  o("unzip", 1);
  const d = r.text("[Content_Types].xml"), f = (d !== void 0 ? an(d) : void 0) ?? "word/document.xml", p = r.text(f);
  if (p === void 0)
    throw new Nt("NO_DOCUMENT_PART", `Main document part "${f}" not found in the archive.`);
  const l = Kt(r, f);
  o("styles", 0);
  const h = Vt(r, l, "styles") ?? r.text("word/styles.xml"), g = h !== void 0 ? si(h) : ii, y = Vt(r, l, "theme") ?? r.text("word/theme/theme1.xml"), T = y !== void 0 ? Nn(y) : zt, E = ci(g, T), I = Vt(r, l, "numbering") ?? r.text("word/numbering.xml"), C = I !== void 0 ? Qo(I) : Zo;
  o("styles", 1), o("parse", 0);
  const F = Yn(p, f, i, T);
  o("parse", 1), o("map", 0);
  const K = {
    w: F.section?.pageWidthTwips ?? 12240,
    h: F.section?.pageHeightTwips ?? 15840
  }, W = Bo(
    i,
    E,
    F.sdts,
    C,
    (P) => ri(g, P),
    K,
    { lineNumbering: F.section?.lineNumbering, pageNumberStart: F.section?.pageNumberStart }
  ), dt = [], q = (P) => {
    const v = Jo(r, P, i, c);
    return dt.push(v), v;
  }, lt = W.mapBlocks(F.blocks, q(l), Jt(l));
  lt.length === 0 && lt.push(W.emptyParagraph());
  const pt = W.mapSection(F.section);
  F.pageColorHex && (pt.pageColorHex = `#${F.pageColorHex}`);
  const St = Vt(r, l, "settings") ?? r.text("word/settings.xml"), ft = St !== void 0 ? pi(St) : { evenAndOdd: !1 }, wt = ft.evenAndOdd;
  Le(pt, "header", F.section?.headerRefs, F.section?.titlePg ?? !1, wt, r, l, W, q, i, F.sdts, T), Le(pt, "footer", F.section?.footerRefs, F.section?.titlePg ?? !1, wt, r, l, W, q, i, F.sdts, T);
  const bt = Oe(l, "footnotes") ?? "word/footnotes.xml", vt = r.text(bt), j = vt !== void 0 ? Io(vt, bt, i, F.sdts, T) : /* @__PURE__ */ new Map(), Y = {};
  if (j.size > 0) {
    const P = Kt(r, bt), v = q(P), x = Jt(P);
    for (const { docxId: H, noteId: $ } of W.footnoteRefs()) {
      const B = j.get(H);
      if (!B) {
        i.add("footnote-missing", "A footnote reference had no matching note body.");
        continue;
      }
      const kt = W.mapBlocks(B, v, x), L = kt.filter((Q) => Q.kind === "paragraph");
      L.length < kt.length && i.add("footnote-tables", "Tables inside footnotes were dropped (footnotes hold paragraphs only)."), L.length > 0 && (Y[$] = L);
    }
  }
  const U = Oe(l, "endnotes") ?? "word/endnotes.xml", O = r.text(U), J = O !== void 0 ? Ao(O, U, i, F.sdts, T) : /* @__PURE__ */ new Map(), et = {};
  let Z;
  for (const { docxId: P, noteId: v } of W.endnoteRefs()) {
    const x = J.get(P);
    if (!x) {
      i.add("endnote-missing", "An endnote reference had no matching note body.");
      continue;
    }
    if (!Z) {
      const B = Kt(r, U);
      Z = { media: q(B), link: Jt(B) };
    }
    const H = W.mapBlocks(x, Z.media, Z.link), $ = H.filter((B) => B.kind === "paragraph");
    $.length < H.length && i.add("endnote-tables", "Tables inside endnotes were dropped (endnotes hold paragraphs only)."), $.length > 0 && (et[v] = $);
  }
  o("map", 1);
  const G = { section: pt, blocks: lt };
  Object.keys(Y).length > 0 && (G.footnotes = Y), Object.keys(et).length > 0 && (G.endnotes = et);
  const nt = Vo(F.sdts);
  Object.keys(nt).length > 0 && (G.sdts = nt);
  const a = W.lists();
  Object.keys(a).length > 0 && (G.lists = a);
  const b = W.bookmarks();
  Object.keys(b).length > 0 && (G.bookmarks = b);
  const D = Yo(g);
  D && (G.stylesheet = D);
  const N = qo(g);
  N && (G.tableStyles = N);
  const S = W.tocField();
  return S && (G.tocInstruction = S.instruction, sn(G) === 0 && (G.tocAnchorBlockId = S.blockId)), F.fields && (G.fields = F.fields), ft.defaultTabStopPx !== void 0 && (G.defaultTabStopPx = ft.defaultTabStopPx), ft.compatSettings && (G.compatSettings = ft.compatSettings), ft.docId && (G.docId = ft.docId), {
    doc: G,
    warnings: i.list,
    mediaUrls: dt.flatMap((P) => P.urls()),
    media: s
  };
}
function ui(t, e, n, o, i, s, c, r) {
  if (!n) return;
  const d = e.get(n), f = d && !d.external ? t.text(d.target) : void 0;
  if (d === void 0 || f === void 0) {
    s.add("header-missing", "A referenced header/footer part was missing from the archive.");
    return;
  }
  const p = Kt(t, d.target), l = qn(f, d.target, s, c, r), h = o.mapBlocks(l, i(p), Jt(p));
  return h.length > 0 ? h : void 0;
}
function Le(t, e, n, o, i, s, c, r, d, f, p, l) {
  if (!n) return;
  const h = (y) => `${e}${y}`, g = (y, T) => {
    const E = ui(s, c, T, r, d, f, p, l);
    E && (t[y] = E);
  };
  g(h(""), n.default), o && g(h("First"), n.first), i && g(h("Even"), n.even);
}
function pi(t) {
  const e = Tt(At(t, "settings.xml"), "w:settings");
  if (!e) return { evenAndOdd: !1 };
  const n = { evenAndOdd: !!u(e, "w:evenAndOddHeadersAndFooters") }, o = k(u(e, "w:defaultTabStop"), "w:val");
  o !== void 0 && o > 0 && o !== 720 && (n.defaultTabStopPx = M(_(o)));
  const i = u(e, "w:compat");
  if (i) {
    const d = rt(i, "w:compatSetting").map((f) => ({ name: m(f, "w:name") ?? "", uri: m(f, "w:uri") ?? "", val: m(f, "w:val") ?? "" })).filter((f) => f.name !== "");
    d.length > 0 && (n.compatSettings = d);
  }
  const s = u(e, "w15:docId"), c = u(e, "w14:docId"), r = (s && m(s, "w15:val")) ?? (c && m(c, "w14:val"));
  return r && (n.docId = r), n;
}
function Kt(t, e) {
  const n = t.text(oi(e));
  return n !== void 0 ? ei(n, e) : /* @__PURE__ */ new Map();
}
function Jt(t) {
  return (e) => {
    const n = t.get(e);
    return n?.external ? n.target : void 0;
  };
}
function Vt(t, e, n) {
  const o = en(e, n);
  return o && !o.external ? t.text(o.target) : void 0;
}
function Oe(t, e) {
  const n = en(t, e);
  return n && !n.external ? n.target : void 0;
}
export {
  kn as a,
  ki as b,
  ue as c,
  He as d,
  bi as e,
  me as f,
  Zt as g,
  ct as h,
  Et as l,
  Ot as m,
  yi as r,
  vi as t
};
