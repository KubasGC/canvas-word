const t = /* @__PURE__ */ new Map();
function r(e) {
  return t.has(e.type) && console.warn(`[canvas-word] registerBlockType: overwriting existing block type "${e.type}"`), t.set(e.type, e), () => {
    t.get(e.type) === e && t.delete(e.type);
  };
}
function n(e) {
  return t.get(e);
}
function o(e) {
  return t.has(e);
}
export {
  n as g,
  o as h,
  r
};
