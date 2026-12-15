// Issue: roundRect corners ignored a:avLst adj — both painters used a fixed
// min(w,h)·0.18 radius, so a Word frame with adj 2647 (2.6%) became a pill.
import "./test-canvas-setup";
import { describe, expect, it } from "vitest";
import type { Document, ShapeBlock } from "@cw/shared";
import { roundRectRadius } from "./shapeGeometry";

describe("roundRectRadius (OOXML roundRect adj)", () => {
  it("uses Word's default adj (16667) when the shape has no adjust guide", () => {
    expect(roundRectRadius(300, 120)).toBeCloseTo(120 * 0.16667, 3);
  });

  it("scales the radius by adj / 100000 of the shorter side", () => {
    expect(roundRectRadius(656.48, 128, { adj: 2647 })).toBeCloseTo(128 * 0.02647, 3);
  });

  it("clamps adj to the spec range 0..50000", () => {
    expect(roundRectRadius(200, 100, { adj: 90000 })).toBe(50);
    expect(roundRectRadius(200, 100, { adj: -10 })).toBe(0);
  });
});

describe("layout carries the adjust guides to the painters", () => {
  it("places a roundRect shape with its geometry adjust", async () => {
    const { installMeasureHost } = await import("../export/shared/measureHost");
    const { createLayoutEngine } = await import("./engine");
    await installMeasureHost();
    const frame: ShapeBlock = {
      kind: "shape", id: "frame", revision: 0, geometry: { preset: "roundRect", adjust: { adj: 2647 } },
      widthPx: 600, heightPx: 120, align: "left",
    };
    const doc: Document = {
      section: { pageWidthPx: 816, pageHeightPx: 1056, marginPx: { top: 96, right: 96, bottom: 96, left: 96 } },
      blocks: [frame],
    };
    const placed = createLayoutEngine().layout(doc).pages[0]!.blocks.find((b) => b.blockId === "frame");
    expect(placed?.shape?.adjust).toEqual({ adj: 2647 });
  });
});
