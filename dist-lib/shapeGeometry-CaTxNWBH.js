function R(t, a, n) {
  const D = Math.min(5e4, Math.max(0, n?.adj ?? 16667));
  return Math.min(t, a) * D / 1e5;
}
export {
  R as r
};
