import { t as k, L as p } from "./paintStyle-BQ5I26jn.js";
import "./equationLayout-CVRW6qSo.js";
function b(r) {
  const s = /* @__PURE__ */ new Map(), i = (n, t) => {
    for (const o of n)
      if (s.has(o.blockId) || s.set(o.blockId, t), o.table) for (const l of o.table.rows) for (const c of l.cells) i(c.blocks, t);
  };
  for (const n of r.pages) i(n.blocks, n.number);
  return s;
}
function h(r, s) {
  const i = b(s), n = [];
  for (const t of r.blocks) {
    if (t.kind !== "paragraph") continue;
    const o = t.runs.find((u) => u.style.link?.startsWith("#"))?.style.link?.slice(1);
    if (!o) continue;
    const l = r.bookmarks?.[o]?.start.blockId;
    if (!l) continue;
    const c = i.get(l);
    if (c === void 0) continue;
    const a = k(t.runs), e = a.match(/\t(\d+)(\s*)$/);
    if (!e || e[1] === String(c)) continue;
    const f = a.length - e[2].length - e[1].length;
    n.push({
      blockId: t.id,
      start: f,
      end: f + e[1].length,
      text: String(c),
      style: p(t.runs, f) ?? t.runs[0]?.style
    });
  }
  return n;
}
export {
  h as c,
  b as p
};
