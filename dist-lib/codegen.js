import { r as i } from "./pipeline-BvUXvhV0.js";
import { e as s } from "./emit-CsmP6ulV.js";
function u(r, t = {}) {
  const e = r instanceof Uint8Array ? r : new Uint8Array(r), o = i(e, void 0, { collectMediaBytes: !0 });
  return { ...s(o.doc, t), importWarnings: o.warnings.map((n) => n.code) };
}
export {
  u as docxToBuilderCode,
  s as emitBuilderCode
};
