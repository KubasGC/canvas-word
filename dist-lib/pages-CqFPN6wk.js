import { createLayoutEngine as d } from "./engine-Bc1NToOb.js";
function f(t, o = {}) {
  return d(o.fontRegistry, o.engineOptions).layout(t).pages.map((n) => {
    const c = /* @__PURE__ */ new Set(), s = [];
    for (const i of n.blocks)
      c.has(i.blockId) || (c.add(i.blockId), s.push(i.blockId));
    const x = {
      index: n.index,
      number: n.number,
      widthPx: n.widthPx,
      heightPx: n.heightPx,
      marginPx: n.marginPx,
      contentTopPx: n.contentTopPx,
      contentBottomPx: n.contentBottomPx,
      blockIds: s
    };
    return n.pageColorHex !== void 0 && (x.pageColorHex = n.pageColorHex), x;
  });
}
function u(t, o, r) {
  for (const e of f(t, r))
    if (e.blockIds.includes(o)) return e.number;
  return null;
}
function P(t, o) {
  for (const r of t) {
    const e = r.blockIds.indexOf(o);
    if (e >= 0) return { index: r.index, order: e };
  }
  return null;
}
export {
  f as g,
  P as i,
  u as p
};
