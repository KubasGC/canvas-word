function r(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function n(s) {
  return r(s).replace(/"/g, "&quot;");
}
function m(s) {
  if (!s) return "";
  let o = "";
  for (const [t, e] of Object.entries(s))
    e === void 0 || e === !1 || (o += ` ${t}="${n(String(e))}"`);
  return o;
}
function c(s, o, t) {
  const e = m(o);
  return t === void 0 || t === "" ? `<${s}${e}/>` : `<${s}${e}>${t}</${s}>`;
}
function a(s) {
  const o = /^\s|\s$|\s\s/.test(s) || s.includes("	");
  return c("w:t", o ? { "xml:space": "preserve" } : void 0, r(s));
}
const i = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
`, p = {
  "xmlns:w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
  "xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
  "xmlns:wp": "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
  "xmlns:a": "http://schemas.openxmlformats.org/drawingml/2006/main",
  "xmlns:pic": "http://schemas.openxmlformats.org/drawingml/2006/picture",
  "xmlns:wps": "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
  "xmlns:wpg": "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
  "xmlns:w14": "http://schemas.microsoft.com/office/word/2010/wordml",
  "xmlns:wp14": "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
  "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
  "xmlns:m": "http://schemas.openxmlformats.org/officeDocument/2006/math"
};
export {
  p as W,
  i as X,
  r as a,
  c as e,
  a as t
};
