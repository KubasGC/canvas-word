// png-js's browser build (pulled in by pdfkit for PNG images) imports
// browserify-zlib only for its callback-style inflate, used to decode the pixels
// of PNGs with an alpha channel (pdfkit splits them into an image + /SMask).
// Under bare V8 that async path dies inside browserify-zlib's stream machinery
// ("assert is not a function"); the throw lands in a stream callback, the PNG
// never finishes decoding, and the PDF stream ends early (no %%EOF). Back the
// same callback API with the zlib polyfill's synchronous inflate, which the
// rest of the bundle already uses successfully.
import { inflateSync } from "zlib";

export function inflate(buf, opts, cb) {
  if (typeof opts === "function") cb = opts;
  let out;
  try {
    out = inflateSync(buf);
  } catch (err) {
    cb(err);
    return;
  }
  cb(null, out);
}

export default { inflate };
