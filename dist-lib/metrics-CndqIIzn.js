import { aY as u, aZ as f, a7 as m, a8 as x, a_ as d } from "./paintStyle-BQ5I26jn.js";
let r = null, s = null;
function F(t) {
  r = t;
}
function h() {
  return r || (s || (s = document.createElement("canvas").getContext("2d")), s);
}
function y(t) {
  const n = u().charFontCache, e = n.get(t);
  if (e !== void 0) return e;
  const c = t.italic ? "italic " : "", a = t.bold ? "700" : "400", o = t.verticalAlign ? Math.round(t.fontSizePx * f) : t.fontSizePx, i = m(x(t.fontFamily)).clone, l = `${c}${a} ${o}px ${i}`;
  return n.set(t, l), l;
}
function g(t, n) {
  const e = h();
  return e.font = n, e.measureText(t).width;
}
function p(t) {
  const n = u().metricsCache;
  let e = n.get(t);
  if (!e) {
    const c = /(\d+(?:\.\d+)?)px/.exec(t), a = c ? parseFloat(c[1]) : 16, o = t.slice(t.indexOf("px ") + 3).trim(), i = d(m(o).clone);
    e = { ascent: Math.round(i.ascent * a), descent: Math.round(i.descent * a) }, n.set(t, e);
  }
  return e;
}
export {
  y as c,
  p as f,
  g as m,
  F as s
};
