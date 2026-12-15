import { i as L, m as R } from "./wordcanvas-B7d42hGu.js";
const z = ["Symbol", "Wingdings", "Wingdings 2", "Wingdings 3", "Webdings"], F = 61472, P = 61695, k = "cw-symbol-recent", N = 16, T = `
.cw-symp{position:fixed;z-index:1002;width:360px;max-width:94vw;background:#fff;border:1px solid #d0d5dd;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.22);font:13px/1.4 system-ui,sans-serif;color:#1a1a2e;display:flex;flex-direction:column;overflow:hidden;}
.cw-symp-head{display:flex;align-items:center;gap:6px;padding:9px 12px;background:#f5f7fa;border-bottom:1px solid #e6e9ee;font-weight:600;}
.cw-symp-head .t{flex:1;}
.cw-symp-x{cursor:pointer;border:none;background:none;font-size:18px;line-height:1;color:#8a9099;padding:2px 4px;border-radius:4px;}
.cw-symp-x:hover{background:#e6e9ee;color:#1a1a2e;}
.cw-symp-body{padding:12px;display:flex;flex-direction:column;gap:10px;}
.cw-symp-row{display:flex;align-items:center;gap:8px;}
.cw-symp-row label{font-size:11px;color:#8a9099;font-weight:600;}
.cw-symp-row select{flex:1;border:1px solid #d0d5dd;border-radius:6px;padding:5px 7px;font:13px system-ui,sans-serif;}
.cw-symp-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:3px;max-height:260px;overflow-y:auto;padding:2px;}
.cw-symp-grid button{cursor:pointer;border:1px solid #e1e4ea;background:#fff;border-radius:5px;height:34px;font-size:18px;line-height:1;padding:0;display:flex;align-items:center;justify-content:center;}
.cw-symp-grid button:hover{background:#eef2f7;border-color:#9aa4b2;}
.cw-symp-label{font-size:11px;color:#8a9099;font-weight:600;}
.cw-symp-recent:empty{display:none;}
.cw-symp-recent-wrap:has(.cw-symp-recent:empty){display:none;}
.cw-symp-recent{display:flex;flex-wrap:wrap;gap:3px;}
.cw-symp-recent button{cursor:pointer;border:1px solid #e1e4ea;background:#fafbfc;border-radius:5px;width:34px;height:34px;font-size:18px;line-height:1;padding:0;display:flex;align-items:center;justify-content:center;}
.cw-symp-recent button:hover{background:#eef2f7;border-color:#9aa4b2;}
`, S = () => {
  try {
    const c = localStorage.getItem(k);
    if (!c) return [];
    const n = JSON.parse(c);
    return Array.isArray(n) ? n.filter((o) => typeof o?.font == "string" && typeof o?.char == "string").slice(0, N) : [];
  } catch {
    return [];
  }
}, $ = (c, n) => {
  const o = [{ font: c, char: n }, ...S().filter((r) => !(r.font === c && r.char === n))].slice(0, N);
  try {
    localStorage.setItem(k, JSON.stringify(o));
  } catch {
  }
  return o;
}, A = (c) => {
  const n = parseInt(c, 16);
  return Number.isFinite(n) && n > 0 && n <= 1114111 ? String.fromCodePoint(n) : "�";
};
function O(c) {
  L("cw-symbol-picker", T);
  const n = new AbortController(), o = document.createElement("div");
  o.style.cssText = "position:fixed;inset:0;z-index:1001;";
  const r = document.createElement("div");
  r.className = "cw-symp", r.addEventListener("mousedown", (t) => t.stopPropagation());
  const a = document.createElement("div");
  a.className = "cw-symp-head", a.innerHTML = '<span class="t">Insert symbol</span>';
  const i = document.createElement("button");
  i.className = "cw-symp-x", i.textContent = "×", i.title = "Close", a.appendChild(i);
  const f = document.createElement("div");
  f.className = "cw-symp-body";
  const y = document.createElement("div");
  y.className = "cw-symp-row";
  const w = document.createElement("label");
  w.textContent = "Font";
  const l = document.createElement("select");
  for (const t of z) {
    const e = document.createElement("option");
    e.value = t, e.textContent = t, l.appendChild(e);
  }
  y.append(w, l);
  const x = document.createElement("div");
  x.className = "cw-symp-recent-wrap";
  const g = document.createElement("div");
  g.className = "cw-symp-label", g.textContent = "Recently used";
  const p = document.createElement("div");
  p.className = "cw-symp-recent", x.append(g, p);
  const u = document.createElement("div");
  u.className = "cw-symp-label", u.textContent = "Symbols";
  const m = document.createElement("div");
  m.className = "cw-symp-grid", f.append(y, x, u, m), r.append(a, f), o.appendChild(r), document.body.appendChild(o);
  const h = (t, e) => {
    c.onPick(t, e), E($(t, e));
  };
  function E(t) {
    p.replaceChildren();
    for (const e of t) {
      const s = document.createElement("button");
      s.textContent = A(e.char), s.style.fontFamily = `${e.font}, sans-serif`, s.title = `${e.font} ${e.char}`, s.addEventListener("click", () => h(e.font, e.char)), p.appendChild(s);
    }
  }
  function C() {
    const t = l.value;
    m.replaceChildren();
    for (let e = F; e <= P; e++) {
      const s = e.toString(16).toUpperCase(), d = document.createElement("button");
      d.textContent = String.fromCodePoint(e), d.style.fontFamily = `${t}, sans-serif`, d.title = `${t} ${s}`, d.addEventListener("click", () => h(t, s)), m.appendChild(d);
    }
  }
  l.addEventListener("change", C);
  let v = !1;
  const b = () => {
    v || (v = !0, n.abort(), o.remove(), c.onClose?.());
  };
  return i.addEventListener("click", b), document.addEventListener("keydown", (t) => {
    t.key === "Escape" && b();
  }, { signal: n.signal, capture: !0 }), E(S()), C(), R({ backdrop: o, modal: r, handle: a, signal: n.signal, noDrag: ".cw-symp-x" }), { close: b };
}
export {
  O as showSymbolPicker
};
