const T = [
  [1e3, "m"],
  [900, "cm"],
  [500, "d"],
  [400, "cd"],
  [100, "c"],
  [90, "xc"],
  [50, "l"],
  [40, "xl"],
  [10, "x"],
  [9, "ix"],
  [5, "v"],
  [4, "iv"],
  [1, "i"]
];
function u(t) {
  let n = "", e = Math.max(1, t);
  for (const [r, l] of T)
    for (; e >= r; )
      n += l, e -= r;
  return n;
}
function c(t) {
  let n = "", e = Math.max(1, t);
  for (; e > 0; )
    e -= 1, n = String.fromCharCode(97 + e % 26) + n, e = Math.floor(e / 26);
  return n;
}
function E(t, n) {
  switch (n) {
    case "decimal":
      return String(t);
    case "lowerLetter":
      return c(t);
    case "upperLetter":
      return c(t).toUpperCase();
    case "lowerRoman":
      return u(t);
    case "upperRoman":
      return u(t).toUpperCase();
    case "bullet":
      return "";
  }
}
function d(t, n, e) {
  const r = t.levels[Math.min(n, t.levels.length - 1)];
  return r ? r.format === "bullet" ? r.bulletChar ?? _ : r.text.replace(/%(\d)/g, (l, v) => {
    const a = Number(v) - 1, i = t.levels[Math.min(a, t.levels.length - 1)], g = e[a] ?? i?.start ?? 1;
    return E(g, i?.format ?? "decimal");
  }) : "";
}
const b = "bullets", p = "numbers", P = "multilevel", s = 9, m = 24, h = 18, x = 22, _ = "•", L = [_, "◦", "▪"], f = ["decimal", "lowerLetter", "lowerRoman"], o = (t) => m * (t + 1);
function U(t) {
  const n = [];
  for (let e = 0; e < s; e++)
    t === "bullet" ? n.push({
      format: "bullet",
      text: "",
      bulletChar: L[e % L.length],
      indentLeftPx: o(e),
      hangingPx: h,
      start: 1
    }) : n.push({
      format: f[e % f.length],
      text: `%${e + 1}.`,
      indentLeftPx: o(e),
      hangingPx: x,
      start: 1
    });
  return { id: t === "bullet" ? b : p, levels: n };
}
function D(t, n) {
  const e = [];
  for (let r = 0; r < s; r++)
    e.push({ format: "bullet", text: "", bulletChar: n, indentLeftPx: o(r), hangingPx: h, start: 1 });
  return { id: t, levels: e };
}
function I(t, n, e) {
  const r = [];
  for (let l = 0; l < s; l++)
    r.push({ format: n, text: `%${l + 1}${e}`, indentLeftPx: o(l), hangingPx: x, start: 1 });
  return { id: t, levels: r };
}
function N() {
  const t = [];
  for (let n = 0; n < s; n++) {
    const e = Array.from({ length: n + 1 }, (r, l) => `%${l + 1}`).join(".") + ".";
    t.push({
      format: "decimal",
      text: e,
      // "%1.", "%1.%2.", "%1.%2.%3.", …
      indentLeftPx: o(n),
      hangingPx: m + n * 8,
      // compound markers widen with depth
      start: 1
    });
  }
  return { id: P, levels: t };
}
export {
  p as D,
  b as a,
  D as b,
  d as c,
  U as d,
  P as e,
  E as f,
  N as m,
  I as n
};
