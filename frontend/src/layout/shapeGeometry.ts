// Preset-geometry parameters shared by the canvas painter and the PDF exporter,
// so the editor and the exported PDF draw the same outline.

/** OOXML presetShapeDefinitions: roundRect adj default (1/6 of the shorter side). */
const ROUND_RECT_DEFAULT_ADJ = 16667;

/** Corner radius of an OOXML roundRect: `min(w, h) · adj / 100000`, adj clamped to
 *  0..50000 (50000 = a full half-side, i.e. a pill). The a:avLst guide is what Word
 *  writes per shape — a template frame with adj 2647 has 2.6% corners. */
export function roundRectRadius(w: number, h: number, adjust?: Record<string, number>): number {
  const adj = Math.min(50000, Math.max(0, adjust?.adj ?? ROUND_RECT_DEFAULT_ADJ));
  return (Math.min(w, h) * adj) / 100000;
}
