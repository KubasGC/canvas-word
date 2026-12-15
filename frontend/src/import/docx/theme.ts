// theme1.xml → font scheme + color scheme. Styles and direct formatting can
// reference these indirectly (w:asciiTheme="minorHAnsi", w:themeColor="accent1");
// the StyleResolver translates the references using this data.

import { attr, children, el, parseXml, rootEl, type XmlNode } from "./xml";

export interface Theme {
  /** a:majorFont a:latin typeface — headings ("majorHAnsi" etc.). */
  majorLatin?: string;
  /** a:minorFont a:latin typeface — body text ("minorHAnsi" etc.). */
  minorLatin?: string;
  /** a:majorFont a:ea typeface — East-Asian headings ("majorEastAsia"). */
  majorEastAsia?: string;
  /** a:minorFont a:ea typeface — East-Asian body ("minorEastAsia"). */
  minorEastAsia?: string;
  /** a:majorFont a:cs typeface — complex-script headings ("majorBidi"). */
  majorComplexScript?: string;
  /** a:minorFont a:cs typeface — complex-script body ("minorBidi"). */
  minorComplexScript?: string;
  /** Scheme color slot → hex (no '#'), e.g. "accent1" → "4472C4". */
  colors: Map<string, string>;
}

export const EMPTY_THEME: Theme = { colors: new Map() };

/** w:themeColor names → clrScheme element names. text/background map onto
 *  dk/lt (the standard clrMap; we assume Word's default mapping). */
const THEME_COLOR_ALIASES: Record<string, string> = {
  dark1: "dk1",
  light1: "lt1",
  dark2: "dk2",
  light2: "lt2",
  text1: "dk1",
  background1: "lt1",
  text2: "dk2",
  background2: "lt2",
  hyperlink: "hlink",
  followedHyperlink: "folHlink",
};

export function themeColor(theme: Theme, name: string): string | undefined {
  return theme.colors.get(THEME_COLOR_ALIASES[name] ?? name);
}

export function themeFont(theme: Theme, slot: string): string | undefined {
  // Slots: major/minor × {HAnsi|Ascii → latin, EastAsia → a:ea, Bidi → a:cs}.
  const major = slot.startsWith("major");
  if (!major && !slot.startsWith("minor")) return undefined;
  if (slot.endsWith("EastAsia")) return major ? theme.majorEastAsia : theme.minorEastAsia;
  if (slot.endsWith("Bidi")) return major ? theme.majorComplexScript : theme.minorComplexScript;
  return major ? theme.majorLatin : theme.minorLatin;
}

/** Apply OOXML w:themeTint / w:themeShade to a base sRGB hex (no '#'). themeTint
 *  lightens the color toward white, themeShade darkens it toward black; each is a
 *  hex byte ("00".."FF") read as a fraction = value/255 and applied per RGB
 *  channel — the linear interpretation Word uses for w:color tints/shades. At most
 *  one applies (Word never emits both). Returns hex without '#'; unparseable input
 *  is returned unchanged. */
export function applyTintShade(hex: string, tint?: string, shade?: string): string {
  const rgb = parseHex(hex);
  if (!rgb) return hex;
  let [r, g, b] = rgb;
  const tintF = parseByteFraction(tint);
  const shadeF = parseByteFraction(shade);
  if (tintF !== undefined) {
    const lift = (c: number): number => Math.round(c * tintF + 255 * (1 - tintF));
    [r, g, b] = [lift(r), lift(g), lift(b)];
  } else if (shadeF !== undefined) {
    [r, g, b] = [Math.round(r * shadeF), Math.round(g * shadeF), Math.round(b * shadeF)];
  }
  return toHexByte(r) + toHexByte(g) + toHexByte(b);
}

function parseHex(hex: string): [number, number, number] | undefined {
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return undefined;
  return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
}

/** A hex byte ("00".."FF") as a 0..1 fraction, or undefined if absent/invalid. */
function parseByteFraction(v: string | undefined): number | undefined {
  if (!v || !/^[0-9a-fA-F]{1,2}$/.test(v)) return undefined;
  return parseInt(v, 16) / 255;
}

const toHexByte = (c: number): string => Math.max(0, Math.min(255, c)).toString(16).padStart(2, "0");

export function parseThemeXml(xmlText: string): Theme {
  const theme: Theme = { colors: new Map() };
  const root = rootEl(parseXml(xmlText, "theme"), "a:theme");
  const elements = root && el(root, "a:themeElements");
  if (!elements) return theme;

  const fontScheme = el(elements, "a:fontScheme");
  if (fontScheme) {
    const major = el(fontScheme, "a:majorFont");
    const minor = el(fontScheme, "a:minorFont");
    const assign = (font: XmlNode | undefined, latin: keyof Theme, ea: keyof Theme, cs: keyof Theme): void => {
      if (!font) return;
      const set = (tag: string, key: keyof Theme): void => {
        const face = typeface(el(font, tag));
        if (face) (theme as Record<keyof Theme, unknown>)[key] = face;
      };
      set("a:latin", latin);
      set("a:ea", ea);
      set("a:cs", cs);
    };
    assign(major, "majorLatin", "majorEastAsia", "majorComplexScript");
    assign(minor, "minorLatin", "minorEastAsia", "minorComplexScript");
  }

  const clrScheme = el(elements, "a:clrScheme");
  if (clrScheme) {
    for (const slot of children(clrScheme)) {
      const name = slot.tagName.replace(/^a:/, "");
      const srgb = el(slot, "a:srgbClr");
      const sys = el(slot, "a:sysClr");
      const hex = (srgb && attr(srgb, "val")) ?? (sys && attr(sys, "lastClr"));
      if (hex) theme.colors.set(name, hex);
    }
  }
  return theme;
}

/** A font-scheme face element's typeface attribute (empty typeface="" → undefined). */
function typeface(face: XmlNode | undefined): string | undefined {
  const t = face && attr(face, "typeface");
  return t || undefined;
}

/** DrawingML a:schemeClr names → clrScheme slots. bg/tx are the clrMap aliases
 *  (Word's default map: bg1→lt1, tx1→dk1, bg2→lt2, tx2→dk2); phClr (a style
 *  placeholder) has no concrete value outside a theme style matrix. */
const SCHEME_CLR_ALIASES: Record<string, string> = { bg1: "lt1", tx1: "dk1", bg2: "lt2", tx2: "dk2" };

/** The concrete hex (no '#', lower-case) of a DrawingML color container — the
 *  element holding one of a:srgbClr / a:schemeClr / a:sysClr (e.g. a:solidFill),
 *  with its color transforms applied (a:lumMod, a:lumOff, a:tint, a:shade). Word's
 *  shape gallery writes theme references ("Accent 1, darker 25%" = accent1 +
 *  lumMod 75000), so a shape's fill/outline is usually NOT an a:srgbClr. Returns
 *  undefined when the color can't be resolved (unknown slot, phClr, a:prstClr). */
export function drawingColorHex(container: XmlNode | undefined, theme: Theme): string | undefined {
  if (!container) return undefined;
  let base: string | undefined;
  let clr: XmlNode | undefined;
  if ((clr = el(container, "a:srgbClr"))) base = attr(clr, "val");
  else if ((clr = el(container, "a:schemeClr"))) {
    const name = attr(clr, "val");
    if (name) base = theme.colors.get(SCHEME_CLR_ALIASES[name] ?? name);
  } else if ((clr = el(container, "a:sysClr"))) base = attr(clr, "lastClr");
  const rgb = base !== undefined ? parseHex(base) : undefined;
  if (!clr || !rgb) return undefined;
  let [r, g, b] = rgb;
  for (const mod of children(clr)) {
    const v = Number(attr(mod, "val"));
    if (!Number.isFinite(v)) continue;
    const f = v / 100000;
    switch (mod.tagName) {
      case "a:lumMod":
      case "a:lumOff": {
        // Luminance transforms work in HSL: L' = L·lumMod + lumOff.
        const [h, s, l] = rgbToHsl(r, g, b);
        const nl = mod.tagName === "a:lumMod" ? l * f : l + f;
        [r, g, b] = hslToRgb(h, s, Math.min(1, Math.max(0, nl)));
        break;
      }
      case "a:shade": // toward black
        [r, g, b] = [r * f, g * f, b * f];
        break;
      case "a:tint": // toward white
        [r, g, b] = [r * f + 255 * (1 - f), g * f + 255 * (1 - f), b * f + 255 * (1 - f)];
        break;
    }
  }
  return (toHexByte(Math.round(r)) + toHexByte(Math.round(g)) + toHexByte(Math.round(b))).toLowerCase();
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const [rn, gn, bn] = [r / 255, g / 255, b / 255];
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === rn ? (gn - bn) / d + (gn < bn ? 6 : 0) : max === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4;
  return [h / 6, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s === 0) return [l * 255, l * 255, l * 255];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue = (t: number): number => {
    const tt = t < 0 ? t + 1 : t > 1 ? t - 1 : t;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return [hue(h + 1 / 3) * 255, hue(h) * 255, hue(h - 1 / 3) * 255];
}
