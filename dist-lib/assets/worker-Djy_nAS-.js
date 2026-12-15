const En = (t) => t.map((e) => e.text).join("");
function In(t = {}) {
  return {
    fontFamily: t.fontFamily ?? "Georgia, serif",
    fontSizePx: t.fontSizePx ?? 16,
    bold: !1,
    italic: !1,
    underline: !1,
    strikethrough: !1,
    color: t.color ?? "#202124"
  };
}
function Cn(t = {}) {
  return {
    align: "left",
    lineHeight: t.lineHeight ?? 1.5,
    spaceBeforePx: 0,
    spaceAfterPx: 12,
    indentFirstLinePx: 0,
    indentLeftPx: 0
  };
}
const Mn = In();
Cn();
function Fn(t, e) {
  const n = t?.length ?? 0, o = e?.length ?? 0;
  if (n !== o) return !1;
  for (let i = 0; i < n; i++) if (t[i] !== e[i]) return !1;
  return !0;
}
function Nn(t, e) {
  return !t || !e ? !t == !e : t.font === e.font && t.char === e.char;
}
function Rn(t, e) {
  return t.fontFamily === e.fontFamily && t.fontFamilyComplexScript === e.fontFamilyComplexScript && t.fontFamilyEastAsia === e.fontFamilyEastAsia && t.fontSizePx === e.fontSizePx && t.bold === e.bold && t.italic === e.italic && t.underline === e.underline && t.underlineStyle === e.underlineStyle && t.underlineColor === e.underlineColor && t.strikethrough === e.strikethrough && t.color === e.color && !!t.hidden == !!e.hidden && // hidden runs must never merge with visible ones
  (t.letterSpacingPx ?? 0) === (e.letterSpacingPx ?? 0) && t.highlightColor === e.highlightColor && t.verticalAlign === e.verticalAlign && !!t.caps == !!e.caps && // case transforms change the rendered glyphs — never merge across
  !!t.smallCaps == !!e.smallCaps && t.link === e.link && t.footnoteRef === e.footnoteRef && // adjacent refs must never merge into one run
  Fn(t.sdtPath, e.sdtPath) && // content-control boundaries (incl. nesting) survive normalization
  t.fieldId === e.fieldId && // inline-field boundaries survive normalization
  t.equation === e.equation && // inline equations are atomic — never merge (reference identity)
  // Minor run typography & effects (w:rPr extras) — compared so styled runs never
  // merge with plain ones (and a struck-through pair keeps its boundary).
  !!t.doubleStrikethrough == !!e.doubleStrikethrough && (t.positionPx ?? 0) === (e.positionPx ?? 0) && (t.kerningMinPx ?? 0) === (e.kerningMinPx ?? 0) && (t.widthScalePct ?? 100) === (e.widthScalePct ?? 100) && t.emphasisMark === e.emphasisMark && !!t.outline == !!e.outline && !!t.shadow == !!e.shadow && !!t.emboss == !!e.emboss && !!t.imprint == !!e.imprint && // w:snapToGrid defaults ON, so compare with a true default — an explicit OFF
  // run must not merge with a plain (default-on) neighbour (issue #161).
  (t.snapToGrid ?? !0) === (e.snapToGrid ?? !0) && (t.fitTextPx ?? 0) === (e.fitTextPx ?? 0) && Bn(t.lang, e.lang) && // proofing language (w:lang) — runs with different tags must not merge
  Ln(t.runBorder, e.runBorder) && Nn(t.symbol, e.symbol);
}
function Bn(t, e) {
  return t === e ? !0 : !t || !e ? !1 : t.val === e.val && t.eastAsia === e.eastAsia && t.bidi === e.bidi;
}
function Ln(t, e) {
  return t === e ? !0 : !t || !e ? !1 : t.color === e.color && t.widthPx === e.widthPx && t.style === e.style;
}
function On(t, e) {
  const n = t.filter((i) => i.text.length > 0);
  if (n.length === 0) return [{ text: "", style: t[0]?.style ?? e }];
  const o = [{ ...n[0] }];
  for (let i = 1; i < n.length; i++) {
    const r = n[i], s = o[o.length - 1];
    Rn(s.style, r.style) ? s.text += r.text : o.push({ ...r });
  }
  return o;
}
function Ce(t, e) {
  const n = [], o = [];
  let i = 0;
  for (const r of t) {
    const s = i + r.text.length;
    s <= e ? n.push(r) : i >= e ? o.push(r) : (n.push({ text: r.text.slice(0, e - i), style: r.style }), o.push({ text: r.text.slice(e - i), style: r.style })), i = s;
  }
  return [n, o];
}
function Dn(t, e, n) {
  const [, o] = Ce(t, e), [i] = Ce(o, n - e);
  return i;
}
function Je() {
  return { type: "row", children: [] };
}
const Ze = {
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
Object.fromEntries(
  Object.entries(Ze).map(([t, e]) => [e, t])
);
function Hn(t, e = 20) {
  if (!t.bookmarks) return 0;
  const n = t.section.pageWidthPx - t.section.marginPx.left - t.section.marginPx.right;
  let o = 0;
  for (const i of t.blocks) {
    if (i.kind !== "paragraph" || i.style.tocEntry) continue;
    const r = i.runs.find((f) => f.style.link?.startsWith("#"))?.style.link?.slice(1);
    if (!r) continue;
    const s = t.bookmarks[r]?.start.blockId;
    if (!s) continue;
    const a = En(i.runs), l = a.match(/\t\d+\s*$/);
    if (!l) continue;
    i.runs = Dn(i.runs, 0, a.length - l[0].length), i.runs.length === 0 && (i.runs = [{ text: "", style: { ...zn } }]);
    const u = Math.min(9, Math.max(1, Math.round((i.style.indentLeftPx || 0) / e) + 1));
    i.style.tocEntry = { targetId: s, level: u }, !i.style.tabStops?.length && n > 0 && (i.style.tabStops = [{ posPx: n, align: "right", leader: "dot" }]), i.revision++, o++;
  }
  return o;
}
const zn = { ...Mn, fontSizePx: 13 }, Wn = /* @__PURE__ */ new Set([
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
function _n(t) {
  return Wn.has(t.trim().toUpperCase());
}
function jn(t) {
  const e = [], n = /"([^"]*)"|(\S+)/g;
  let o;
  for (; (o = n.exec(t)) !== null; ) e.push(o[1] !== void 0 ? o[1] : o[2]);
  return e;
}
function Ae(t) {
  const e = jn(t);
  return { name: e.length > 0 ? e[0].toUpperCase() : "", args: e.slice(1), raw: t };
}
function Gn(t) {
  const e = Ae(t).name;
  return e.length > 0 && !_n(e);
}
const Un = /* @__PURE__ */ new Set(["=", "<>", "<", ">", "<=", ">="]);
function Me(t) {
  if (/\\\*\s*ROMAN\b/.test(t)) return "Roman";
  if (/\\\*\s*roman\b/.test(t)) return "roman";
  if (/\\\*\s*ALPHABETIC\b/.test(t)) return "Alpha";
  if (/\\\*\s*alphabetic\b/.test(t)) return "alpha";
}
function Fe(t) {
  return t.match(/\\@\s*"([^"]*)"/)?.[1] ?? t.match(/\\@\s*(\S+)/)?.[1];
}
function Vn(t, e) {
  switch (t.name) {
    case "PAGE": {
      const n = Me(t.raw);
      return n ? { type: "PAGE", numFmt: n } : { type: "PAGE" };
    }
    case "NUMPAGES": {
      const n = Me(t.raw);
      return n ? { type: "NUMPAGES", numFmt: n } : { type: "NUMPAGES" };
    }
    case "DATE":
      return { type: "DATE", format: Fe(t.raw) ?? "M/d/yyyy" };
    case "TIME":
      return { type: "TIME", format: Fe(t.raw) ?? "h:mm AM/PM" };
    case "IF": {
      const [n, o, i, r, s] = t.args;
      return n === void 0 || o === void 0 || i === void 0 || !Un.has(o) ? void 0 : {
        type: "IF",
        operandA: n,
        op: o,
        operandB: i,
        trueRuns: [{ text: r ?? "", style: { ...e } }],
        falseRuns: [{ text: s ?? "", style: { ...e } }]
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
function ue(t) {
  return t.replace(/&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, function(e, n) {
    if (n === "amp") return "&";
    if (n === "lt") return "<";
    if (n === "gt") return ">";
    if (n === "quot") return '"';
    if (n === "apos") return "'";
    if (n[0] === "#") {
      var o = n[1] === "x" || n[1] === "X", i = parseInt(n.slice(o ? 2 : 1), o ? 16 : 10);
      if (!Number.isNaN(i) && i >= 0 && i <= 1114111) try {
        return String.fromCodePoint(i);
      } catch {
        return e;
      }
    }
    return e;
  });
}
function Qe(t, e) {
  var n = (e = e || {}).pos || 0, o = !!e.keepComments, i = !!e.keepWhitespace, r = !!e.decodeEntities, s = 60, a = 62, l = 45, u = 47, f = 33, d = 63, h = 39, m = 34, b = 61, T = 91, S = 93, x = 63;
  function P(L) {
    for (var Y = []; t[n]; ) if (t.charCodeAt(n) == s) {
      if (t.charCodeAt(n + 1) === u) {
        var gt = n + 2;
        if (n = t.indexOf(">", n), t.substring(gt, n).indexOf(L) == -1) {
          var lt = t.substring(0, n).split(`
`);
          throw new Error(`Unexpected close tag
Line: ` + (lt.length - 1) + `
Column: ` + (lt[lt.length - 1].length + 1) + `
Char: ` + t[n]);
        }
        return n + 1 && (n += 1), Y;
      }
      if (t.charCodeAt(n + 1) === f) {
        if (t.charCodeAt(n + 2) == l) {
          const J = n;
          for (; n !== -1 && (t.charCodeAt(n) !== a || t.charCodeAt(n - 1) != l || t.charCodeAt(n - 2) != l || n == -1); ) n = t.indexOf(">", n + 1);
          n === -1 && (n = t.length), o && Y.push(t.substring(J, n + 1));
        } else {
          if (t.charCodeAt(n + 2) === T && t.charCodeAt(n + 8) === T && t.substr(n + 3, 5).toLowerCase() === "cdata") {
            var N = t.indexOf("]]>", n);
            N == -1 ? (Y.push(t.substr(n + 9)), n = t.length) : (Y.push(t.substring(n + 9, N)), n = N + 3);
            continue;
          }
          {
            const J = n + 1;
            n += 2;
            for (var H = !1; (t.charCodeAt(n) !== a || H === !0) && t[n]; ) t.charCodeAt(n) === T ? H = !0 : H === !0 && t.charCodeAt(n) === S && (H = !1), n++;
            Y.push(t.substring(J, n));
          }
        }
        n++;
        continue;
      }
      var V = it();
      Y.push(V);
    } else {
      var F = D();
      if (i) F.length > 0 && Y.push(F);
      else {
        var z = F.trim();
        z.length > 0 && Y.push(z);
      }
      n++;
    }
    return Y;
  }
  function D() {
    var L = n;
    (n = t.indexOf("<", n) - 1) === -2 && (n = t.length);
    var Y = t.slice(L, n + 1);
    return r ? ue(Y) : Y;
  }
  var W = `\r
	>/= `;
  function K() {
    for (var L = n; W.indexOf(t[n]) === -1 && t[n]; ) n++;
    return t.slice(L, n);
  }
  var $, et = e.selfClosingTags || e.noChildNodes || ["img", "br", "input", "meta", "link", "hr"];
  function it() {
    n++;
    const L = K(), Y = L[0] === "?", gt = n, lt = {};
    let N = [];
    for (; t[n] && t.charCodeAt(n) !== a && (!Y || t.charCodeAt(n) !== d || t.charCodeAt(n + 1) !== a); ) {
      var H = t.charCodeAt(n);
      if (H > 64 && H < 91 || H > 96 && H < 123) {
        for (var V = K(), F = null; t.charCodeAt(n) === 32 || t.charCodeAt(n) === 9 || t.charCodeAt(n) === 10 || t.charCodeAt(n) === 13; ) n++;
        if (t.charCodeAt(n) === b) {
          for (n++; t.charCodeAt(n) === 32 || t.charCodeAt(n) === 9 || t.charCodeAt(n) === 10 || t.charCodeAt(n) === 13; ) n++;
          var z = t.charCodeAt(n);
          if (z === h || z === m) {
            if (F = ht(), n === -1) return { tagName: L, attributes: lt, children: N };
          } else if (z && z !== a) {
            for (var J = n; t[n] && W.indexOf(t[n]) === -1; ) n++;
            F = t.slice(J, n), r && (F = ue(F));
          }
        }
        lt[V] = F;
      } else n++;
    }
    if (Y) {
      var j = t.slice(gt, n).trim();
      return j.length > 0 && Object.keys(lt).length === 0 && (N = [j]), t.charCodeAt(n) === d && t.charCodeAt(n + 1) === a ? n += 2 : t.charCodeAt(n) === a && (n += 1), { tagName: L, attributes: lt, children: N };
    }
    if (t.charCodeAt(n - 1) !== u && t.charCodeAt(n - 1) !== x) if (L == "script") {
      var Z = n + 1;
      n = t.indexOf("<\/script>", n), N = [t.slice(Z, n)], n += 9;
    } else L == "style" ? (Z = n + 1, n = t.indexOf("</style>", n), N = [t.slice(Z, n)], n += 8) : et.indexOf(L) === -1 ? (n++, N = P(L)) : n++;
    else n++;
    return { tagName: L, attributes: lt, children: N };
  }
  function ht() {
    var L = t[n], Y = n + 1;
    n = t.indexOf(L, Y);
    var gt = t.slice(Y, n);
    return r ? ue(gt) : gt;
  }
  function pt() {
    if (!e || !e.attrName || !e.attrValue) return -1;
    var L = new RegExp("\\s" + e.attrName + `\\s*=['"]` + e.attrValue + `['"]`).exec(t);
    return L ? L.index : -1;
  }
  if (e.attrValue !== void 0) for (e.attrName = e.attrName || "id", $ = []; (n = pt()) !== -1; ) (n = t.lastIndexOf("<", n)) !== -1 && $.push(it()), t = t.substr(n), n = 0;
  else $ = e.parseNode ? it() : P("");
  return e.filter && Array.isArray($) && ($ = tn($, e.filter)), e.simplify ? ke(Array.isArray($) ? $ : [$]) : (e.setPos && typeof $ == "object" && !Array.isArray($) && ($.pos = n), $);
}
function ke(t) {
  if (typeof t == "string") return ke(Qe(t));
  if (!Array.isArray(t)) throw new TypeError("simplify() expects parsed node array or XML string");
  var e = {};
  if (!t.length) return "";
  if (t.length === 1 && typeof t[0] == "string") return t[0];
  for (var n in t.forEach(function(o) {
    if (typeof o == "object") {
      e[o.tagName] || (e[o.tagName] = []);
      var i = ke(o.children);
      e[o.tagName].push(i), Object.keys(o.attributes).length && typeof i == "object" && !Array.isArray(i) && (i._attributes = o.attributes);
    }
  }), e) e[n].length == 1 && (e[n] = e[n][0]);
  return e;
}
function tn(t, e, n = 0, o = "") {
  var i = [];
  return t.forEach(function(r, s) {
    if (typeof r == "object" && e(r, s, n, o) && i.push(r), typeof r == "object" && r.children) {
      var a = tn(r.children, e, n + 1, (o ? o + "." : "") + s + "." + r.tagName);
      i = i.concat(a);
    }
  }), i;
}
function Wt(t) {
  return typeof t == "object" && t !== null && "tagName" in t;
}
class Dt extends Error {
  code;
  constructor(e, n) {
    super(n), this.name = "ImportError", this.code = e;
  }
}
class $n {
  list = [];
  seen = /* @__PURE__ */ new Set();
  add(e, n) {
    this.seen.has(e) || (this.seen.add(e), this.list.push({ code: e, message: n }));
  }
}
function Mt(t, e) {
  try {
    return Qe(t, { keepWhitespace: !0, decodeEntities: !0 }).filter(Wt);
  } catch (n) {
    throw new Dt(
      "MALFORMED_XML",
      `Failed to parse ${e}: ${n instanceof Error ? n.message : String(n)}`
    );
  }
}
function It(t, e) {
  return t.find((n) => n.tagName === e);
}
function ct(t) {
  return t.children.filter(Wt);
}
function p(t, e) {
  return t.children.find((n) => Wt(n) && n.tagName === e);
}
function ut(t, e) {
  return t.children.filter((n) => Wt(n) && n.tagName === e);
}
function en(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t.children)
    Wt(n) && !e.has(n.tagName) && e.set(n.tagName, n);
  return e;
}
function g(t, e) {
  const n = t.attributes[e];
  return n === void 0 ? void 0 : n ?? "";
}
function vt(t, e) {
  for (const n of t.children) {
    if (!Wt(n)) continue;
    if (n.tagName === e) return n;
    const o = vt(n, e);
    if (o) return o;
  }
}
function jt(t) {
  let e = "";
  for (const n of t.children) typeof n == "string" && (e += n);
  return e;
}
function St(t, e) {
  const n = p(t, e);
  return n ? g(n, "w:val") : void 0;
}
function q(t) {
  if (!t) return;
  const e = g(t, "w:val");
  return e === void 0 ? !0 : !["0", "false", "none", "off"].includes(e);
}
function k(t, e) {
  if (!t) return;
  const n = g(t, e);
  if (n === void 0) return;
  const o = Number(n);
  return Number.isFinite(o) ? o : void 0;
}
const Xn = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml",
  "application/vnd.ms-word.document.macroEnabled.main+xml"
]);
function Yn(t) {
  const e = It(Mt(t, "[Content_Types].xml"), "Types");
  if (e)
    for (const n of ct(e)) {
      if (n.tagName !== "Override") continue;
      const o = g(n, "ContentType"), i = g(n, "PartName");
      if (o && i && Xn.has(o))
        return i.replace(/^\//, "");
    }
}
const Q = (t) => t / 15, ie = (t) => t * 2 / 3, yt = (t) => t / 9525, qn = (t) => t / 240, M = (t) => Math.round(t * 100) / 100, Qt = (t) => Math.round(t * 1e4) / 1e4, te = (t) => ({
  top: M(Q(t.top)),
  right: M(Q(t.right)),
  bottom: M(Q(t.bottom)),
  left: M(Q(t.left))
}), Kn = [
  ["top", "w:top"],
  ["left", "w:left"],
  ["bottom", "w:bottom"],
  ["right", "w:right"],
  ["insideH", "w:insideH"],
  ["insideV", "w:insideV"]
];
function le(t) {
  if (!t) return;
  const e = {};
  for (const [n, o] of Kn) {
    const i = p(t, o);
    if (!i) continue;
    const r = { val: g(i, "w:val") ?? "single" }, s = k(i, "w:sz");
    s !== void 0 && (r.sizeEighthPt = s);
    const a = g(i, "w:color");
    a && (r.color = a), e[n] = r;
  }
  return Object.keys(e).length > 0 ? e : void 0;
}
function Kt(t) {
  if (!t) return;
  const e = g(t, "w:fill");
  if (e && e !== "auto") return `#${e.toLowerCase()}`;
  const n = g(t, "w:val"), o = g(t, "w:color");
  return n && n !== "clear" && n !== "nil" && o && o !== "auto" ? `#${o.toLowerCase()}` : null;
}
function Jn(t, e) {
  return t ? e ? { ...t, ...e } : t : e;
}
function Zn(t, e) {
  const n = (l, u, f) => (
    // Cell edges are named directly; the table/style layers use the named edge
    // on the boundary and the inside edge between cells.
    t.cell?.[l] ?? t.table?.[f ? l : u] ?? t.style?.[f ? l : u]
  ), o = {}, i = mt(n("top", "insideH", e.top));
  i && (o.top = i);
  const r = mt(n("bottom", "insideH", e.bottom));
  r && (o.bottom = r);
  const s = mt(n("left", "insideV", e.left));
  s && (o.left = s);
  const a = mt(n("right", "insideV", e.right));
  return a && (o.right = a), o;
}
function Qn(t) {
  if (!t) return;
  const e = {}, n = mt(t.top);
  n && (e.top = n);
  const o = mt(t.right);
  o && (e.right = o);
  const i = mt(t.bottom);
  i && (e.bottom = i);
  const r = mt(t.left);
  return r && (e.left = r), Object.keys(e).length > 0 ? e : void 0;
}
function to(t) {
  if (!t) return;
  const e = {}, n = mt(t.top);
  n && (e.top = n);
  const o = mt(t.right);
  o && (e.right = o);
  const i = mt(t.bottom);
  i && (e.bottom = i);
  const r = mt(t.left);
  r && (e.left = r);
  const s = mt(t.insideH);
  s && (e.insideH = s);
  const a = mt(t.insideV);
  return a && (e.insideV = a), Object.keys(e).length > 0 ? e : void 0;
}
function eo(t) {
  if (!t) return;
  const e = {}, n = mt(t.top);
  n && (e.top = n);
  const o = mt(t.right);
  o && (e.right = o);
  const i = mt(t.bottom);
  i && (e.bottom = i);
  const r = mt(t.left);
  r && (e.left = r);
  const s = mt(t.between);
  return s && (e.between = s), Object.keys(e).length > 0 ? e : void 0;
}
function no(t) {
  return mt(t);
}
function mt(t) {
  if (!t || t.val === "nil" || t.val === "none") return;
  const e = M(Math.max(0.5, (t.sizeEighthPt ?? 4) / 6)), o = { color: !t.color || t.color === "auto" ? "#000000" : `#${t.color.toLowerCase()}`, widthPx: e }, i = oo(t.val);
  return i !== "single" && (o.style = i), o;
}
function oo(t) {
  return t === "double" ? "double" : /dash/i.test(t) ? "dashed" : /dot/i.test(t) ? "dotted" : "single";
}
const Ot = (t, e) => {
  const n = t.get(e);
  return n ? g(n, "w:val") : void 0;
};
function Ht(t) {
  const e = en(t), n = {}, o = Ot(e, "w:rStyle");
  o && (n.styleId = o);
  const i = q(e.get("w:b"));
  i !== void 0 && (n.bold = i);
  const r = q(e.get("w:i"));
  r !== void 0 && (n.italic = r);
  const s = q(e.get("w:strike"));
  s !== void 0 && (n.strikethrough = s);
  const a = e.get("w:u");
  if (a) {
    const N = g(a, "w:val");
    n.underline = N !== "none", n.underline && N && N !== "single" && (n.underlineStyle = N);
    const H = g(a, "w:color");
    H && (n.underlineColor = H);
    const V = g(a, "w:themeColor");
    V && (n.underlineColorTheme = V);
  }
  const l = e.get("w:color");
  if (l) {
    const N = g(l, "w:val");
    N && (n.color = N);
    const H = g(l, "w:themeColor");
    H && (n.colorTheme = H);
    const V = g(l, "w:themeTint");
    V && (n.colorThemeTint = V);
    const F = g(l, "w:themeShade");
    F && (n.colorThemeShade = F);
  }
  const u = k(e.get("w:sz"), "w:val");
  u !== void 0 && (n.sizeHalfPoints = u);
  const f = k(e.get("w:spacing"), "w:val");
  f !== void 0 && (n.letterSpacingTwips = f);
  const d = e.get("w:rFonts");
  if (d) {
    const N = g(d, "w:ascii");
    N && (n.fontAscii = N);
    const H = g(d, "w:asciiTheme");
    H && (n.fontThemeAscii = H);
    const V = g(d, "w:hAnsi");
    V && (n.fontHAnsi = V);
    const F = g(d, "w:hAnsiTheme");
    F && (n.fontThemeHAnsi = F);
    const z = g(d, "w:cs");
    z && (n.fontCs = z);
    const J = g(d, "w:cstheme");
    J && (n.fontThemeCs = J);
    const j = g(d, "w:eastAsia");
    j && (n.fontEastAsia = j);
    const Z = g(d, "w:eastAsiaTheme");
    Z && (n.fontThemeEastAsia = Z);
  }
  const h = Ot(e, "w:highlight");
  h === "none" ? n.highlight = null : h && (n.highlight = h);
  const m = Ot(e, "w:vertAlign");
  m && (n.vertAlign = m);
  const b = q(e.get("w:vanish"));
  b !== void 0 && (n.vanish = b);
  const T = q(e.get("w:caps"));
  T !== void 0 && (n.caps = T);
  const S = q(e.get("w:smallCaps"));
  S !== void 0 && (n.smallCaps = S);
  const x = q(e.get("w:rtl"));
  x !== void 0 && (n.rtl = x);
  const P = q(e.get("w:dstrike"));
  P !== void 0 && (n.doubleStrikethrough = P);
  const D = k(e.get("w:position"), "w:val");
  D !== void 0 && (n.positionHalfPoints = D);
  const W = k(e.get("w:kern"), "w:val");
  W !== void 0 && (n.kerningHalfPoints = W);
  const K = e.get("w:w");
  if (K) {
    const N = g(K, "w:val");
    if (N !== void 0) {
      const H = Number(N.replace("%", ""));
      Number.isFinite(H) && H > 0 && (n.widthScalePct = H);
    }
  }
  const $ = Ot(e, "w:em");
  $ && $ !== "none" && (n.emphasisMark = $);
  const et = q(e.get("w:outline"));
  et !== void 0 && (n.outline = et);
  const it = q(e.get("w:shadow"));
  it !== void 0 && (n.shadow = it);
  const ht = q(e.get("w:emboss"));
  ht !== void 0 && (n.emboss = ht);
  const pt = q(e.get("w:imprint"));
  pt !== void 0 && (n.imprint = pt);
  const L = q(e.get("w:snapToGrid"));
  L !== void 0 && (n.snapToGrid = L);
  const Y = e.get("w:lang");
  if (Y) {
    const N = {}, H = g(Y, "w:val");
    H && (N.val = H);
    const V = g(Y, "w:eastAsia");
    V && (N.eastAsia = V);
    const F = g(Y, "w:bidi");
    F && (N.bidi = F), (N.val !== void 0 || N.eastAsia !== void 0 || N.bidi !== void 0) && (n.lang = N);
  }
  const gt = e.get("w:bdr");
  if (gt) {
    const N = { val: g(gt, "w:val") ?? "single" }, H = k(gt, "w:sz");
    H !== void 0 && (N.sizeEighthPt = H);
    const V = g(gt, "w:color");
    V && (N.color = V), n.runBorder = N;
  }
  const lt = k(e.get("w:fitText"), "w:val");
  return lt !== void 0 && (n.fitTextTwips = lt), n;
}
const io = {
  left: "left",
  start: "left",
  center: "center",
  right: "right",
  end: "right",
  both: "justify",
  distribute: "justify"
};
function re(t, e) {
  const n = en(t), o = {}, i = Ot(n, "w:pStyle");
  i && (o.styleId = i);
  const r = Ot(n, "w:jc"), s = r !== void 0 ? io[r] : void 0;
  s && (o.align = s);
  const a = n.get("w:spacing");
  if (a) {
    const F = k(a, "w:before");
    F !== void 0 && (o.spaceBeforeTwips = F);
    const z = k(a, "w:after");
    z !== void 0 && (o.spaceAfterTwips = z);
    const J = g(a, "w:beforeAutospacing");
    J !== void 0 && (o.spaceBeforeAuto = J !== "0" && J !== "false");
    const j = g(a, "w:afterAutospacing");
    j !== void 0 && (o.spaceAfterAuto = j !== "0" && j !== "false");
    const Z = k(a, "w:line"), tt = g(a, "w:lineRule") ?? "auto";
    Z !== void 0 && (tt === "exact" || tt === "atLeast" && Z > 0 ? (o.lineRule = tt, o.lineExactTwips = Z) : tt === "auto" && (o.lineRule = "auto", o.lineHeight = qn(Z)));
  }
  const l = n.get("w:ind");
  if (l) {
    const F = k(l, "w:left") ?? k(l, "w:start");
    F !== void 0 && (o.indentLeftTwips = F);
    const z = k(l, "w:right") ?? k(l, "w:end");
    z !== void 0 && (o.indentRightTwips = z);
    const J = k(l, "w:firstLine"), j = k(l, "w:hanging");
    J !== void 0 ? o.indentFirstLineTwips = J : j !== void 0 && (o.indentFirstLineTwips = -j);
  }
  const u = q(n.get("w:keepNext"));
  u !== void 0 && (o.keepWithNext = u);
  const f = q(n.get("w:keepLines"));
  f !== void 0 && (o.keepLinesTogether = f);
  const d = q(n.get("w:contextualSpacing"));
  d !== void 0 && (o.contextualSpacing = d);
  const h = q(n.get("w:bidi"));
  h !== void 0 && (o.direction = h ? "rtl" : "ltr");
  const m = n.get("w:tabs");
  if (m) {
    const F = [];
    for (const z of ut(m, "w:tab")) {
      const J = k(z, "w:pos"), j = g(z, "w:val");
      if (J === void 0 || j === "bar") continue;
      const Z = { posTwips: J };
      j && (Z.val = j);
      const tt = g(z, "w:leader");
      tt && (Z.leader = tt), F.push(Z);
    }
    F.length > 0 && (o.tabStops = F);
  }
  const b = q(n.get("w:pageBreakBefore"));
  b !== void 0 && (o.pageBreakBefore = b);
  const T = Ot(n, "w:outlineLvl");
  if (T !== void 0) {
    const F = Number(T);
    Number.isFinite(F) && F >= 0 && F <= 8 && (o.outlineLevel = F);
  }
  const S = n.get("w:numPr");
  if (S) {
    const F = St(S, "w:numId");
    F !== void 0 && (o.list = F === "0" ? null : { numId: F, level: k(p(S, "w:ilvl"), "w:val") ?? 0 });
  }
  const x = n.get("w:pBdr");
  if (x) {
    const F = {}, z = (J, j) => {
      const Z = p(x, j);
      if (!Z) return;
      const tt = { val: g(Z, "w:val") ?? "single" }, c = k(Z, "w:sz");
      c !== void 0 && (tt.sizeEighthPt = c);
      const v = g(Z, "w:color");
      v && (tt.color = v), F[J] = tt;
    };
    z("top", "w:top"), z("left", "w:left"), z("bottom", "w:bottom"), z("right", "w:right"), z("between", "w:between"), o.borders = F, o.bordersSpecified = !0;
  }
  const P = Kt(n.get("w:shd"));
  P !== void 0 && (o.shd = P);
  const D = q(n.get("w:widowControl"));
  D !== void 0 && (o.widowControl = D);
  const W = q(n.get("w:suppressLineNumbers"));
  W !== void 0 && (o.suppressLineNumbers = W);
  const K = Ot(n, "w:textAlignment");
  (K === "top" || K === "center" || K === "bottom" || K === "baseline") && (o.textAlignment = K);
  const $ = q(n.get("w:mirrorIndents"));
  $ !== void 0 && (o.mirrorIndents = $);
  const et = q(n.get("w:adjustRightInd"));
  et !== void 0 && (o.adjustRightInd = et);
  const it = q(n.get("w:snapToGrid"));
  it !== void 0 && (o.snapToGrid = it);
  const ht = q(n.get("w:suppressAutoHyphens"));
  ht !== void 0 && (o.suppressAutoHyphens = ht);
  const pt = q(n.get("w:kinsoku"));
  pt !== void 0 && (o.kinsoku = pt);
  const L = q(n.get("w:overflowPunct"));
  L !== void 0 && (o.overflowPunct = L);
  const Y = q(n.get("w:wordWrap"));
  Y !== void 0 && (o.wordWrap = Y);
  const gt = q(n.get("w:topLinePunct"));
  gt !== void 0 && (o.topLinePunct = gt);
  const lt = q(n.get("w:autoSpaceDE"));
  lt !== void 0 && (o.autoSpaceDE = lt);
  const N = q(n.get("w:autoSpaceDN"));
  N !== void 0 && (o.autoSpaceDN = N);
  const H = n.get("w:rPr");
  H && (o.markRunProps = Ht(H));
  const V = n.get("w:sectPr");
  if (V) {
    const F = St(V, "w:type");
    o.sectionBreak = F === "continuous" ? "continuous" : "page", (F === "evenPage" || F === "oddPage") && (o.sectionBreakType = F);
    const z = nn(p(V, "w:lnNumType"));
    z && (o.sectionLineNumbering = z);
    const J = p(V, "w:pgSz"), j = k(J, "w:w"), Z = k(J, "w:h");
    j !== void 0 && Z !== void 0 && (o.sectionPgSize = { w: j, h: Z });
    const tt = p(V, "w:pgMar");
    if (tt) {
      const R = k(tt, "w:top"), y = k(tt, "w:right"), I = k(tt, "w:bottom"), A = k(tt, "w:left");
      R !== void 0 && y !== void 0 && I !== void 0 && A !== void 0 && (o.sectionMarginTwips = { top: R, right: y, bottom: I, left: A });
      const E = k(tt, "w:header");
      E !== void 0 && (o.sectionHeaderDistTwips = E);
      const _ = k(tt, "w:footer");
      _ !== void 0 && (o.sectionFooterDistTwips = _);
    }
    const c = p(V, "w:cols");
    if (c) {
      const R = ut(c, "w:col"), y = k(c, "w:num") ?? (R.length > 1 ? R.length : 1);
      if (y > 1) {
        o.sectionColumns = { count: y };
        const I = k(c, "w:space");
        if (I !== void 0 && (o.sectionColumns.spaceTwips = I), (g(c, "w:sep") === "1" || g(c, "w:sep") === "true") && (o.sectionColumns.sep = !0), R.length === y) {
          const A = R.map((E) => ({
            wTwips: k(E, "w:w") ?? 0,
            spaceTwips: k(E, "w:space") ?? 0
          }));
          A.some((E) => E.wTwips > 0) && (o.sectionColumns.cols = A);
        }
      }
    }
    const v = p(V, "w:pgBorders");
    if (v) {
      const y = { offsetFrom: g(v, "w:offsetFrom") === "text" ? "text" : "page" }, I = (A) => {
        const E = p(v, "w:" + A);
        if (!E) return;
        const _ = k(E, "w:sz"), X = k(E, "w:space"), G = g(E, "w:color");
        y[A] = {
          style: g(E, "w:val") ?? "single",
          ..._ !== void 0 ? { sz: _ } : {},
          ...X !== void 0 ? { space: X } : {},
          ...G !== void 0 ? { color: G } : {}
        };
      };
      I("top"), I("right"), I("bottom"), I("left"), (y.top || y.right || y.bottom || y.left) && (o.sectionPgBorders = y);
    }
    const O = k(p(V, "w:pgNumType"), "w:start");
    O !== void 0 && (o.sectionPageNumberStart = O), (ut(V, "w:headerReference").length > 0 || ut(V, "w:footerReference").length > 0) && (o.sectionHasBands = !0);
  }
  return o;
}
function nn(t) {
  if (!t) return;
  const e = {}, n = k(t, "w:countBy");
  n !== void 0 && (e.countBy = n);
  const o = k(t, "w:start");
  o !== void 0 && (e.start = o);
  const i = k(t, "w:distance");
  i !== void 0 && (e.distanceTwips = i);
  const r = g(t, "w:restart");
  return (r === "continuous" || r === "newPage" || r === "newSection") && (e.restart = r), e;
}
const Jt = { colors: /* @__PURE__ */ new Map() }, ro = {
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
function Ne(t, e) {
  return t.colors.get(ro[e] ?? e);
}
function ee(t, e) {
  const n = e.startsWith("major");
  if (!(!n && !e.startsWith("minor")))
    return e.endsWith("EastAsia") ? n ? t.majorEastAsia : t.minorEastAsia : e.endsWith("Bidi") ? n ? t.majorComplexScript : t.minorComplexScript : n ? t.majorLatin : t.minorLatin;
}
function so(t, e, n) {
  const o = on(t);
  if (!o) return t;
  let [i, r, s] = o;
  const a = Re(e), l = Re(n);
  if (a !== void 0) {
    const u = (f) => Math.round(f * a + 255 * (1 - a));
    [i, r, s] = [u(i), u(r), u(s)];
  } else l !== void 0 && ([i, r, s] = [Math.round(i * l), Math.round(r * l), Math.round(s * l)]);
  return Ut(i) + Ut(r) + Ut(s);
}
function on(t) {
  if (/^[0-9a-fA-F]{6}$/.test(t))
    return [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)];
}
function Re(t) {
  if (!(!t || !/^[0-9a-fA-F]{1,2}$/.test(t)))
    return parseInt(t, 16) / 255;
}
const Ut = (t) => Math.max(0, Math.min(255, t)).toString(16).padStart(2, "0");
function ao(t) {
  const e = { colors: /* @__PURE__ */ new Map() }, n = It(Mt(t, "theme"), "a:theme"), o = n && p(n, "a:themeElements");
  if (!o) return e;
  const i = p(o, "a:fontScheme");
  if (i) {
    const s = p(i, "a:majorFont"), a = p(i, "a:minorFont"), l = (u, f, d, h) => {
      if (!u) return;
      const m = (b, T) => {
        const S = co(p(u, b));
        S && (e[T] = S);
      };
      m("a:latin", f), m("a:ea", d), m("a:cs", h);
    };
    l(s, "majorLatin", "majorEastAsia", "majorComplexScript"), l(a, "minorLatin", "minorEastAsia", "minorComplexScript");
  }
  const r = p(o, "a:clrScheme");
  if (r)
    for (const s of ct(r)) {
      const a = s.tagName.replace(/^a:/, ""), l = p(s, "a:srgbClr"), u = p(s, "a:sysClr"), f = (l && g(l, "val")) ?? (u && g(u, "lastClr"));
      f && e.colors.set(a, f);
    }
  return e;
}
function co(t) {
  return t && g(t, "typeface") || void 0;
}
const lo = { bg1: "lt1", tx1: "dk1", bg2: "lt2", tx2: "dk2" };
function fo(t, e) {
  if (!t) return;
  let n, o;
  if (o = p(t, "a:srgbClr")) n = g(o, "val");
  else if (o = p(t, "a:schemeClr")) {
    const l = g(o, "val");
    l && (n = e.colors.get(lo[l] ?? l));
  } else (o = p(t, "a:sysClr")) && (n = g(o, "lastClr"));
  const i = n !== void 0 ? on(n) : void 0;
  if (!o || !i) return;
  let [r, s, a] = i;
  for (const l of ct(o)) {
    const u = Number(g(l, "val"));
    if (!Number.isFinite(u)) continue;
    const f = u / 1e5;
    switch (l.tagName) {
      case "a:lumMod":
      case "a:lumOff": {
        const [d, h, m] = uo(r, s, a), b = l.tagName === "a:lumMod" ? m * f : m + f;
        [r, s, a] = ho(d, h, Math.min(1, Math.max(0, b)));
        break;
      }
      case "a:shade":
        [r, s, a] = [r * f, s * f, a * f];
        break;
      case "a:tint":
        [r, s, a] = [r * f + 255 * (1 - f), s * f + 255 * (1 - f), a * f + 255 * (1 - f)];
        break;
    }
  }
  return (Ut(Math.round(r)) + Ut(Math.round(s)) + Ut(Math.round(a))).toLowerCase();
}
function uo(t, e, n) {
  const [o, i, r] = [t / 255, e / 255, n / 255], s = Math.max(o, i, r), a = Math.min(o, i, r), l = (s + a) / 2;
  if (s === a) return [0, 0, l];
  const u = s - a, f = l > 0.5 ? u / (2 - s - a) : u / (s + a);
  return [(s === o ? (i - r) / u + (i < r ? 6 : 0) : s === i ? (r - o) / u + 2 : (o - i) / u + 4) / 6, f, l];
}
function ho(t, e, n) {
  if (e === 0) return [n * 255, n * 255, n * 255];
  const o = n < 0.5 ? n * (1 + e) : n + e - n * e, i = 2 * n - o, r = (s) => {
    const a = s < 0 ? s + 1 : s > 1 ? s - 1 : s;
    return a < 1 / 6 ? i + (o - i) * 6 * a : a < 1 / 2 ? o : a < 2 / 3 ? i + (o - i) * (2 / 3 - a) * 6 : i;
  };
  return [r(t + 1 / 3) * 255, r(t) * 255, r(t - 1 / 3) * 255];
}
const Rt = (t) => {
  const e = t.indexOf(":");
  return e === -1 ? t : t.slice(e + 1);
}, wt = (t) => t.children.filter(Wt), kt = (t, e) => wt(t).find((n) => Rt(n.tagName) === e), de = (t, e) => {
  const n = t.attributes[e];
  return n === void 0 ? void 0 : n ?? "";
}, Et = (t, e) => {
  const n = kt(t, e);
  if (n)
    return de(n, "m:val") ?? de(n, "w:val") ?? "";
}, he = (t, e) => {
  const n = kt(t, e);
  if (!n) return !1;
  const o = de(n, "m:val") ?? de(n, "w:val");
  return o === void 0 || !["0", "false", "off"].includes(o);
};
function be(t) {
  const e = Rt(t.tagName) === "oMathPara" ? kt(t, "oMath") ?? t : t;
  return Nt(wt(e));
}
const po = /^[^\p{L}\p{N}\s]+$/u, go = (t) => Rt(t.tagName).endsWith("Pr");
function Nt(t) {
  return { type: "row", children: t.filter((e) => !go(e)).map(bo) };
}
function ot(t, e) {
  const n = kt(t, e);
  return n ? Nt(wt(n)) : Je();
}
function Be(t) {
  return t.type === "row" && t.children.length === 1 ? t.children[0] : void 0;
}
function mo(t, e) {
  const n = e ?? ",";
  if (n.length === 0) return t;
  const o = [];
  return t.forEach((i, r) => {
    r > 0 && o.push({ type: "op", text: n[(r - 1) % n.length] }), o.push(i);
  }), o;
}
function wo(t) {
  let e = "";
  for (const n of wt(t))
    if (Rt(n.tagName) === "t")
      for (const o of n.children) typeof o == "string" && (e += o);
  return e;
}
function vo(t) {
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
function Le(t, e) {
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
      return vo(t);
  }
}
function ko(t) {
  const e = wo(t), n = kt(t, "rPr"), o = n ? Et(n, "sty") : void 0, i = n ? Et(n, "scr") : void 0;
  if (e.length > 0 && /^\s+$/.test(e)) return { type: "space", widthEm: e.length * 0.25 };
  if (/^[0-9]+([.,][0-9]+)?$/.test(e)) {
    const r = Le(o, i) ?? (o === "i" ? "italic" : void 0);
    return { type: "number", text: e, ...r && r !== "normal" ? { variant: r } : {} };
  }
  if (e.length > 0 && po.test(e)) return { type: "op", text: e };
  if (/\p{L}/u.test(e)) {
    const r = Le(o, i);
    return { type: "ident", text: e, ...r ? { variant: r } : {} };
  }
  return { type: "text", text: e };
}
function bo(t) {
  switch (Rt(t.tagName)) {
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
      return Nt(wt(t));
    case "r":
      return ko(t);
    case "f": {
      const e = kt(t, "fPr"), n = e ? Et(e, "type") : void 0;
      return {
        type: "frac",
        num: ot(t, "num"),
        den: ot(t, "den"),
        ...n === "skw" ? { bevelled: !0 } : {},
        ...n === "noBar" || n === "lin" ? { thickness: "0" } : {}
      };
    }
    case "sSup":
      return { type: "script", base: ot(t, "e"), sup: ot(t, "sup") };
    case "sSub":
      return { type: "script", base: ot(t, "e"), sub: ot(t, "sub") };
    case "sSubSup":
      return { type: "script", base: ot(t, "e"), sub: ot(t, "sub"), sup: ot(t, "sup") };
    case "sPre":
      return { type: "script", base: ot(t, "e"), sub: ot(t, "sub"), sup: ot(t, "sup") };
    case "rad": {
      const e = kt(t, "radPr"), n = e ? he(e, "degHide") : !1, o = kt(t, "deg"), i = !n && o !== void 0 && wt(o).length > 0;
      return {
        type: "radical",
        radicand: ot(t, "e"),
        ...i ? { index: ot(t, "deg") } : {}
      };
    }
    case "d": {
      const e = kt(t, "dPr"), n = e ? Et(e, "begChr") : void 0, o = e ? Et(e, "endChr") : void 0, i = e ? Et(e, "sepChr") : void 0, r = wt(t).filter((a) => Rt(a.tagName) === "e").map((a) => Nt(wt(a))), s = r.length <= 1 ? r[0] ?? Je() : { type: "row", children: mo(r, i) };
      return {
        type: "fenced",
        open: n ?? "(",
        close: o ?? ")",
        child: s
      };
    }
    case "nary": {
      const e = kt(t, "naryPr"), n = (e ? Et(e, "chr") : void 0) ?? "∫", o = e ? he(e, "subHide") : !1, i = e ? he(e, "supHide") : !1, r = kt(t, "sub"), s = kt(t, "sup"), a = !o && r && wt(r).length > 0 ? Nt(wt(r)) : void 0, l = !i && s && wt(s).length > 0 ? Nt(wt(s)) : void 0;
      return {
        type: "nary",
        op: n,
        ...a ? { sub: a } : {},
        ...l ? { sup: l } : {},
        body: ot(t, "e")
      };
    }
    case "limLow": {
      const e = ot(t, "e"), n = ot(t, "lim"), o = Be(e);
      return o && o.type === "limit" && o.over && !o.under && !o.accent ? { type: "limit", base: o.base, under: n, over: o.over } : { type: "limit", base: e, under: n };
    }
    case "limUpp": {
      const e = ot(t, "e"), n = ot(t, "lim"), o = Be(e);
      return o && o.type === "limit" && o.under && !o.over && !o.accent ? { type: "limit", base: o.base, under: o.under, over: n } : { type: "limit", base: e, over: n };
    }
    case "acc": {
      const e = kt(t, "accPr"), n = (e ? Et(e, "chr") : void 0) ?? "̂";
      return { type: "limit", base: ot(t, "e"), over: { type: "op", text: n }, accent: !0 };
    }
    case "bar": {
      const e = kt(t, "barPr"), n = e ? Et(e, "pos") : "top", o = { type: "op", text: n === "bot" ? "_" : "‾", stretchy: !0 };
      return n === "bot" ? { type: "limit", base: ot(t, "e"), under: o } : { type: "limit", base: ot(t, "e"), over: o };
    }
    case "groupChr": {
      const e = kt(t, "groupChrPr"), n = (e ? Et(e, "chr") : void 0) ?? "⏟", o = e ? Et(e, "pos") : "bot", i = { type: "op", text: n, stretchy: !0 };
      return o === "top" ? { type: "limit", base: ot(t, "e"), over: i } : { type: "limit", base: ot(t, "e"), under: i };
    }
    case "func":
      return { type: "row", children: [ot(t, "fName"), ot(t, "e")] };
    case "phant":
      return { type: "phantom", child: ot(t, "e") };
    case "box":
    case "borderBox":
      return ot(t, "e");
    case "eqArr":
      return { type: "matrix", rows: wt(t).filter((n) => Rt(n.tagName) === "e").map((n) => [Nt(wt(n))]) };
    case "m":
      return yo(t);
    default:
      return wt(t).length ? Nt(wt(t)) : { type: "unknown" };
  }
}
function yo(t) {
  const e = [];
  for (const n of wt(t))
    Rt(n.tagName) === "mr" && e.push(wt(n).filter((o) => Rt(o.tagName) === "e").map((o) => Nt(wt(o))));
  return { type: "matrix", rows: e };
}
new Set("=≠<>≤≥≈≡∈∉⊂⊆⊃⊇→←↔⇒⇐⇔∼≅∝".split(""));
new Set("+−-±∓×÷·∗⋅∪∩∨∧⊕⊗∖".split(""));
new Set(",;".split(""));
new Set("([{⟨".split(""));
new Set(")]}⟩".split(""));
const So = new Set("∑∏∐⋀⋁⋂⋃⨀⨁⨂⨄⨆⨅".split(""));
[...So, ..."∫∬∭∮∯∰∱∲∳⨋⨍⨎⨏"];
const Po = 22, fe = () => ({ depth: 0, topInstr: "", openId: null, markBlock: null, next: { n: 0 }, registry: {} });
function Oe(t) {
  const e = t.fieldTrack;
  if (e.openId !== null || !Gn(e.topInstr)) return;
  const n = `field${e.next.n++}`;
  e.registry[n] = { id: n, instruction: e.topInstr, name: Ae(e.topInstr).name, kind: "custom" }, e.openId = n, e.markBlock = n;
}
function De(t) {
  let e = 0;
  for (const n of t)
    n.kind === "run" ? e += n.text.length : n.kind === "break" && (e += 1);
  return e;
}
function To(t, e, n, o = Jt) {
  const i = It(Mt(t, e), "w:document"), r = i && p(i, "w:body");
  if (!r)
    throw new Dt("MALFORMED_XML", `${e} has no w:document/w:body root.`);
  const s = {}, a = { warnings: n, theme: o, fieldTokens: !1, sdts: s, nextSdt: { n: 0 }, blockSdtStack: [], inlineSdtStack: [], pendingBookmarks: [], currentBookmarks: null, pendingMarkers: [], currentMarkers: null, trackFields: !0, fieldTrack: fe() }, l = [];
  Bt(ct(r), l, a);
  const u = p(r, "w:sectPr"), f = u ? ei(u) : null, d = i ? p(i, "w:background") : void 0, h = d ? g(d, "w:color") : void 0, m = h && h !== "auto" ? h : void 0, b = a.fieldTrack.registry, T = Object.keys(b).length > 0 ? { blocks: l, section: f, sdts: s, fields: b } : { blocks: l, section: f, sdts: s };
  return m && (T.pageColorHex = m), T;
}
function xo(t, e, n, o = {}, i = Jt) {
  const r = Mt(t, e), s = It(r, "w:hdr") ?? It(r, "w:ftr");
  if (!s)
    throw new Dt("MALFORMED_XML", `${e} has no w:hdr/w:ftr root.`);
  const a = { warnings: n, theme: i, fieldTokens: !0, sdts: o, nextSdt: { n: Object.keys(o).length }, blockSdtStack: [], inlineSdtStack: [], pendingBookmarks: [], currentBookmarks: null, pendingMarkers: [], currentMarkers: null, trackFields: !1, fieldTrack: fe() }, l = [];
  return Bt(ct(s), l, a), l;
}
const Ao = /* @__PURE__ */ new Set(["_GoBack", "_Toc_Placeholder"]);
function rn(t) {
  const e = g(t, "w:name");
  return e && !Ao.has(e) ? e : null;
}
function He(t) {
  const e = p(t, "m:oMathParaPr"), n = e ? p(e, "m:jc") : void 0, o = n ? g(n, "m:val") : void 0;
  if (o === "left" || o === "right") return o;
  if (o === "center" || o === "centerGroup") return "center";
}
function Eo(t) {
  const e = p(t, "w:pPr"), n = e ? p(e, "w:rPr") : void 0, o = n ? p(n, "w:sz") : void 0, i = o ? Number(g(o, "w:val")) : NaN;
  if (!Number.isFinite(i) || i <= 0) return;
  const r = ie(i) / Po;
  return Math.abs(r - 1) < 0.02 ? void 0 : r;
}
function Bt(t, e, n) {
  for (const o of t)
    switch (n.trackFields && (n.fieldTrack.markBlock = n.fieldTrack.openId), o.tagName) {
      case "w:p": {
        const i = p(o, "m:oMathPara");
        if (i) {
          const s = He(i), a = { kind: "math", root: be(i), display: !0 };
          s && (a.align = s);
          const l = Eo(o);
          l !== void 0 && (a.scale = l), n.trackFields && n.fieldTrack.markBlock && (a.fieldId = n.fieldTrack.markBlock), n.blockSdtStack.length && (a.sdtPath = [...n.blockSdtStack]), e.push(a);
          break;
        }
        const r = Io(o, n);
        n.trackFields && n.fieldTrack.markBlock && (r.fieldId = n.fieldTrack.markBlock), n.blockSdtStack.length && (r.sdtPath = [...n.blockSdtStack]), e.push(r);
        break;
      }
      case "w:tbl": {
        const i = Qo(o, n);
        n.trackFields && n.fieldTrack.markBlock && (i.fieldId = n.fieldTrack.markBlock), n.blockSdtStack.length && (i.sdtPath = [...n.blockSdtStack]), e.push(i);
        break;
      }
      case "w:sdt": {
        const i = p(o, "w:sdtContent");
        if (!i) break;
        const r = hn(p(o, "w:sdtPr"));
        if (!r) {
          n.warnings.add("sdt-unwrapped", "Content controls were unwrapped to their content."), Bt(ct(i), e, n);
          break;
        }
        const s = `sdt${n.nextSdt.n++}`;
        n.sdts[s] = r, n.blockSdtStack.push(s), Bt(ct(i), e, n), n.blockSdtStack.pop();
        break;
      }
      case "w:bookmarkStart": {
        const i = rn(o), r = g(o, "w:id");
        i && (n.pendingBookmarks.push(i), r && n.pendingMarkers.push({ id: r, name: i, kind: "start", offset: 0, inlineIndex: 0 }));
        break;
      }
      case "w:bookmarkEnd": {
        const i = g(o, "w:id");
        i && n.pendingMarkers.push({ id: i, kind: "end", offset: 0, inlineIndex: 0 });
        break;
      }
      case "m:oMathPara": {
        const i = He(o), r = { kind: "math", root: be(o), display: !0 };
        i && (r.align = i), n.trackFields && n.fieldTrack.markBlock && (r.fieldId = n.fieldTrack.markBlock), n.blockSdtStack.length && (r.sdtPath = [...n.blockSdtStack]), e.push(r);
        break;
      }
    }
}
function Io(t, e) {
  const n = p(t, "w:pPr"), o = n ? re(n, e.warnings) : {}, i = [], r = e.pendingBookmarks;
  e.pendingBookmarks = [], e.currentBookmarks = r;
  const s = e.pendingMarkers;
  e.pendingMarkers = [], e.currentMarkers = s;
  const a = { depth: 0, instr: "", suppressResult: !1 };
  _t(ct(t), i, e, a), e.currentBookmarks = null, e.currentMarkers = null;
  const l = { kind: "paragraph", props: o, inlines: i };
  r.length > 0 && (l.bookmarks = r), s.length > 0 && (l.bookmarkMarkers = s), a.tocInstr !== void 0 && (l.tocField = a.tocInstr);
  const u = g(t, "w14:paraId");
  u && (l.paraId = u);
  const f = g(t, "w14:textId");
  return f && (l.textId = f), l;
}
const Co = /* @__PURE__ */ new Set(["PAGE", "NUMPAGES", "DATE", "TIME", "IF", "REF", "PAGEREF"]), Mo = { fontFamily: "", fontSizePx: 16, bold: !1, italic: !1, underline: !1, strikethrough: !1, color: "#000000" };
function Fo(t) {
  return t.type === "NUMPAGES" ? "{pages}" : t.type === "PAGE" ? `{page${t.numFmt && t.numFmt !== "arabic" ? `:${t.numFmt}` : ""}}` : "";
}
function ye(t) {
  if (/\bNUMPAGES\b/.test(t)) return "{pages}";
  if (/\bPAGE\b/.test(t)) return "{page}";
}
function No(t) {
  const e = t.match(/\bPAGEREF\s+("[^"]+"|\S+)/) ?? t.match(/\bHYPERLINK\s+\\l\s+("[^"]+"|\S+)/);
  return e ? e[1].replace(/^"|"$/g, "") : void 0;
}
function _t(t, e, n, o) {
  for (const i of t)
    switch (i.tagName) {
      case "w:r":
        Bo(i, e, n, o);
        break;
      case "w:hyperlink": {
        const r = g(i, "r:id"), s = g(i, "w:anchor"), a = e.length;
        if (_t(ct(i), e, n, o), r || s)
          for (let l = a; l < e.length; l++) {
            const u = e[l], f = u.kind === "run" ? u.props : u.kind === "mathInline" ? u.props ??= {} : void 0;
            f && (r ? f.linkRelId = r : s && (f.linkAnchor = s));
          }
        break;
      }
      case "w:sdt": {
        const r = p(i, "w:sdtContent");
        if (!r) break;
        const s = hn(p(i, "w:sdtPr"));
        if (!s) {
          n.warnings.add("sdt-unwrapped", "Content controls were unwrapped to their content."), _t(ct(r), e, n, o);
          break;
        }
        const a = `sdt${n.nextSdt.n++}`;
        n.sdts[a] = s, n.inlineSdtStack.push(a), _t(ct(r), e, n, o), n.inlineSdtStack.pop();
        break;
      }
      case "w:fldSimple": {
        const r = g(i, "w:instr") ?? "", s = n.fieldTokens ? ye(r) : void 0;
        s ? e.push({ kind: "run", text: s, props: Ro(i) }) : _t(ct(i), e, n, o);
        break;
      }
      case "w:smartTag":
      case "w:ins":
        _t(ct(i), e, n, o);
        break;
      case "w:del":
        break;
      case "w:bookmarkStart": {
        const r = rn(i), s = g(i, "w:id");
        r && n.currentBookmarks && n.currentBookmarks.push(r), r && s && n.currentMarkers && n.currentMarkers.push({ id: s, name: r, kind: "start", offset: De(e), inlineIndex: e.length });
        break;
      }
      case "w:bookmarkEnd": {
        const r = g(i, "w:id");
        r && n.currentMarkers && n.currentMarkers.push({ id: r, kind: "end", offset: De(e), inlineIndex: e.length });
        break;
      }
      case "m:oMath": {
        e.push({ kind: "mathInline", root: be(i) });
        break;
      }
    }
}
function Ro(t) {
  const e = vt(t, "w:r"), n = e && p(e, "w:rPr");
  return n ? Ht(n) : {};
}
function Bo(t, e, n, o) {
  const i = p(t, "w:rPr"), r = i ? Ht(i) : {}, s = e.length, a = n.inlineSdtStack.length ? [...n.inlineSdtStack] : void 0;
  let l = "";
  const u = () => {
    l.length > 0 && (o.pagerefAnchor && r.linkAnchor === void 0 && r.linkRelId === void 0 && (r.linkAnchor = o.pagerefAnchor), e.push({ kind: "run", text: l, props: r, ...o.resultFieldId ? { fieldId: o.resultFieldId } : {} })), l = "";
  }, f = (d) => {
    for (const h of d)
      switch (h.tagName) {
        case "w:t":
          o.suppressResult || (l += jt(h));
          break;
        case "w:tab":
          o.suppressResult || (l += "	");
          break;
        case "w:br": {
          u();
          const m = g(h, "w:type");
          m === "page" ? e.push({ kind: "break", page: !0 }) : m === "column" ? e.push({ kind: "break", column: !0 }) : e.push({ kind: "break" });
          break;
        }
        case "w:cr":
          u(), e.push({ kind: "break" });
          break;
        case "w:noBreakHyphen":
          l += "‑";
          break;
        case "w:sym": {
          const m = g(h, "w:font"), b = g(h, "w:char");
          m && b && (u(), e.push({
            kind: "run",
            text: Oo(b),
            props: { ...r, symbol: { font: m, char: b.toUpperCase() } },
            ...o.resultFieldId ? { fieldId: o.resultFieldId } : {}
          }));
          break;
        }
        case "w:drawing": {
          u();
          const m = Do(h, n);
          m && e.push(m);
          break;
        }
        case "w:pict": {
          u();
          const m = $o(h, n);
          m && e.push(m);
          break;
        }
        case "w:object":
          n.warnings.add("objects-skipped", "Embedded OLE objects are not imported.");
          break;
        case "w:instrText":
          if (o.depth > 0) {
            o.instr += jt(h);
            const m = No(o.instr);
            m && (o.pagerefAnchor = m);
            const b = jt(h);
            o.tocInstr === void 0 && /\bTOC\b/.test(b) && (o.tocInstr = b);
          }
          n.trackFields && n.fieldTrack.depth === 1 && (n.fieldTrack.topInstr += jt(h));
          break;
        case "w:fldChar":
          Lo(h, r, e, n, o);
          break;
        case "mc:AlternateContent": {
          const m = p(h, "mc:Choice") ?? p(h, "mc:Fallback");
          m && f(ct(m));
          break;
        }
        case "w:footnoteReference": {
          const m = g(h, "w:id");
          m !== void 0 && (u(), e.push({ kind: "run", text: "", props: { ...r, footnoteId: m } }));
          break;
        }
        case "w:endnoteReference": {
          const m = g(h, "w:id");
          m !== void 0 && (u(), e.push({ kind: "run", text: "", props: { ...r, endnoteId: m } }));
          break;
        }
      }
  };
  if (f(ct(t)), u(), a)
    for (let d = s; d < e.length; d++) {
      const h = e[d];
      h.kind === "run" && (h.sdtPath = a);
    }
}
function Lo(t, e, n, o, i) {
  const r = o.fieldTrack;
  switch (g(t, "w:fldCharType")) {
    case "begin":
      i.depth++, i.depth === 1 && (i.instr = "", i.suppressResult = !1, i.pagerefAnchor = void 0, i.resultFieldId = void 0), o.trackFields && (r.depth++, r.depth === 1 && (r.topInstr = "", r.openId = null));
      break;
    case "separate": {
      if (o.trackFields && r.depth === 1 && Oe(o), i.depth !== 1) break;
      if (o.trackFields) {
        const a = Ae(i.instr);
        if (Co.has(a.name)) {
          const l = Vn(a, Mo), u = l !== void 0 && (l.type === "REF" || l.type === "PAGEREF") && /^_Toc\d+$/i.test(l.bookmark);
          if (l && !u) {
            const f = `field${r.next.n++}`;
            r.registry[f] = { id: f, instruction: i.instr, name: a.name, kind: "builtin", spec: l }, l.type === "PAGE" || l.type === "NUMPAGES" ? (n.push({ kind: "run", text: Fo(l), props: e, fieldId: f }), i.suppressResult = !0) : i.resultFieldId = f;
            break;
          }
        }
      }
      const s = o.fieldTokens ? ye(i.instr) : void 0;
      s && (n.push({ kind: "run", text: s, props: e }), i.suppressResult = !0);
      break;
    }
    case "end":
      if (o.trackFields && r.depth > 0 && (r.depth === 1 && (Oe(o), r.openId = null, r.topInstr = ""), r.depth--), i.depth > 0 && i.depth--, i.depth === 0) {
        if (!i.suppressResult) {
          const s = o.fieldTokens ? ye(i.instr) : void 0;
          s && n.push({ kind: "run", text: s, props: e });
        }
        i.instr = "", i.suppressResult = !1, i.pagerefAnchor = void 0, i.resultFieldId = void 0;
      }
      break;
  }
}
function Oo(t) {
  const e = parseInt(t, 16);
  return Number.isFinite(e) && e > 0 && e <= 1114111 ? String.fromCodePoint(e) : "�";
}
function sn(t) {
  const e = p(t, "wp:wrapSquare") ?? p(t, "wp:wrapTight") ?? p(t, "wp:wrapThrough"), n = p(t, "wp:wrapNone"), o = p(t, "wp:positionH"), i = p(t, "wp:positionV"), r = o && p(o, "wp:align"), s = r && jt(r), a = { wrap: e ? "square" : "block", unsupported: !n && !e };
  if ((s === "left" || s === "right" || s === "center") && (a.align = s), n) {
    const l = vt(t, "adec:decorative"), u = k(t, "relativeHeight");
    a.float = {
      behind: g(t, "behindDoc") === "1",
      offsetXEmu: ze(o),
      offsetYEmu: ze(i),
      relFromH: Uo(o),
      relFromV: Vo(i),
      decorative: !!l && g(l, "val") !== "0",
      ...u !== void 0 ? { z: u } : {}
    };
  }
  return a;
}
function Do(t, e) {
  const n = p(t, "wp:anchor"), o = p(t, "wp:inline") ?? n;
  if (!o) return;
  const i = vt(o, "wpg:wgp");
  if (i) {
    const x = _o(i, o, n, e);
    if (x) return x;
    e.warnings.add("shape-skipped", "A grouped drawing without any supported member shapes was skipped.");
    return;
  }
  const r = vt(o, "wps:wsp");
  if (r) {
    const x = zo(r, o, n, e);
    if (x) return x;
    e.warnings.add("shape-skipped", "A drawing shape without a supported geometry (no preset or custom path) was skipped.");
    return;
  }
  const s = vt(o, "a:blip"), a = s && (g(s, "r:embed") ?? g(s, "r:link"));
  if (!a) {
    e.warnings.add("images-skipped", "A drawing without an embedded image reference was skipped.");
    return;
  }
  const l = p(o, "wp:extent"), u = { kind: "image", relId: a, anchored: !!n }, f = g(o, "wp14:anchorId");
  f && (u.anchorId = f);
  const d = g(o, "wp14:editId");
  d && (u.editId = d);
  const h = k(l, "cx");
  h !== void 0 && (u.widthEmu = h);
  const m = k(l, "cy");
  m !== void 0 && (u.heightEmu = m);
  const b = vt(o, "a:srcRect");
  if (b) {
    const x = (D) => {
      const W = k(b, D);
      return W !== void 0 && Number.isFinite(W) ? W / 1e5 : 0;
    }, P = { left: x("l"), top: x("t"), right: x("r"), bottom: x("b") };
    (P.left || P.top || P.right || P.bottom) && P.left + P.right < 1 && P.top + P.bottom < 1 && (u.crop = P);
  }
  const T = vt(o, "pic:spPr"), S = k(T && p(T, "a:xfrm"), "rot");
  if (S !== void 0 && S !== 0 && (u.rotationDeg = S / 6e4), n) {
    const x = sn(n);
    u.anchorWrap = x.wrap, x.align && (u.anchorAlign = x.align), x.float ? u.anchorFloat = x.float : x.unsupported && e.warnings.add(
      "images-anchored",
      "Some floating images (overlapping or top-and-bottom wrap) were placed in the text flow."
    );
  }
  return u;
}
function Ho(t, e) {
  const n = p(t, "a:pathLst"), o = n ? ut(n, "a:path") : [], i = o[0];
  if (!i) return;
  let r = o.length > 1;
  const s = k(i, "w") ?? 0, a = k(i, "h") ?? 0;
  if (s <= 0 || a <= 0) return;
  const l = (f) => ({
    x: (k(f, "x") ?? 0) / s,
    y: (k(f, "y") ?? 0) / a
  }), u = [];
  for (const f of ct(i))
    switch (f.tagName) {
      case "a:moveTo": {
        const d = p(f, "a:pt");
        d ? u.push({ type: "moveTo", ...l(d) }) : r = !0;
        break;
      }
      case "a:lnTo": {
        const d = p(f, "a:pt");
        d ? u.push({ type: "lineTo", ...l(d) }) : r = !0;
        break;
      }
      case "a:cubicBezTo": {
        const d = ut(f, "a:pt");
        if (d.length === 3) {
          const h = l(d[0]), m = l(d[1]), b = l(d[2]);
          u.push({ type: "cubicBezierTo", x1: h.x, y1: h.y, x2: m.x, y2: m.y, x: b.x, y: b.y });
        } else
          r = !0;
        break;
      }
      case "a:close":
        u.push({ type: "close" });
        break;
      default:
        r = !0;
    }
  return r && e.warnings.add(
    "custom-path-simplified",
    "A freeform shape's custom geometry used path commands we don't model (arcs, quadratic Béziers, malformed segments, or multiple sub-paths) — they were simplified out."
  ), u.length > 0 ? { segments: u } : void 0;
}
function an(t, e) {
  const n = p(t, "wps:spPr"), o = n && p(n, "a:prstGeom"), i = o && g(o, "prst"), r = n && p(n, "a:custGeom");
  if (!i && !r) return;
  const s = { preset: i ?? "rect" };
  if (r) {
    const d = Ho(r, e);
    d && (s.custom = d);
  }
  const a = o && p(o, "a:avLst");
  if (a) {
    const d = {};
    for (const h of ut(a, "a:gd")) {
      const m = g(h, "name"), T = g(h, "fmla")?.match(/^val\s+(-?\d+)$/);
      m && T && (d[m] = Number(T[1]));
    }
    Object.keys(d).length > 0 && (s.adjust = d);
  }
  const l = k(n && p(n, "a:xfrm"), "rot");
  l !== void 0 && l !== 0 && (s.rotationDeg = l / 6e4);
  const u = (d) => fo(d && p(d, "a:solidFill"), e.theme);
  if (n) {
    const d = u(n);
    d ? s.fill = { color: `#${d}` } : p(n, "a:noFill") && (s.fill = { none: !0 });
    const h = p(n, "a:ln");
    if (h)
      if (p(h, "a:noFill"))
        s.stroke = { none: !0 };
      else {
        const m = u(h);
        if (m) {
          const b = k(h, "w"), T = { color: `#${m}`, widthPt: b !== void 0 ? b / 12700 : 1 }, S = p(h, "a:prstDash"), x = S && g(S, "val");
          x && (T.dash = x), s.stroke = T;
        }
      }
  }
  const f = p(t, "wps:txbx") && p(p(t, "wps:txbx"), "w:txbxContent");
  if (f) {
    const d = e.blockSdtStack, h = e.trackFields;
    e.blockSdtStack = [], e.trackFields = !1;
    const m = [];
    Bt(ct(f), m, e), e.blockSdtStack = d, e.trackFields = h, m.length > 0 && (s.text = m);
  }
  return s;
}
function zo(t, e, n, o) {
  const i = an(t, o);
  if (!i) return;
  const r = { kind: "shape", ...i }, s = p(e, "wp:extent"), a = k(s, "cx");
  a !== void 0 && (r.widthEmu = a);
  const l = k(s, "cy");
  return l !== void 0 && (r.heightEmu = l), n && ln(r, n, o), dn(r, e), r;
}
function Wo(t) {
  const e = t && p(t, "a:xfrm"), n = e && p(e, "a:off"), o = e && p(e, "a:ext");
  return {
    xEmu: k(n, "x") ?? 0,
    yEmu: k(n, "y") ?? 0,
    cxEmu: k(o, "cx") ?? 0,
    cyEmu: k(o, "cy") ?? 0
  };
}
function Se(t) {
  const e = p(t, "wpg:grpSpPr"), n = e && p(e, "a:xfrm"), o = n && p(n, "a:off"), i = n && p(n, "a:ext"), r = n && p(n, "a:chOff"), s = n && p(n, "a:chExt"), a = k(n, "rot");
  return {
    off: { x: k(o, "x") ?? 0, y: k(o, "y") ?? 0 },
    ext: { cx: k(i, "cx") ?? 0, cy: k(i, "cy") ?? 0 },
    chOff: { x: k(r, "x") ?? 0, y: k(r, "y") ?? 0 },
    chExt: { cx: k(s, "cx") ?? 0, cy: k(s, "cy") ?? 0 },
    ...a !== void 0 && a !== 0 ? { rotDeg: a / 6e4 } : {}
  };
}
function cn(t, e) {
  const n = Se(t), o = [];
  for (const i of ct(t))
    if (i.tagName === "wps:wsp") {
      const r = an(i, e);
      if (!r) continue;
      const s = Wo(p(i, "wps:spPr"));
      o.push({ xEmu: s.xEmu, yEmu: s.yEmu, widthEmu: s.cxEmu, heightEmu: s.cyEmu, ...r });
    } else if (i.tagName === "wpg:grpSp") {
      const r = cn(i, e);
      if (!r) continue;
      const s = Se(i);
      o.push({
        xEmu: s.off.x,
        yEmu: s.off.y,
        widthEmu: s.ext.cx,
        heightEmu: s.ext.cy,
        preset: "rect",
        group: r,
        ...s.rotDeg !== void 0 ? { rotationDeg: s.rotDeg } : {}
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
function _o(t, e, n, o) {
  const i = cn(t, o);
  if (!i) return;
  const r = { kind: "shape", preset: "rect", group: i }, s = p(e, "wp:extent"), a = k(s, "cx");
  a !== void 0 && (r.widthEmu = a);
  const l = k(s, "cy");
  l !== void 0 && (r.heightEmu = l);
  const u = Se(t).rotDeg;
  return u !== void 0 && (r.rotationDeg = u), n && ln(r, n, o), dn(r, e), r;
}
function ln(t, e, n) {
  t.anchored = !0;
  const o = sn(e);
  t.anchorWrap = o.wrap, o.align && (t.anchorAlign = o.align), o.float ? t.anchorFloat = o.float : o.unsupported && n.warnings.add(
    "shapes-anchored",
    "Some floating shapes (overlapping or top-and-bottom wrap) were placed in the text flow."
  );
}
function dn(t, e) {
  const n = g(e, "wp14:anchorId");
  n && (t.anchorId = n);
  const o = g(e, "wp14:editId");
  o && (t.editId = o);
}
function ze(t) {
  if (!t) return 0;
  const e = p(t, "wp:posOffset") ?? vt(t, "wp:posOffset"), n = e ? Number(jt(e).trim()) : NaN;
  return Number.isFinite(n) ? n : 0;
}
const jo = /* @__PURE__ */ new Set(["page", "margin", "column", "leftMargin", "rightMargin", "character"]), Go = /* @__PURE__ */ new Set(["page", "margin", "paragraph", "line", "topMargin", "bottomMargin"]);
function Uo(t) {
  const e = t && g(t, "relativeFrom");
  return e && jo.has(e) ? e : "column";
}
function Vo(t) {
  const e = t && g(t, "relativeFrom");
  return e && Go.has(e) ? e : "paragraph";
}
function $o(t, e) {
  const n = vt(t, "v:imagedata"), o = n && g(n, "r:id");
  if (o) {
    const r = { kind: "image", relId: o, anchored: !1 }, s = vt(t, "v:shape"), a = zt(Pe(s).width);
    a !== void 0 && (r.widthEmu = a);
    const l = zt(Pe(s).height);
    return l !== void 0 && (r.heightEmu = l), r;
  }
  const i = Jo(t, e);
  if (i) return i;
  e.warnings.add("pict-skipped", "A legacy VML drawing that isn't a picture or a recognized shape was skipped.");
}
function Pe(t) {
  const e = {};
  for (const n of (t ? g(t, "style") ?? "" : "").split(";")) {
    const o = n.indexOf(":");
    if (o < 0) continue;
    const i = n.slice(0, o).trim().toLowerCase();
    i && (e[i] = n.slice(o + 1).trim());
  }
  return e;
}
const Yt = { pt: 12700, px: 9525, in: 914400, cm: 36e4, mm: 36e3, pc: 152400 };
function zt(t) {
  const e = t?.trim().match(/^(-?[\d.]+)(pt|px|in|cm|mm|pc)?$/);
  if (!e) return;
  const n = Number(e[1]);
  if (Number.isFinite(n))
    return Math.round(n * (e[2] ? Yt[e[2]] : Yt.pt));
}
const Xo = {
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
function We(t) {
  const e = t?.trim().split(/\s+/)[0];
  if (!e) return;
  const n = Xo[e.toLowerCase()];
  let o = e.startsWith("#") ? e.slice(1) : n;
  if (o)
    return o.length === 3 && (o = o.split("").map((i) => i + i).join("")), /^[0-9a-fA-F]{6}$/.test(o) ? `#${o.toLowerCase()}` : void 0;
}
function _e(t) {
  const e = t?.trim().toLowerCase();
  if (e === "t" || e === "true" || e === "1" || e === "yes" || e === "on") return !0;
  if (e === "f" || e === "false" || e === "0" || e === "no" || e === "off") return !1;
}
const Yo = {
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
function qo(t) {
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
const Ko = /* @__PURE__ */ new Set(["v:rect", "v:roundrect", "v:oval", "v:line", "v:shape"]);
function fn(t) {
  let e = 0;
  for (const n of ct(t))
    Ko.has(n.tagName) && e++, e += fn(n);
  return e;
}
function je(t) {
  const e = t?.split(",");
  if (!e || e.length !== 2) return;
  const n = zt(e[0]), o = zt(e[1]);
  return n === void 0 || o === void 0 ? void 0 : [n, o];
}
function Jo(t, e) {
  const n = vt(t, "v:rect") ?? vt(t, "v:roundrect") ?? vt(t, "v:oval") ?? vt(t, "v:line") ?? vt(t, "v:shape");
  if (!n) return;
  fn(t) > 1 && e.warnings.add("vml-group-flattened", "A VML shape group (or multiple VML shapes in one drawing) was found; only the first shape was imported.");
  let o = qo(n.tagName);
  if (o === void 0) {
    const h = g(n, "o:spt") ?? g(n, "type")?.match(/_t(\d+)/)?.[1];
    o = h !== void 0 && Yo[h] || "rect";
  }
  const i = { kind: "shape", preset: o }, r = Pe(n);
  let s = zt(r.width), a = zt(r.height);
  if (n.tagName === "v:line") {
    const h = je(g(n, "from")) ?? [0, 0], m = je(g(n, "to")) ?? [0, 0];
    s ??= Math.max(Math.abs(m[0] - h[0]), Yt.pt), a ??= Math.max(Math.abs(m[1] - h[1]), Yt.pt);
  }
  s !== void 0 && (i.widthEmu = s), a !== void 0 && (i.heightEmu = a);
  const l = We(g(n, "fillcolor"));
  _e(g(n, "filled")) === !1 ? i.fill = { none: !0 } : l && (i.fill = { color: l });
  const u = We(g(n, "strokecolor")), f = zt(g(n, "strokeweight"));
  _e(g(n, "stroked")) === !1 ? i.stroke = { none: !0 } : i.stroke = { color: u ?? "#000000", widthPt: f !== void 0 ? f / Yt.pt : 0.75 };
  const d = vt(n, "w:txbxContent") ?? vt(t, "w:txbxContent");
  if (d) {
    const h = e.blockSdtStack, m = e.trackFields;
    e.blockSdtStack = [], e.trackFields = !1;
    const b = [];
    Bt(ct(d), b, e), e.blockSdtStack = h, e.trackFields = m, b.length > 0 && (i.text = b);
  }
  return i;
}
function un(t) {
  if (!t) return;
  const e = (a) => k(p(t, a), "w:w"), n = {}, o = e("w:top");
  o !== void 0 && (n.top = o);
  const i = e("w:right");
  i !== void 0 && (n.right = i);
  const r = e("w:bottom");
  r !== void 0 && (n.bottom = r);
  const s = e("w:left");
  return s !== void 0 && (n.left = s), Object.keys(n).length > 0 ? n : void 0;
}
function Zo(t) {
  if (!t) return;
  const e = {}, n = p(t, "w:trHeight");
  if (n) {
    const o = k(n, "w:val"), i = g(n, "w:hRule");
    o !== void 0 && o > 0 && (i === "atLeast" || i === "exact") && (e.heightTwips = o, e.heightRule = i);
  }
  return q(p(t, "w:cantSplit")) && (e.cantSplit = !0), q(p(t, "w:tblHeader")) && (e.tblHeader = !0), Object.keys(e).length > 0 ? e : void 0;
}
function Qo(t, e) {
  const n = [];
  for (const s of ut(t, "w:tr")) {
    const a = [];
    for (const f of ut(s, "w:tc"))
      a.push(ti(f, e));
    const l = { cells: a }, u = Zo(p(s, "w:trPr"));
    u && (l.props = u), n.push(l);
  }
  const o = { kind: "table", rows: n }, i = p(t, "w:tblGrid");
  if (i) {
    const s = ut(i, "w:gridCol").map((a) => k(a, "w:w")).filter((a) => a !== void 0 && a > 0);
    s.length > 0 && (o.colWidthsTwips = s);
  }
  const r = p(t, "w:tblPr");
  if (r) {
    const s = St(r, "w:tblStyle");
    s && (o.styleId = s);
    const a = p(r, "w:tblLook");
    if (a) {
      const et = (it) => {
        const ht = g(a, it);
        return ht === "1" || ht === "true";
      };
      o.look = {
        firstRow: et("w:firstRow"),
        lastRow: et("w:lastRow"),
        firstCol: et("w:firstColumn"),
        lastCol: et("w:lastColumn"),
        bandRows: !et("w:noHBand"),
        bandCols: !et("w:noVBand")
      };
    }
    p(r, "w:tblBorders") && (o.bordersSpecified = !0);
    const l = le(p(r, "w:tblBorders"));
    l && (o.borders = l);
    const u = Kt(p(r, "w:shd"));
    u !== void 0 && (o.shd = u);
    const f = un(p(r, "w:tblCellMar"));
    f && (o.cellMarginTwips = f);
    const d = p(r, "w:tblLayout"), h = d ? g(d, "w:type") : void 0, m = p(r, "w:tblW"), b = m && g(m, "w:type"), T = m ? k(m, "w:w") : void 0, S = b === "pct" && (T ?? 0) > 0;
    h === "autofit" ? o.widthMode = S ? "autofitWindow" : "autofitContents" : h !== "fixed" && S && (o.widthMode = "autofitWindow"), o.widthMode || (b === "dxa" && T !== void 0 && T > 0 ? o.preferredWidthTwips = T : S && h === "fixed" && (o.preferredWidthPct = (T ?? 0) / 50));
    const x = p(r, "w:jc"), P = x ? g(x, "w:val") : void 0;
    P === "center" ? o.align = "center" : (P === "right" || P === "end") && (o.align = "right");
    const D = p(r, "w:tblInd");
    if (D) {
      const et = g(D, "w:type"), it = k(D, "w:w");
      it !== void 0 && it !== 0 && (et === "dxa" || et === void 0) && (o.indentTwips = it);
    }
    q(p(r, "w:bidiVisual")) && (o.bidiVisual = !0);
    const W = St(r, "w:tblOverlap");
    W === "never" ? o.overlap = "never" : W === "overlap" && (o.overlap = "overlap");
    const K = St(r, "w:tblCaption");
    K && (o.caption = K);
    const $ = St(r, "w:tblDescription");
    $ && (o.description = $);
  }
  return o;
}
function ti(t, e) {
  const n = p(t, "w:tcPr"), o = (n && k(p(n, "w:gridSpan"), "w:val")) ?? 1, i = n && p(n, "w:vMerge"), r = !!i && (g(i, "w:val") ?? "continue") === "continue", s = [], a = e.blockSdtStack;
  e.blockSdtStack = [], Bt(ct(t), s, e), e.blockSdtStack = a;
  const l = { blocks: s, gridSpan: o, vMergeContinue: r };
  if (n) {
    p(n, "w:tcBorders") && (l.bordersSpecified = !0);
    const u = le(p(n, "w:tcBorders"));
    u && (l.borders = u);
    const f = Kt(p(n, "w:shd"));
    f !== void 0 && (l.shd = f);
    const d = un(p(n, "w:tcMar"));
    d && (l.marginTwips = d);
    const h = p(n, "w:tcW"), m = h ? k(h, "w:w") : void 0;
    if (h && m !== void 0 && m > 0) {
      const x = g(h, "w:type");
      x === "pct" ? l.preferredWidth = { type: "pct", frac: m / 5e3 } : (x === "dxa" || x === void 0) && (l.preferredWidth = { type: "abs", twips: m });
    }
    const b = p(n, "w:vAlign"), T = b && g(b, "w:val");
    (T === "center" || T === "bottom") && (l.vAlign = T);
    const S = St(n, "w:textDirection");
    (S === "tbRl" || S === "btLr" || S === "lrTbV" || S === "tbRlV" || S === "tbLrV") && (l.textDirection = S), q(p(n, "w:noWrap")) && (l.noWrap = !0), q(p(n, "w:tcFitText")) && (l.fitText = !0), q(p(n, "w:hideMark")) && (l.hideMark = !0);
  }
  return l;
}
function hn(t) {
  if (!t) return null;
  const e = { type: "richText" }, n = p(t, "w:alias"), o = n && g(n, "w:val");
  o && (e.alias = o);
  const i = p(t, "w:tag"), r = i && g(i, "w:val");
  r && (e.tag = r), p(t, "w:text") && (e.type = "plainText");
  const s = p(t, "w:dropDownList") ?? p(t, "w:comboBox");
  s && (e.type = s.tagName === "w:dropDownList" ? "dropDown" : "comboBox", e.listItems = ut(s, "w:listItem").map((d) => ({
    display: g(d, "w:displayText") ?? g(d, "w:value") ?? "",
    value: g(d, "w:value") ?? g(d, "w:displayText") ?? ""
  })));
  const a = p(t, "w:date");
  if (a) {
    e.type = "date";
    const d = p(a, "w:dateFormat"), h = d && g(d, "w:val");
    h && (e.dateFormat = h);
  }
  const l = p(t, "w14:checkbox");
  if (l) {
    e.type = "checkbox";
    const d = p(l, "w14:checked"), h = d && g(d, "w14:val");
    e.checked = h === "1" || h === "true";
    const m = (S) => {
      const x = p(l, S), P = x && g(x, "w14:font"), D = x && g(x, "w14:val");
      return P && D ? { font: P, val: D.toUpperCase() } : void 0;
    }, b = m("w14:checkedState");
    b && (e.checkedSymbol = b);
    const T = m("w14:uncheckedState");
    T && (e.uncheckedSymbol = T);
  }
  p(t, "w:showingPlcHdr") && (e.placeholder = !0);
  const u = p(t, "w:lock"), f = u && g(u, "w:val");
  return (f === "contentLocked" || f === "sdtContentLocked") && (e.lockContent = !0), (f === "sdtLocked" || f === "sdtContentLocked") && (e.lockControl = !0), e;
}
function ei(t, e) {
  const n = {}, o = p(t, "w:pgSz"), i = k(o, "w:w");
  i !== void 0 && (n.pageWidthTwips = i);
  const r = k(o, "w:h");
  r !== void 0 && (n.pageHeightTwips = r);
  const s = p(t, "w:pgMar");
  if (s) {
    const b = k(s, "w:top"), T = k(s, "w:right"), S = k(s, "w:bottom"), x = k(s, "w:left");
    b !== void 0 && T !== void 0 && S !== void 0 && x !== void 0 && (n.marginTwips = { top: b, right: T, bottom: S, left: x });
    const P = k(s, "w:header");
    P !== void 0 && (n.headerDistTwips = P);
    const D = k(s, "w:footer");
    D !== void 0 && (n.footerDistTwips = D);
  }
  const a = Ge(ut(t, "w:headerReference"));
  a && (n.headerRefs = a);
  const l = Ge(ut(t, "w:footerReference"));
  l && (n.footerRefs = l), p(t, "w:titlePg") && (n.titlePg = !0);
  const u = p(t, "w:cols");
  if (u) {
    const b = ut(u, "w:col"), T = k(u, "w:num") ?? (b.length > 1 ? b.length : 1);
    if (T > 1) {
      n.columns = { count: T };
      const S = k(u, "w:space");
      if (S !== void 0 && (n.columns.spaceTwips = S), (g(u, "w:sep") === "1" || g(u, "w:sep") === "true") && (n.columns.sep = !0), b.length === T) {
        const x = b.map((P) => ({
          wTwips: k(P, "w:w") ?? 0,
          spaceTwips: k(P, "w:space") ?? 0
        }));
        x.some((P) => P.wTwips > 0) && (n.columns.cols = x);
      }
    }
  }
  const f = p(t, "w:pgBorders");
  if (f) {
    const T = {
      offsetFrom: g(f, "w:offsetFrom") === "text" ? "text" : "page"
    }, S = (x) => {
      const P = p(f, "w:" + x);
      if (!P) return;
      const D = k(P, "w:sz"), W = k(P, "w:space"), K = g(P, "w:color");
      T[x] = {
        style: g(P, "w:val") ?? "single",
        ...D !== void 0 ? { sz: D } : {},
        ...W !== void 0 ? { space: W } : {},
        ...K !== void 0 ? { color: K } : {}
      };
    };
    S("top"), S("right"), S("bottom"), S("left"), (T.top || T.right || T.bottom || T.left) && (n.pageBorders = T);
  }
  const d = k(p(t, "w:pgNumType"), "w:start");
  d !== void 0 && (n.pageNumberStart = d);
  const h = nn(p(t, "w:lnNumType"));
  h && (n.lineNumbering = h);
  const m = St(t, "w:type");
  return (m === "evenPage" || m === "oddPage") && (n.breakType = m), n;
}
function Ge(t) {
  if (t.length === 0) return;
  const e = {};
  for (const n of t) {
    const o = g(n, "r:id");
    if (!o) continue;
    const i = g(n, "w:type") ?? "default";
    i === "first" ? e.first = o : i === "even" ? e.even = o : e.default = o;
  }
  return Object.keys(e).length > 0 ? e : void 0;
}
function ni(t, e, n, o = {}, i = Jt) {
  const r = /* @__PURE__ */ new Map(), s = It(Mt(t, e), "w:footnotes");
  if (!s) return r;
  const a = {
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
    fieldTrack: fe()
  };
  for (const l of ut(s, "w:footnote")) {
    const u = g(l, "w:id");
    if (u === void 0 || g(l, "w:type")) continue;
    const d = [];
    Bt(ct(l), d, a), r.set(u, d);
  }
  return r;
}
function oi(t, e, n, o = {}, i = Jt) {
  const r = /* @__PURE__ */ new Map(), s = It(Mt(t, e), "w:endnotes");
  if (!s) return r;
  const a = {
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
    fieldTrack: fe()
  };
  for (const l of ut(s, "w:endnote")) {
    const u = g(l, "w:id");
    if (u === void 0 || g(l, "w:type")) continue;
    const d = [];
    Bt(ct(l), d, a), r.set(u, d);
  }
  return r;
}
const ii = /* @__PURE__ */ new Set(["single", "double", "dashed", "dotted", "thick", "none"]);
function Ue(t) {
  const e = { count: t.count, gapPx: M(Q(t.spaceTwips ?? 720)) };
  return t.sep && (e.sep = !0), t.cols && t.cols.length === t.count && (e.cols = t.cols.map((n) => ({
    widthPx: M(Q(n.wTwips)),
    spaceAfterPx: M(Q(n.spaceTwips))
  }))), e;
}
function Ve(t) {
  const e = (a) => {
    if (!a) return;
    const u = {
      style: ii.has(a.style) ? a.style : "single",
      widthPx: a.sz !== void 0 ? M(a.sz / 6) : 1,
      // w:sz is eighth-points
      color: !a.color || a.color === "auto" ? "#000000" : `#${a.color}`
    };
    return a.space !== void 0 && (u.spacePx = M(a.space * 96 / 72)), u;
  }, n = { offsetFrom: t.offsetFrom ?? "page" }, o = e(t.top);
  o && (n.top = o);
  const i = e(t.right);
  i && (n.right = i);
  const r = e(t.bottom);
  r && (n.bottom = r);
  const s = e(t.left);
  return s && (n.left = s), n;
}
function $e(t) {
  const e = {};
  return t.countBy !== void 0 && (e.countBy = t.countBy), t.start !== void 0 && (e.start = t.start), t.restart !== void 0 && (e.restart = t.restart), t.distanceTwips !== void 0 && (e.distancePx = M(Q(t.distanceTwips))), e;
}
const ri = () => {
}, pn = {
  fontFamily: "Times New Roman, serif",
  fontSizePx: 16,
  // 12pt
  bold: !1,
  italic: !1,
  underline: !1,
  strikethrough: !1,
  color: "#000000"
}, si = {
  align: "left",
  lineHeight: 1,
  spaceBeforePx: 0,
  spaceAfterPx: 0,
  indentFirstLinePx: 0,
  indentLeftPx: 0
}, Vt = { top: 0, right: 108, bottom: 0, left: 108 }, $t = {
  pageWidthPx: 816,
  pageHeightPx: 1056,
  marginPx: { top: 96, right: 96, bottom: 96, left: 96 }
};
function ai(...t) {
  for (const e of t) if (e !== void 0) return e;
}
function ci(t, e, n = {}, o = /* @__PURE__ */ new Map(), i = () => ({}), r, s) {
  let a = 0;
  const l = () => `i${a++}`, u = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), h = [], m = (c) => {
    let v = d.get(c);
    return v === void 0 && (v = String(d.size + 1), d.set(c, v), h.push(c)), v;
  }, b = /* @__PURE__ */ new Map(), T = [], S = (c) => {
    let v = b.get(c);
    return v === void 0 && (v = String(b.size + 1), b.set(c, v), T.push(c)), v;
  }, x = /* @__PURE__ */ new Map(), P = (c) => {
    const v = x.get(c);
    if (v) return v;
    const O = o.get(c);
    if (!O) return;
    const R = fi(O);
    return x.set(c, R), R;
  }, D = pe(e.run(void 0, {})), W = Xe(e.para({})), K = () => ({
    kind: "paragraph",
    id: l(),
    revision: 0,
    runs: [{ text: "", style: { ...D } }],
    style: { ...W }
  }), $ = (c, v) => {
    if (v === null)
      return c.listCleared = !0, 0;
    if (!v) return 0;
    const O = P(v.numId);
    if (!O)
      return t.add("list-missing", "A list reference had no matching definition — markers were dropped."), 0;
    c.list = { listId: v.numId, level: v.level };
    const R = O.levels[Math.min(v.level, O.levels.length - 1)], y = R ? R.indentLeftPx : 0;
    return c.indentLeftPx = Math.max(0, M(c.indentLeftPx - y)), c.indentFirstLinePx = 0, y;
  }, et = (c) => {
    const v = c.sectionPgSize;
    return !!v && !!r && (v.w !== r.w || v.h !== r.h);
  }, it = (c) => et(c) || !!c.sectionColumns || c.sectionPageNumberStart !== void 0 || !!c.sectionPgBorders || // An even/odd page-parity break or line numbering is a real, page-breaking
  // section even when the geometry is identical to the document section.
  c.sectionBreakType === "evenPage" || c.sectionBreakType === "oddPage" || !!c.sectionLineNumbering, ht = (c) => {
    const v = {};
    return c.sectionPgSize && (v.pageWidthPx = M(Q(c.sectionPgSize.w)), v.pageHeightPx = M(Q(c.sectionPgSize.h))), c.sectionMarginTwips && (v.marginPx = te(c.sectionMarginTwips)), c.sectionColumns && (v.columns = Ue(c.sectionColumns)), c.sectionPageNumberStart !== void 0 && (v.pageNumberStart = c.sectionPageNumberStart), c.sectionHeaderDistTwips !== void 0 && (v.headerDistancePx = M(Q(c.sectionHeaderDistTwips))), c.sectionFooterDistTwips !== void 0 && (v.footerDistancePx = M(Q(c.sectionFooterDistTwips))), c.sectionPgBorders && (v.pageBorders = Ve(c.sectionPgBorders)), c.sectionLineNumbering && (v.lineNumbering = $e(c.sectionLineNumbering)), v;
  }, pt = (c) => {
    for (let v = c.length - 1; v >= 0; v--) if (c[v].kind === "paragraph") return c[v];
  };
  let L;
  const Y = (c, v, O = ri) => {
    const R = [];
    let y = !1, I = !1, A = !1, E = !1;
    const _ = (B) => B.some((w) => w.kind !== "paragraph" || w.runs.some((C) => C.text.trim().length > 0 && !C.style.hidden));
    let X = 0, G = null;
    const bt = (B) => {
      for (const w of B)
        if (w.kind === "paragraph" && w.runs.some((C) => C.text.trim().length > 0 && !C.style.hidden)) return w;
    }, U = (B) => {
      for (let w = B + 1; w < c.length; w++) {
        const C = c[w];
        if (C.kind === "paragraph" && C.props.sectionBreak === "page")
          return { lineNumbering: C.props.sectionLineNumbering, pageNumberStart: C.props.sectionPageNumberStart };
      }
      return { lineNumbering: s?.lineNumbering, pageNumberStart: s?.pageNumberStart };
    }, dt = (B, w) => {
      const C = U(w);
      return JSON.stringify(B.sectionLineNumbering ?? null) !== JSON.stringify(C.lineNumbering ?? null) || (B.sectionPageNumberStart ?? null) !== (C.pageNumberStart ?? null);
    }, ft = (B) => {
      for (let w = B + 1; w < c.length; w++) {
        const C = c[w];
        if (C.kind !== "paragraph") return !1;
        if (C.inlines.some(
          (at) => at.kind === "run" && at.text.trim().length > 0 && !at.props.vanish
        ))
          return e.isHeading(C.props.styleId) ? !0 : (C.bookmarks ?? []).some((at) => /toc/i.test(at));
      }
      return !1;
    };
    for (let B = 0; B < c.length; B++) {
      const w = c[B], C = w.kind === "paragraph" ? lt(w, v, O) : w.kind === "math" ? [{ kind: "equation", id: l(), revision: 0, equation: { root: w.root, display: w.display }, align: w.align ?? "center", ...w.scale !== void 0 ? { scale: w.scale } : {} }] : [Z(w, v, O)];
      if (w.fieldId) for (const nt of C) nt.fieldId = w.fieldId;
      if (w.sdtPath) for (const nt of C) nt.sdtPath = w.sdtPath;
      if (w.kind === "paragraph" && w.tocField !== void 0 && L === void 0) {
        const nt = C.find((at) => at.kind === "paragraph") ?? C[0];
        nt && (L = { blockId: nt.id, instruction: w.tocField });
      }
      if (y && C.length > 0) {
        const nt = C[0];
        nt.kind === "paragraph" && nt.runs.every((rt) => rt.text.length === 0 || rt.style.hidden) || ((w.kind === "paragraph" && e.isHeading(w.props.styleId) || I) && (nt.kind === "paragraph" ? nt.style.pageBreakBefore = !0 : C.unshift({ ...K(), style: { ...W, pageBreakBefore: !0 } })), y = !1, I = !1);
      }
      if (w.kind === "paragraph" && w.props.sectionBreak === "page") {
        const nt = w.props;
        if (X > 0 && G && ft(X - 1) && (G.style.pageBreakBefore = !0), it(nt) || dt(nt, B)) {
          let at = pt(C);
          at || (at = K(), C.push(at));
          const rt = nt.sectionBreakType ?? "nextPage";
          at.style.sectionBreak = { type: rt, props: ht(nt) }, y = !1;
        } else
          nt.sectionHasBands && t.add(
            "section-bands-flattened",
            "Per-section headers/footers on geometry-preserving section breaks were not applied (the document section's are used)."
          ), y = !0, I = !A && E || ft(B);
        A = !0;
      }
      w.kind === "paragraph" && w.props.sectionBreak !== void 0 ? (X = B + 1, G = null) : G || (G = bt(C) ?? null), R.push(...C), A || (E ||= _(C));
    }
    return gt(R), R;
  }, gt = (c) => {
    const v = (y) => y.kind === "image" || y.kind === "table", O = (y) => y.kind === "paragraph" && y.runs.every((I) => I.text.trim().length === 0 || I.style.hidden), R = (y) => y.kind === "paragraph" ? y.runs.reduce((I, A) => I + A.text.length, 0) : 0;
    for (let y = 0; y < c.length; y++) {
      const I = c[y];
      if (I.kind !== "paragraph" || !I.style.namedStyle || !e.isHeading(I.style.namedStyle)) continue;
      const A = [];
      let E = 0, _ = -1;
      for (let X = y + 1; X < c.length && X <= y + 6; X++) {
        const G = c[X];
        if (v(G)) {
          _ = X;
          break;
        }
        if (G.kind !== "paragraph") break;
        if (!O(G)) {
          if (E >= 2 || R(G) > 300) break;
          E++, A.push(G);
        }
      }
      if (!(_ < 0)) {
        I.style.keepWithNext = !0;
        for (const X of A) X.style.keepWithNext = !0;
      }
    }
  };
  function lt(c, v, O) {
    const R = e.para(c.props), y = Xe(R), I = $(y, R.list), A = pe(e.run(c.props.styleId, c.props.markRunProps ?? {})), E = [];
    let _ = [], X = !1, G = !1, bt = !1;
    const U = (w) => {
      const C = { ...y };
      return G && (C.pageBreakBefore = !0, G = !1), bt && (C.columnBreakBefore = !0, bt = !1), {
        kind: "paragraph",
        id: l(),
        revision: 0,
        runs: On(w, A),
        style: C
      };
    }, dt = () => {
      _.length !== 0 && (E.push(U(_)), _ = []);
    };
    for (const w of c.inlines)
      switch (w.kind) {
        case "break":
          !w.page && !w.column ? (t.add("soft-breaks", "Soft line breaks (Shift+Enter) became paragraph breaks."), _.length > 0 ? dt() : E.push(U([]))) : (_.length > 0 && dt(), w.page && (G = !0), w.column && (bt = !0)), X = !0;
          break;
        case "image": {
          const C = N(w, v, y.align);
          C && (dt(), (G || bt) && E.push(U([])), E.push(C), X = !1);
          break;
        }
        case "shape": {
          const C = z(w, y.align, v, O);
          C && (dt(), (G || bt) && E.push(U([])), E.push(C), X = !1);
          break;
        }
        case "run": {
          const C = e.run(c.props.styleId, w.props);
          _.push(J(w.text, C, O, w.sdtPath, w.fieldId)), X = !1;
          break;
        }
        case "mathInline": {
          const C = J("￼", e.run(c.props.styleId, w.props ?? {}), O);
          C.style = { ...C.style, equation: { root: w.root, display: !1 } }, _.push(C), X = !1;
          break;
        }
      }
    dt();
    const ft = E.length > 0 && E.every((w) => (w.kind === "shape" || w.kind === "image") && w.anchor !== void 0);
    (X || E.length === 0 || ft) && E.push(U([]));
    const B = E.filter((w) => w.kind === "paragraph");
    if (B.forEach((w, C) => {
      C > 0 && (w.style.spaceBeforePx = 0), C < B.length - 1 && (w.style.spaceAfterPx = 0), C > 0 && w.style.list && (delete w.style.list, w.style.indentLeftPx = M(w.style.indentLeftPx + I));
    }), B[0] && (c.paraId && (B[0].paraId = c.paraId), c.textId && (B[0].textId = c.textId)), c.bookmarkMarkers && c.bookmarkMarkers.length > 0 && E[0]) {
      const w = E[0], C = w.kind === "paragraph" ? w.runs.reduce((rt, Ft) => rt + Ft.text.length, 0) : 0, nt = [0];
      for (const rt of c.inlines) {
        let Ft = 0;
        rt.kind === "run" ? rt.props.footnoteId !== void 0 ? Ft = m(rt.props.footnoteId).length : rt.props.endnoteId !== void 0 && (Ft = S(rt.props.endnoteId).length) : rt.kind === "mathInline" && (Ft = 1), nt.push(nt[nt.length - 1] + Ft);
      }
      const at = (rt) => nt[Math.min(rt ?? 0, c.inlines.length)];
      for (const rt of c.bookmarkMarkers) {
        const Ft = { blockId: w.id, offset: Math.min(rt.offset + at(rt.inlineIndex), C) };
        rt.kind === "start" && rt.name ? u.set(rt.id, { name: rt.name, pos: Ft }) : rt.kind === "end" && f.set(rt.id, Ft);
      }
    }
    return E;
  }
  function N(c, v, O) {
    const R = v.resolve(c.relId);
    if (!R) return;
    if (c.widthEmu === void 0 || c.heightEmu === void 0) {
      t.add("images-unsized", "An image without explicit dimensions was skipped.");
      return;
    }
    const y = {
      kind: "image",
      id: l(),
      revision: 0,
      src: R,
      widthPx: M(yt(c.widthEmu)),
      heightPx: M(yt(c.heightEmu)),
      align: c.anchorAlign ?? (O === "justify" ? "left" : O)
    }, I = v.externalUrl(c.relId);
    if (I && (y.externalSrc = I), c.crop && (y.crop = {
      left: Qt(c.crop.left),
      top: Qt(c.crop.top),
      right: Qt(c.crop.right),
      bottom: Qt(c.crop.bottom)
    }), c.rotationDeg !== void 0 && (y.rotation = M(c.rotationDeg)), c.anchored && c.anchorWrap === "square" && (y.wrap = "square"), c.anchorFloat) {
      const A = c.anchorFloat;
      y.anchor = {
        behind: A.behind,
        offsetXPx: M(yt(A.offsetXEmu)),
        offsetYPx: M(yt(A.offsetYEmu)),
        relFromH: A.relFromH,
        relFromV: A.relFromV,
        ...A.decorative ? { decorative: !0 } : {},
        ...A.z !== void 0 ? { z: A.z } : {}
      };
    }
    return (c.anchorId || c.editId) && (y.drawingId = {
      ...c.anchorId ? { anchorId: c.anchorId } : {},
      ...c.editId ? { editId: c.editId } : {}
    }), y;
  }
  const H = /* @__PURE__ */ new Set(["rect", "roundRect", "ellipse", "triangle", "diamond", "rightArrow", "leftArrow", "line", "pentagon", "hexagon", "star5", "parallelogram", "trapezoid", "upArrow", "downArrow"]), V = /* @__PURE__ */ new Set(["solid", "dash", "dot", "dashDot", "lgDash"]);
  function F(c, v, O, R) {
    let y = "rect";
    H.has(c.preset) ? y = c.preset : c.group || t.add("shape-preset-unsupported", `An unsupported shape preset "${c.preset}" was imported as a rectangle.`);
    const I = { preset: y };
    c.adjust && y === c.preset && (I.adjust = c.adjust), c.custom && (I.custom = c.custom);
    const A = {
      kind: "shape",
      id: l(),
      revision: 0,
      geometry: I,
      widthPx: M(yt(c.widthEmu ?? 0)),
      heightPx: M(yt(c.heightEmu ?? 0)),
      align: v
    };
    if (c.rotationDeg !== void 0 && (A.rotation = M(c.rotationDeg)), c.fill && (A.fill = c.fill), c.stroke)
      if ("none" in c.stroke)
        A.stroke = c.stroke;
      else {
        const E = { color: c.stroke.color, widthPt: M(c.stroke.widthPt) };
        c.stroke.dash && V.has(c.stroke.dash) && c.stroke.dash !== "solid" && (E.dash = c.stroke.dash), A.stroke = E;
      }
    if (c.text && c.text.length > 0) {
      const E = Y(c.text, O, R), _ = E.filter((X) => X.kind === "paragraph");
      _.length < E.length && t.add("shape-text-nonpara-dropped", "A text box contained non-paragraph content (e.g. a nested table) that was dropped — only paragraphs are supported."), _.length > 0 && (A.text = { blocks: _ });
    }
    if (c.group) {
      const E = c.group;
      A.group = {
        childOffsetXPx: M(yt(E.childOffXEmu)),
        childOffsetYPx: M(yt(E.childOffYEmu)),
        childExtentXPx: M(yt(E.childExtXEmu)),
        childExtentYPx: M(yt(E.childExtYEmu)),
        children: E.children.flatMap((_) => !_.widthEmu || !_.heightEmu ? (t.add("shape-group-child-unsized", "A grouped shape member without explicit dimensions (no a:xfrm/a:ext) was skipped."), []) : [{
          xPx: M(yt(_.xEmu)),
          yPx: M(yt(_.yEmu)),
          shape: F(_, "left", O, R)
        }])
      };
    }
    return A;
  }
  function z(c, v, O, R) {
    if (c.widthEmu === void 0 || c.heightEmu === void 0) {
      t.add("shapes-unsized", "A drawing shape without explicit dimensions was skipped.");
      return;
    }
    const y = c.anchorAlign ?? (v === "justify" ? "left" : v), I = F(c, y, O, R);
    if (c.anchored && c.anchorWrap === "square" && (I.wrap = "square"), c.anchorFloat) {
      const A = c.anchorFloat;
      I.anchor = {
        behind: A.behind,
        offsetXPx: M(yt(A.offsetXEmu)),
        offsetYPx: M(yt(A.offsetYEmu)),
        relFromH: A.relFromH,
        relFromV: A.relFromV,
        ...A.decorative ? { decorative: !0 } : {},
        ...A.z !== void 0 ? { z: A.z } : {}
      };
    }
    return (c.anchorId || c.editId) && (I.drawingId = {
      ...c.anchorId ? { anchorId: c.anchorId } : {},
      ...c.editId ? { editId: c.editId } : {}
    }), I;
  }
  function J(c, v, O, R, y) {
    let I = c;
    const A = pe(v);
    if (v.linkRelId) {
      const E = O(v.linkRelId);
      E ? A.link = E : t.add("links-unresolved", "A hyperlink target could not be resolved and was dropped.");
    } else v.linkAnchor && (A.link = `#${v.linkAnchor}`);
    if (v.footnoteId !== void 0 && (I = m(v.footnoteId), A.footnoteRef = `fn${v.footnoteId}`, A.verticalAlign = "super"), v.endnoteId !== void 0 && (I = S(v.endnoteId), A.endnoteRef = `en${v.endnoteId}`, A.verticalAlign = "super"), R && R.length > 0) {
      A.sdtPath = R;
      const E = n[R[R.length - 1]];
      E?.type === "checkbox" && I.length > 0 && (I = E.checked ? "☒" : "☐", A.fontFamily = pn.fontFamily);
    }
    return y && (A.fieldId = y), v.styleId && (A.charStyleId = v.styleId), { text: I, style: A };
  }
  function j(c, v, O, R, y, I) {
    const A = c.cell.rowSpan ?? 1, E = {
      top: c.startRow === 0,
      bottom: c.startRow + A - 1 === I - 1,
      left: c.startCol === 0,
      right: c.startCol + c.colSpan - 1 === y - 1
    }, _ = ai(c.ir?.shd, v.shd, O.shd);
    if (_ === null ? c.cell.shadingCleared = !0 : _ && (c.cell.shading = _), R) {
      const X = { cell: c.ir?.borders, table: v.borders, style: O.borders };
      c.cell.borders = Zn(X, E);
    }
  }
  function Z(c, v, O) {
    const R = (U) => {
      const dt = [];
      for (const w of U.blocks) {
        const C = w.kind === "paragraph" ? lt(w, v, O) : w.kind === "math" ? [{ kind: "equation", id: l(), revision: 0, equation: { root: w.root, display: w.display }, align: w.align ?? "center", ...w.scale !== void 0 ? { scale: w.scale } : {} }] : [Z(w, v, O)];
        if (w.sdtPath) for (const nt of C) nt.sdtPath = w.sdtPath;
        dt.push(...C);
      }
      const ft = { id: l(), blocks: dt.length > 0 ? dt : [K()] };
      U.gridSpan > 1 && (ft.colSpan = U.gridSpan);
      const B = (w) => U.marginTwips?.[w] ?? c.cellMarginTwips?.[w] ?? Vt[w];
      return ft.margin = te({ top: B("top"), right: B("right"), bottom: B("bottom"), left: B("left") }), U.preferredWidth && (ft.preferredWidth = U.preferredWidth.type === "pct" ? { type: "pct", px: U.preferredWidth.frac } : { type: "abs", px: M(Q(U.preferredWidth.twips)) }), U.vAlign && (ft.vAlign = U.vAlign), U.textDirection && (ft.textDirection = U.textDirection), U.noWrap && (ft.noWrap = !0), U.fitText && (ft.fitText = !0), U.hideMark && (ft.hideMark = !0), ft;
    }, y = Math.max(1, ...c.rows.map((U) => U.cells.reduce((dt, ft) => dt + Math.max(1, ft.gridSpan), 0))), I = new Array(y), A = c.rows.map((U, dt) => {
      const ft = [];
      let B = 0;
      for (const w of U.cells) {
        if (B >= y) break;
        const C = Math.max(1, Math.min(w.gridSpan, y - B));
        if (w.vMergeContinue) {
          const at = I[B];
          at ? at.rowSpan = (at.rowSpan ?? 1) + 1 : t.add("cell-vmerge-orphan", "A merged-cell continuation had no cell above to extend."), B += C;
          continue;
        }
        const nt = R(w);
        ft.push({ cell: nt, ir: w, startRow: dt, startCol: B, colSpan: C });
        for (let at = 0; at < C && B + at < y; at++) I[B + at] = nt;
        B += C;
      }
      for (; B < y; ) {
        const w = { id: l(), blocks: [K()] };
        ft.push({ cell: w, ir: null, startRow: dt, startCol: B, colSpan: 1 }), I[B] = w, B += 1;
      }
      return ft;
    }), E = c.styleId ? i(c.styleId) : {}, _ = !!E.borders || !!c.borders || !!c.bordersSpecified || c.rows.some((U) => U.cells.some((dt) => dt.borders || dt.bordersSpecified));
    for (const U of A) for (const dt of U) j(dt, c, E, _, y, c.rows.length);
    const X = A.map((U, dt) => {
      const ft = { cells: U.map((w) => w.cell) }, B = c.rows[dt]?.props;
      if (B) {
        const w = {};
        B.heightTwips !== void 0 && B.heightRule && (w.height = { value: M(Q(B.heightTwips)), rule: B.heightRule }), B.cantSplit && (w.cantSplit = !0), B.tblHeader && (w.repeatHeader = !0), Object.keys(w).length > 0 && (ft.props = w);
      }
      return ft;
    }), G = { kind: "table", id: l(), revision: 0, rows: X };
    c.styleId && (G.styleId = c.styleId), c.look && (G.condOverrides = { ...c.look }), G.colFractions = mi(c.colWidthsTwips, y), c.widthMode && c.widthMode !== "fixed" && (G.widthMode = c.widthMode), c.preferredWidthTwips ? G.preferredWidth = { type: "px", value: M(Q(c.preferredWidthTwips)) } : c.preferredWidthPct && (G.preferredWidth = { type: "pct", value: c.preferredWidthPct }), c.align && c.align !== "left" && (G.align = c.align), c.indentTwips && (G.indentPx = M(Q(c.indentTwips))), c.bidiVisual && (G.bidiVisual = !0), c.overlap && (G.overlap = c.overlap), c.caption && (G.caption = c.caption), c.description && (G.description = c.description);
    const bt = to(c.borders);
    if (bt ? G.defaultBorders = bt : c.bordersSpecified && (G.defaultBorders = {}), c.shd && (G.defaultShading = c.shd), c.cellMarginTwips) {
      const U = c.cellMarginTwips;
      G.defaultCellMargin = te({
        top: U.top ?? Vt.top,
        right: U.right ?? Vt.right,
        bottom: U.bottom ?? Vt.bottom,
        left: U.left ?? Vt.left
      });
    }
    return G;
  }
  function tt(c) {
    if (!c) return { ...$t, marginPx: { ...$t.marginPx } };
    const v = {
      pageWidthPx: c.pageWidthTwips !== void 0 ? M(Q(c.pageWidthTwips)) : $t.pageWidthPx,
      pageHeightPx: c.pageHeightTwips !== void 0 ? M(Q(c.pageHeightTwips)) : $t.pageHeightPx,
      marginPx: c.marginTwips ? te(c.marginTwips) : { ...$t.marginPx }
    };
    return c.columns && (v.columns = Ue(c.columns)), c.pageNumberStart !== void 0 && (v.pageNumberStart = c.pageNumberStart), c.headerDistTwips !== void 0 && (v.headerDistancePx = M(Q(c.headerDistTwips))), c.footerDistTwips !== void 0 && (v.footerDistancePx = M(Q(c.footerDistTwips))), c.pageBorders && (v.pageBorders = Ve(c.pageBorders)), c.lineNumbering && (v.lineNumbering = $e(c.lineNumbering)), c.breakType && (v.breakType = c.breakType), v;
  }
  return {
    mapBlocks: Y,
    mapSection: tt,
    emptyParagraph: K,
    // Realize EVERY defined numbering definition (not just referenced ones) so a
    // list style authored in the editor survives save→reopen before it's applied.
    lists: () => {
      for (const c of o.keys()) P(c);
      return Object.fromEntries(x);
    },
    bookmarks: () => {
      const c = {};
      for (const [v, O] of u)
        c[O.name] = { start: O.pos, end: f.get(v) ?? O.pos };
      return c;
    },
    footnoteRefs: () => h.map((c) => ({ docxId: c, noteId: `fn${c}` })),
    endnoteRefs: () => T.map((c) => ({ docxId: c, noteId: `en${c}` })),
    tocField: () => L
  };
}
const li = {
  decimal: "decimal",
  decimalZero: "decimal",
  lowerLetter: "lowerLetter",
  upperLetter: "upperLetter",
  lowerRoman: "lowerRoman",
  upperRoman: "upperRoman",
  bullet: "bullet"
};
function di(t) {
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
function fi(t) {
  const e = [];
  for (let n = 0; n < 9; n++)
    e.push(ui(t.levels[n], n));
  return { id: t.id, levels: e };
}
function ui(t, e) {
  if (!t)
    return { format: "decimal", text: `%${e + 1}.`, indentLeftPx: 24 + e * 24, hangingPx: 18, start: 1 };
  const n = li[t.format] ?? (t.format === "none" ? "bullet" : "decimal"), o = {
    format: n,
    text: n === "bullet" ? "" : t.lvlText,
    indentLeftPx: t.indentLeftTwips !== void 0 ? M(Q(t.indentLeftTwips)) : 24 + e * 24,
    hangingPx: t.hangingTwips !== void 0 ? M(Q(t.hangingTwips)) : 18,
    start: t.start
  };
  if (n === "bullet" && (o.bulletChar = t.format === "none" ? "" : di(t.lvlText)), t.markerRunProps) {
    const i = Ee(t.markerRunProps);
    Object.keys(i).length > 0 && (o.markerStyle = i);
  }
  return o;
}
const hi = {
  left: "left",
  start: "left",
  num: "left",
  center: "center",
  right: "right",
  end: "right",
  decimal: "decimal"
}, pi = {
  dot: "dot",
  middleDot: "dot",
  hyphen: "dash",
  underscore: "underscore"
};
function gi(t) {
  const e = t.map((n) => {
    if (n.val === "clear") return { posPx: M(Q(n.posTwips)), cleared: !0 };
    const o = { posPx: M(Q(n.posTwips)) }, i = n.val ? hi[n.val] : void 0;
    i && i !== "left" && (o.align = i);
    const r = n.leader ? pi[n.leader] : void 0;
    return r && (o.leader = r), o;
  });
  return e.sort((n, o) => n.posPx - o.posPx), e;
}
function mi(t, e) {
  const n = t && t.length === e && t.reduce((o, i) => o + i, 0) > 0 ? (() => {
    const o = t.reduce((i, r) => i + r, 0);
    return t.map((i) => Math.round(i / o * 1e4) / 1e4);
  })() : Array.from({ length: e }, () => Math.round(1 / e * 1e4) / 1e4);
  return n[n.length - 1] = Math.round((1 - n.slice(0, -1).reduce((o, i) => o + i, 0)) * 1e4) / 1e4, n;
}
function pe(t) {
  const e = { ...pn };
  return gn(e, t), e;
}
const wi = {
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
function vi(t) {
  return wi[t];
}
function gn(t, e) {
  const n = e.fontAscii ?? e.fontHAnsi;
  if (e.fontAscii ? t.fontFamily = `${e.fontAscii}, serif` : e.fontHAnsi && (t.fontFamily = `${e.fontHAnsi}, serif`), e.fontCs && e.fontCs !== n && (t.fontFamilyComplexScript = `${e.fontCs}, serif`), e.fontEastAsia && e.fontEastAsia !== n && (t.fontFamilyEastAsia = `${e.fontEastAsia}, serif`), e.letterSpacingTwips !== void 0 && (t.letterSpacingPx = M(Q(e.letterSpacingTwips))), e.sizeHalfPoints !== void 0 && (t.fontSizePx = M(ie(e.sizeHalfPoints))), e.bold !== void 0 && (t.bold = e.bold), e.italic !== void 0 && (t.italic = e.italic), e.underline !== void 0 && (t.underline = e.underline), e.underline) {
    const o = e.underlineStyle ? vi(e.underlineStyle) : void 0;
    o && (t.underlineStyle = o), e.underlineColor && e.underlineColor !== "auto" && (t.underlineColor = `#${e.underlineColor.toLowerCase()}`);
  }
  if (e.strikethrough !== void 0 && (t.strikethrough = e.strikethrough), e.color && e.color !== "auto" && (t.color = `#${e.color.toLowerCase()}`), e.highlight === null) t.highlightCleared = !0;
  else if (e.highlight) {
    const o = Ze[e.highlight];
    o && (t.highlightColor = o);
  }
  if (e.vertAlign === "superscript" ? t.verticalAlign = "super" : e.vertAlign === "subscript" && (t.verticalAlign = "sub"), e.vanish && (t.hidden = !0), e.caps !== void 0 && (t.caps = e.caps), e.smallCaps !== void 0 && (t.smallCaps = e.smallCaps), e.rtl !== void 0 && (t.rtl = e.rtl), e.doubleStrikethrough !== void 0 && (t.doubleStrikethrough = e.doubleStrikethrough), e.positionHalfPoints !== void 0 && (t.positionPx = M(ie(e.positionHalfPoints))), e.kerningHalfPoints !== void 0 && (t.kerningMinPx = M(ie(e.kerningHalfPoints))), e.widthScalePct !== void 0 && (t.widthScalePct = e.widthScalePct), e.emphasisMark) {
    const o = bi(e.emphasisMark);
    o && (t.emphasisMark = o);
  }
  if (e.outline !== void 0 && (t.outline = e.outline), e.shadow !== void 0 && (t.shadow = e.shadow), e.emboss !== void 0 && (t.emboss = e.emboss), e.imprint !== void 0 && (t.imprint = e.imprint), e.snapToGrid !== void 0 && (t.snapToGrid = e.snapToGrid), e.lang && (t.lang = e.lang), e.runBorder) {
    const o = no(e.runBorder);
    o && (t.runBorder = o);
  }
  e.fitTextTwips !== void 0 && e.fitTextTwips > 0 && (t.fitTextPx = M(Q(e.fitTextTwips))), e.symbol && (t.symbol = { font: e.symbol.font, char: e.symbol.char }, t.fontFamily = `${e.symbol.font}, sans-serif`);
}
const ki = {
  dot: "dot",
  comma: "comma",
  circle: "circle",
  underDot: "underDot"
};
function bi(t) {
  return ki[t];
}
function yi(t) {
  const e = {};
  for (const [n, o] of Object.entries(t)) {
    const i = { type: o.type };
    o.alias !== void 0 && (i.alias = o.alias), o.tag !== void 0 && (i.tag = o.tag), o.placeholder && (i.placeholder = !0), o.listItems !== void 0 && (i.listItems = o.listItems), o.dateFormat !== void 0 && (i.dateFormat = o.dateFormat), o.checked !== void 0 && (i.checked = o.checked), o.checkedSymbol !== void 0 && (i.checkedSymbol = o.checkedSymbol), o.uncheckedSymbol !== void 0 && (i.uncheckedSymbol = o.uncheckedSymbol), o.lockContent && (i.lockContent = !0), o.lockControl && (i.lockControl = !0), e[n] = i;
  }
  return e;
}
function Ee(t) {
  const e = {};
  return gn(e, t), e;
}
function mn(t) {
  const e = {};
  return wn(e, t), e;
}
function wn(t, e) {
  e.align && (t.align = e.align), e.direction && (t.direction = e.direction), e.lineHeight !== void 0 && (t.lineHeight = M(e.lineHeight)), (e.lineRule === "exact" || e.lineRule === "atLeast") && (t.lineRule = e.lineRule, e.lineExactTwips !== void 0 && (t.lineHeightPx = M(Q(e.lineExactTwips)))), e.spaceBeforeTwips !== void 0 && (t.spaceBeforePx = M(Q(e.spaceBeforeTwips))), e.spaceAfterTwips !== void 0 && (t.spaceAfterPx = M(Q(e.spaceAfterTwips))), e.spaceBeforeAuto !== void 0 && (t.spaceBeforeAuto = e.spaceBeforeAuto, e.spaceBeforeAuto && (t.spaceBeforePx = 14)), e.spaceAfterAuto !== void 0 && (t.spaceAfterAuto = e.spaceAfterAuto, e.spaceAfterAuto && (t.spaceAfterPx = 14)), e.indentLeftTwips !== void 0 && (t.indentLeftPx = M(Q(e.indentLeftTwips))), e.indentRightTwips !== void 0 && (t.indentRightPx = M(Q(e.indentRightTwips))), e.indentFirstLineTwips !== void 0 && (t.indentFirstLinePx = M(Q(e.indentFirstLineTwips))), e.keepWithNext && (t.keepWithNext = !0), e.keepLinesTogether && (t.keepLinesTogether = !0), e.contextualSpacing !== void 0 && (t.contextualSpacing = e.contextualSpacing), e.tabStops && (t.tabStops = gi(e.tabStops));
  const n = eo(e.borders);
  n ? t.borders = n : e.bordersSpecified && (t.bordersCleared = !0), e.shd === null ? t.shadingCleared = !0 : e.shd !== void 0 && (t.shading = e.shd), Si(e, t);
}
function Si(t, e) {
  t.widowControl !== void 0 && (e.widowControl = t.widowControl), t.suppressLineNumbers !== void 0 && (e.suppressLineNumbers = t.suppressLineNumbers), t.textAlignment !== void 0 && (e.textAlignment = t.textAlignment), t.mirrorIndents !== void 0 && (e.mirrorIndents = t.mirrorIndents), t.adjustRightInd !== void 0 && (e.adjustRightInd = t.adjustRightInd), t.snapToGrid !== void 0 && (e.snapToGrid = t.snapToGrid), t.suppressAutoHyphens !== void 0 && (e.suppressAutoHyphens = t.suppressAutoHyphens), t.kinsoku !== void 0 && (e.kinsoku = t.kinsoku), t.overflowPunct !== void 0 && (e.overflowPunct = t.overflowPunct), t.wordWrap !== void 0 && (e.wordWrap = t.wordWrap), t.topLinePunct !== void 0 && (e.topLinePunct = t.topLinePunct), t.autoSpaceDE !== void 0 && (e.autoSpaceDE = t.autoSpaceDE), t.autoSpaceDN !== void 0 && (e.autoSpaceDN = t.autoSpaceDN);
}
function Pi(t) {
  if (t.styles.size === 0) return;
  const e = /* @__PURE__ */ new Set();
  for (const o of t.styles.values())
    (o.type === "paragraph" || o.type === "character") && e.add(o.id);
  if (e.size === 0) return;
  const n = [];
  for (const o of e) {
    const i = t.styles.get(o), r = i.type === "character", s = {
      id: o,
      name: i.name ?? o,
      type: r ? "character" : "paragraph",
      char: Ee(i.rPr),
      para: r ? {} : mn(i.pPr)
    };
    i.basedOnId && e.has(i.basedOnId) && t.styles.get(i.basedOnId)?.type === i.type && (s.basedOn = i.basedOnId), n.push(s);
  }
  return n.sort(
    (o, i) => o.id === t.defaultParaStyleId ? -1 : i.id === t.defaultParaStyleId ? 1 : o.name.localeCompare(i.name)
  ), { styles: n, defaultStyleId: t.defaultParaStyleId ?? n[0].id };
}
function Ti(t) {
  const e = /* @__PURE__ */ new Set();
  for (const i of t.styles.values()) i.type === "table" && e.add(i.id);
  if (e.size === 0) return;
  const n = (i, r, s, a) => {
    const l = {}, u = Ee(i);
    Object.keys(u).length > 0 && (l.char = u);
    const f = mn(r);
    Object.keys(f).length > 0 && (l.para = f);
    const d = Qn(s);
    return d && (l.borders = d), a !== void 0 && (l.shading = a), l;
  }, o = {};
  for (const i of e) {
    const r = t.styles.get(i), s = {
      wholeTable: n(r.rPr, r.pPr, r.tblBorders, r.tblShd)
    };
    for (const [l, u] of Object.entries(r.tblStylePr ?? {}))
      s[l] = n(u.rPr, u.pPr, u.borders, u.shd);
    const a = { id: i, name: r.name ?? i, conds: s };
    r.basedOnId && e.has(r.basedOnId) && (a.basedOn = r.basedOnId), r.rowBandSize !== void 0 && (a.rowBandSize = r.rowBandSize), r.colBandSize !== void 0 && (a.colBandSize = r.colBandSize), o[i] = a;
  }
  return o;
}
function Xe(t) {
  const e = { ...si };
  return wn(e, t), t.pageBreakBefore && (e.pageBreakBefore = !0), t.outlineLevel !== void 0 && (e.outlineLevel = t.outlineLevel), t.styleId && (e.namedStyle = t.styleId), e;
}
const xi = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  bmp: "image/bmp",
  webp: "image/webp",
  svg: "image/svg+xml"
};
function Ai(t, e, n, o) {
  const i = /* @__PURE__ */ new Map(), r = [];
  return {
    resolve(s) {
      const a = e.get(s);
      if (!a) {
        n.add("media-missing", "An image reference had no matching relationship — skipped.");
        return;
      }
      if (i.has(a.target)) return i.get(a.target);
      if (a.external) {
        const d = /^https?:\/\//i.test(a.target);
        d ? n.add("media-external", "Linked (external) images load from their original URL.") : n.add(
          "media-external-unreachable",
          "Linked images pointing at local files can't be loaded in the browser — skipped."
        );
        const h = d ? a.target : void 0;
        return i.set(a.target, h), h;
      }
      let l;
      const u = a.target.slice(a.target.lastIndexOf(".") + 1).toLowerCase(), f = xi[u];
      if (!f)
        n.add(
          "media-unsupported",
          `Some images use formats browsers can't display (.${u}, typically metafiles) — skipped.`
        );
      else {
        const d = t.part(a.target);
        if (!d)
          n.add("media-missing", "An image reference had no matching relationship — skipped.");
        else {
          const h = new Uint8Array(d);
          l = URL.createObjectURL(new Blob([h], { type: f })), r.push(l);
        }
      }
      return i.set(a.target, l), l;
    },
    externalUrl(s) {
      const a = e.get(s);
      return a?.external && /^https?:\/\//i.test(a.target) ? a.target : void 0;
    },
    urls: () => [...r]
  };
}
const Ei = /* @__PURE__ */ new Map();
function Ii(t) {
  const e = /* @__PURE__ */ new Map(), n = It(Mt(t, "numbering.xml"), "w:numbering");
  if (!n) return e;
  const o = /* @__PURE__ */ new Map();
  for (const i of ut(n, "w:abstractNum")) {
    const r = g(i, "w:abstractNumId");
    r !== void 0 && o.set(r, Ci(i));
  }
  for (const i of ut(n, "w:num")) {
    const r = g(i, "w:numId");
    if (r === void 0) continue;
    const s = St(i, "w:abstractNumId"), a = s !== void 0 ? o.get(s) : void 0;
    if (!a) continue;
    const l = a.map((u) => ({ ...u }));
    for (const u of ut(i, "w:lvlOverride")) {
      const f = k(u, "w:ilvl") ?? 0, d = k(p(u, "w:startOverride"), "w:val"), h = p(u, "w:lvl");
      h && l[f] && (l[f] = vn(h, f)), d !== void 0 && l[f] && (l[f].start = d);
    }
    e.set(r, { id: r, levels: l });
  }
  return e;
}
function Ci(t) {
  const e = [];
  for (const n of ut(t, "w:lvl")) {
    const o = k(n, "w:ilvl") ?? e.length;
    e[o] = vn(n, o);
  }
  return e;
}
function vn(t, e) {
  const n = p(t, "w:lvlText"), o = {
    format: St(t, "w:numFmt") ?? "decimal",
    lvlText: n ? g(n, "w:val") ?? "" : `%${e + 1}.`,
    start: k(p(t, "w:start"), "w:val") ?? 1
  }, i = p(t, "w:pPr"), r = i && p(i, "w:ind");
  if (r) {
    const a = k(r, "w:left") ?? k(r, "w:start");
    a !== void 0 && (o.indentLeftTwips = a);
    const l = k(r, "w:hanging");
    l !== void 0 && (o.hangingTwips = l);
  }
  const s = p(t, "w:rPr");
  return s && (o.markerRunProps = Ht(s)), o;
}
function Mi(t, e) {
  const n = e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "", o = /* @__PURE__ */ new Map(), i = It(Mt(t, `${e} rels`), "Relationships");
  if (!i) return o;
  for (const r of ct(i)) {
    if (r.tagName !== "Relationship") continue;
    const s = g(r, "Id"), a = g(r, "Type"), l = g(r, "Target");
    if (!s || !a || !l) continue;
    const u = g(r, "TargetMode") === "External";
    o.set(s, { id: s, type: a, target: u ? l : Fi(n, l), external: u });
  }
  return o;
}
function Fi(t, e) {
  if (e.startsWith("/")) return e.slice(1);
  const n = t === "" ? [] : t.split("/");
  for (const o of e.split("/"))
    o === ".." ? n.pop() : o !== "." && o !== "" && n.push(o);
  return n.join("/");
}
function kn(t, e) {
  for (const n of t.values())
    if (n.type.endsWith(`/${e}`)) return n;
}
function Ni(t) {
  const e = t.lastIndexOf("/"), n = e >= 0 ? t.slice(0, e + 1) : "", o = e >= 0 ? t.slice(e + 1) : t;
  return `${n}_rels/${o}.rels`;
}
const Ri = { docDefaultsRun: {}, docDefaultsPara: {}, styles: /* @__PURE__ */ new Map() };
function Bi(t, e) {
  const n = { docDefaultsRun: {}, docDefaultsPara: {}, styles: /* @__PURE__ */ new Map() }, o = It(Mt(t, "styles.xml"), "w:styles");
  if (!o) return n;
  const i = p(o, "w:docDefaults");
  if (i) {
    const r = p(i, "w:rPrDefault"), s = r && p(r, "w:rPr");
    s && (n.docDefaultsRun = Ht(s));
    const a = p(i, "w:pPrDefault"), l = a && p(a, "w:pPr");
    l && (n.docDefaultsPara = re(l));
  }
  for (const r of ut(o, "w:style")) {
    const s = g(r, "w:styleId"), a = g(r, "w:type");
    if (!s || !a) continue;
    const l = p(r, "w:rPr"), u = p(r, "w:pPr"), f = {
      id: s,
      type: a,
      rPr: l ? Ht(l) : {},
      pPr: u ? re(u) : {}
    }, d = St(r, "w:name");
    d && (f.name = d);
    const h = St(r, "w:basedOn");
    if (h && (f.basedOnId = h), a === "table") {
      const b = p(r, "w:tblPr");
      if (b) {
        const S = le(p(b, "w:tblBorders"));
        S && (f.tblBorders = S);
        const x = Kt(p(b, "w:shd"));
        x && (f.tblShd = x);
        const P = St(b, "w:tblStyleRowBandSize");
        P && Number.isFinite(Number(P)) && (f.rowBandSize = Number(P));
        const D = St(b, "w:tblStyleColBandSize");
        D && Number.isFinite(Number(D)) && (f.colBandSize = Number(D));
      }
      const T = {};
      for (const S of ut(r, "w:tblStylePr")) {
        const x = g(S, "w:type");
        if (!x) continue;
        const P = p(S, "w:rPr"), D = p(S, "w:pPr"), W = p(S, "w:tcPr"), K = {
          rPr: P ? Ht(P) : {},
          pPr: D ? re(D) : {}
        }, $ = W && le(p(W, "w:tcBorders"));
        $ && (K.borders = $);
        const et = W && Kt(p(W, "w:shd"));
        et && (K.shd = et), T[x] = K;
      }
      Object.keys(T).length > 0 && (f.tblStylePr = T);
    }
    n.styles.set(s, f);
    const m = g(r, "w:default");
    a === "paragraph" && (m === "1" || m === "true") && (n.defaultParaStyleId = s);
  }
  return n;
}
function Li(t, e) {
  let n, o;
  const i = /* @__PURE__ */ new Set(), r = [];
  for (let a = t.styles.get(e); a && !i.has(a.id); a = a.basedOnId ? t.styles.get(a.basedOnId) : void 0)
    i.add(a.id), r.unshift(a);
  for (const a of r)
    n = Jn(n, a.tblBorders), a.tblShd !== void 0 && (o = a.tblShd);
  const s = {};
  return n && (s.borders = n), o !== void 0 && (s.shd = o), s;
}
const Oi = ["bold", "italic", "strikethrough", "vanish", "caps", "smallCaps"];
function Di(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), i = (f) => {
    const d = [], h = /* @__PURE__ */ new Set();
    for (let m = t.styles.get(f); m && !h.has(m.id); m = m.basedOnId ? t.styles.get(m.basedOnId) : void 0)
      h.add(m.id), d.unshift(m);
    return d;
  }, r = (f) => {
    let d = n.get(f);
    return d || (d = i(f).reduce((h, m) => ne(h, m.rPr), {}), n.set(f, d)), d;
  }, s = (f) => {
    let d = o.get(f);
    return d || (d = i(f).reduce((h, m) => se(h, m.pPr), {}), o.set(f, d)), d;
  }, a = /* @__PURE__ */ new Map(), l = (f, d) => {
    const h = `${f ?? ""}|${d ?? ""}`;
    let m = a.get(h);
    if (m) return m;
    const b = f ? r(f) : {}, T = d ? r(d) : {};
    m = ne(ne(t.docDefaultsRun, b), T);
    for (const S of Oi) {
      if (t.docDefaultsRun[S] === void 0 && b[S] === void 0 && T[S] === void 0) continue;
      const x = t.docDefaultsRun[S] ?? !1;
      m[S] = x !== (b[S] === !0) != (T[S] === !0);
    }
    return a.set(h, m), m;
  };
  return {
    run(f, d) {
      const h = f ?? t.defaultParaStyleId, m = l(h, d.styleId);
      return u(ne(m, d));
    },
    para(f) {
      const d = f.styleId ?? t.defaultParaStyleId, h = d ? s(d) : {}, m = se(se(t.docDefaultsPara, h), f);
      return f.styleId ? m.styleId = f.styleId : delete m.styleId, m;
    },
    isHeading(f) {
      if (!f) return !1;
      const d = (h) => h !== void 0 && /(^|\s)heading(\s|\d|$)/i.test(h);
      return i(f).some((h) => d(h.name) || d(h.id));
    }
  };
  function u(f) {
    const d = { ...f };
    if (!d.fontAscii && d.fontThemeAscii) {
      const h = ee(e, d.fontThemeAscii);
      h && (d.fontAscii = h);
    }
    if (!d.fontHAnsi && d.fontThemeHAnsi) {
      const h = ee(e, d.fontThemeHAnsi);
      h && (d.fontHAnsi = h);
    }
    if (!d.fontCs && d.fontThemeCs) {
      const h = ee(e, d.fontThemeCs);
      h && (d.fontCs = h);
    }
    if (!d.fontEastAsia && d.fontThemeEastAsia) {
      const h = ee(e, d.fontThemeEastAsia);
      h && (d.fontEastAsia = h);
    }
    if ((d.color === void 0 || d.color === "auto") && d.colorTheme) {
      const h = Ne(e, d.colorTheme);
      h && (d.color = so(h, d.colorThemeTint, d.colorThemeShade));
    }
    if ((d.underlineColor === void 0 || d.underlineColor === "auto") && d.underlineColorTheme) {
      const h = Ne(e, d.underlineColorTheme);
      h && (d.underlineColor = h);
    }
    return d;
  }
}
function ne(t, e) {
  const n = { ...t };
  return (e.fontAscii !== void 0 || e.fontThemeAscii !== void 0) && (delete n.fontAscii, delete n.fontThemeAscii), (e.fontHAnsi !== void 0 || e.fontThemeHAnsi !== void 0) && (delete n.fontHAnsi, delete n.fontThemeHAnsi), (e.fontCs !== void 0 || e.fontThemeCs !== void 0) && (delete n.fontCs, delete n.fontThemeCs), (e.fontEastAsia !== void 0 || e.fontThemeEastAsia !== void 0) && (delete n.fontEastAsia, delete n.fontThemeEastAsia), (e.color !== void 0 || e.colorTheme !== void 0) && (delete n.color, delete n.colorTheme, delete n.colorThemeTint, delete n.colorThemeShade), (e.underline !== void 0 || e.underlineStyle !== void 0 || e.underlineColor !== void 0 || e.underlineColorTheme !== void 0) && (delete n.underlineStyle, delete n.underlineColor, delete n.underlineColorTheme), se(n, e);
}
function se(t, e) {
  const n = { ...t };
  for (const [o, i] of Object.entries(e))
    i !== void 0 && (n[o] = i);
  return n;
}
var Tt = Uint8Array, Gt = Uint16Array, Hi = Int32Array, bn = new Tt([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]), yn = new Tt([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]), zi = new Tt([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), Sn = function(t, e) {
  for (var n = new Gt(31), o = 0; o < 31; ++o)
    n[o] = e += 1 << t[o - 1];
  for (var i = new Hi(n[30]), o = 1; o < 30; ++o)
    for (var r = n[o]; r < n[o + 1]; ++r)
      i[r] = r - n[o] << 5 | o;
  return { b: n, r: i };
}, Pn = Sn(bn, 2), Tn = Pn.b, Wi = Pn.r;
Tn[28] = 258, Wi[258] = 28;
var _i = Sn(yn, 0), ji = _i.b, Te = new Gt(32768);
for (var st = 0; st < 32768; ++st) {
  var Lt = (st & 43690) >> 1 | (st & 21845) << 1;
  Lt = (Lt & 52428) >> 2 | (Lt & 13107) << 2, Lt = (Lt & 61680) >> 4 | (Lt & 3855) << 4, Te[st] = ((Lt & 65280) >> 8 | (Lt & 255) << 8) >> 1;
}
var qt = (function(t, e, n) {
  for (var o = t.length, i = 0, r = new Gt(e); i < o; ++i)
    t[i] && ++r[t[i] - 1];
  var s = new Gt(e);
  for (i = 1; i < e; ++i)
    s[i] = s[i - 1] + r[i - 1] << 1;
  var a;
  if (n) {
    a = new Gt(1 << e);
    var l = 15 - e;
    for (i = 0; i < o; ++i)
      if (t[i])
        for (var u = i << 4 | t[i], f = e - t[i], d = s[t[i] - 1]++ << f, h = d | (1 << f) - 1; d <= h; ++d)
          a[Te[d] >> l] = u;
  } else
    for (a = new Gt(o), i = 0; i < o; ++i)
      t[i] && (a[i] = Te[s[t[i] - 1]++] >> 15 - t[i]);
  return a;
}), Zt = new Tt(288);
for (var st = 0; st < 144; ++st)
  Zt[st] = 8;
for (var st = 144; st < 256; ++st)
  Zt[st] = 9;
for (var st = 256; st < 280; ++st)
  Zt[st] = 7;
for (var st = 280; st < 288; ++st)
  Zt[st] = 8;
var xn = new Tt(32);
for (var st = 0; st < 32; ++st)
  xn[st] = 5;
var Gi = /* @__PURE__ */ qt(Zt, 9, 1), Ui = /* @__PURE__ */ qt(xn, 5, 1), ge = function(t) {
  for (var e = t[0], n = 1; n < t.length; ++n)
    t[n] > e && (e = t[n]);
  return e;
}, At = function(t, e, n) {
  var o = e / 8 | 0;
  return (t[o] | t[o + 1] << 8) >> (e & 7) & n;
}, me = function(t, e) {
  var n = e / 8 | 0;
  return (t[n] | t[n + 1] << 8 | t[n + 2] << 16) >> (e & 7);
}, Vi = function(t) {
  return (t + 7) / 8 | 0;
}, Ie = function(t, e, n) {
  return (e == null || e < 0) && (e = 0), (n == null || n > t.length) && (n = t.length), new Tt(t.subarray(e, n));
}, $i = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
], Pt = function(t, e, n) {
  var o = new Error(e || $i[t]);
  if (o.code = t, Error.captureStackTrace && Error.captureStackTrace(o, Pt), !n)
    throw o;
  return o;
}, Xi = function(t, e, n, o) {
  var i = t.length, r = o ? o.length : 0;
  if (!i || e.f && !e.l)
    return n || new Tt(0);
  var s = !n, a = s || e.i != 2, l = e.i;
  s && (n = new Tt(i * 3));
  var u = function(E) {
    var _ = n.length;
    if (E > _) {
      var X = new Tt(Math.max(_ * 2, E));
      X.set(n), n = X;
    }
  }, f = e.f || 0, d = e.p || 0, h = e.b || 0, m = e.l, b = e.d, T = e.m, S = e.n, x = i * 8;
  do {
    if (!m) {
      f = At(t, d, 1);
      var P = At(t, d + 1, 3);
      if (d += 3, P)
        if (P == 1)
          m = Gi, b = Ui, T = 9, S = 5;
        else if (P == 2) {
          var $ = At(t, d, 31) + 257, et = At(t, d + 10, 15) + 4, it = $ + At(t, d + 5, 31) + 1;
          d += 14;
          for (var ht = new Tt(it), pt = new Tt(19), L = 0; L < et; ++L)
            pt[zi[L]] = At(t, d + L * 3, 7);
          d += et * 3;
          for (var Y = ge(pt), gt = (1 << Y) - 1, lt = qt(pt, Y, 1), L = 0; L < it; ) {
            var N = lt[At(t, d, gt)];
            d += N & 15;
            var D = N >> 4;
            if (D < 16)
              ht[L++] = D;
            else {
              var H = 0, V = 0;
              for (D == 16 ? (V = 3 + At(t, d, 3), d += 2, H = ht[L - 1]) : D == 17 ? (V = 3 + At(t, d, 7), d += 3) : D == 18 && (V = 11 + At(t, d, 127), d += 7); V--; )
                ht[L++] = H;
            }
          }
          var F = ht.subarray(0, $), z = ht.subarray($);
          T = ge(F), S = ge(z), m = qt(F, T, 1), b = qt(z, S, 1);
        } else
          Pt(1);
      else {
        var D = Vi(d) + 4, W = t[D - 4] | t[D - 3] << 8, K = D + W;
        if (K > i) {
          l && Pt(0);
          break;
        }
        a && u(h + W), n.set(t.subarray(D, K), h), e.b = h += W, e.p = d = K * 8, e.f = f;
        continue;
      }
      if (d > x) {
        l && Pt(0);
        break;
      }
    }
    a && u(h + 131072);
    for (var J = (1 << T) - 1, j = (1 << S) - 1, Z = d; ; Z = d) {
      var H = m[me(t, d) & J], tt = H >> 4;
      if (d += H & 15, d > x) {
        l && Pt(0);
        break;
      }
      if (H || Pt(2), tt < 256)
        n[h++] = tt;
      else if (tt == 256) {
        Z = d, m = null;
        break;
      } else {
        var c = tt - 254;
        if (tt > 264) {
          var L = tt - 257, v = bn[L];
          c = At(t, d, (1 << v) - 1) + Tn[L], d += v;
        }
        var O = b[me(t, d) & j], R = O >> 4;
        O || Pt(3), d += O & 15;
        var z = ji[R];
        if (R > 3) {
          var v = yn[R];
          z += me(t, d) & (1 << v) - 1, d += v;
        }
        if (d > x) {
          l && Pt(0);
          break;
        }
        a && u(h + 131072);
        var y = h + c;
        if (h < z) {
          var I = r - z, A = Math.min(z, y);
          for (I + h < 0 && Pt(3); h < A; ++h)
            n[h] = o[I + h];
        }
        for (; h < y; ++h)
          n[h] = n[h - z];
      }
    }
    e.l = m, e.p = Z, e.b = h, e.f = f, m && (f = 1, e.m = T, e.d = b, e.n = S);
  } while (!f);
  return h != n.length && s ? Ie(n, 0, h) : n.subarray(0, h);
}, Yi = /* @__PURE__ */ new Tt(0), Ct = function(t, e) {
  return t[e] | t[e + 1] << 8;
}, xt = function(t, e) {
  return (t[e] | t[e + 1] << 8 | t[e + 2] << 16 | t[e + 3] << 24) >>> 0;
}, we = function(t, e) {
  return xt(t, e) + xt(t, e + 4) * 4294967296;
};
function qi(t, e) {
  return Xi(t, { i: 2 }, e && e.out, e && e.dictionary);
}
var xe = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), Ki = 0;
try {
  xe.decode(Yi, { stream: !0 }), Ki = 1;
} catch {
}
var Ji = function(t) {
  for (var e = "", n = 0; ; ) {
    var o = t[n++], i = (o > 127) + (o > 223) + (o > 239);
    if (n + i > t.length)
      return { s: e, r: Ie(t, n - 1) };
    i ? i == 3 ? (o = ((o & 15) << 18 | (t[n++] & 63) << 12 | (t[n++] & 63) << 6 | t[n++] & 63) - 65536, e += String.fromCharCode(55296 | o >> 10, 56320 | o & 1023)) : i & 1 ? e += String.fromCharCode((o & 31) << 6 | t[n++] & 63) : e += String.fromCharCode((o & 15) << 12 | (t[n++] & 63) << 6 | t[n++] & 63) : e += String.fromCharCode(o);
  }
};
function An(t, e) {
  if (e) {
    for (var n = "", o = 0; o < t.length; o += 16384)
      n += String.fromCharCode.apply(null, t.subarray(o, o + 16384));
    return n;
  } else {
    if (xe)
      return xe.decode(t);
    var i = Ji(t), r = i.s, n = i.r;
    return n.length && Pt(8), r;
  }
}
var Zi = function(t, e) {
  return e + 30 + Ct(t, e + 26) + Ct(t, e + 28);
}, Qi = function(t, e, n) {
  var o = Ct(t, e + 28), i = Ct(t, e + 30), r = An(t.subarray(e + 46, e + 46 + o), !(Ct(t, e + 8) & 2048)), s = e + 46 + o, a = tr(t, s, i, n, xt(t, e + 20), xt(t, e + 24), xt(t, e + 42)), l = a[0], u = a[1], f = a[2];
  return [Ct(t, e + 10), l, u, r, s + i + Ct(t, e + 32), f];
}, tr = function(t, e, n, o, i, r, s) {
  var a = i == 4294967295, l = r == 4294967295, u = s == 4294967295, f = e + n, d = a + l + u;
  if (o && d) {
    for (; e + 4 < f; e += 4 + Ct(t, e + 2))
      if (Ct(t, e) == 1)
        return [
          a ? we(t, e + 4 + 8 * l) : i,
          l ? we(t, e + 4) : r,
          u ? we(t, e + 4 + 8 * (l + a)) : s,
          1
        ];
    o < 2 && Pt(13);
  }
  return [i, r, s, 0];
};
function ve(t, e) {
  for (var n = {}, o = t.length - 22; xt(t, o) != 101010256; --o)
    (!o || t.length - o > 65558) && Pt(13);
  var i = Ct(t, o + 8);
  if (!i)
    return {};
  var r = xt(t, o + 16), s = xt(t, o - 20) == 117853008;
  if (s) {
    var a = xt(t, o - 12);
    s = xt(t, a) == 101075792, s && (i = xt(t, a + 32), r = xt(t, a + 48));
  }
  for (var l = e && e.filter, u = 0; u < i; ++u) {
    var f = Qi(t, r, s), d = f[0], h = f[1], m = f[2], b = f[3], T = f[4], S = f[5], x = Zi(t, S);
    r = T, (!l || l({
      name: b,
      size: h,
      originalSize: m,
      compression: d
    })) && (d ? d == 8 ? n[b] = qi(t.subarray(x, x + h), { out: new Tt(m) }) : Pt(14, "unknown compression type " + d) : n[b] = Ie(t, x, x + h));
  }
  return n;
}
const er = [80, 75], nr = [208, 207, 17, 224], Ye = (t, e) => e.every((n, o) => t[o] === n);
function or(t) {
  if (Ye(t, nr))
    throw new Dt("ENCRYPTED", "Password-protected documents are not supported.");
  if (!Ye(t, er))
    throw new Dt("NOT_ZIP", "Not a .docx file (zip container signature missing).");
  const e = (a) => /^word\/media\//.test(a);
  let n, o;
  try {
    o = [], n = ve(t, {
      filter: (a) => e(a.name) ? (o.push(a.name), !1) : !0
    });
  } catch (a) {
    throw new Dt("NOT_ZIP", `Corrupt zip container: ${a instanceof Error ? a.message : String(a)}`);
  }
  const i = /* @__PURE__ */ new Map();
  let r = !1;
  const s = (a) => {
    if (!r) {
      r = !0;
      try {
        return Object.assign(n, ve(t, { filter: (u) => e(u.name) })), n[a];
      } catch {
      }
    }
    const l = ve(t, { filter: (u) => u.name === a })[a];
    return l && (n[a] = l), l;
  };
  return {
    part: (a) => n[a] ?? (e(a) ? s(a) : void 0),
    text(a) {
      const l = i.get(a);
      if (l !== void 0) return l;
      const u = n[a];
      if (!u) return;
      const f = An(u);
      return i.set(a, f), f;
    },
    names: () => [...Object.keys(n), ...o.filter((a) => !(a in n))]
  };
}
function ir(t, e, n) {
  const o = (y, I) => e?.(y, I), i = new $n(), r = [];
  o("unzip", 0);
  const s = or(t);
  o("unzip", 1);
  const a = s.text("[Content_Types].xml"), l = (a !== void 0 ? Yn(a) : void 0) ?? "word/document.xml", u = s.text(l);
  if (u === void 0)
    throw new Dt("NO_DOCUMENT_PART", `Main document part "${l}" not found in the archive.`);
  const f = ae(s, l);
  o("styles", 0);
  const d = oe(s, f, "styles") ?? s.text("word/styles.xml"), h = d !== void 0 ? Bi(d) : Ri, m = oe(s, f, "theme") ?? s.text("word/theme/theme1.xml"), b = m !== void 0 ? ao(m) : Jt, T = Di(h, b), S = oe(s, f, "numbering") ?? s.text("word/numbering.xml"), x = S !== void 0 ? Ii(S) : Ei;
  o("styles", 1), o("parse", 0);
  const P = To(u, l, i, b);
  o("parse", 1), o("map", 0);
  const D = {
    w: P.section?.pageWidthTwips ?? 12240,
    h: P.section?.pageHeightTwips ?? 15840
  }, W = ci(
    i,
    T,
    P.sdts,
    x,
    (y) => Li(h, y),
    D,
    { lineNumbering: P.section?.lineNumbering, pageNumberStart: P.section?.pageNumberStart }
  ), K = [], $ = (y) => {
    const I = Ai(s, y, i);
    return K.push(I), I;
  }, et = W.mapBlocks(P.blocks, $(f), ce(f));
  et.length === 0 && et.push(W.emptyParagraph());
  const it = W.mapSection(P.section);
  P.pageColorHex && (it.pageColorHex = `#${P.pageColorHex}`);
  const ht = oe(s, f, "settings") ?? s.text("word/settings.xml"), pt = ht !== void 0 ? sr(ht) : { evenAndOdd: !1 }, L = pt.evenAndOdd;
  qe(it, "header", P.section?.headerRefs, P.section?.titlePg ?? !1, L, s, f, W, $, i, P.sdts, b), qe(it, "footer", P.section?.footerRefs, P.section?.titlePg ?? !1, L, s, f, W, $, i, P.sdts, b);
  const Y = Ke(f, "footnotes") ?? "word/footnotes.xml", gt = s.text(Y), lt = gt !== void 0 ? ni(gt, Y, i, P.sdts, b) : /* @__PURE__ */ new Map(), N = {};
  if (lt.size > 0) {
    const y = ae(s, Y), I = $(y), A = ce(y);
    for (const { docxId: E, noteId: _ } of W.footnoteRefs()) {
      const X = lt.get(E);
      if (!X) {
        i.add("footnote-missing", "A footnote reference had no matching note body.");
        continue;
      }
      const G = W.mapBlocks(X, I, A), bt = G.filter((U) => U.kind === "paragraph");
      bt.length < G.length && i.add("footnote-tables", "Tables inside footnotes were dropped (footnotes hold paragraphs only)."), bt.length > 0 && (N[_] = bt);
    }
  }
  const H = Ke(f, "endnotes") ?? "word/endnotes.xml", V = s.text(H), F = V !== void 0 ? oi(V, H, i, P.sdts, b) : /* @__PURE__ */ new Map(), z = {};
  let J;
  for (const { docxId: y, noteId: I } of W.endnoteRefs()) {
    const A = F.get(y);
    if (!A) {
      i.add("endnote-missing", "An endnote reference had no matching note body.");
      continue;
    }
    if (!J) {
      const X = ae(s, H);
      J = { media: $(X), link: ce(X) };
    }
    const E = W.mapBlocks(A, J.media, J.link), _ = E.filter((X) => X.kind === "paragraph");
    _.length < E.length && i.add("endnote-tables", "Tables inside endnotes were dropped (endnotes hold paragraphs only)."), _.length > 0 && (z[I] = _);
  }
  o("map", 1);
  const j = { section: it, blocks: et };
  Object.keys(N).length > 0 && (j.footnotes = N), Object.keys(z).length > 0 && (j.endnotes = z);
  const Z = yi(P.sdts);
  Object.keys(Z).length > 0 && (j.sdts = Z);
  const tt = W.lists();
  Object.keys(tt).length > 0 && (j.lists = tt);
  const c = W.bookmarks();
  Object.keys(c).length > 0 && (j.bookmarks = c);
  const v = Pi(h);
  v && (j.stylesheet = v);
  const O = Ti(h);
  O && (j.tableStyles = O);
  const R = W.tocField();
  return R && (j.tocInstruction = R.instruction, Hn(j) === 0 && (j.tocAnchorBlockId = R.blockId)), P.fields && (j.fields = P.fields), pt.defaultTabStopPx !== void 0 && (j.defaultTabStopPx = pt.defaultTabStopPx), pt.compatSettings && (j.compatSettings = pt.compatSettings), pt.docId && (j.docId = pt.docId), {
    doc: j,
    warnings: i.list,
    mediaUrls: K.flatMap((y) => y.urls()),
    media: r
  };
}
function rr(t, e, n, o, i, r, s, a) {
  if (!n) return;
  const l = e.get(n), u = l && !l.external ? t.text(l.target) : void 0;
  if (l === void 0 || u === void 0) {
    r.add("header-missing", "A referenced header/footer part was missing from the archive.");
    return;
  }
  const f = ae(t, l.target), d = xo(u, l.target, r, s, a), h = o.mapBlocks(d, i(f), ce(f));
  return h.length > 0 ? h : void 0;
}
function qe(t, e, n, o, i, r, s, a, l, u, f, d) {
  if (!n) return;
  const h = (b) => `${e}${b}`, m = (b, T) => {
    const S = rr(r, s, T, a, l, u, f, d);
    S && (t[b] = S);
  };
  m(h(""), n.default), o && m(h("First"), n.first), i && m(h("Even"), n.even);
}
function sr(t) {
  const e = It(Mt(t, "settings.xml"), "w:settings");
  if (!e) return { evenAndOdd: !1 };
  const n = { evenAndOdd: !!p(e, "w:evenAndOddHeadersAndFooters") }, o = k(p(e, "w:defaultTabStop"), "w:val");
  o !== void 0 && o > 0 && o !== 720 && (n.defaultTabStopPx = M(Q(o)));
  const i = p(e, "w:compat");
  if (i) {
    const l = ut(i, "w:compatSetting").map((u) => ({ name: g(u, "w:name") ?? "", uri: g(u, "w:uri") ?? "", val: g(u, "w:val") ?? "" })).filter((u) => u.name !== "");
    l.length > 0 && (n.compatSettings = l);
  }
  const r = p(e, "w15:docId"), s = p(e, "w14:docId"), a = (r && g(r, "w15:val")) ?? (s && g(s, "w14:val"));
  return a && (n.docId = a), n;
}
function ae(t, e) {
  const n = t.text(Ni(e));
  return n !== void 0 ? Mi(n, e) : /* @__PURE__ */ new Map();
}
function ce(t) {
  return (e) => {
    const n = t.get(e);
    return n?.external ? n.target : void 0;
  };
}
function oe(t, e, n) {
  const o = kn(e, n);
  return o && !o.external ? t.text(o.target) : void 0;
}
function Ke(t, e) {
  const n = kn(t, e);
  return n && !n.external ? n.target : void 0;
}
const Xt = self;
Xt.onmessage = (t) => {
  const { id: e, buf: n } = t.data;
  try {
    const o = ir(new Uint8Array(n), (i, r) => {
      Xt.postMessage({ id: e, type: "progress", phase: i, pct: r });
    });
    Xt.postMessage({ id: e, type: "done", result: o });
  } catch (o) {
    o instanceof Dt ? Xt.postMessage({ id: e, type: "error", code: o.code, message: o.message }) : Xt.postMessage({
      id: e,
      type: "error",
      code: "MALFORMED_XML",
      message: o instanceof Error ? o.message : String(o)
    });
  }
};
