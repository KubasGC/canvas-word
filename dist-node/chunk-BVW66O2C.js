import { createRequire as __createRequire } from "node:module";
import { fileURLToPath as __fileURLToPath } from "node:url";
import { dirname as __pathDirname } from "node:path";
const require = __createRequire(import.meta.url);
const __filename = __fileURLToPath(import.meta.url);
const __dirname = __pathDirname(__filename);

// src/import/docx/types.ts
var ImportError = class extends Error {
  code;
  constructor(code, message) {
    super(message);
    this.name = "ImportError";
    this.code = code;
  }
};
var WarningSink = class {
  list = [];
  seen = /* @__PURE__ */ new Set();
  add(code, message) {
    if (this.seen.has(code)) return;
    this.seen.add(code);
    this.list.push({ code, message });
  }
};

// ../node_modules/txml/dist/txml.mjs
function t(t2) {
  return t2.replace(/&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, function(t3, r) {
    if ("amp" === r) return "&";
    if ("lt" === r) return "<";
    if ("gt" === r) return ">";
    if ("quot" === r) return '"';
    if ("apos" === r) return "'";
    if ("#" === r[0]) {
      var e = "x" === r[1] || "X" === r[1], a2 = parseInt(r.slice(e ? 2 : 1), e ? 16 : 10);
      if (!Number.isNaN(a2) && a2 >= 0 && a2 <= 1114111) try {
        return String.fromCodePoint(a2);
      } catch (r2) {
        return t3;
      }
    }
    return t3;
  });
}
function a(r, e) {
  var a2 = (e = e || {}).pos || 0, i = !!e.keepComments, c = !!e.keepWhitespace, f = !!e.decodeEntities, s = "<".charCodeAt(0), u = ">".charCodeAt(0), h = "-".charCodeAt(0), l2 = "/".charCodeAt(0), d = "!".charCodeAt(0), g = "?".charCodeAt(0), A = "'".charCodeAt(0), p = '"'.charCodeAt(0), C = "=".charCodeAt(0), v = "[".charCodeAt(0), y = "]".charCodeAt(0), m = "?".charCodeAt(0);
  function b(t2) {
    for (var e2 = []; r[a2]; ) if (r.charCodeAt(a2) == s) {
      if (r.charCodeAt(a2 + 1) === l2) {
        var n2 = a2 + 2;
        if (a2 = r.indexOf(">", a2), -1 == r.substring(n2, a2).indexOf(t2)) {
          var o2 = r.substring(0, a2).split("\n");
          throw new Error("Unexpected close tag\nLine: " + (o2.length - 1) + "\nColumn: " + (o2[o2.length - 1].length + 1) + "\nChar: " + r[a2]);
        }
        return a2 + 1 && (a2 += 1), e2;
      }
      if (r.charCodeAt(a2 + 1) === d) {
        if (r.charCodeAt(a2 + 2) == h) {
          const t3 = a2;
          for (; -1 !== a2 && (r.charCodeAt(a2) !== u || r.charCodeAt(a2 - 1) != h || r.charCodeAt(a2 - 2) != h || -1 == a2); ) a2 = r.indexOf(">", a2 + 1);
          -1 === a2 && (a2 = r.length), i && e2.push(r.substring(t3, a2 + 1));
        } else {
          if (r.charCodeAt(a2 + 2) === v && r.charCodeAt(a2 + 8) === v && "cdata" === r.substr(a2 + 3, 5).toLowerCase()) {
            var f2 = r.indexOf("]]>", a2);
            -1 == f2 ? (e2.push(r.substr(a2 + 9)), a2 = r.length) : (e2.push(r.substring(a2 + 9, f2)), a2 = f2 + 3);
            continue;
          }
          {
            const t3 = a2 + 1;
            a2 += 2;
            for (var g2 = false; (r.charCodeAt(a2) !== u || true === g2) && r[a2]; ) r.charCodeAt(a2) === v ? g2 = true : true === g2 && r.charCodeAt(a2) === y && (g2 = false), a2++;
            e2.push(r.substring(t3, a2));
          }
        }
        a2++;
        continue;
      }
      var A2 = k();
      e2.push(A2);
    } else {
      var p2 = N();
      if (c) p2.length > 0 && e2.push(p2);
      else {
        var C2 = p2.trim();
        C2.length > 0 && e2.push(C2);
      }
      a2++;
    }
    return e2;
  }
  function N() {
    var e2 = a2;
    -2 === (a2 = r.indexOf("<", a2) - 1) && (a2 = r.length);
    var n2 = r.slice(e2, a2 + 1);
    return f ? t(n2) : n2;
  }
  var x = "\r\n	>/= ";
  function O() {
    for (var t2 = a2; -1 === x.indexOf(r[a2]) && r[a2]; ) a2++;
    return r.slice(t2, a2);
  }
  var j, E = e.selfClosingTags || e.noChildNodes || ["img", "br", "input", "meta", "link", "hr"];
  function k() {
    a2++;
    const e2 = O(), n2 = "?" === e2[0], i2 = a2, o2 = {};
    let c2 = [];
    for (; r[a2] && r.charCodeAt(a2) !== u && (!n2 || r.charCodeAt(a2) !== g || r.charCodeAt(a2 + 1) !== u); ) {
      var s2 = r.charCodeAt(a2);
      if (s2 > 64 && s2 < 91 || s2 > 96 && s2 < 123) {
        for (var h2 = O(), d2 = null; 32 === r.charCodeAt(a2) || 9 === r.charCodeAt(a2) || 10 === r.charCodeAt(a2) || 13 === r.charCodeAt(a2); ) a2++;
        if (r.charCodeAt(a2) === C) {
          for (a2++; 32 === r.charCodeAt(a2) || 9 === r.charCodeAt(a2) || 10 === r.charCodeAt(a2) || 13 === r.charCodeAt(a2); ) a2++;
          var v2 = r.charCodeAt(a2);
          if (v2 === A || v2 === p) {
            if (d2 = w(), -1 === a2) return { tagName: e2, attributes: o2, children: c2 };
          } else if (v2 && v2 !== u) {
            for (var y2 = a2; r[a2] && -1 === x.indexOf(r[a2]); ) a2++;
            d2 = r.slice(y2, a2), f && (d2 = t(d2));
          }
        }
        o2[h2] = d2;
      } else a2++;
    }
    if (n2) {
      var N2 = r.slice(i2, a2).trim();
      return N2.length > 0 && 0 === Object.keys(o2).length && (c2 = [N2]), r.charCodeAt(a2) === g && r.charCodeAt(a2 + 1) === u ? a2 += 2 : r.charCodeAt(a2) === u && (a2 += 1), { tagName: e2, attributes: o2, children: c2 };
    }
    if (r.charCodeAt(a2 - 1) !== l2 && r.charCodeAt(a2 - 1) !== m) if ("script" == e2) {
      var j2 = a2 + 1;
      a2 = r.indexOf("</script>", a2), c2 = [r.slice(j2, a2)], a2 += 9;
    } else if ("style" == e2) {
      j2 = a2 + 1;
      a2 = r.indexOf("</style>", a2), c2 = [r.slice(j2, a2)], a2 += 8;
    } else -1 === E.indexOf(e2) ? (a2++, c2 = b(e2)) : a2++;
    else a2++;
    return { tagName: e2, attributes: o2, children: c2 };
  }
  function w() {
    var e2 = r[a2], n2 = a2 + 1;
    a2 = r.indexOf(e2, n2);
    var i2 = r.slice(n2, a2);
    return f ? t(i2) : i2;
  }
  function V() {
    if (!e || !e.attrName || !e.attrValue) return -1;
    var t2 = new RegExp("\\s" + e.attrName + `\\s*=['"]` + e.attrValue + `['"]`).exec(r);
    return t2 ? t2.index : -1;
  }
  if (void 0 !== e.attrValue) for (e.attrName = e.attrName || "id", j = []; -1 !== (a2 = V()); ) -1 !== (a2 = r.lastIndexOf("<", a2)) && j.push(k()), r = r.substr(a2), a2 = 0;
  else j = e.parseNode ? k() : b("");
  if (e.filter && Array.isArray(j) && (j = o(j, e.filter)), e.simplify) {
    return n(Array.isArray(j) ? j : [j]);
  }
  return e.setPos && "object" == typeof j && !Array.isArray(j) && (j.pos = a2), j;
}
function n(t2) {
  if ("string" == typeof t2) return n(a(t2));
  if (!Array.isArray(t2)) throw new TypeError("simplify() expects parsed node array or XML string");
  var r = {};
  if (!t2.length) return "";
  if (1 === t2.length && "string" == typeof t2[0]) return t2[0];
  for (var e in t2.forEach(function(t3) {
    if ("object" == typeof t3) {
      r[t3.tagName] || (r[t3.tagName] = []);
      var e2 = n(t3.children);
      r[t3.tagName].push(e2), Object.keys(t3.attributes).length && "object" == typeof e2 && !Array.isArray(e2) && (e2._attributes = t3.attributes);
    }
  }), r) 1 == r[e].length && (r[e] = r[e][0]);
  return r;
}
function o(t2, r, e = 0, a2 = "") {
  var n2 = [];
  return t2.forEach(function(t3, i) {
    if ("object" == typeof t3 && r(t3, i, e, a2) && n2.push(t3), "object" == typeof t3 && t3.children) {
      var c = o(t3.children, r, e + 1, (a2 ? a2 + "." : "") + i + "." + t3.tagName);
      n2 = n2.concat(c);
    }
  }), n2;
}
function l(t2) {
  return "object" == typeof t2 && null !== t2 && "tagName" in t2;
}

// src/import/docx/xml.ts
function parseXml(text, partName) {
  try {
    return a(text, { keepWhitespace: true, decodeEntities: true }).filter(l);
  } catch (e) {
    throw new ImportError(
      "MALFORMED_XML",
      `Failed to parse ${partName}: ${e instanceof Error ? e.message : String(e)}`
    );
  }
}
function rootEl(nodes, tagName) {
  return nodes.find((n2) => n2.tagName === tagName);
}
function children(node) {
  return node.children.filter(l);
}
function el(node, tagName) {
  return node.children.find((c) => l(c) && c.tagName === tagName);
}
function els(node, tagName) {
  return node.children.filter((c) => l(c) && c.tagName === tagName);
}
function indexChildren(node) {
  const map = /* @__PURE__ */ new Map();
  for (const c of node.children) {
    if (l(c) && !map.has(c.tagName)) map.set(c.tagName, c);
  }
  return map;
}
function attr(node, name) {
  const v = node.attributes[name];
  return v === void 0 ? void 0 : v ?? "";
}
function findDeep(node, tagName) {
  for (const c of node.children) {
    if (!l(c)) continue;
    if (c.tagName === tagName) return c;
    const found = findDeep(c, tagName);
    if (found) return found;
  }
  return void 0;
}
function textOf(node) {
  let out = "";
  for (const c of node.children) if (typeof c === "string") out += c;
  return out;
}
function val(node, tagName) {
  const child = el(node, tagName);
  return child ? attr(child, "w:val") : void 0;
}
function onOff(node) {
  if (!node) return void 0;
  const v = attr(node, "w:val");
  if (v === void 0) return true;
  return !["0", "false", "none", "off"].includes(v);
}
function numAttr(node, name) {
  if (!node) return void 0;
  const v = attr(node, name);
  if (v === void 0) return void 0;
  const n2 = Number(v);
  return Number.isFinite(n2) ? n2 : void 0;
}

// src/import/docx/contentTypes.ts
var MAIN_CONTENT_TYPES = /* @__PURE__ */ new Set([
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml",
  "application/vnd.ms-word.document.macroEnabled.main+xml"
]);
function findMainDocumentPart(contentTypesXml) {
  const types = rootEl(parseXml(contentTypesXml, "[Content_Types].xml"), "Types");
  if (!types) return void 0;
  for (const child of children(types)) {
    if (child.tagName !== "Override") continue;
    const ct = attr(child, "ContentType");
    const partName = attr(child, "PartName");
    if (ct && partName && MAIN_CONTENT_TYPES.has(ct)) {
      return partName.replace(/^\//, "");
    }
  }
  return void 0;
}

export {
  l,
  ImportError,
  WarningSink,
  parseXml,
  rootEl,
  children,
  el,
  els,
  indexChildren,
  attr,
  findDeep,
  textOf,
  val,
  onOff,
  numAttr,
  findMainDocumentPart
};
//# sourceMappingURL=chunk-BVW66O2C.js.map
