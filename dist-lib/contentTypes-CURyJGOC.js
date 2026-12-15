function E(e) {
  return e.replace(/&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, function(n, t) {
    if (t === "amp") return "&";
    if (t === "lt") return "<";
    if (t === "gt") return ">";
    if (t === "quot") return '"';
    if (t === "apos") return "'";
    if (t[0] === "#") {
      var r = t[1] === "x" || t[1] === "X", i = parseInt(t.slice(r ? 2 : 1), r ? 16 : 10);
      if (!Number.isNaN(i) && i >= 0 && i <= 1114111) try {
        return String.fromCodePoint(i);
      } catch {
        return n;
      }
    }
    return n;
  });
}
function L(e, n) {
  var t = (n = n || {}).pos || 0, r = !!n.keepComments, i = !!n.keepWhitespace, s = !!n.decodeEntities, g = 60, u = 62, y = 45, k = 47, _ = 33, T = 63, F = 39, V = 34, W = 61, b = 91, X = 93, D = 63;
  function j(a) {
    for (var o = []; e[t]; ) if (e.charCodeAt(t) == g) {
      if (e.charCodeAt(t + 1) === k) {
        var A = t + 2;
        if (t = e.indexOf(">", t), e.substring(A, t).indexOf(a) == -1) {
          var d = e.substring(0, t).split(`
`);
          throw new Error(`Unexpected close tag
Line: ` + (d.length - 1) + `
Column: ` + (d[d.length - 1].length + 1) + `
Char: ` + e[t]);
        }
        return t + 1 && (t += 1), o;
      }
      if (e.charCodeAt(t + 1) === _) {
        if (e.charCodeAt(t + 2) == y) {
          const C = t;
          for (; t !== -1 && (e.charCodeAt(t) !== u || e.charCodeAt(t - 1) != y || e.charCodeAt(t - 2) != y || t == -1); ) t = e.indexOf(">", t + 1);
          t === -1 && (t = e.length), r && o.push(e.substring(C, t + 1));
        } else {
          if (e.charCodeAt(t + 2) === b && e.charCodeAt(t + 8) === b && e.substr(t + 3, 5).toLowerCase() === "cdata") {
            var f = e.indexOf("]]>", t);
            f == -1 ? (o.push(e.substr(t + 9)), t = e.length) : (o.push(e.substring(t + 9, f)), t = f + 3);
            continue;
          }
          {
            const C = t + 1;
            t += 2;
            for (var h = !1; (e.charCodeAt(t) !== u || h === !0) && e[t]; ) e.charCodeAt(t) === b ? h = !0 : h === !0 && e.charCodeAt(t) === X && (h = !1), t++;
            o.push(e.substring(C, t));
          }
        }
        t++;
        continue;
      }
      var x = N();
      o.push(x);
    } else {
      var l = q();
      if (i) l.length > 0 && o.push(l);
      else {
        var p = l.trim();
        p.length > 0 && o.push(p);
      }
      t++;
    }
    return o;
  }
  function q() {
    var a = t;
    (t = e.indexOf("<", t) - 1) === -2 && (t = e.length);
    var o = e.slice(a, t + 1);
    return s ? E(o) : o;
  }
  var M = `\r
	>/= `;
  function I() {
    for (var a = t; M.indexOf(e[t]) === -1 && e[t]; ) t++;
    return e.slice(a, t);
  }
  var c, R = n.selfClosingTags || n.noChildNodes || ["img", "br", "input", "meta", "link", "hr"];
  function N() {
    t++;
    const a = I(), o = a[0] === "?", A = t, d = {};
    let f = [];
    for (; e[t] && e.charCodeAt(t) !== u && (!o || e.charCodeAt(t) !== T || e.charCodeAt(t + 1) !== u); ) {
      var h = e.charCodeAt(t);
      if (h > 64 && h < 91 || h > 96 && h < 123) {
        for (var x = I(), l = null; e.charCodeAt(t) === 32 || e.charCodeAt(t) === 9 || e.charCodeAt(t) === 10 || e.charCodeAt(t) === 13; ) t++;
        if (e.charCodeAt(t) === W) {
          for (t++; e.charCodeAt(t) === 32 || e.charCodeAt(t) === 9 || e.charCodeAt(t) === 10 || e.charCodeAt(t) === 13; ) t++;
          var p = e.charCodeAt(t);
          if (p === F || p === V) {
            if (l = $(), t === -1) return { tagName: a, attributes: d, children: f };
          } else if (p && p !== u) {
            for (var C = t; e[t] && M.indexOf(e[t]) === -1; ) t++;
            l = e.slice(C, t), s && (l = E(l));
          }
        }
        d[x] = l;
      } else t++;
    }
    if (o) {
      var S = e.slice(A, t).trim();
      return S.length > 0 && Object.keys(d).length === 0 && (f = [S]), e.charCodeAt(t) === T && e.charCodeAt(t + 1) === u ? t += 2 : e.charCodeAt(t) === u && (t += 1), { tagName: a, attributes: d, children: f };
    }
    if (e.charCodeAt(t - 1) !== k && e.charCodeAt(t - 1) !== D) if (a == "script") {
      var O = t + 1;
      t = e.indexOf("<\/script>", t), f = [e.slice(O, t)], t += 9;
    } else a == "style" ? (O = t + 1, t = e.indexOf("</style>", t), f = [e.slice(O, t)], t += 8) : R.indexOf(a) === -1 ? (t++, f = j(a)) : t++;
    else t++;
    return { tagName: a, attributes: d, children: f };
  }
  function $() {
    var a = e[t], o = t + 1;
    t = e.indexOf(a, o);
    var A = e.slice(o, t);
    return s ? E(A) : A;
  }
  function U() {
    if (!n || !n.attrName || !n.attrValue) return -1;
    var a = new RegExp("\\s" + n.attrName + `\\s*=['"]` + n.attrValue + `['"]`).exec(e);
    return a ? a.index : -1;
  }
  if (n.attrValue !== void 0) for (n.attrName = n.attrName || "id", c = []; (t = U()) !== -1; ) (t = e.lastIndexOf("<", t)) !== -1 && c.push(N()), e = e.substr(t), t = 0;
  else c = n.parseNode ? N() : j("");
  return n.filter && Array.isArray(c) && (c = P(c, n.filter)), n.simplify ? w(Array.isArray(c) ? c : [c]) : (n.setPos && typeof c == "object" && !Array.isArray(c) && (c.pos = t), c);
}
function w(e) {
  if (typeof e == "string") return w(L(e));
  if (!Array.isArray(e)) throw new TypeError("simplify() expects parsed node array or XML string");
  var n = {};
  if (!e.length) return "";
  if (e.length === 1 && typeof e[0] == "string") return e[0];
  for (var t in e.forEach(function(r) {
    if (typeof r == "object") {
      n[r.tagName] || (n[r.tagName] = []);
      var i = w(r.children);
      n[r.tagName].push(i), Object.keys(r.attributes).length && typeof i == "object" && !Array.isArray(i) && (i._attributes = r.attributes);
    }
  }), n) n[t].length == 1 && (n[t] = n[t][0]);
  return n;
}
function P(e, n, t = 0, r = "") {
  var i = [];
  return e.forEach(function(s, g) {
    if (typeof s == "object" && n(s, g, t, r) && i.push(s), typeof s == "object" && s.children) {
      var u = P(s.children, n, t + 1, (r ? r + "." : "") + g + "." + s.tagName);
      i = i.concat(u);
    }
  }), i;
}
function m(e) {
  return typeof e == "object" && e !== null && "tagName" in e;
}
class Y extends Error {
  code;
  constructor(n, t) {
    super(t), this.name = "ImportError", this.code = n;
  }
}
class Q {
  list = [];
  seen = /* @__PURE__ */ new Set();
  add(n, t) {
    this.seen.has(n) || (this.seen.add(n), this.list.push({ code: n, message: t }));
  }
}
function z(e, n) {
  try {
    return L(e, { keepWhitespace: !0, decodeEntities: !0 }).filter(m);
  } catch (t) {
    throw new Y(
      "MALFORMED_XML",
      `Failed to parse ${n}: ${t instanceof Error ? t.message : String(t)}`
    );
  }
}
function B(e, n) {
  return e.find((t) => t.tagName === n);
}
function G(e) {
  return e.children.filter(m);
}
function H(e, n) {
  return e.children.find((t) => m(t) && t.tagName === n);
}
function Z(e, n) {
  return e.children.filter((t) => m(t) && t.tagName === n);
}
function tt(e) {
  const n = /* @__PURE__ */ new Map();
  for (const t of e.children)
    m(t) && !n.has(t.tagName) && n.set(t.tagName, t);
  return n;
}
function v(e, n) {
  const t = e.attributes[n];
  return t === void 0 ? void 0 : t ?? "";
}
function J(e, n) {
  for (const t of e.children) {
    if (!m(t)) continue;
    if (t.tagName === n) return t;
    const r = J(t, n);
    if (r) return r;
  }
}
function et(e) {
  let n = "";
  for (const t of e.children) typeof t == "string" && (n += t);
  return n;
}
function nt(e, n) {
  const t = H(e, n);
  return t ? v(t, "w:val") : void 0;
}
function rt(e) {
  if (!e) return;
  const n = v(e, "w:val");
  return n === void 0 ? !0 : !["0", "false", "none", "off"].includes(n);
}
function it(e, n) {
  if (!e) return;
  const t = v(e, n);
  if (t === void 0) return;
  const r = Number(t);
  return Number.isFinite(r) ? r : void 0;
}
const K = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml",
  "application/vnd.ms-word.document.macroEnabled.main+xml"
]);
function at(e) {
  const n = B(z(e, "[Content_Types].xml"), "Types");
  if (n)
    for (const t of G(n)) {
      if (t.tagName !== "Override") continue;
      const r = v(t, "ContentType"), i = v(t, "PartName");
      if (r && i && K.has(r))
        return i.replace(/^\//, "");
    }
}
export {
  Y as I,
  Q as W,
  L as a,
  v as b,
  Z as c,
  G as d,
  H as e,
  at as f,
  J as g,
  tt as i,
  m as l,
  it as n,
  rt as o,
  z as p,
  B as r,
  et as t,
  nt as v
};
