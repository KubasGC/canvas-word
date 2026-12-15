// The ClearScript bundle runs in bare V8 (no Node globals, no event loop — the .NET
// host pumps microtasks and the bundle's macrotask queue). This builds the real
// bundle and runs it in an empty `vm` context driven the same way, so a polyfill
// that only breaks outside Node fails `npm test` instead of a .NET consumer.

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { deflateSync } from "node:zlib";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const here = (p: string): string => fileURLToPath(new URL(p, import.meta.url));

interface BundleApi {
  installFont(name: string, bytes: Uint8Array): void;
  exportPdf(doc: unknown, images?: Record<string, Uint8Array>): Promise<Uint8Array>;
}

let dir: string;
let ctx: vm.Context;
let api: BundleApi;
let toCtxBytes: (bytes: number[]) => Uint8Array;
let toCtxValue: (json: string) => unknown;

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), "wc-clearscript-"));
  const out = join(dir, "wordcanvas.clearscript.js");
  execFileSync(process.execPath, [here("../../scripts/build-clearscript.mjs")], {
    env: { ...process.env, WC_CLEARSCRIPT_OUT: out },
    stdio: "pipe",
  });
  ctx = vm.createContext({});
  vm.runInContext(readFileSync(out, "utf8"), ctx);
  api = ctx.WordCanvas as BundleApi;
  toCtxBytes = vm.runInContext("(b) => new Uint8Array(b)", ctx);
  toCtxValue = vm.runInContext("(j) => JSON.parse(j)", ctx);
  const fonts = here("../export/shared/fonts");
  for (const f of readdirSync(fonts)) {
    if (f.endsWith(".ttf")) api.installFont(f, toCtxBytes([...readFileSync(join(fonts, f))]));
  }
}, 120_000);

afterAll(() => rmSync(dir, { recursive: true, force: true }));

/** Settles a bundle promise the way WordCanvasEngine.PumpUntilDone does: let the
 *  microtask queue run, then drain the bundle-owned macrotask queue, repeat. */
async function pump<T>(p: Promise<T>): Promise<T> {
  let done = false;
  let value: T | undefined;
  let error: unknown;
  p.then((v) => { value = v; done = true; }, (e) => { error = e; done = true; });
  for (let i = 0; i < 100_000 && !done; i++) {
    await new Promise((r) => setImmediate(r));
    (ctx.__wc_drainMacro as () => number)();
  }
  if (error) throw error;
  if (!done) throw new Error("bundle promise never settled");
  return value as T;
}

/** A 4×4 RGBA PNG (8-bit, color type 6) — semi-transparent red. */
function rgbaPng(): Buffer {
  const crcTable = Array.from({ length: 256 }, (_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
  });
  const crc = (b: Buffer): number => {
    let c = 0xffffffff;
    for (const x of b) c = crcTable[(c ^ x) & 255]! ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const chunk = (type: string, data: Buffer): Buffer => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
    const sum = Buffer.alloc(4);
    sum.writeUInt32BE(crc(body));
    return Buffer.concat([len, body, sum]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(4, 0);
  ihdr.writeUInt32BE(4, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc(4 * (1 + 4 * 4));
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) raw.set([255, 0, 0, 128], y * 17 + 1 + x * 4);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

describe("ClearScript bundle in bare V8", () => {
  it("exports a PNG with an alpha channel as a complete PDF with a soft mask", async () => {
    const doc = {
      section: { pageWidthPx: 816, pageHeightPx: 1056, marginPx: { top: 96, right: 96, bottom: 96, left: 96 } },
      blocks: [{ kind: "image", id: "i1", revision: 0, src: "img1", widthPx: 40, heightPx: 40, align: "left" }],
    };
    const pdf = await pump(api.exportPdf(toCtxValue(JSON.stringify(doc)), { img1: toCtxBytes([...rgbaPng()]) }));
    const text = Buffer.from(pdf).toString("latin1");
    expect(text.trimEnd().endsWith("%%EOF")).toBe(true);
    expect(text).toContain("/SMask");
  }, 120_000);
});
