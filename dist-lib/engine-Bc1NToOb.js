import { g as Oi } from "./blockRegistry-CGgu7-f7.js";
import { B as Ii, a8 as vi, aW as Wi, ai as bt, aE as Wn, _ as Ri, aX as Ct, J as Ti, an as Hi } from "./paintStyle-BQ5I26jn.js";
import { c as _i, f as Qe } from "./lists-BVCy5dMa.js";
import { c as ae, m as Se, f as Ze } from "./metrics-CndqIIzn.js";
import { e as yt, E as Gi } from "./equationLayout-CVRW6qSo.js";
function zi(e, t) {
  const n = {
    pageWidthPx: t.pageWidthPx ?? e.pageWidthPx,
    pageHeightPx: t.pageHeightPx ?? e.pageHeightPx,
    marginPx: t.marginPx ?? e.marginPx
  }, i = t.columns === void 0 ? e.columns : t.columns ?? void 0;
  i && (n.columns = i), t.pageNumberStart !== void 0 && (n.pageNumberStart = t.pageNumberStart);
  const o = t.headerDistancePx ?? e.headerDistancePx;
  o !== void 0 && (n.headerDistancePx = o);
  const s = t.footerDistancePx ?? e.footerDistancePx;
  s !== void 0 && (n.footerDistancePx = s);
  const l = t.pageColorHex ?? e.pageColorHex;
  l !== void 0 && (n.pageColorHex = l);
  const f = t.pageBorders ?? e.pageBorders;
  f !== void 0 && (n.pageBorders = f), t.lineNumbering !== void 0 && (n.lineNumbering = t.lineNumbering);
  for (const a of Ii) {
    const d = t[a] ?? e[a];
    d && (n[a] = d);
  }
  return n;
}
function ji(e) {
  const t = [];
  let n = 0;
  for (let i = 0; i < e.blocks.length; i++) {
    const o = e.blocks[i];
    o.kind === "paragraph" && o.style.sectionBreak && (t.push({
      index: t.length,
      props: zi(e.section, o.style.sectionBreak.props),
      startBlock: n,
      endBlock: i,
      breakType: o.style.sectionBreak.type
    }), n = i + 1);
  }
  return t.push({
    index: t.length,
    props: e.section,
    startBlock: n,
    endBlock: e.blocks.length - 1,
    breakType: e.section.breakType ?? "nextPage"
  }), t;
}
const Ui = [
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "S",
  "B",
  "S",
  "WS",
  "B",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "B",
  "B",
  "B",
  "S",
  "WS",
  "ON",
  "ON",
  "ET",
  "ET",
  "ET",
  "ON",
  "ON",
  "ON",
  "ON",
  "ON",
  "ES",
  "CS",
  "ES",
  "CS",
  "CS",
  "EN",
  "EN",
  "EN",
  "EN",
  "EN",
  "EN",
  "EN",
  "EN",
  "EN",
  "EN",
  "CS",
  "ON",
  "ON",
  "ON",
  "ON",
  "ON",
  "ON",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "ON",
  "ON",
  "ON",
  "ON",
  "ON",
  "ON",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "ON",
  "ON",
  "ON",
  "ON",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "B",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "BN",
  "CS",
  "ON",
  "ET",
  "ET",
  "ET",
  "ET",
  "ON",
  "ON",
  "ON",
  "ON",
  "L",
  "ON",
  "ON",
  "BN",
  "ON",
  "ON",
  "ET",
  "ET",
  "EN",
  "EN",
  "ON",
  "L",
  "ON",
  "ON",
  "ON",
  "EN",
  "L",
  "ON",
  "ON",
  "ON",
  "ON",
  "ON",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "ON",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "ON",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L",
  "L"
], en = [
  [697, 698, "ON"],
  [706, 719, "ON"],
  [722, 735, "ON"],
  [741, 749, "ON"],
  [751, 767, "ON"],
  [768, 879, "NSM"],
  [884, 885, "ON"],
  [894, 894, "ON"],
  [900, 901, "ON"],
  [903, 903, "ON"],
  [1014, 1014, "ON"],
  [1155, 1161, "NSM"],
  [1418, 1418, "ON"],
  [1421, 1422, "ON"],
  [1423, 1423, "ET"],
  [1424, 1424, "R"],
  [1425, 1469, "NSM"],
  [1470, 1470, "R"],
  [1471, 1471, "NSM"],
  [1472, 1472, "R"],
  [1473, 1474, "NSM"],
  [1475, 1475, "R"],
  [1476, 1477, "NSM"],
  [1478, 1478, "R"],
  [1479, 1479, "NSM"],
  [1480, 1535, "R"],
  [1536, 1541, "AN"],
  [1542, 1543, "ON"],
  [1544, 1544, "AL"],
  [1545, 1546, "ET"],
  [1547, 1547, "AL"],
  [1548, 1548, "CS"],
  [1549, 1549, "AL"],
  [1550, 1551, "ON"],
  [1552, 1562, "NSM"],
  [1563, 1610, "AL"],
  [1611, 1631, "NSM"],
  [1632, 1641, "AN"],
  [1642, 1642, "ET"],
  [1643, 1644, "AN"],
  [1645, 1647, "AL"],
  [1648, 1648, "NSM"],
  [1649, 1749, "AL"],
  [1750, 1756, "NSM"],
  [1757, 1757, "AN"],
  [1758, 1758, "ON"],
  [1759, 1764, "NSM"],
  [1765, 1766, "AL"],
  [1767, 1768, "NSM"],
  [1769, 1769, "ON"],
  [1770, 1773, "NSM"],
  [1774, 1775, "AL"],
  [1776, 1785, "EN"],
  [1786, 1808, "AL"],
  [1809, 1809, "NSM"],
  [1810, 1839, "AL"],
  [1840, 1866, "NSM"],
  [1867, 1957, "AL"],
  [1958, 1968, "NSM"],
  [1969, 1983, "AL"],
  [1984, 2026, "R"],
  [2027, 2035, "NSM"],
  [2036, 2037, "R"],
  [2038, 2041, "ON"],
  [2042, 2044, "R"],
  [2045, 2045, "NSM"],
  [2046, 2069, "R"],
  [2070, 2073, "NSM"],
  [2074, 2074, "R"],
  [2075, 2083, "NSM"],
  [2084, 2084, "R"],
  [2085, 2087, "NSM"],
  [2088, 2088, "R"],
  [2089, 2093, "NSM"],
  [2094, 2136, "R"],
  [2137, 2139, "NSM"],
  [2140, 2143, "R"],
  [2144, 2191, "AL"],
  [2192, 2193, "AN"],
  [2194, 2198, "AL"],
  [2199, 2207, "NSM"],
  [2208, 2249, "AL"],
  [2250, 2273, "NSM"],
  [2274, 2274, "AN"],
  [2275, 2306, "NSM"],
  [2362, 2362, "NSM"],
  [2364, 2364, "NSM"],
  [2369, 2376, "NSM"],
  [2381, 2381, "NSM"],
  [2385, 2391, "NSM"],
  [2402, 2403, "NSM"],
  [2433, 2433, "NSM"],
  [2492, 2492, "NSM"],
  [2497, 2500, "NSM"],
  [2509, 2509, "NSM"],
  [2530, 2531, "NSM"],
  [2546, 2547, "ET"],
  [2555, 2555, "ET"],
  [2558, 2558, "NSM"],
  [2561, 2562, "NSM"],
  [2620, 2620, "NSM"],
  [2625, 2626, "NSM"],
  [2631, 2632, "NSM"],
  [2635, 2637, "NSM"],
  [2641, 2641, "NSM"],
  [2672, 2673, "NSM"],
  [2677, 2677, "NSM"],
  [2689, 2690, "NSM"],
  [2748, 2748, "NSM"],
  [2753, 2757, "NSM"],
  [2759, 2760, "NSM"],
  [2765, 2765, "NSM"],
  [2786, 2787, "NSM"],
  [2801, 2801, "ET"],
  [2810, 2815, "NSM"],
  [2817, 2817, "NSM"],
  [2876, 2876, "NSM"],
  [2879, 2879, "NSM"],
  [2881, 2884, "NSM"],
  [2893, 2893, "NSM"],
  [2901, 2902, "NSM"],
  [2914, 2915, "NSM"],
  [2946, 2946, "NSM"],
  [3008, 3008, "NSM"],
  [3021, 3021, "NSM"],
  [3059, 3064, "ON"],
  [3065, 3065, "ET"],
  [3066, 3066, "ON"],
  [3072, 3072, "NSM"],
  [3076, 3076, "NSM"],
  [3132, 3132, "NSM"],
  [3134, 3136, "NSM"],
  [3142, 3144, "NSM"],
  [3146, 3149, "NSM"],
  [3157, 3158, "NSM"],
  [3170, 3171, "NSM"],
  [3192, 3198, "ON"],
  [3201, 3201, "NSM"],
  [3260, 3260, "NSM"],
  [3276, 3277, "NSM"],
  [3298, 3299, "NSM"],
  [3328, 3329, "NSM"],
  [3387, 3388, "NSM"],
  [3393, 3396, "NSM"],
  [3405, 3405, "NSM"],
  [3426, 3427, "NSM"],
  [3457, 3457, "NSM"],
  [3530, 3530, "NSM"],
  [3538, 3540, "NSM"],
  [3542, 3542, "NSM"],
  [3633, 3633, "NSM"],
  [3636, 3642, "NSM"],
  [3647, 3647, "ET"],
  [3655, 3662, "NSM"],
  [3761, 3761, "NSM"],
  [3764, 3772, "NSM"],
  [3784, 3790, "NSM"],
  [3864, 3865, "NSM"],
  [3893, 3893, "NSM"],
  [3895, 3895, "NSM"],
  [3897, 3897, "NSM"],
  [3898, 3901, "ON"],
  [3953, 3966, "NSM"],
  [3968, 3972, "NSM"],
  [3974, 3975, "NSM"],
  [3981, 3991, "NSM"],
  [3993, 4028, "NSM"],
  [4038, 4038, "NSM"],
  [4141, 4144, "NSM"],
  [4146, 4151, "NSM"],
  [4153, 4154, "NSM"],
  [4157, 4158, "NSM"],
  [4184, 4185, "NSM"],
  [4190, 4192, "NSM"],
  [4209, 4212, "NSM"],
  [4226, 4226, "NSM"],
  [4229, 4230, "NSM"],
  [4237, 4237, "NSM"],
  [4253, 4253, "NSM"],
  [4957, 4959, "NSM"],
  [5008, 5017, "ON"],
  [5120, 5120, "ON"],
  [5760, 5760, "WS"],
  [5787, 5788, "ON"],
  [5906, 5908, "NSM"],
  [5938, 5939, "NSM"],
  [5970, 5971, "NSM"],
  [6002, 6003, "NSM"],
  [6068, 6069, "NSM"],
  [6071, 6077, "NSM"],
  [6086, 6086, "NSM"],
  [6089, 6099, "NSM"],
  [6107, 6107, "ET"],
  [6109, 6109, "NSM"],
  [6128, 6137, "ON"],
  [6144, 6154, "ON"],
  [6155, 6157, "NSM"],
  [6158, 6158, "BN"],
  [6159, 6159, "NSM"],
  [6277, 6278, "NSM"],
  [6313, 6313, "NSM"],
  [6432, 6434, "NSM"],
  [6439, 6440, "NSM"],
  [6450, 6450, "NSM"],
  [6457, 6459, "NSM"],
  [6464, 6464, "ON"],
  [6468, 6469, "ON"],
  [6622, 6655, "ON"],
  [6679, 6680, "NSM"],
  [6683, 6683, "NSM"],
  [6742, 6742, "NSM"],
  [6744, 6750, "NSM"],
  [6752, 6752, "NSM"],
  [6754, 6754, "NSM"],
  [6757, 6764, "NSM"],
  [6771, 6780, "NSM"],
  [6783, 6783, "NSM"],
  [6832, 6877, "NSM"],
  [6880, 6891, "NSM"],
  [6912, 6915, "NSM"],
  [6964, 6964, "NSM"],
  [6966, 6970, "NSM"],
  [6972, 6972, "NSM"],
  [6978, 6978, "NSM"],
  [7019, 7027, "NSM"],
  [7040, 7041, "NSM"],
  [7074, 7077, "NSM"],
  [7080, 7081, "NSM"],
  [7083, 7085, "NSM"],
  [7142, 7142, "NSM"],
  [7144, 7145, "NSM"],
  [7149, 7149, "NSM"],
  [7151, 7153, "NSM"],
  [7212, 7219, "NSM"],
  [7222, 7223, "NSM"],
  [7376, 7378, "NSM"],
  [7380, 7392, "NSM"],
  [7394, 7400, "NSM"],
  [7405, 7405, "NSM"],
  [7412, 7412, "NSM"],
  [7416, 7417, "NSM"],
  [7616, 7679, "NSM"],
  [8125, 8125, "ON"],
  [8127, 8129, "ON"],
  [8141, 8143, "ON"],
  [8157, 8159, "ON"],
  [8173, 8175, "ON"],
  [8189, 8190, "ON"],
  [8192, 8202, "WS"],
  [8203, 8205, "BN"],
  [8207, 8207, "R"],
  [8208, 8231, "ON"],
  [8232, 8232, "WS"],
  [8233, 8233, "B"],
  [8234, 8238, "BN"],
  [8239, 8239, "CS"],
  [8240, 8244, "ET"],
  [8245, 8259, "ON"],
  [8260, 8260, "CS"],
  [8261, 8286, "ON"],
  [8287, 8287, "WS"],
  [8288, 8303, "BN"],
  [8304, 8304, "EN"],
  [8308, 8313, "EN"],
  [8314, 8315, "ES"],
  [8316, 8318, "ON"],
  [8320, 8329, "EN"],
  [8330, 8331, "ES"],
  [8332, 8334, "ON"],
  [8352, 8399, "ET"],
  [8400, 8432, "NSM"],
  [8448, 8449, "ON"],
  [8451, 8454, "ON"],
  [8456, 8457, "ON"],
  [8468, 8468, "ON"],
  [8470, 8472, "ON"],
  [8478, 8483, "ON"],
  [8485, 8485, "ON"],
  [8487, 8487, "ON"],
  [8489, 8489, "ON"],
  [8494, 8494, "ET"],
  [8506, 8507, "ON"],
  [8512, 8516, "ON"],
  [8522, 8525, "ON"],
  [8528, 8543, "ON"],
  [8585, 8587, "ON"],
  [8592, 8721, "ON"],
  [8722, 8722, "ES"],
  [8723, 8723, "ET"],
  [8724, 9013, "ON"],
  [9083, 9108, "ON"],
  [9110, 9257, "ON"],
  [9280, 9290, "ON"],
  [9312, 9351, "ON"],
  [9352, 9371, "EN"],
  [9450, 9899, "ON"],
  [9901, 10239, "ON"],
  [10496, 11123, "ON"],
  [11126, 11263, "ON"],
  [11493, 11498, "ON"],
  [11503, 11505, "NSM"],
  [11513, 11519, "ON"],
  [11647, 11647, "NSM"],
  [11744, 11775, "NSM"],
  [11776, 11869, "ON"],
  [11904, 11929, "ON"],
  [11931, 12019, "ON"],
  [12032, 12245, "ON"],
  [12272, 12287, "ON"],
  [12288, 12288, "WS"],
  [12289, 12292, "ON"],
  [12296, 12320, "ON"],
  [12330, 12333, "NSM"],
  [12336, 12336, "ON"],
  [12342, 12343, "ON"],
  [12349, 12351, "ON"],
  [12441, 12442, "NSM"],
  [12443, 12444, "ON"],
  [12448, 12448, "ON"],
  [12539, 12539, "ON"],
  [12736, 12773, "ON"],
  [12783, 12783, "ON"],
  [12829, 12830, "ON"],
  [12880, 12895, "ON"],
  [12924, 12926, "ON"],
  [12977, 12991, "ON"],
  [13004, 13007, "ON"],
  [13175, 13178, "ON"],
  [13278, 13279, "ON"],
  [13311, 13311, "ON"],
  [19904, 19967, "ON"],
  [42128, 42182, "ON"],
  [42509, 42511, "ON"],
  [42607, 42610, "NSM"],
  [42611, 42611, "ON"],
  [42612, 42621, "NSM"],
  [42622, 42623, "ON"],
  [42654, 42655, "NSM"],
  [42736, 42737, "NSM"],
  [42752, 42785, "ON"],
  [42888, 42888, "ON"],
  [43010, 43010, "NSM"],
  [43014, 43014, "NSM"],
  [43019, 43019, "NSM"],
  [43045, 43046, "NSM"],
  [43048, 43051, "ON"],
  [43052, 43052, "NSM"],
  [43064, 43065, "ET"],
  [43124, 43127, "ON"],
  [43204, 43205, "NSM"],
  [43232, 43249, "NSM"],
  [43263, 43263, "NSM"],
  [43302, 43309, "NSM"],
  [43335, 43345, "NSM"],
  [43392, 43394, "NSM"],
  [43443, 43443, "NSM"],
  [43446, 43449, "NSM"],
  [43452, 43453, "NSM"],
  [43493, 43493, "NSM"],
  [43561, 43566, "NSM"],
  [43569, 43570, "NSM"],
  [43573, 43574, "NSM"],
  [43587, 43587, "NSM"],
  [43596, 43596, "NSM"],
  [43644, 43644, "NSM"],
  [43696, 43696, "NSM"],
  [43698, 43700, "NSM"],
  [43703, 43704, "NSM"],
  [43710, 43711, "NSM"],
  [43713, 43713, "NSM"],
  [43756, 43757, "NSM"],
  [43766, 43766, "NSM"],
  [43882, 43883, "ON"],
  [44005, 44005, "NSM"],
  [44008, 44008, "NSM"],
  [44013, 44013, "NSM"],
  [64285, 64285, "R"],
  [64286, 64286, "NSM"],
  [64287, 64296, "R"],
  [64297, 64297, "ES"],
  [64298, 64335, "R"],
  [64336, 64450, "AL"],
  [64451, 64466, "ON"],
  [64467, 64829, "AL"],
  [64830, 64847, "ON"],
  [64848, 64911, "AL"],
  [64912, 64913, "ON"],
  [64914, 64967, "AL"],
  [64968, 64975, "ON"],
  [64976, 65007, "BN"],
  [65008, 65020, "AL"],
  [65021, 65023, "ON"],
  [65024, 65039, "NSM"],
  [65040, 65049, "ON"],
  [65056, 65071, "NSM"],
  [65072, 65103, "ON"],
  [65104, 65104, "CS"],
  [65105, 65105, "ON"],
  [65106, 65106, "CS"],
  [65108, 65108, "ON"],
  [65109, 65109, "CS"],
  [65110, 65118, "ON"],
  [65119, 65119, "ET"],
  [65120, 65121, "ON"],
  [65122, 65123, "ES"],
  [65124, 65126, "ON"],
  [65128, 65128, "ON"],
  [65129, 65130, "ET"],
  [65131, 65131, "ON"],
  [65136, 65278, "AL"],
  [65279, 65279, "BN"],
  [65281, 65282, "ON"],
  [65283, 65285, "ET"],
  [65286, 65290, "ON"],
  [65291, 65291, "ES"],
  [65292, 65292, "CS"],
  [65293, 65293, "ES"],
  [65294, 65295, "CS"],
  [65296, 65305, "EN"],
  [65306, 65306, "CS"],
  [65307, 65312, "ON"],
  [65339, 65344, "ON"],
  [65371, 65381, "ON"],
  [65504, 65505, "ET"],
  [65506, 65508, "ON"],
  [65509, 65510, "ET"],
  [65512, 65518, "ON"],
  [65520, 65528, "BN"],
  [65529, 65533, "ON"],
  [65534, 65535, "BN"],
  [65793, 65793, "ON"],
  [65856, 65932, "ON"],
  [65936, 65948, "ON"],
  [65952, 65952, "ON"],
  [66045, 66045, "NSM"],
  [66272, 66272, "NSM"],
  [66273, 66299, "EN"],
  [66422, 66426, "NSM"],
  [67584, 67870, "R"],
  [67871, 67871, "ON"],
  [67872, 68096, "R"],
  [68097, 68099, "NSM"],
  [68100, 68100, "R"],
  [68101, 68102, "NSM"],
  [68103, 68107, "R"],
  [68108, 68111, "NSM"],
  [68112, 68151, "R"],
  [68152, 68154, "NSM"],
  [68155, 68158, "R"],
  [68159, 68159, "NSM"],
  [68160, 68324, "R"],
  [68325, 68326, "NSM"],
  [68327, 68408, "R"],
  [68409, 68415, "ON"],
  [68416, 68863, "R"],
  [68864, 68899, "AL"],
  [68900, 68903, "NSM"],
  [68904, 68911, "AL"],
  [68912, 68921, "AN"],
  [68922, 68927, "AL"],
  [68928, 68937, "AN"],
  [68938, 68968, "R"],
  [68969, 68973, "NSM"],
  [68974, 68974, "ON"],
  [68975, 69215, "R"],
  [69216, 69246, "AN"],
  [69247, 69290, "R"],
  [69291, 69292, "NSM"],
  [69293, 69311, "R"],
  [69312, 69327, "AL"],
  [69328, 69336, "ON"],
  [69337, 69369, "AL"],
  [69370, 69375, "NSM"],
  [69376, 69423, "R"],
  [69424, 69445, "AL"],
  [69446, 69456, "NSM"],
  [69457, 69487, "AL"],
  [69488, 69505, "R"],
  [69506, 69509, "NSM"],
  [69510, 69631, "R"],
  [69633, 69633, "NSM"],
  [69688, 69702, "NSM"],
  [69714, 69733, "ON"],
  [69744, 69744, "NSM"],
  [69747, 69748, "NSM"],
  [69759, 69761, "NSM"],
  [69811, 69814, "NSM"],
  [69817, 69818, "NSM"],
  [69826, 69826, "NSM"],
  [69888, 69890, "NSM"],
  [69927, 69931, "NSM"],
  [69933, 69940, "NSM"],
  [70003, 70003, "NSM"],
  [70016, 70017, "NSM"],
  [70070, 70078, "NSM"],
  [70089, 70092, "NSM"],
  [70095, 70095, "NSM"],
  [70191, 70193, "NSM"],
  [70196, 70196, "NSM"],
  [70198, 70199, "NSM"],
  [70206, 70206, "NSM"],
  [70209, 70209, "NSM"],
  [70367, 70367, "NSM"],
  [70371, 70378, "NSM"],
  [70400, 70401, "NSM"],
  [70459, 70460, "NSM"],
  [70464, 70464, "NSM"],
  [70502, 70508, "NSM"],
  [70512, 70516, "NSM"],
  [70587, 70592, "NSM"],
  [70606, 70606, "NSM"],
  [70608, 70608, "NSM"],
  [70610, 70610, "NSM"],
  [70625, 70626, "NSM"],
  [70712, 70719, "NSM"],
  [70722, 70724, "NSM"],
  [70726, 70726, "NSM"],
  [70750, 70750, "NSM"],
  [70835, 70840, "NSM"],
  [70842, 70842, "NSM"],
  [70847, 70848, "NSM"],
  [70850, 70851, "NSM"],
  [71090, 71093, "NSM"],
  [71100, 71101, "NSM"],
  [71103, 71104, "NSM"],
  [71132, 71133, "NSM"],
  [71219, 71226, "NSM"],
  [71229, 71229, "NSM"],
  [71231, 71232, "NSM"],
  [71264, 71276, "ON"],
  [71339, 71339, "NSM"],
  [71341, 71341, "NSM"],
  [71344, 71349, "NSM"],
  [71351, 71351, "NSM"],
  [71453, 71453, "NSM"],
  [71455, 71455, "NSM"],
  [71458, 71461, "NSM"],
  [71463, 71467, "NSM"],
  [71727, 71735, "NSM"],
  [71737, 71738, "NSM"],
  [71995, 71996, "NSM"],
  [71998, 71998, "NSM"],
  [72003, 72003, "NSM"],
  [72148, 72151, "NSM"],
  [72154, 72155, "NSM"],
  [72160, 72160, "NSM"],
  [72193, 72198, "NSM"],
  [72201, 72202, "NSM"],
  [72243, 72248, "NSM"],
  [72251, 72254, "NSM"],
  [72263, 72263, "NSM"],
  [72273, 72278, "NSM"],
  [72281, 72283, "NSM"],
  [72330, 72342, "NSM"],
  [72344, 72345, "NSM"],
  [72544, 72544, "NSM"],
  [72546, 72548, "NSM"],
  [72550, 72550, "NSM"],
  [72752, 72758, "NSM"],
  [72760, 72765, "NSM"],
  [72850, 72871, "NSM"],
  [72874, 72880, "NSM"],
  [72882, 72883, "NSM"],
  [72885, 72886, "NSM"],
  [73009, 73014, "NSM"],
  [73018, 73018, "NSM"],
  [73020, 73021, "NSM"],
  [73023, 73029, "NSM"],
  [73031, 73031, "NSM"],
  [73104, 73105, "NSM"],
  [73109, 73109, "NSM"],
  [73111, 73111, "NSM"],
  [73459, 73460, "NSM"],
  [73472, 73473, "NSM"],
  [73526, 73530, "NSM"],
  [73536, 73536, "NSM"],
  [73538, 73538, "NSM"],
  [73562, 73562, "NSM"],
  [73685, 73692, "ON"],
  [73693, 73696, "ET"],
  [73697, 73713, "ON"],
  [78912, 78912, "NSM"],
  [78919, 78933, "NSM"],
  [90398, 90409, "NSM"],
  [90413, 90415, "NSM"],
  [92912, 92916, "NSM"],
  [92976, 92982, "NSM"],
  [94031, 94031, "NSM"],
  [94095, 94098, "NSM"],
  [94178, 94178, "ON"],
  [94180, 94180, "NSM"],
  [113821, 113822, "NSM"],
  [113824, 113827, "BN"],
  [117760, 117973, "ON"],
  [118e3, 118009, "EN"],
  [118010, 118012, "ON"],
  [118016, 118451, "ON"],
  [118458, 118480, "ON"],
  [118496, 118512, "ON"],
  [118528, 118573, "NSM"],
  [118576, 118598, "NSM"],
  [119143, 119145, "NSM"],
  [119155, 119162, "BN"],
  [119163, 119170, "NSM"],
  [119173, 119179, "NSM"],
  [119210, 119213, "NSM"],
  [119273, 119274, "ON"],
  [119296, 119361, "ON"],
  [119362, 119364, "NSM"],
  [119365, 119365, "ON"],
  [119552, 119638, "ON"],
  [120513, 120513, "ON"],
  [120539, 120539, "ON"],
  [120571, 120571, "ON"],
  [120597, 120597, "ON"],
  [120629, 120629, "ON"],
  [120655, 120655, "ON"],
  [120687, 120687, "ON"],
  [120713, 120713, "ON"],
  [120745, 120745, "ON"],
  [120771, 120771, "ON"],
  [120782, 120831, "EN"],
  [121344, 121398, "NSM"],
  [121403, 121452, "NSM"],
  [121461, 121461, "NSM"],
  [121476, 121476, "NSM"],
  [121499, 121503, "NSM"],
  [121505, 121519, "NSM"],
  [122880, 122886, "NSM"],
  [122888, 122904, "NSM"],
  [122907, 122913, "NSM"],
  [122915, 122916, "NSM"],
  [122918, 122922, "NSM"],
  [123023, 123023, "NSM"],
  [123184, 123190, "NSM"],
  [123566, 123566, "NSM"],
  [123628, 123631, "NSM"],
  [123647, 123647, "ET"],
  [124140, 124143, "NSM"],
  [124398, 124399, "NSM"],
  [124643, 124643, "NSM"],
  [124646, 124646, "NSM"],
  [124654, 124655, "NSM"],
  [124661, 124661, "NSM"],
  [124928, 125135, "R"],
  [125136, 125142, "NSM"],
  [125143, 125251, "R"],
  [125252, 125258, "NSM"],
  [125259, 126063, "R"],
  [126064, 126143, "AL"],
  [126144, 126207, "R"],
  [126208, 126287, "AL"],
  [126288, 126463, "R"],
  [126464, 126703, "AL"],
  [126704, 126705, "ON"],
  [126706, 126719, "AL"],
  [126720, 126975, "R"],
  [126976, 127019, "ON"],
  [127024, 127123, "ON"],
  [127136, 127150, "ON"],
  [127153, 127167, "ON"],
  [127169, 127183, "ON"],
  [127185, 127221, "ON"],
  [127232, 127242, "EN"],
  [127243, 127247, "ON"],
  [127279, 127279, "ON"],
  [127338, 127343, "ON"],
  [127405, 127405, "ON"],
  [127584, 127589, "ON"],
  [127744, 128728, "ON"],
  [128732, 128748, "ON"],
  [128752, 128764, "ON"],
  [128768, 128985, "ON"],
  [128992, 129003, "ON"],
  [129008, 129008, "ON"],
  [129024, 129035, "ON"],
  [129040, 129095, "ON"],
  [129104, 129113, "ON"],
  [129120, 129159, "ON"],
  [129168, 129197, "ON"],
  [129200, 129211, "ON"],
  [129216, 129217, "ON"],
  [129232, 129240, "ON"],
  [129280, 129623, "ON"],
  [129632, 129645, "ON"],
  [129648, 129660, "ON"],
  [129664, 129674, "ON"],
  [129678, 129734, "ON"],
  [129736, 129736, "ON"],
  [129741, 129756, "ON"],
  [129759, 129770, "ON"],
  [129775, 129784, "ON"],
  [129792, 129938, "ON"],
  [129940, 130031, "ON"],
  [130032, 130041, "EN"],
  [130042, 130042, "ON"],
  [131070, 131071, "BN"],
  [196606, 196607, "BN"],
  [262142, 262143, "BN"],
  [327678, 327679, "BN"],
  [393214, 393215, "BN"],
  [458750, 458751, "BN"],
  [524286, 524287, "BN"],
  [589822, 589823, "BN"],
  [655358, 655359, "BN"],
  [720894, 720895, "BN"],
  [786430, 786431, "BN"],
  [851966, 851967, "BN"],
  [917502, 917759, "BN"],
  [917760, 917999, "NSM"],
  [918e3, 921599, "BN"],
  [983038, 983039, "BN"],
  [1048574, 1048575, "BN"],
  [1114110, 1114111, "BN"]
];
function qi(e) {
  if (e <= 255)
    return Ui[e];
  let t = 0, n = en.length - 1;
  for (; t <= n; ) {
    const i = t + n >> 1, o = en[i];
    if (e < o[0]) {
      n = i - 1;
      continue;
    }
    if (e > o[1]) {
      t = i + 1;
      continue;
    }
    return o[2];
  }
  return "L";
}
function Ki(e, t) {
  const n = e.length;
  if (n === 0)
    return null;
  const i = new Array(n);
  let o = !1;
  for (let c = 0; c < n; ) {
    const r = e.charCodeAt(c);
    let h = r, u = 1;
    if (r >= 55296 && r <= 56319 && c + 1 < n) {
      const F = e.charCodeAt(c + 1);
      F >= 56320 && F <= 57343 && (h = (r - 55296 << 10) + (F - 56320) + 65536, u = 2);
    }
    const k = qi(h);
    (k === "R" || k === "AL" || k === "AN") && (o = !0);
    for (let F = 0; F < u; F++)
      i[c + F] = k;
    c += u;
  }
  if (!o)
    return null;
  let s = t === 0 || t === 1 ? t : 0;
  if (t !== 0 && t !== 1)
    for (let c = 0; c < n; c++) {
      const r = i[c];
      if (r === "L") {
        s = 0;
        break;
      }
      if (r === "R" || r === "AL") {
        s = 1;
        break;
      }
    }
  const l = new Int8Array(n);
  for (let c = 0; c < n; c++)
    l[c] = s;
  const f = s & 1 ? "R" : "L", a = f;
  let d = a;
  for (let c = 0; c < n; c++)
    i[c] === "NSM" ? i[c] = d : d = i[c];
  d = a;
  for (let c = 0; c < n; c++) {
    const r = i[c];
    r === "EN" ? i[c] = d === "AL" ? "AN" : "EN" : (r === "R" || r === "L" || r === "AL") && (d = r);
  }
  for (let c = 0; c < n; c++)
    i[c] === "AL" && (i[c] = "R");
  for (let c = 1; c < n - 1; c++)
    i[c] === "ES" && i[c - 1] === "EN" && i[c + 1] === "EN" && (i[c] = "EN"), i[c] === "CS" && (i[c - 1] === "EN" || i[c - 1] === "AN") && i[c + 1] === i[c - 1] && (i[c] = i[c - 1]);
  for (let c = 0; c < n; c++) {
    if (i[c] !== "EN")
      continue;
    let r;
    for (r = c - 1; r >= 0 && i[r] === "ET"; r--)
      i[r] = "EN";
    for (r = c + 1; r < n && i[r] === "ET"; r++)
      i[r] = "EN";
  }
  for (let c = 0; c < n; c++) {
    const r = i[c];
    (r === "WS" || r === "ES" || r === "ET" || r === "CS") && (i[c] = "ON");
  }
  d = a;
  for (let c = 0; c < n; c++) {
    const r = i[c];
    r === "EN" ? i[c] = d === "L" ? "L" : "EN" : (r === "R" || r === "L") && (d = r);
  }
  for (let c = 0; c < n; c++) {
    if (i[c] !== "ON")
      continue;
    let r = c + 1;
    for (; r < n && i[r] === "ON"; )
      r++;
    const h = c > 0 ? i[c - 1] : a, u = r < n ? i[r] : a, k = h !== "L" ? "R" : "L";
    if (k === (u !== "L" ? "R" : "L"))
      for (let w = c; w < r; w++)
        i[w] = k;
    c = r - 1;
  }
  for (let c = 0; c < n; c++)
    i[c] === "ON" && (i[c] = f);
  for (let c = 0; c < n; c++) {
    const r = i[c];
    (l[c] & 1) === 0 ? r === "R" ? l[c]++ : (r === "AN" || r === "EN") && (l[c] += 2) : (r === "L" || r === "AN" || r === "EN") && l[c]++;
  }
  return l;
}
function Rn(e, t, n) {
  const i = Ki(e, n);
  if (i === null)
    return null;
  const o = new Int8Array(t.length);
  for (let s = 0; s < t.length; s++)
    o[s] = i[t[s]];
  return o;
}
const Yi = /[ \t\n\r\f]+/g, Xi = /[\t\n\r\f]| {2,}|^ | $/;
function $i(e) {
  const t = e ?? "normal";
  return t === "pre-wrap" ? { mode: t, preserveOrdinarySpaces: !0, preserveHardBreaks: !0 } : { mode: t, preserveOrdinarySpaces: !1, preserveHardBreaks: !1 };
}
function Ji(e) {
  if (!Xi.test(e))
    return e;
  let t = e.replace(Yi, " ");
  return t.charCodeAt(0) === 32 && (t = t.slice(1)), t.length > 0 && t.charCodeAt(t.length - 1) === 32 && (t = t.slice(0, -1)), t;
}
function Qi(e) {
  return /[\r\f]/.test(e) ? e.replace(/\r\n/g, `
`).replace(/[\r\f]/g, `
`) : e;
}
let He = null, Nt;
function Vi() {
  return He === null && (He = new Intl.Segmenter(Nt, { granularity: "word" })), He;
}
function Zi() {
  He = null;
}
function es(e) {
  const t = e && e.length > 0 ? e : void 0;
  Nt !== t && (Nt = t, He = null);
}
const ts = /\p{Script=Arabic}/u, ye = /\p{M}/u, wt = /\p{Nd}/u;
function tn(e) {
  return ts.test(e);
}
function nn(e) {
  return e >= 19968 && e <= 40959 || e >= 13312 && e <= 19903 || e >= 131072 && e <= 173791 || e >= 173824 && e <= 177983 || e >= 177984 && e <= 178207 || e >= 178208 && e <= 183983 || e >= 183984 && e <= 191471 || e >= 191472 && e <= 192093 || e >= 194560 && e <= 195103 || e >= 196608 && e <= 201551 || e >= 201552 && e <= 205743 || e >= 205744 && e <= 210041 || e >= 63744 && e <= 64255 || e >= 12288 && e <= 12351 || e >= 12352 && e <= 12447 || e >= 12448 && e <= 12543 || e >= 12592 && e <= 12687 || e >= 44032 && e <= 55215 || e >= 65280 && e <= 65519;
}
function de(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e.charCodeAt(t);
    if (!(n < 12288)) {
      if (n >= 55296 && n <= 56319 && t + 1 < e.length) {
        const i = e.charCodeAt(t + 1);
        if (i >= 56320 && i <= 57343) {
          const o = (n - 55296 << 10) + (i - 56320) + 65536;
          if (nn(o))
            return !0;
          t++;
          continue;
        }
      }
      if (nn(n))
        return !0;
    }
  }
  return !1;
}
function ns(e) {
  const t = ze(e);
  return t !== null && (Dt.has(t) || Ce.has(t));
}
const is = /* @__PURE__ */ new Set([
  " ",
  " ",
  "⁠",
  "\uFEFF"
]), ss = /* @__PURE__ */ new Set([
  "-",
  "‐",
  "–",
  "—"
]);
function os(e) {
  const t = ze(e);
  return t !== null && is.has(t);
}
function rs(e) {
  const t = ze(e);
  return t !== null && ss.has(t);
}
function Tn(e, t) {
  return os(e) ? !1 : t ? !(ns(e) || rs(e)) : !0;
}
const Dt = /* @__PURE__ */ new Set([
  "，",
  "．",
  "！",
  "：",
  "；",
  "？",
  "、",
  "。",
  "・",
  "）",
  "〕",
  "〉",
  "》",
  "」",
  "』",
  "】",
  "〗",
  "〙",
  "〛",
  "ー",
  "々",
  "〻",
  "ゝ",
  "ゞ",
  "ヽ",
  "ヾ"
]), ot = /* @__PURE__ */ new Set([
  '"',
  "(",
  "[",
  "{",
  "¡",
  "¿",
  "“",
  "‘",
  "‚",
  "„",
  "«",
  "‹",
  "⸘",
  "（",
  "〔",
  "〈",
  "《",
  "「",
  "『",
  "【",
  "〖",
  "〘",
  "〚"
]), Lt = /* @__PURE__ */ new Set([
  "'",
  "’"
]), Ce = /* @__PURE__ */ new Set([
  ".",
  ",",
  "!",
  "?",
  ":",
  ";",
  "،",
  "؛",
  "؟",
  "।",
  "॥",
  "၊",
  "။",
  "၌",
  "၍",
  "၏",
  ")",
  "]",
  "}",
  "%",
  '"',
  "”",
  "’",
  "»",
  "›",
  "…"
]), ls = /* @__PURE__ */ new Set([
  ":",
  ".",
  "،",
  "؛"
]), cs = /* @__PURE__ */ new Set([
  "၏"
]), xs = /* @__PURE__ */ new Set([
  "”",
  "’",
  "»",
  "›",
  "」",
  "』",
  "】",
  "》",
  "〉",
  "〕",
  "）"
]);
function as(e) {
  if (Pt(e))
    return !0;
  let t = !1;
  for (const n of e) {
    if (Ce.has(n) || lt(n)) {
      t = !0;
      continue;
    }
    if (!(t && ye.test(n)))
      return !1;
  }
  return t;
}
function fs(e) {
  for (const t of e)
    if (!Dt.has(t) && !Ce.has(t))
      return !1;
  return e.length > 0;
}
function us(e) {
  if (Pt(e))
    return !0;
  for (const t of e)
    if (!ot.has(t) && !Lt.has(t) && !ye.test(t) && !lt(t))
      return !1;
  return e.length > 0;
}
function Pt(e) {
  let t = !1;
  for (const n of e)
    if (!(n === "\\" || ye.test(n))) {
      if (ot.has(n) || Ce.has(n) || Lt.has(n)) {
        t = !0;
        continue;
      }
      return !1;
    }
  return t;
}
function rt(e, t) {
  const n = t - 1;
  if (n <= 0)
    return Math.max(n, 0);
  const i = e.charCodeAt(n);
  if (i < 56320 || i > 57343)
    return n;
  const o = n - 1;
  if (o < 0)
    return n;
  const s = e.charCodeAt(o);
  return s >= 55296 && s <= 56319 ? o : n;
}
function ze(e) {
  if (e.length === 0)
    return null;
  const t = rt(e, e.length);
  return e.slice(t);
}
function hs(e) {
  for (const t of e)
    if (!ye.test(t))
      return t;
  return null;
}
function ds(e) {
  for (let t = e.length; t > 0; ) {
    const n = rt(e, t), i = e.slice(n, t);
    if (!ye.test(i))
      return i;
    t = n;
  }
  return null;
}
const gs = [
  36,
  37,
  43,
  43,
  92,
  92,
  162,
  165,
  176,
  177,
  1423,
  1423,
  1545,
  1547,
  1642,
  1642,
  2046,
  2047,
  2546,
  2547,
  2553,
  2555,
  2801,
  2801,
  3065,
  3065,
  3449,
  3449,
  3647,
  3647,
  6107,
  6107,
  8240,
  8247,
  8279,
  8279,
  8352,
  8399,
  8451,
  8451,
  8457,
  8457,
  8470,
  8470,
  8722,
  8723,
  43064,
  43064,
  65020,
  65020,
  65129,
  65130,
  65284,
  65285,
  65504,
  65505,
  65509,
  65510,
  73693,
  73696,
  123647,
  123647,
  126124,
  126124,
  126128,
  126128
];
function ps(e, t) {
  for (let n = 0; n < t.length; n += 2)
    if (e >= t[n] && e <= t[n + 1])
      return !0;
  return !1;
}
function lt(e) {
  const t = e.codePointAt(0);
  return t !== void 0 && ps(t, gs);
}
function Fs(e) {
  const t = ds(e);
  return t !== null && lt(t);
}
function ms(e) {
  const t = hs(e);
  return t !== null && wt.test(t);
}
function Ns(e) {
  const t = Array.from(e);
  let n = t.length;
  for (; n > 0; ) {
    const i = t[n - 1];
    if (ye.test(i)) {
      n--;
      continue;
    }
    if (ot.has(i) || Lt.has(i)) {
      n--;
      continue;
    }
    break;
  }
  return n <= 0 || n === t.length ? null : {
    head: t.slice(0, n).join(""),
    tail: t.slice(n).join("")
  };
}
function Ss(e, t, n) {
  return n === "text" && !t && e.length === 1 && e !== "-" && e !== "—" ? e : null;
}
function sn(e, t, n, i) {
  const o = t[i], s = e[i];
  if (o == null)
    return s;
  const l = n[i];
  if (s.length === l)
    return s;
  const f = o.repeat(l);
  return e[i] = f, f;
}
function on(e, t) {
  return e && t !== null && ls.has(t);
}
function ks(e) {
  const t = ze(e);
  return t !== null && cs.has(t);
}
function As(e) {
  if (e.length < 2 || e[0] !== " ")
    return null;
  const t = e.slice(1);
  return /^\p{M}+$/u.test(t) ? { space: " ", marks: t } : null;
}
function St(e) {
  let t = e.length;
  for (; t > 0; ) {
    const n = rt(e, t), i = e.slice(n, t);
    if (xs.has(i))
      return !0;
    if (!Ce.has(i))
      return !1;
    t = n;
  }
  return !1;
}
function Es(e, t) {
  if (t.preserveOrdinarySpaces || t.preserveHardBreaks) {
    if (e === " ")
      return "preserved-space";
    if (e === "	")
      return "tab";
    if (t.preserveHardBreaks && e === `
`)
      return "hard-break";
  }
  return e === " " ? "space" : e === " " || e === " " || e === "⁠" || e === "\uFEFF" ? "glue" : e === "​" ? "zero-width-break" : e === "­" ? "soft-hyphen" : "text";
}
const Ms = /[\x20\t\n\xA0\xAD\u200B\u202F\u2060\uFEFF]/;
function Fe(e) {
  return e.length === 1 ? e[0] : e.join("");
}
function Bs(e, t) {
  const n = [];
  for (let i = e.length - 1; i >= 0; i--)
    n.push(e[i]);
  return n.push(t), Fe(n);
}
function bs(e, t, n, i) {
  if (!Ms.test(e))
    return [{ text: e, isWordLike: t, kind: "text", start: n }];
  const o = [];
  let s = null, l = [], f = n, a = !1, d = 0;
  for (const c of e) {
    const r = Es(c, i), h = r === "text" && t;
    if (s !== null && r === s && h === a) {
      l.push(c), d += c.length;
      continue;
    }
    s !== null && o.push({
      text: Fe(l),
      isWordLike: a,
      kind: s,
      start: f
    }), s = r, l = [c], f = n + d, a = h, d += c.length;
  }
  return s !== null && o.push({
    text: Fe(l),
    isWordLike: a,
    kind: s,
    start: f
  }), o;
}
function kt(e) {
  return e === "space" || e === "preserved-space" || e === "zero-width-break" || e === "hard-break";
}
const Cs = /^[A-Za-z][A-Za-z0-9+.-]*:$/;
function ys(e, t) {
  const n = e.texts[t];
  return n.startsWith("www.") ? !0 : Cs.test(n) && t + 1 < e.len && e.kinds[t + 1] === "text" && e.texts[t + 1] === "//";
}
function ws(e) {
  return e.includes("?") && (e.includes("://") || e.startsWith("www."));
}
function Ds(e) {
  const t = e.texts.slice(), n = e.isWordLike.slice(), i = e.kinds.slice(), o = e.starts.slice();
  for (let l = 0; l < e.len; l++) {
    if (i[l] !== "text" || !ys(e, l))
      continue;
    const f = [t[l]];
    let a = l + 1;
    for (; a < e.len && !kt(i[a]); ) {
      f.push(t[a]), n[l] = !0;
      const d = t[a].includes("?");
      if (i[a] = "text", t[a] = "", a++, d)
        break;
    }
    t[l] = Fe(f);
  }
  let s = 0;
  for (let l = 0; l < t.length; l++) {
    const f = t[l];
    f.length !== 0 && (s !== l && (t[s] = f, n[s] = n[l], i[s] = i[l], o[s] = o[l]), s++);
  }
  return t.length = s, n.length = s, i.length = s, o.length = s, {
    len: s,
    texts: t,
    isWordLike: n,
    kinds: i,
    starts: o
  };
}
function Ls(e) {
  const t = [], n = [], i = [], o = [];
  for (let s = 0; s < e.len; s++) {
    const l = e.texts[s];
    if (t.push(l), n.push(e.isWordLike[s]), i.push(e.kinds[s]), o.push(e.starts[s]), !ws(l))
      continue;
    const f = s + 1;
    if (f >= e.len || kt(e.kinds[f]))
      continue;
    const a = [], d = e.starts[f];
    let c = f;
    for (; c < e.len && !kt(e.kinds[c]); )
      a.push(e.texts[c]), c++;
    a.length > 0 && (t.push(Fe(a)), n.push(!0), i.push("text"), o.push(d), s = c - 1);
  }
  return {
    len: t.length,
    texts: t,
    isWordLike: n,
    kinds: i,
    starts: o
  };
}
const Ps = /* @__PURE__ */ new Set([
  ":",
  "-",
  "/",
  "×",
  ",",
  ".",
  "+",
  "–",
  "—"
]), Os = /* @__PURE__ */ new Set([".", ",", ":", ";"]);
function rn(e) {
  for (let t = e.length; t > 0; ) {
    const n = rt(e, t), i = e.slice(n, t);
    if (ye.test(i)) {
      t = n;
      continue;
    }
    return Os.has(i) || lt(i);
  }
  return !1;
}
function Is(e, t) {
  return t && !de(e);
}
function Hn(e) {
  for (const t of e)
    if (wt.test(t))
      return !0;
  return !1;
}
function et(e) {
  if (e.length === 0)
    return !1;
  for (const t of e)
    if (!(wt.test(t) || Ps.has(t)))
      return !1;
  return !0;
}
function vs(e) {
  const t = [], n = [], i = [], o = [];
  for (let s = 0; s < e.len; s++) {
    const l = e.texts[s], f = e.kinds[s];
    if (f === "text" && et(l) && Hn(l)) {
      const a = [l];
      let d = s + 1;
      for (; d < e.len && e.kinds[d] === "text" && et(e.texts[d]); )
        a.push(e.texts[d]), d++;
      t.push(Fe(a)), n.push(!0), i.push("text"), o.push(e.starts[s]), s = d - 1;
      continue;
    }
    t.push(l), n.push(e.isWordLike[s]), i.push(f), o.push(e.starts[s]);
  }
  return {
    len: t.length,
    texts: t,
    isWordLike: n,
    kinds: i,
    starts: o
  };
}
function Ws(e) {
  const t = [], n = [], i = [], o = [];
  for (let s = 0; s < e.len; s++) {
    const l = e.texts[s], f = e.kinds[s], a = e.isWordLike[s];
    if (f === "text" && rn(l) && (a || Fs(l)) && !de(l)) {
      const d = [l];
      let c = !0, r = s + 1;
      for (; c && r < e.len && e.kinds[r] === "text" && Is(e.texts[r], e.isWordLike[r]); ) {
        const h = e.texts[r];
        d.push(h), c = rn(h), r++;
      }
      t.push(Fe(d)), n.push(!0), i.push("text"), o.push(e.starts[s]), s = r - 1;
      continue;
    }
    t.push(l), n.push(a), i.push(f), o.push(e.starts[s]);
  }
  return {
    len: t.length,
    texts: t,
    isWordLike: n,
    kinds: i,
    starts: o
  };
}
function Rs(e) {
  const t = [], n = [], i = [], o = [];
  for (let s = 0; s < e.len; s++) {
    const l = e.texts[s];
    if (e.kinds[s] === "text" && l.includes("-")) {
      const f = l.split("-");
      let a = f.length > 1;
      for (let d = 0; d < f.length; d++) {
        const c = f[d];
        if (!a)
          break;
        (c.length === 0 || !Hn(c) || !et(c)) && (a = !1);
      }
      if (a) {
        let d = 0;
        for (let c = 0; c < f.length; c++) {
          const r = f[c], h = c < f.length - 1 ? `${r}-` : r;
          t.push(h), n.push(!0), i.push("text"), o.push(e.starts[s] + d), d += h.length;
        }
        continue;
      }
    }
    t.push(l), n.push(e.isWordLike[s]), i.push(e.kinds[s]), o.push(e.starts[s]);
  }
  return {
    len: t.length,
    texts: t,
    isWordLike: n,
    kinds: i,
    starts: o
  };
}
function Ts(e) {
  const t = [], n = [], i = [], o = [];
  let s = 0;
  for (; s < e.len; ) {
    const l = [e.texts[s]];
    let f = e.isWordLike[s], a = e.kinds[s], d = e.starts[s];
    if (a === "glue") {
      const c = [l[0]], r = d;
      for (s++; s < e.len && e.kinds[s] === "glue"; )
        c.push(e.texts[s]), s++;
      const h = Fe(c);
      if (s < e.len && e.kinds[s] === "text")
        l[0] = h, l.push(e.texts[s]), f = e.isWordLike[s], a = "text", d = r, s++;
      else {
        t.push(h), n.push(!1), i.push("glue"), o.push(r);
        continue;
      }
    } else
      s++;
    if (a === "text")
      for (; s < e.len && e.kinds[s] === "glue"; ) {
        const c = [];
        for (; s < e.len && e.kinds[s] === "glue"; )
          c.push(e.texts[s]), s++;
        const r = Fe(c);
        if (s < e.len && e.kinds[s] === "text") {
          l.push(r, e.texts[s]), f = f || e.isWordLike[s], s++;
          continue;
        }
        l.push(r);
      }
    t.push(Fe(l)), n.push(f), i.push(a), o.push(d);
  }
  return {
    len: t.length,
    texts: t,
    isWordLike: n,
    kinds: i,
    starts: o
  };
}
function Hs(e) {
  const t = e.texts.slice(), n = e.isWordLike.slice(), i = e.kinds.slice(), o = e.starts.slice();
  for (let s = 0; s < t.length - 1; s++) {
    if (i[s] !== "text" || i[s + 1] !== "text" || !de(t[s]) || !de(t[s + 1]))
      continue;
    const l = Ns(t[s]);
    l !== null && (t[s] = l.head, t[s + 1] = l.tail + t[s + 1], o[s + 1] = o[s] + l.head.length);
  }
  return {
    len: t.length,
    texts: t,
    isWordLike: n,
    kinds: i,
    starts: o
  };
}
function _s(e, t, n) {
  const i = Vi();
  let o = 0;
  const s = [], l = [], f = [], a = [], d = [], c = [], r = [], h = [], u = [], k = [], F = [], w = [];
  for (const M of i.segment(e))
    for (const y of bs(M.segment, M.isWordLike ?? !1, M.index, n)) {
      let L = function() {
        c[C] !== null && (l[C] = [
          sn(s, c, r, C)
        ], c[C] = null), l[C].push(y.text), f[C] = f[C] || y.isWordLike, h[C] = h[C] || U, u[C] = u[C] || I, k[C] = E, F[C] = v, w[C] = on(u[C], z);
      };
      const T = y.kind === "text", B = Ss(y.text, y.isWordLike, y.kind), U = de(y.text), I = tn(y.text), z = ze(y.text), E = St(y.text), v = ks(y.text), C = o - 1;
      t.carryCJKAfterClosingQuote && T && o > 0 && a[C] === "text" && U && h[C] && k[C] || T && o > 0 && a[C] === "text" && fs(y.text) && h[C] || T && o > 0 && a[C] === "text" && F[C] ? L() : T && o > 0 && a[C] === "text" && y.isWordLike && I && w[C] ? (L(), f[C] = !0) : B !== null && o > 0 && a[C] === "text" && c[C] === B ? r[C] = (r[C] ?? 1) + 1 : T && !y.isWordLike && o > 0 && a[C] === "text" && !h[C] && (as(y.text) || y.text === "-" && f[C]) ? L() : (s[o] = y.text, l[o] = [y.text], f[o] = y.isWordLike, a[o] = y.kind, d[o] = y.start, c[o] = B, r[o] = B === null ? 0 : 1, h[o] = U, u[o] = I, k[o] = E, F[o] = v, w[o] = on(I, z), o++);
    }
  for (let M = 0; M < o; M++) {
    if (c[M] !== null) {
      s[M] = sn(s, c, r, M);
      continue;
    }
    s[M] = Fe(l[M]);
  }
  for (let M = 1; M < o; M++)
    a[M] === "text" && !f[M] && Pt(s[M]) && a[M - 1] === "text" && !h[M - 1] && (s[M - 1] += s[M], f[M - 1] = f[M - 1] || f[M], s[M] = "");
  const m = Array.from({ length: o }, () => null);
  let _ = -1;
  for (let M = o - 1; M >= 0; M--) {
    const y = s[M];
    if (y.length !== 0) {
      if (a[M] === "text" && !f[M] && _ >= 0 && a[_] === "text" && (us(y) || y === "-" && ms(s[_]))) {
        const T = m[_] ?? [];
        T.push(y), m[_] = T, d[_] = d[M], s[M] = "";
        continue;
      }
      _ = M;
    }
  }
  for (let M = 0; M < o; M++) {
    const y = m[M];
    y != null && (s[M] = Bs(y, s[M]));
  }
  let R = 0;
  for (let M = 0; M < o; M++) {
    const y = s[M];
    y.length !== 0 && (R !== M && (s[R] = y, f[R] = f[M], a[R] = a[M], d[R] = d[M]), R++);
  }
  s.length = R, f.length = R, a.length = R, d.length = R;
  const D = Ts({
    len: R,
    texts: s,
    isWordLike: f,
    kinds: a,
    starts: d
  }), O = Hs(Ws(Rs(vs(Ls(Ds(D))))));
  for (let M = 0; M < O.len - 1; M++) {
    const y = As(O.texts[M]);
    y !== null && (O.kinds[M] !== "space" && O.kinds[M] !== "preserved-space" || O.kinds[M + 1] !== "text" || !tn(O.texts[M + 1]) || (O.texts[M] = y.space, O.isWordLike[M] = !1, O.kinds[M] = O.kinds[M] === "preserved-space" ? "preserved-space" : "space", O.texts[M + 1] = y.marks + O.texts[M + 1], O.starts[M + 1] = O.starts[M] + y.space.length));
  }
  return O;
}
function Gs(e, t) {
  if (e.len === 0)
    return [];
  if (!t.preserveHardBreaks)
    return [{
      startSegmentIndex: 0,
      endSegmentIndex: e.len,
      consumedEndSegmentIndex: e.len
    }];
  const n = [];
  let i = 0;
  for (let o = 0; o < e.len; o++)
    e.kinds[o] === "hard-break" && (n.push({
      startSegmentIndex: i,
      endSegmentIndex: o,
      consumedEndSegmentIndex: o + 1
    }), i = o + 1);
  return i < e.len && n.push({
    startSegmentIndex: i,
    endSegmentIndex: e.len,
    consumedEndSegmentIndex: e.len
  }), n;
}
function zs(e, t, n) {
  if (t.len <= 1)
    return t;
  const i = [], o = [], s = [], l = [];
  let f = -1, a = !1;
  function d(h) {
    i.push(t.texts[h]), o.push(t.isWordLike[h]), s.push("text"), l.push(t.starts[h]);
  }
  function c(h, u) {
    let k = !1;
    for (let m = h; m < u; m++)
      k = k || t.isWordLike[m];
    const F = t.starts[h], w = u < t.len ? t.starts[u] : e.length;
    i.push(e.slice(F, w)), o.push(k), s.push("text"), l.push(F);
  }
  function r(h) {
    if (!(f < 0)) {
      if (a)
        f + 1 === h ? d(f) : c(f, h);
      else
        for (let u = f; u < h; u++)
          d(u);
      f = -1, a = !1;
    }
  }
  for (let h = 0; h < t.len; h++) {
    const u = t.texts[h], k = t.kinds[h];
    if (k === "text") {
      f >= 0 && !Tn(t.texts[h - 1], n) && r(h), f < 0 && (f = h), a = a || de(u);
      continue;
    }
    r(h), i.push(u), o.push(t.isWordLike[h]), s.push(k), l.push(t.starts[h]);
  }
  return r(t.len), {
    len: i.length,
    texts: i,
    isWordLike: o,
    kinds: s,
    starts: l
  };
}
function js(e, t, n = "normal", i = "normal") {
  const o = $i(n), s = o.mode === "pre-wrap" ? Qi(e) : Ji(e);
  if (s.length === 0)
    return {
      normalized: s,
      chunks: [],
      len: 0,
      texts: [],
      isWordLike: [],
      kinds: [],
      starts: []
    };
  const l = _s(s, t, o), f = i === "keep-all" ? zs(s, l, t.breakKeepAllAfterPunctuation) : l;
  return {
    normalized: s,
    chunks: Gs(f, o),
    ...f
  };
}
let Le = null;
const ln = /* @__PURE__ */ new Map();
let Pe = null;
const Us = 96, qs = /\p{Emoji_Presentation}/u, Ks = /[\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u;
let gt = null;
const cn = /* @__PURE__ */ new Map();
function Ot() {
  if (Le !== null)
    return Le;
  if (typeof OffscreenCanvas < "u")
    return Le = new OffscreenCanvas(1, 1).getContext("2d"), Le;
  if (typeof document < "u")
    return Le = document.createElement("canvas").getContext("2d"), Le;
  throw new Error("Text measurement requires OffscreenCanvas or a DOM canvas context.");
}
function Ys(e) {
  let t = ln.get(e);
  return t || (t = /* @__PURE__ */ new Map(), ln.set(e, t)), t;
}
function Ae(e, t) {
  let n = t.get(e);
  return n === void 0 && (n = {
    width: Ot().measureText(e).width,
    containsCJK: de(e)
  }, t.set(e, n)), n;
}
function We() {
  if (Pe !== null)
    return Pe;
  if (typeof navigator > "u")
    return Pe = {
      lineFitEpsilon: 5e-3,
      carryCJKAfterClosingQuote: !1,
      breakKeepAllAfterPunctuation: !0,
      preferPrefixWidthsForBreakableRuns: !1,
      preferEarlySoftHyphenBreak: !1
    }, Pe;
  const e = navigator.userAgent, n = navigator.vendor === "Apple Computer, Inc." && e.includes("Safari/") && !e.includes("Chrome/") && !e.includes("Chromium/") && !e.includes("CriOS/") && !e.includes("FxiOS/") && !e.includes("EdgiOS/"), i = e.includes("Chrome/") || e.includes("Chromium/") || e.includes("CriOS/") || e.includes("Edg/");
  return Pe = {
    lineFitEpsilon: n ? 1 / 64 : 5e-3,
    carryCJKAfterClosingQuote: i,
    breakKeepAllAfterPunctuation: !n,
    preferPrefixWidthsForBreakableRuns: n,
    preferEarlySoftHyphenBreak: n
  }, Pe;
}
function Xs(e) {
  const t = e.match(/(\d+(?:\.\d+)?)\s*px/);
  return t ? parseFloat(t[1]) : 16;
}
function _n() {
  return gt === null && (gt = new Intl.Segmenter(void 0, { granularity: "grapheme" })), gt;
}
function $s(e) {
  return qs.test(e) || e.includes("️");
}
function Js(e) {
  return Ks.test(e);
}
function Qs(e, t) {
  let n = cn.get(e);
  if (n !== void 0)
    return n;
  const i = Ot();
  i.font = e;
  const o = i.measureText("😀").width;
  if (n = 0, o > t + 0.5 && typeof document < "u" && document.body !== null) {
    const s = document.createElement("span");
    s.style.font = e, s.style.display = "inline-block", s.style.visibility = "hidden", s.style.position = "absolute", s.textContent = "😀", document.body.appendChild(s);
    const l = s.getBoundingClientRect().width;
    document.body.removeChild(s), o - l > 0.5 && (n = o - l);
  }
  return cn.set(e, n), n;
}
function Vs(e) {
  let t = 0;
  const n = _n();
  for (const i of n.segment(e))
    $s(i.segment) && t++;
  return t;
}
function Zs(e, t) {
  return t.emojiCount === void 0 && (t.emojiCount = Vs(e)), t.emojiCount;
}
function Be(e, t, n) {
  return n === 0 ? t.width : t.width - Zs(e, t) * n;
}
function eo(e, t, n, i, o) {
  if (t.breakableFitAdvances !== void 0 && t.breakableFitMode === o)
    return t.breakableFitAdvances;
  t.breakableFitMode = o;
  const s = _n(), l = [];
  for (const c of s.segment(e))
    l.push(c.segment);
  if (l.length <= 1)
    return t.breakableFitAdvances = null, t.breakableFitAdvances;
  if (o === "sum-graphemes") {
    const c = [];
    for (const r of l) {
      const h = Ae(r, n);
      c.push(Be(r, h, i));
    }
    return t.breakableFitAdvances = c, t.breakableFitAdvances;
  }
  if (o === "pair-context" || l.length > Us) {
    const c = [];
    let r = null, h = 0;
    for (const u of l) {
      const k = Ae(u, n), F = Be(u, k, i);
      if (r === null)
        c.push(F);
      else {
        const w = r + u, m = Ae(w, n);
        c.push(Be(w, m, i) - h);
      }
      r = u, h = F;
    }
    return t.breakableFitAdvances = c, t.breakableFitAdvances;
  }
  const f = [];
  let a = "", d = 0;
  for (const c of l) {
    a += c;
    const r = Ae(a, n), h = Be(a, r, i);
    f.push(h - d), d = h;
  }
  return t.breakableFitAdvances = f, t.breakableFitAdvances;
}
function to(e, t) {
  const n = Ot();
  n.font = e;
  const i = Ys(e), o = Xs(e), s = t ? Qs(e, o) : 0;
  return { cache: i, fontSize: o, emojiCorrection: s };
}
function no(e) {
  return e === "space" || e === "zero-width-break" || e === "soft-hyphen";
}
function ct(e) {
  return e === "space" || e === "preserved-space" || e === "tab" || e === "zero-width-break" || e === "soft-hyphen";
}
function It(e, t, n = e.widths.length) {
  for (; t < n; ) {
    const i = e.kinds[t];
    if (!no(i))
      break;
    t++;
  }
  return t;
}
function Gn(e, t) {
  if (t <= 0)
    return 0;
  const n = e % t;
  return Math.abs(n) <= 1e-6 ? t : t - n;
}
function zn(e, t, n) {
  return e.letterSpacing !== 0 && t && e.spacingGraphemeCounts[n] > 0 ? e.letterSpacing : 0;
}
function vt(e, t) {
  return t === 0 ? 0 : e + t;
}
function io(e, t) {
  return e.letterSpacing !== 0 && e.spacingGraphemeCounts[t] > 0 ? e.letterSpacing : 0;
}
function jn(e, t, n, i, o) {
  const s = t === "tab" ? o + io(e, n) : e.lineEndFitAdvances[n];
  return vt(i, s);
}
function tt(e, t, n, i) {
  const o = t === "tab" ? 0 : e.lineEndFitAdvances[n];
  return vt(i, o);
}
function nt(e, t, n, i, o) {
  const s = t === "tab" ? o : e.lineEndPaintAdvances[n];
  return vt(i, s);
}
function Un(e, t, n) {
  return e.letterSpacing !== 0 && t ? n + e.letterSpacing : n;
}
function qn(e, t) {
  return e.letterSpacing === 0 ? t : t + e.letterSpacing;
}
function so(e, t, n, i, o) {
  if (e.letterSpacing === 0)
    return 0;
  if (o > 0)
    return e.spacingGraphemeCounts[i] > 0 ? e.letterSpacing : 0;
  for (let s = i - 1; s >= t; s--) {
    const l = e.kinds[s];
    if (!(l === "space" || l === "zero-width-break" || l === "hard-break")) {
      if (l === "soft-hyphen") {
        if (s === i - 1)
          return 0;
        continue;
      }
      return s === t && n > 0 || e.spacingGraphemeCounts[s] > 0 ? e.letterSpacing : 0;
    }
  }
  return 0;
}
function Kn(e, t, n, i, o, s) {
  return t + so(e, n, i, o, s);
}
function oo(e, t) {
  let n = 0, i = e.chunks.length;
  for (; n < i; ) {
    const o = Math.floor((n + i) / 2);
    t < e.chunks[o].consumedEndSegmentIndex ? i = o : n = o + 1;
  }
  return n < e.chunks.length ? n : -1;
}
function ro(e, t, n) {
  let i = n.segmentIndex;
  if (n.graphemeIndex > 0)
    return t;
  const o = e.chunks[t];
  return o.startSegmentIndex === o.endSegmentIndex && i === o.startSegmentIndex || (i < o.startSegmentIndex && (i = o.startSegmentIndex), i = It(e, i, o.endSegmentIndex), i < o.endSegmentIndex) ? (n.segmentIndex = i, n.graphemeIndex = 0, t) : o.consumedEndSegmentIndex >= e.widths.length ? -1 : (n.segmentIndex = o.consumedEndSegmentIndex, n.graphemeIndex = 0, t + 1);
}
function lo(e, t) {
  if (t.segmentIndex >= e.widths.length)
    return -1;
  const n = oo(e, t.segmentIndex);
  return n < 0 ? -1 : ro(e, n, t);
}
function co(e, t, n) {
  const { widths: i, kinds: o, breakableFitAdvances: s } = e;
  if (i.length === 0)
    return 0;
  const f = We().lineFitEpsilon, a = t + f;
  let d = 0, c = 0, r = !1, h = 0, u = 0, k = 0, F = 0, w = -1, m = 0;
  function _() {
    w = -1, m = 0;
  }
  function R(B = k, U = F, I = c) {
    d++, n?.(I, h, u, B, U), c = 0, r = !1, _();
  }
  function D(B, U) {
    r = !0, h = B, u = 0, k = B + 1, F = 0, c = U;
  }
  function O(B, U, I) {
    r = !0, h = B, u = U, k = B, F = U + 1, c = I;
  }
  function M(B, U) {
    if (!r) {
      D(B, U);
      return;
    }
    c += U, k = B + 1, F = 0;
  }
  function y(B, U) {
    const I = s[B];
    for (let z = U; z < I.length; z++) {
      const E = I[z];
      r ? c + E > a ? (R(), O(B, z, E)) : (c += E, k = B, F = z + 1) : O(B, z, E);
    }
    r && k === B && F === I.length && (k = B + 1, F = 0);
  }
  let T = 0;
  for (; T < i.length && !(!r && (T = It(e, T), T >= i.length)); ) {
    const B = i[T], U = o[T], I = ct(U);
    if (!r) {
      B > a && s[T] !== null ? y(T, 0) : D(T, B), I && (w = T + 1, m = c - B), T++;
      continue;
    }
    if (c + B > a) {
      if (I) {
        M(T, B), R(T + 1, 0, c - B), T++;
        continue;
      }
      if (w >= 0) {
        if (k > w || k === w && F > 0) {
          R();
          continue;
        }
        R(w, 0, m);
        continue;
      }
      if (B > a && s[T] !== null) {
        R(), y(T, 0), T++;
        continue;
      }
      R();
      continue;
    }
    M(T, B), I && (w = T + 1, m = c - B), T++;
  }
  return r && R(), d;
}
function xo(e, t, n) {
  if (e.simpleLineWalkFastPath)
    return co(e, t, n);
  const { widths: i, kinds: o, breakableFitAdvances: s, discretionaryHyphenWidth: l, chunks: f } = e;
  if (i.length === 0 || f.length === 0)
    return 0;
  const a = We(), d = a.lineFitEpsilon, c = t + d;
  let r = 0, h = 0, u = !1, k = 0, F = 0, w = 0, m = 0, _ = -1, R = 0, D = 0, O = null;
  function M() {
    _ = -1, R = 0, D = 0, O = null;
  }
  function y() {
    return O === "soft-hyphen" && _ === w && m === 0 ? D : h;
  }
  function T(C = w, L = m, W) {
    r++, n !== void 0 && n(Kn(e, W ?? y(), k, F, C, L), k, F, C, L), h = 0, u = !1, M();
  }
  function B(C, L) {
    u = !0, k = C, F = 0, w = C + 1, m = 0, h = L;
  }
  function U(C, L, W) {
    u = !0, k = C, F = L, w = C, m = L + 1, h = W;
  }
  function I(C, L) {
    if (!u) {
      B(C, L);
      return;
    }
    h += L, w = C + 1, m = 0;
  }
  function z(C, L, W, P, j, J) {
    if (!L)
      return;
    const Q = tt(e, C, W, j), $ = nt(e, C, W, j, P);
    _ = W + 1, R = h - J + Q, D = h - J + $, O = C;
  }
  function E(C, L) {
    const W = s[C];
    for (let P = L; P < W.length; P++) {
      const j = W[P];
      if (!u)
        U(C, P, j);
      else {
        const J = Un(e, !0, j), Q = h + J;
        qn(e, Q) > c ? (T(), U(C, P, j)) : (h = Q, w = C, m = P + 1);
      }
    }
    u && w === C && m === W.length && (w = C + 1, m = 0);
  }
  function v(C) {
    r++, n?.(0, C.startSegmentIndex, 0, C.consumedEndSegmentIndex, 0), M();
  }
  for (let C = 0; C < f.length; C++) {
    const L = f[C];
    if (L.startSegmentIndex === L.endSegmentIndex) {
      v(L);
      continue;
    }
    u = !1, h = 0, k = L.startSegmentIndex, F = 0, w = L.startSegmentIndex, m = 0, M();
    let W = L.startSegmentIndex;
    for (; W < L.endSegmentIndex && !(!u && (W = It(e, W, L.endSegmentIndex), W >= L.endSegmentIndex)); ) {
      const P = o[W], j = ct(P), J = zn(e, u, W), Q = P === "tab" ? Gn(h + J, e.tabStopAdvance) : i[W], $ = J + Q, H = jn(e, P, W, J, Q);
      if (P === "soft-hyphen") {
        u && (w = W + 1, m = 0, _ = W + 1, R = h + l, D = h + l, O = P), W++;
        continue;
      }
      if (!u) {
        H > c && s[W] !== null ? E(W, 0) : B(W, Q), z(P, j, W, Q, J, $), W++;
        continue;
      }
      if (h + H > c) {
        const ke = h + tt(e, P, W, J), ge = h + nt(e, P, W, J, Q);
        if (O === "soft-hyphen" && a.preferEarlySoftHyphenBreak && R <= c) {
          T(_, 0, D);
          continue;
        }
        if (j && ke <= c) {
          I(W, $), T(W + 1, 0, ge), W++;
          continue;
        }
        if (_ >= 0 && R <= c) {
          if (w > _ || w === _ && m > 0) {
            T();
            continue;
          }
          const me = _;
          T(me, 0, D), W = me;
          continue;
        }
        if (H > c && s[W] !== null) {
          T(), E(W, 0), W++;
          continue;
        }
        T();
        continue;
      }
      I(W, $), z(P, j, W, Q, J, $), W++;
    }
    if (u) {
      const P = _ === L.consumedEndSegmentIndex ? D : h;
      T(L.consumedEndSegmentIndex, 0, P);
    }
  }
  return r;
}
function ao(e, t, n, i) {
  const o = e.chunks[n];
  if (o.startSegmentIndex === o.endSegmentIndex)
    return t.segmentIndex = o.consumedEndSegmentIndex, t.graphemeIndex = 0, 0;
  const { widths: s, kinds: l, breakableFitAdvances: f, discretionaryHyphenWidth: a } = e, d = We(), c = d.lineFitEpsilon, r = i + c, h = t.segmentIndex, u = t.graphemeIndex;
  let k = 0, F = !1, w = t.segmentIndex, m = t.graphemeIndex, _ = -1, R = 0, D = 0, O = null;
  function M() {
    return O === "soft-hyphen" && _ === w && m === 0 ? D : k;
  }
  function y(v = w, C = m, L = M()) {
    return F ? (t.segmentIndex = v, t.graphemeIndex = C, Kn(e, L, h, u, v, C)) : null;
  }
  function T(v, C) {
    F = !0, w = v + 1, m = 0, k = C;
  }
  function B(v, C, L) {
    F = !0, w = v, m = C + 1, k = L;
  }
  function U(v, C) {
    if (!F) {
      T(v, C);
      return;
    }
    k += C, w = v + 1, m = 0;
  }
  function I(v, C, L, W, P, j) {
    if (!C)
      return;
    const J = tt(e, v, L, P), Q = nt(e, v, L, P, W);
    _ = L + 1, R = k - j + J, D = k - j + Q, O = v;
  }
  function z(v, C) {
    const L = f[v];
    for (let W = C; W < L.length; W++) {
      const P = L[W];
      if (!F)
        B(v, W, P);
      else {
        const j = Un(e, !0, P), J = k + j;
        if (qn(e, J) > r)
          return y();
        k = J, w = v, m = W + 1;
      }
    }
    return F && w === v && m === L.length && (w = v + 1, m = 0), null;
  }
  function E() {
    return O !== "soft-hyphen" || _ < 0 ? null : R <= r ? y(_, 0, D) : null;
  }
  for (let v = t.segmentIndex; v < o.endSegmentIndex; v++) {
    const C = l[v], L = ct(C), W = v === t.segmentIndex ? t.graphemeIndex : 0, P = zn(e, F, v), j = C === "tab" ? Gn(k + P, e.tabStopAdvance) : s[v], J = P + j, Q = jn(e, C, v, P, j);
    if (C === "soft-hyphen" && W === 0) {
      F && (w = v + 1, m = 0, _ = v + 1, R = k + a, D = k + a, O = C);
      continue;
    }
    if (!F) {
      if (W > 0) {
        const H = z(v, W);
        if (H !== null)
          return H;
      } else if (Q > r && f[v] !== null) {
        const H = z(v, 0);
        if (H !== null)
          return H;
      } else
        T(v, j);
      I(C, L, v, j, P, J);
      continue;
    }
    if (k + Q > r) {
      const H = k + tt(e, C, v, P), we = k + nt(e, C, v, P, j);
      if (O === "soft-hyphen" && d.preferEarlySoftHyphenBreak && R <= r)
        return y(_, 0, D);
      const ke = E();
      if (ke !== null)
        return ke;
      if (L && H <= r)
        return U(v, J), y(v + 1, 0, we);
      if (_ >= 0 && R <= r)
        return w > _ || w === _ && m > 0 ? y() : y(_, 0, D);
      if (Q > r && f[v] !== null) {
        const ge = y();
        if (ge !== null)
          return ge;
        const me = z(v, 0);
        if (me !== null)
          return me;
      }
      return y();
    }
    U(v, J), I(C, L, v, j, P, J);
  }
  return _ === o.consumedEndSegmentIndex && m === 0 ? y(o.consumedEndSegmentIndex, 0, D) : y(o.consumedEndSegmentIndex, 0, k);
}
function fo(e, t, n) {
  const { widths: i, kinds: o, breakableFitAdvances: s } = e, f = We().lineFitEpsilon, a = n + f;
  let d = 0, c = !1, r = t.segmentIndex, h = t.graphemeIndex, u = -1, k = 0;
  for (let F = t.segmentIndex; F < i.length; F++) {
    const w = o[F], m = ct(w), _ = F === t.segmentIndex ? t.graphemeIndex : 0, R = s[F], D = i[F];
    if (!c) {
      if (_ > 0 || D > a && R !== null) {
        const O = R, M = O[_];
        c = !0, d = M, r = F, h = _ + 1;
        for (let y = _ + 1; y < O.length; y++) {
          const T = O[y];
          if (d + T > a)
            return t.segmentIndex = r, t.graphemeIndex = h, d;
          d += T, r = F, h = y + 1;
        }
        r === F && h === O.length && (r = F + 1, h = 0);
      } else
        c = !0, d = D, r = F + 1, h = 0;
      m && (u = F + 1, k = d - D);
      continue;
    }
    if (d + D > a)
      return m ? (t.segmentIndex = F + 1, t.graphemeIndex = 0, d) : u >= 0 ? r > u || r === u && h > 0 ? (t.segmentIndex = r, t.graphemeIndex = h, d) : (t.segmentIndex = u, t.graphemeIndex = 0, k) : (t.segmentIndex = r, t.graphemeIndex = h, d);
    d += D, r = F + 1, h = 0, m && (u = F + 1, k = d - D);
  }
  return c ? (t.segmentIndex = r, t.graphemeIndex = h, d) : null;
}
function uo(e, t, n, i) {
  return e.simpleLineWalkFastPath ? fo(e, t, i) : ao(e, t, n, i);
}
function At(e, t, n) {
  const i = lo(e, t);
  return i < 0 ? null : uo(e, t, i, n);
}
let pt = null, xn = /* @__PURE__ */ new WeakMap();
function ho() {
  return pt === null && (pt = new Intl.Segmenter(void 0, { granularity: "grapheme" })), pt;
}
function an(e, t, n) {
  let i = n.get(e);
  if (i !== void 0)
    return i;
  i = [];
  const o = ho();
  for (const s of o.segment(t[e]))
    i.push(s.segment);
  return n.set(e, i), i;
}
function go(e, t, n) {
  return n > t && e[n - 1] === "soft-hyphen";
}
function fn(e, t, n, i) {
  for (let o = n; o < i; o++)
    e += t[o];
  return e;
}
function po(e) {
  let t = xn.get(e);
  return t !== void 0 || (t = /* @__PURE__ */ new Map(), xn.set(e, t)), t;
}
function Fo(e, t, n, i, o, s) {
  let l = "";
  const f = go(e.kinds, n, o);
  for (let a = n; a < o; a++)
    if (!(e.kinds[a] === "soft-hyphen" || e.kinds[a] === "hard-break"))
      if (a === n && i > 0) {
        const d = an(a, e.segments, t);
        l = fn(l, d, i, d.length);
      } else
        l += e.segments[a];
  if (s > 0) {
    f && (l += "-");
    const a = an(o, e.segments, t);
    l = fn(l, a, n === o ? i : 0, s);
  } else f && (l += "-");
  return l;
}
let Ft = null;
function Yn() {
  return Ft === null && (Ft = new Intl.Segmenter(void 0, { granularity: "grapheme" })), Ft;
}
function mo(e) {
  return {
    widths: [],
    lineEndFitAdvances: [],
    lineEndPaintAdvances: [],
    kinds: [],
    simpleLineWalkFastPath: !0,
    segLevels: null,
    breakableFitAdvances: [],
    letterSpacing: 0,
    spacingGraphemeCounts: [],
    discretionaryHyphenWidth: 0,
    tabStopAdvance: 0,
    chunks: [],
    segments: []
  };
}
function No(e, t) {
  const n = [];
  let i = [], o = 0, s = !1, l = !1, f = !1;
  function a() {
    i.length !== 0 && (n.push({
      text: i.length === 1 ? i[0] : i.join(""),
      start: o
    }), i = [], s = !1, l = !1, f = !1);
  }
  function d(r, h, u) {
    i = [r], o = h, s = u, l = St(r), f = ot.has(r);
  }
  function c(r, h) {
    i.push(r), s = s || h;
    const u = St(r);
    r.length === 1 && Ce.has(r) ? l = l || u : l = u, f = !1;
  }
  for (const r of Yn().segment(e)) {
    const h = r.segment, u = de(h);
    if (i.length === 0) {
      d(h, r.index, u);
      continue;
    }
    if (f || Dt.has(h) || Ce.has(h) || t.carryCJKAfterClosingQuote && u && l) {
      c(h, u);
      continue;
    }
    if (!s && !u) {
      c(h, u);
      continue;
    }
    a(), d(h, r.index, u);
  }
  return a(), n;
}
function So(e, t, n) {
  if (t.length <= 1)
    return t;
  const i = [];
  let o = -1, s = !1;
  function l(a, d) {
    const c = t[a].start, r = d < t.length ? t[d].start : e.length;
    i.push({
      text: e.slice(c, r),
      start: c
    });
  }
  function f(a) {
    if (!(o < 0)) {
      if (s)
        o + 1 === a ? i.push(t[o]) : l(o, a);
      else
        for (let d = o; d < a; d++)
          i.push(t[d]);
      o = -1, s = !1;
    }
  }
  for (let a = 0; a < t.length; a++) {
    const d = t[a];
    o >= 0 && !Tn(t[a - 1].text, n) && f(a), o < 0 && (o = a), s = s || de(d.text);
  }
  return f(t.length), i;
}
function un(e, t) {
  if (t === "zero-width-break" || t === "soft-hyphen" || t === "hard-break")
    return 0;
  if (t === "tab")
    return 1;
  let n = 0;
  const i = Yn();
  for (const o of i.segment(e))
    n++;
  return n;
}
function ko(e, t, n) {
  return t > 1 ? e + (t - 1) * n : e;
}
function Ao(e, t, n, i, o) {
  const s = We(), { cache: l, emojiCorrection: f } = to(t, Js(e.normalized)), a = Be("-", Ae("-", l), f) + (o === 0 ? 0 : o * 2), c = Be(" ", Ae(" ", l), f) * 8, r = o !== 0;
  if (e.len === 0)
    return mo();
  const h = [], u = [], k = [], F = [];
  let w = e.chunks.length <= 1 && !r;
  const m = n ? [] : null, _ = [], R = [], D = n ? [] : null, O = Array.from({ length: e.len });
  function M(U, I, z, E, v, C, L, W) {
    v !== "text" && v !== "space" && v !== "zero-width-break" && (w = !1), h.push(I), u.push(z), k.push(E), F.push(v), m?.push(C), _.push(L), r && R.push(W), D !== null && D.push(U);
  }
  function y(U, I, z, E, v) {
    const C = Ae(U, l), L = r ? un(U, I) : 0, W = ko(Be(U, C, f), L, o), P = I === "space" || I === "preserved-space" || I === "zero-width-break" ? 0 : W, j = P === 0 ? 0 : P + (L > 0 ? o : 0), J = I === "space" || I === "zero-width-break" ? 0 : W;
    if (v && E && U.length > 1) {
      let Q = "sum-graphemes";
      o !== 0 ? Q = "segment-prefixes" : et(U) ? Q = "pair-context" : s.preferPrefixWidthsForBreakableRuns && (Q = "segment-prefixes");
      const $ = eo(U, C, l, f, Q);
      M(U, W, j, J, I, z, $, L);
      return;
    }
    M(U, W, j, J, I, z, null, L);
  }
  for (let U = 0; U < e.len; U++) {
    O[U] = h.length;
    const I = e.texts[U], z = e.isWordLike[U], E = e.kinds[U], v = e.starts[U];
    if (E === "soft-hyphen") {
      M(I, 0, a, a, E, v, null, 0);
      continue;
    }
    if (E === "hard-break") {
      M(I, 0, 0, 0, E, v, null, 0);
      continue;
    }
    if (E === "tab") {
      M(I, 0, 0, 0, E, v, null, r ? un(I, E) : 0);
      continue;
    }
    const C = Ae(I, l);
    if (E === "text" && C.containsCJK) {
      const L = No(I, s), W = i === "keep-all" ? So(I, L, s.breakKeepAllAfterPunctuation) : L;
      for (let P = 0; P < W.length; P++) {
        const j = W[P];
        y(j.text, "text", v + j.start, z, i === "keep-all" || !de(j.text));
      }
      continue;
    }
    y(I, E, v, z, !0);
  }
  const T = Eo(e.chunks, O, h.length), B = m === null ? null : Rn(e.normalized, m);
  return D !== null ? {
    widths: h,
    lineEndFitAdvances: u,
    lineEndPaintAdvances: k,
    kinds: F,
    simpleLineWalkFastPath: w,
    segLevels: B,
    breakableFitAdvances: _,
    letterSpacing: o,
    spacingGraphemeCounts: R,
    discretionaryHyphenWidth: a,
    tabStopAdvance: c,
    chunks: T,
    segments: D
  } : {
    widths: h,
    lineEndFitAdvances: u,
    lineEndPaintAdvances: k,
    kinds: F,
    simpleLineWalkFastPath: w,
    segLevels: B,
    breakableFitAdvances: _,
    letterSpacing: o,
    spacingGraphemeCounts: R,
    discretionaryHyphenWidth: a,
    tabStopAdvance: c,
    chunks: T
  };
}
function Eo(e, t, n) {
  const i = [];
  for (let o = 0; o < e.length; o++) {
    const s = e[o], l = s.startSegmentIndex < t.length ? t[s.startSegmentIndex] : n, f = s.endSegmentIndex < t.length ? t[s.endSegmentIndex] : n, a = s.consumedEndSegmentIndex < t.length ? t[s.consumedEndSegmentIndex] : n;
    i.push({
      startSegmentIndex: l,
      endSegmentIndex: f,
      consumedEndSegmentIndex: a
    });
  }
  return i;
}
function Mo(e, t, n, i) {
  const o = i?.wordBreak ?? "normal", s = i?.letterSpacing ?? 0, l = js(e, We(), i?.whiteSpace, o);
  return Ao(l, t, n, o, s);
}
function Et(e, t, n) {
  return Mo(e, t, !0, n);
}
function hn(e) {
  let t = 0;
  return xo(e, Number.POSITIVE_INFINITY, (n) => {
    n > t && (t = n);
  }), t;
}
const Bo = /[ \t\n\f\r]+/, dn = /^[ \t\n\f\r]+/, gn = /[ \t\n\f\r]+$/, pn = { segmentIndex: 0, graphemeIndex: 0 }, bo = {
  itemIndex: 0,
  segmentIndex: 0,
  graphemeIndex: 0
};
function mt(e) {
  return {
    segmentIndex: e.segmentIndex,
    graphemeIndex: e.graphemeIndex
  };
}
function Fn(e) {
  return e.segmentIndex === 0 && e.graphemeIndex === 0;
}
function Ve(e, t, n) {
  const i = `${e}\0${t}`, o = n.get(i);
  if (o !== void 0)
    return o;
  const s = t === 0 ? void 0 : { letterSpacing: t }, l = hn(Et("A A", e, s)), f = hn(Et("AA", e, s)), a = Math.max(0, l - f);
  return n.set(i, a), a;
}
function Co(e) {
  const t = { segmentIndex: 0, graphemeIndex: 0 }, n = At(e, t, Number.POSITIVE_INFINITY);
  return n === null ? null : {
    endGraphemeIndex: t.graphemeIndex,
    endSegmentIndex: t.segmentIndex,
    width: n
  };
}
function yo(e, t) {
  return e === 0 && t > 0;
}
function wo(e) {
  const t = [], n = Array.from({ length: e.length }), i = /* @__PURE__ */ new Map();
  let o = 0;
  for (let s = 0; s < e.length; s++) {
    const l = e[s], f = l.letterSpacing ?? 0, a = dn.test(l.text), d = gn.test(l.text), c = l.text.replace(dn, "").replace(gn, "");
    if (c.length === 0) {
      Bo.test(l.text) && o === 0 && (o = Ve(l.font, f, i));
      continue;
    }
    const r = o > 0 ? o : a ? Ve(l.font, f, i) : 0, h = Et(c, l.font, f === 0 ? void 0 : { letterSpacing: f }), u = Co(h);
    if (u === null) {
      o = d ? Ve(l.font, f, i) : 0;
      continue;
    }
    const k = {
      break: l.break ?? "normal",
      endGraphemeIndex: u.endGraphemeIndex,
      endSegmentIndex: u.endSegmentIndex,
      extraWidth: l.extraWidth ?? 0,
      gapBefore: r,
      naturalWidth: u.width,
      prepared: h,
      sourceItemIndex: s
    };
    t.push(k), n[s] = k, o = d ? Ve(l.font, f, i) : 0;
  }
  return {
    items: t,
    itemsBySourceItemIndex: n
  };
}
function Do(e, t, n, i) {
  if (e.items.length === 0 || n.itemIndex >= e.items.length)
    return null;
  const o = Math.max(1, t);
  let s = 0, l = o, f = n.itemIndex;
  e: for (; f < e.items.length; ) {
    const a = e.items[f];
    if (!Fn(n) && n.segmentIndex === a.endSegmentIndex && n.graphemeIndex === a.endGraphemeIndex) {
      f++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    const d = s === 0 ? 0 : a.gapBefore, c = Fn(n);
    if (a.break === "never") {
      if (!c) {
        f++, n.segmentIndex = 0, n.graphemeIndex = 0;
        continue;
      }
      const m = a.naturalWidth + a.extraWidth, _ = d + m;
      if (s > 0 && _ > l)
        break e;
      i?.(a, d, m, mt(pn), {
        segmentIndex: a.endSegmentIndex,
        graphemeIndex: a.endGraphemeIndex
      }), s += _, l = Math.max(0, o - s), f++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    const r = d + a.extraWidth;
    if (s > 0 && r >= l)
      break e;
    if (c) {
      const m = r + a.naturalWidth;
      if (m <= l) {
        i?.(a, d, a.naturalWidth + a.extraWidth, mt(pn), {
          segmentIndex: a.endSegmentIndex,
          graphemeIndex: a.endGraphemeIndex
        }), s += m, l = Math.max(0, o - s), f++, n.segmentIndex = 0, n.graphemeIndex = 0;
        continue;
      }
    }
    const h = Math.max(1, l - r), u = {
      segmentIndex: n.segmentIndex,
      graphemeIndex: n.graphemeIndex
    }, k = At(a.prepared, u, h);
    if (k === null) {
      f++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    if (n.segmentIndex === u.segmentIndex && n.graphemeIndex === u.graphemeIndex) {
      f++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    const F = k + a.extraWidth, w = d + F;
    if (s > 0 && c && w > l)
      break e;
    if (s > 0 && c && d > 0 && yo(u.segmentIndex, u.graphemeIndex)) {
      const m = { segmentIndex: 0, graphemeIndex: 0 };
      if (At(a.prepared, m, Math.max(1, o - a.extraWidth)) !== null && (m.segmentIndex > u.segmentIndex || m.segmentIndex === u.segmentIndex && m.graphemeIndex > u.graphemeIndex))
        break e;
    }
    if (i?.(a, d, F, mt(n), {
      segmentIndex: u.segmentIndex,
      graphemeIndex: u.graphemeIndex
    }), s += w, l = Math.max(0, o - s), u.segmentIndex === a.endSegmentIndex && u.graphemeIndex === a.endGraphemeIndex) {
      f++, n.segmentIndex = 0, n.graphemeIndex = 0;
      continue;
    }
    n.segmentIndex = u.segmentIndex, n.graphemeIndex = u.graphemeIndex;
    break;
  }
  return s === 0 ? null : (n.itemIndex = f, s);
}
function Lo(e, t, n = bo) {
  const i = e, o = {
    itemIndex: n.itemIndex,
    segmentIndex: n.segmentIndex,
    graphemeIndex: n.graphemeIndex
  }, s = [], l = Do(i, t, o, (f, a, d, c, r) => {
    s.push({
      itemIndex: f.sourceItemIndex,
      gapBefore: a,
      occupiedWidth: d,
      start: c,
      end: r
    });
  });
  return l === null ? null : {
    fragments: s,
    width: l,
    end: o
  };
}
function Po(e, t) {
  return Fo(e.prepared, po(e.prepared), t.start.segmentIndex, t.start.graphemeIndex, t.end.segmentIndex, t.end.graphemeIndex);
}
function Oo(e, t) {
  const n = e, i = [];
  for (let o = 0; o < t.fragments.length; o++) {
    const s = t.fragments[o], l = n.itemsBySourceItemIndex[s.itemIndex];
    if (l === void 0)
      throw new Error("Missing rich-text inline item for fragment");
    i.push({
      itemIndex: s.itemIndex,
      text: Po(l, s),
      gapBefore: s.gapBefore,
      occupiedWidth: s.occupiedWidth,
      start: s.start,
      end: s.end
    });
  }
  return {
    fragments: i,
    width: t.width,
    end: t.end
  };
}
let Xn = null;
function Io(e) {
  Xn = e && e.trim().length > 0 ? e.trim() : null;
}
let $n = null;
function vo(e) {
  $n = e && e.trim().length > 0 ? e.trim() : null;
}
let Jn = null;
function Wo(e) {
  Jn = e && e.trim().length > 0 ? e.trim() : null;
}
let mn, Nn = !1;
function Ro(e) {
  Nn && mn === e || (es(e), Zi(), mn = e, Nn = !0);
}
const To = (e) => {
  for (const t of e) if (de(t)) return !0;
  return !1;
};
function Qn(e) {
  const t = e.codePointAt(0);
  return t === void 0 ? !1 : t >= 1536 && t <= 1791 || t >= 1872 && t <= 1919 || t >= 2160 && t <= 2207 || t >= 2208 && t <= 2303 || t >= 64336 && t <= 65023 || t >= 65136 && t <= 65279;
}
const Ho = (e) => {
  for (const t of e) if (Qn(t)) return !0;
  return !1;
};
function Vn(e) {
  const t = e.codePointAt(0);
  return t === void 0 ? !1 : t >= 1424 && t <= 1535 || t >= 64285 && t <= 64335;
}
const _o = (e) => {
  for (const t of e) if (Vn(t)) return !0;
  return !1;
};
function Go(e, t, n, i) {
  return n && Qn(e) ? "arabic" : i && Vn(e) ? "hebrew" : t && de(e) ? "cjk" : "other";
}
function zo(e) {
  const t = Xn, n = $n, i = Jn;
  if (!t && !n && !i) return e;
  const o = [];
  let s = !1;
  for (const l of e) {
    const f = vi(l.style.fontFamily), a = t && f !== t && To(l.text), d = n && f !== n && Ho(l.text), c = i && f !== i && _o(l.text);
    if (l.text.length === 0 || !a && !d && !c) {
      o.push(l);
      continue;
    }
    s = !0;
    let r = "", h = null;
    const u = () => {
      if (r.length === 0) return;
      let k = l.style.fontFamily;
      h === "arabic" && n ? k = n : h === "hebrew" && i ? k = i : h === "cjk" && t && (k = t), o.push({ text: r, style: k === l.style.fontFamily ? l.style : { ...l.style, fontFamily: k } }), r = "";
    };
    for (const k of l.text) {
      const F = Go(k, t, n, i);
      h !== null && F !== h && u(), h = F, r += k;
    }
    u();
  }
  return s ? o : e;
}
function jo(e) {
  const t = [];
  let n = [], i = 0, o = 0;
  for (const s of e) {
    let l = 0;
    for (; ; ) {
      const a = s.text.indexOf("\v", l);
      if (a < 0) break;
      const d = s.text.slice(l, a);
      d.length > 0 && n.push({ text: d, style: s.style }), o += a - l, t.push({ runs: n, startOffset: i }), o += 1, i = o, n = [], l = a + 1;
    }
    const f = s.text.slice(l);
    f.length > 0 && n.push({ text: f, style: s.style }), o += f.length;
  }
  return t.push({ runs: n, startOffset: i }), t;
}
function Uo(e) {
  return e.map((t) => {
    if (t.style.equation && !t.style.hidden) {
      const i = ae(t.style), o = yt(t.style.equation, bt, t.style.fontSizePx), s = Se(t.text, i);
      return { text: t.text, font: i, break: "never", extraWidth: o.width - s };
    }
    const n = { text: t.style.hidden ? "" : t.text, font: ae(t.style) };
    return !t.style.hidden && t.style.letterSpacingPx !== void 0 && (n.letterSpacing = t.style.letterSpacingPx), n;
  });
}
const qo = (e) => Math.round(e * 100) / 100, Ko = new Intl.Segmenter(void 0, { granularity: "grapheme" });
function Sn(e) {
  const t = e.toUpperCase();
  return t.length === e.length ? t : e;
}
function Yo(e) {
  const t = e.toUpperCase();
  return t.length === e.length && t !== e;
}
function Xo(e) {
  let t = !1;
  for (const i of e)
    if ((i.style.caps || i.style.smallCaps) && !i.style.equation) {
      t = !0;
      break;
    }
  if (!t) return e;
  const n = [];
  for (const i of e) {
    const { caps: o, smallCaps: s } = i.style;
    if (!o && !s || i.style.equation || i.text.length === 0) {
      n.push(i);
      continue;
    }
    const l = { ...i.style, caps: void 0, smallCaps: void 0 };
    if (!s) {
      n.push({ text: [...i.text].map(Sn).join(""), style: l });
      continue;
    }
    const f = { ...l, fontSizePx: qo(i.style.fontSizePx * Wi) };
    let a = "", d = null;
    const c = () => {
      a.length !== 0 && (n.push({ text: a, style: d ? f : l }), a = "");
    };
    for (const { segment: r } of Ko.segment(i.text)) {
      const h = String.fromCodePoint(r.codePointAt(0)), u = Yo(h);
      d !== null && u !== d && c(), d = u, a += u ? [...r].map(Sn).join("") : r;
    }
    c();
  }
  return n;
}
function Zn(e) {
  const t = zo(Xo(e));
  return { prepared: wo(Uo(t)), runs: t };
}
class it {
  map = /* @__PURE__ */ new Map();
  get(t) {
    const n = this.map.get(t.id);
    if (n && n.revision === t.revision) return n.segments;
    const i = jo(t.runs).map((o) => ({ ...Zn(o.runs), startOffset: o.startOffset }));
    return this.map.set(t.id, { revision: t.revision, segments: i }), i;
  }
  evict(t) {
    this.map.delete(t);
  }
  /** Drop every entry — used when the whole document is replaced (the importer
   *  re-mints block ids from i0, so a stale entry at the same id+revision would
   *  otherwise leak the previous document's prepared text into the new one). */
  clear() {
    this.map.clear();
  }
  /** Drop every entry whose id is NOT in `keep` (paragraphs no longer in the
   *  document). Called after a full layout to bound the cache to live blocks. */
  retainOnly(t) {
    for (const n of this.map.keys()) t.has(n) || this.map.delete(n);
  }
}
function ei(e) {
  return e === "rtl" ? 1 : 0;
}
const $o = /[֐-ࣿיִ-﷿ﹰ-﻿]/;
function Jo(e) {
  return $o.test(e);
}
function Qo(e, t) {
  const n = e.length;
  if (n === 0) return null;
  const i = new Array(n);
  for (let o = 0; o < n; o++) i[o] = o;
  return Rn(e, i, t);
}
const kn = (e, t, n) => {
  for (; t < n; ) {
    const i = e[t];
    e[t] = e[n], e[n] = i, t++, n--;
  }
};
function Vo(e) {
  const t = e.length, n = Array.from({ length: t }, (l, f) => f);
  if (t <= 1) return n;
  const i = e.slice();
  let o = 0, s = Number.POSITIVE_INFINITY;
  for (const l of e)
    l > o && (o = l), l & 1 && l < s && (s = l);
  if (s === Number.POSITIVE_INFINITY) return n;
  for (let l = o; l >= s; l--) {
    let f = 0;
    for (; f < t; )
      if (i[f] >= l) {
        let a = f;
        for (; a < t && i[a] >= l; ) a++;
        kn(n, f, a - 1), kn(i, f, a - 1), f = a;
      } else f++;
  }
  return n;
}
function ti(e, t) {
  return t !== "rtl" ? e : e === "left" ? "right" : e === "right" ? "left" : e;
}
const Ie = (e) => yt(e.equation, bt, Gi * (e.scale ?? 1)), An = 28, _e = (e, t) => {
  const n = Oi(e.customType);
  if (!n) return An;
  try {
    const i = n.measure(e.data, { width: t }).height;
    return Number.isFinite(i) && i > 0 ? i : 0;
  } catch (i) {
    return console.error(`[canvas-word] custom block "${e.customType}" measure() threw`, i), An;
  }
}, ni = 48;
let ii = ni;
function be(e, t, n) {
  const { borders: i, shading: o } = e;
  if (!i && !o) return;
  const s = i ? Ct : 0;
  return { width: Math.max(0, t), height: n, pad: s, ...o ? { shading: o } : {}, ...i ? { borders: i } : {} };
}
function En(e) {
  return e.borders ? (e.borders.top?.widthPx ?? 0) + Ct : 0;
}
function Mn(e) {
  return e.borders ? (e.borders.bottom?.widthPx ?? 0) + Ct : 0;
}
const Zo = (e) => e.reduce((t, n) => t + n.height, 0);
function Cr(e, t) {
  const n = t?.cjkFallback ?? null, i = t?.cjkLocale, o = t?.arabicFallback ?? null, s = t?.hebrewFallback ?? null, l = new it(), f = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  let d = null;
  const c = (D, O) => {
    d?.add(D.id);
    const M = f.get(D.id);
    if (M && M.revision === D.revision && M.width === O) return M.lines;
    const y = ai(D, O, l);
    return f.set(D.id, { revision: D.revision, width: O, lines: y }), y;
  }, r = (D, O, M, y) => {
    d?.add(D.id);
    const T = a.get(D.id);
    if (T && T.revision === D.revision && T.width === O) return T.measured;
    const B = ve(D, O, M, y);
    return a.set(D.id, { revision: D.revision, width: O, measured: B }), B;
  }, h = /* @__PURE__ */ new WeakMap();
  let u = 0;
  const k = (D) => {
    let O = h.get(D);
    return O === void 0 && (O = ++u, h.set(D, O)), O;
  }, F = /* @__PURE__ */ new WeakMap(), w = (D) => {
    let O = F.get(D);
    return O === void 0 && (O = ur(D).some((M) => /\{(date|time)\}/.test(M)), F.set(D, O)), O;
  }, m = /* @__PURE__ */ new Map();
  let _ = null;
  const R = (D, O, M, y, T, B, U) => {
    if (w(D)) return Oe(D, O, M, y, T, B, U);
    const I = `${k(D)}|${O}|${M}|${y}|${T}|${U ? 1 : 0}`;
    _?.add(I);
    const z = m.get(I);
    if (z) return z;
    const E = Oe(D, O, M, y, T, B, U);
    return m.set(I, E), E;
  };
  return {
    layout(D, O, M) {
      e && Hi(e), Io(n), vo(o), Wo(s), Ro(i), ii = D.defaultTabStopPx && D.defaultTabStopPx > 0 ? D.defaultTabStopPx : ni;
      const y = M?.rawBand ?? null;
      d = y === null ? /* @__PURE__ */ new Set() : null, _ = y === null ? /* @__PURE__ */ new Set() : null;
      try {
        const T = ar(D, c, (B) => (d?.add(B.id), l.get(B)), y, r, R);
        if (d) {
          for (const B of f.keys()) d.has(B) || f.delete(B);
          for (const B of a.keys()) d.has(B) || a.delete(B);
          l.retainOnly(d);
        }
        if (_)
          for (const B of m.keys()) _.has(B) || m.delete(B);
        return T;
      } finally {
        d = null, _ = null;
      }
    },
    evict(D) {
      l.evict(D), f.delete(D), a.delete(D);
    },
    reset() {
      l.clear(), f.clear(), a.clear(), m.clear();
    }
  };
}
function si(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) e.charCodeAt(n) === 32 && t++;
  return t;
}
const er = (e) => e === " " || e === "	" || e === `
` || e === "\r";
function Bn(e, t, n) {
  const i = e.indexOf(n, t);
  if (i >= 0) return { start: i, end: i + n.length };
  const o = [];
  let s = t, l = 0, f = -1;
  for (; l < n.length && s < e.length; ) {
    if (e[s] === n[l]) {
      f < 0 && (f = s), o.push(s - f), s++, l++;
      continue;
    }
    if (er(e[s])) {
      s++;
      continue;
    }
    f = -1;
    break;
  }
  return f >= 0 && l === n.length ? (o.push(s - f), s - f === n.length ? { start: f, end: s } : { start: f, end: s, map: o }) : { start: t, end: t + n.length };
}
function Wt(e, t) {
  const n = [];
  let i = t;
  for (const o of e)
    n.push(i), i += o.text.length;
  return n;
}
function tr(e) {
  return Ri(e) && !e.style.sectionBreak && !e.style.pageBreakBefore;
}
function Rt(e, t, n) {
  return e.lineRule === "exact" ? e.lineHeightPx ?? n : e.lineRule === "atLeast" ? Math.max(n, e.lineHeightPx ?? 0) : Math.max(n, e.lineHeight * t);
}
function oi(e) {
  const t = e.runs[0]?.style, n = t?.fontSizePx ?? 16, i = t ? Ze(ae(t)) : { ascent: n * 0.8, descent: n * 0.2 }, o = i.ascent + i.descent, s = Rt(e.style, n, o);
  return { height: s, ascent: (s - o) / 2 + i.ascent };
}
function st(e, t, n, i, o, s) {
  const l = Lo(t.prepared, n, i);
  if (l === null) return null;
  const f = Oo(t.prepared, l), a = [];
  let d = 0, c = 0, r = 0, h = 0;
  for (const F of f.fragments) {
    d += F.gapBefore;
    const w = t.runs[F.itemIndex];
    if (w.style.equation) {
      const R = yt(w.style.equation, bt, w.style.fontSizePx);
      c = Math.max(c, R.ascent), r = Math.max(r, R.descent), h = Math.max(h, w.style.fontSizePx);
      const D = Bn(w.text, s[F.itemIndex], F.text);
      s[F.itemIndex] = D.end, a.push({
        frag: {
          blockId: e.id,
          startOffset: o[F.itemIndex] + D.start,
          endOffset: o[F.itemIndex] + D.end,
          text: F.text,
          style: w.style,
          x: d,
          width: F.occupiedWidth,
          equation: R
        },
        hadGap: F.gapBefore > 0,
        gap: F.gapBefore,
        spaces: 0
      }), d += F.occupiedWidth;
      continue;
    }
    const m = Ze(ae(w.style));
    c = Math.max(c, m.ascent), r = Math.max(r, m.descent), h = Math.max(h, w.style.fontSizePx);
    const _ = F.occupiedWidth * Ti(w.style);
    if (F.text.length > 0) {
      const R = Bn(w.text, s[F.itemIndex], F.text);
      s[F.itemIndex] = R.end;
      const D = {
        blockId: e.id,
        startOffset: o[F.itemIndex] + R.start,
        endOffset: o[F.itemIndex] + R.end,
        text: F.text,
        style: w.style,
        x: d,
        width: _
      };
      R.map && (D.offsetMap = R.map), a.push({ frag: D, hadGap: F.gapBefore > 0, gap: F.gapBefore, spaces: si(F.text) });
    }
    d += _;
  }
  if (h === 0) {
    const F = e.runs[0]?.style;
    if (F) {
      const w = Ze(ae(F));
      c = w.ascent, r = w.descent, h = F.fontSizePx;
    }
  }
  const u = c + r, k = Rt(e.style, h, u);
  return { frags: a, width: f.width, height: k, ascent: nr(e.style.textAlignment, k, c, r), end: f.end };
}
function nr(e, t, n, i) {
  switch (e) {
    case "top":
      return n;
    case "bottom":
      return t - i;
    default:
      return (t - (n + i)) / 2 + n;
  }
}
function ir(e, t, n) {
  for (const s of t) if (s.posPx > e + 0.5) return s;
  const i = ii;
  let o = (Math.floor(e / i) + 1) * i;
  return o <= e && (o = e + i), { posPx: Math.min(o, Math.max(e + 1, n)), align: "left", leader: "none" };
}
function sr(e) {
  const t = e.map((o) => o.text).join(""), n = ae(e[0]?.style ?? ri);
  let i = t.indexOf(".");
  return i < 0 && (i = t.indexOf(",")), Se(i < 0 ? t : t.slice(0, i + 1), n);
}
const ri = { fontFamily: "Georgia, serif", fontSizePx: 16 }, bn = { fontFamily: "Georgia, serif", fontSizePx: 12, color: "#9aa0a6" }, or = 18;
function rr(e, t, n, i, o) {
  const s = [];
  let l = [], f = n, a = n;
  for (const D of t) {
    let O = 0;
    for (; ; ) {
      const y = D.text.indexOf("	", O);
      if (y < 0) break;
      const T = D.text.slice(O, y);
      T.length > 0 && l.push({ text: T, style: D.style }), a += y - O, s.push({ runs: l, start: f }), a += 1, f = a, l = [], O = y + 1;
    }
    const M = D.text.slice(O);
    M.length > 0 && l.push({ text: M, style: D.style }), a += M.length;
  }
  s.push({ runs: l, start: f });
  const d = (e.style.tabStops ?? []).filter((D) => !D.cleared).slice().sort((D, O) => D.posPx - O.posPx), c = t.find((D) => D.text.length > 0)?.style ?? e.runs[0]?.style, r = [];
  let h = [], u = [], k = [], F = o, w = 0, m = 0, _ = !1;
  const R = (D) => {
    if (w === 0 && c) {
      const O = Ze(ae(c));
      w = Rt(e.style, c.fontSizePx, O.ascent + O.descent), m = (w - (O.ascent + O.descent)) / 2 + O.ascent;
    }
    r.push({
      frags: h,
      width: F,
      indent: 0,
      // fragment x is already absolute (tab/indent baked in)
      lineMaxWidth: i,
      height: w,
      ascent: m,
      // A tab-positioned line stays ragged (its manual x must not be re-justified);
      // pure wrapped continuation lines justify normally when the paragraph does.
      lastOfSegment: D || _,
      ..._ ? { tabbed: !0 } : {},
      ...u.length > 0 ? { leaders: u } : {},
      ...k.length > 0 ? { tabArrows: k } : {}
    }), h = [], u = [], k = [], F = 0, w = 0, m = 0, _ = !1;
  };
  return s.forEach((D, O) => {
    if (O > 0) {
      const z = ir(F, d, i), E = z.align ?? "left", v = Se(D.runs.map((W) => W.text).join(""), ae(D.runs[0]?.style ?? c ?? ri)), C = F + v <= i;
      let L = z.posPx;
      C && E === "right" ? L = z.posPx - v : C && E === "center" ? L = z.posPx - v / 2 : C && E === "decimal" && (L = z.posPx - sr(D.runs)), L < F && (L = F), (z.leader ?? "none") !== "none" && L > F + 1 && c && u.push({ x1: F, x2: L, kind: z.leader ?? "none", color: c.color, fontSizePx: c.fontSizePx }), k.push({ x1: F, x2: Math.max(L, F) }), F = L, _ = !0;
    }
    if (D.runs.length === 0) return;
    const M = Zn(D.runs), y = { prepared: M.prepared, runs: M.runs, startOffset: D.start }, T = Wt(M.runs, D.start), B = M.runs.map(() => 0);
    let U, I = !0;
    for (; ; ) {
      const z = Math.max(24, i - (I ? F : 0)), E = st(e, y, z, U, T, B);
      if (E === null) break;
      I || R(!1);
      const v = I ? F : 0;
      for (const C of E.frags)
        C.frag.x += v, h.push(C);
      F = v + E.width, w = Math.max(w, E.height), m = Math.max(m, E.ascent), U = E.end, I = !1;
    }
  }), R(!0), r;
}
function li(e, t) {
  if (t <= 0) return;
  const n = e.reduce((s, l) => s + l.spaces + (l.hadGap ? 1 : 0), 0);
  if (n <= 0) return;
  const i = t / n;
  let o = 0;
  for (const s of e)
    s.hadGap && (o += i), s.frag.x += o, s.spaces > 0 && (s.frag.wordSpacingPx = i, s.frag.width += s.spaces * i, o += s.spaces * i);
}
function ci(e) {
  const t = ei(e.style.direction);
  let n = "";
  const i = [];
  for (const s of e.runs) {
    const l = n.length;
    n += s.text, s.style.rtl && i.push([l, n.length]);
  }
  if (t === 0 && i.length === 0 && !Jo(n)) return null;
  let o = Qo(n, t);
  if (o === null) {
    if (i.length === 0) return null;
    o = new Int8Array(n.length);
  }
  for (const [s, l] of i)
    for (let f = s; f < l; f++) (o[f] & 1) === 0 && (o[f] = o[f] + 1);
  return o;
}
function xi(e, t) {
  const { frag: n } = e, i = n.startOffset, o = n.endOffset, s = t[i] ?? 0;
  if (n.offsetMap || n.style.fieldId !== void 0 || n.text.length !== o - i)
    return n.level = s, [e];
  const l = [0];
  for (let c = i + 1; c < o; c++) t[c] !== t[c - 1] && l.push(c - i);
  if (l.length === 1)
    return n.level = s, [e];
  l.push(o - i);
  const f = ae(n.style), a = Se(n.text, f) || n.width, d = [];
  for (let c = 0; c < l.length - 1; c++) {
    const r = l[c], h = l[c + 1], u = n.text.slice(r, h), k = a > 0 ? Se(u, f) / a * n.width : 0;
    d.push({
      hadGap: c === 0 ? e.hadGap : !1,
      gap: c === 0 ? e.gap : 0,
      spaces: si(u),
      frag: {
        ...n,
        text: u,
        startOffset: i + r,
        endOffset: i + h,
        width: k,
        level: t[i + r] ?? s
      }
    });
  }
  return d;
}
function Mt(e, t) {
  const n = [];
  for (const l of e) n.push(...xi(l, t));
  const o = Vo(n.map((l) => l.frag.level ?? 0)).map((l) => n[l]);
  let s = 0;
  for (const l of o)
    s += l.gap, l.frag.x = s, s += l.frag.width;
  return { frags: o, width: s };
}
function lr(e, t, n) {
  const i = [];
  for (const o of e.frags)
    if (t) {
      let s = o.frag.x;
      for (const l of xi(o, t))
        l.frag.x = s, s += l.frag.width, i.push(l);
    } else
      o.frag.level = 1, i.push(o);
  for (const o of i) o.frag.x = n - o.frag.x - o.frag.width;
  e.frags = i, e.width = n, e.leaders && (e.leaders = e.leaders.map((o) => ({ ...o, x1: n - o.x2, x2: n - o.x1 }))), e.tabArrows && (e.tabArrows = e.tabArrows.map((o) => ({ x1: n - o.x2, x2: n - o.x1 })));
}
function ai(e, t, n) {
  const i = n.get(e), o = [], s = ci(e), l = e.style.direction, f = [];
  let a = !0;
  const d = [];
  for (let u = 0; u < i.length; u++) {
    const k = i[u];
    if (k.runs.some((R) => R.text.includes("	"))) {
      f.push(...rr(e, k.runs, k.startOffset, t, a ? e.style.indentFirstLinePx : 0)), a = !1, d[u] = f.length - 1;
      continue;
    }
    const F = Wt(k.runs, k.startOffset), w = k.runs.map(() => 0);
    let m, _ = !1;
    for (; ; ) {
      const R = a ? e.style.indentFirstLinePx : 0, D = t - R, O = st(e, k, D, m, F, w);
      if (O === null) break;
      f.push({
        frags: O.frags,
        width: O.width,
        indent: R,
        lineMaxWidth: D,
        height: O.height,
        ascent: O.ascent,
        lastOfSegment: !1
      }), m = O.end, a = !1, _ = !0;
    }
    if (_)
      f[f.length - 1].lastOfSegment = !0;
    else {
      const R = oi(e);
      f.push({
        frags: [],
        width: 0,
        indent: 0,
        lineMaxWidth: t,
        height: R.height,
        ascent: R.ascent,
        lastOfSegment: !0,
        emptyOffset: k.startOffset
      }), a = !1;
    }
    d[u] = f.length - 1;
  }
  for (let u = 0; u < d.length; u++) {
    const k = d[u];
    k !== void 0 && (u === i.length - 1 ? f[k].paragraphEnd = !0 : f[k].lineBreak = !0);
  }
  const c = ti(e.style.align, l), r = ei(l) === 1;
  let h = 0;
  for (const u of f) {
    if (u.tabbed) {
      const m = u.frags.length > 0 || (u.leaders?.length ?? 0) > 0 || (u.tabArrows?.length ?? 0) > 0;
      r && m && lr(u, s, t);
    } else if (s !== null && u.frags.length > 0) {
      const m = Mt(u.frags, s);
      u.frags = m.frags, u.width = m.width;
    }
    const k = u.lineMaxWidth - u.width;
    let F = u.indent;
    c === "center" ? F += k / 2 : c === "right" ? F += k : c === "justify" && !u.lastOfSegment && li(u.frags, k);
    for (const m of u.frags) m.frag.x += F;
    const w = { y: h, height: u.height, ascent: u.ascent, fragments: u.frags.map((m) => m.frag) };
    u.emptyOffset !== void 0 && (w.emptyOffset = u.emptyOffset), u.leaders && u.leaders.length > 0 && (w.leaders = u.leaders.map((m) => ({ ...m, x1: m.x1 + F, x2: m.x2 + F }))), u.tabArrows && u.tabArrows.length > 0 && (w.tabArrows = u.tabArrows.map((m) => ({ x1: m.x1 + F, x2: m.x2 + F }))), u.paragraphEnd && (w.paragraphEnd = !0), u.lineBreak && (w.lineBreak = !0), o.push(w), h += u.height;
  }
  return o;
}
const Cn = 2, yn = 2, cr = 48, xr = ["header", "footer", "headerFirst", "headerEven", "footerFirst", "footerEven"];
function wn(e, t) {
  return e.headerDistancePx !== void 0 ? e.headerDistancePx : Math.max(8, (e.marginPx.top - t) / 2);
}
function Dn(e, t) {
  return e.footerDistancePx !== void 0 ? e.pageHeightPx - e.footerDistancePx - t : e.pageHeightPx - Math.max(8, (e.marginPx.bottom - t) / 2) - t;
}
function ar(e, t, n, i, o = ve, s = Oe) {
  const f = /* @__PURE__ */ new Map();
  let a = null;
  const d = (x) => {
    const g = f.get(x);
    if (g) return g;
    let p = x.marginPx.top, N = x.pageHeightPx - x.marginPx.bottom;
    const S = [x.header, x.headerFirst, x.headerEven].filter((G) => !!G), A = [x.footer, x.footerFirst, x.footerEven].filter((G) => !!G);
    if (S.length > 0 || A.length > 0) {
      a ??= new it();
      const G = x.pageWidthPx - x.marginPx.left - x.marginPx.right, q = x.marginPx.left, K = (X) => Oe(X, G, q, 999, 999, a, !1).height, Y = (X) => {
        const Z = Oe(X, G, q, 999, 999, a, !1);
        for (const ie of Z.placed)
          if (!!ie.table || !!ie.image || !!ie.equation || ie.lines.some((fe) => fe.fragments.some((te) => te.text.trim().length > 0 || !!te.equation))) return Z.height - ie.y;
        return 0;
      }, V = S.reduce((X, Z) => Math.max(X, K(Z)), 0);
      if (V > 0) {
        const X = wn(x, V);
        p = Math.max(p, X + V + 6);
      }
      const ee = A.reduce((X, Z) => Math.max(X, K(Z)), 0);
      if (ee > 0)
        if (x.footerDistancePx !== void 0) {
          const X = x.pageHeightPx - x.footerDistancePx, Z = A.reduce((ie, se) => Math.max(ie, Y(se)), 0);
          N = Math.min(N, X - Z);
        } else
          N = Math.min(N, Dn(x, ee) - 6);
      N = Math.max(N, p + 24);
    }
    const b = { top: p, bottom: N };
    return f.set(x, b), b;
  }, c = ji(e);
  let r = c[0].props, h = 0, u = 0, k = 0, F = 0, w = 1, m = 0, _ = [], R = [];
  const D = (x) => {
    r = x;
    const g = d(r);
    h = r.marginPx.left, u = g.top, k = g.bottom, F = r.pageWidthPx - r.marginPx.left - r.marginPx.right, w = Math.max(1, r.columns?.count ?? 1);
    const p = r.columns?.gapPx ?? 24, N = r.columns?.cols;
    if (w > 1 && N && N.length === w) {
      let S = h;
      _ = N.map((A, b) => {
        const G = { x: S, width: A.widthPx };
        return S += A.widthPx + (b < w - 1 ? A.spaceAfterPx : 0), G;
      }), m = Math.min(...N.map((A) => A.widthPx));
    } else w > 1 ? (m = (F - (w - 1) * p) / w, _ = Array.from({ length: w }, (S, A) => ({
      x: h + A * (m + p),
      width: m
    }))) : (m = F, _ = [{ x: h, width: F }]);
    R = r.columns?.sep ? _.slice(0, -1).map((S, A) => (S.x + S.width + _[A + 1].x) / 2) : [];
  };
  D(r);
  const O = e.lists ?? {}, M = (x) => {
    const g = x.style.list;
    if (!g) return null;
    const p = O[g.listId];
    return p ? p.levels[Math.min(g.level, p.levels.length - 1)] ?? null : null;
  }, y = (x) => x.style.indentLeftPx + (M(x)?.indentLeftPx ?? 0), T = (x) => x.style.direction === "rtl" ? x.style.indentRightPx ?? 0 : y(x), B = (x) => x.style.direction === "rtl" ? y(x) : x.style.indentRightPx ?? 0, U = (x) => M(x)?.indentLeftPx ?? 0, I = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Map(), E = (x) => {
    const g = x.style.list, p = M(x);
    if (!g || !p) return;
    const N = O[g.listId], S = I.get(g.listId) ?? [];
    S[g.level] = (S[g.level] ?? p.start - 1) + 1, S.length = g.level + 1, I.set(g.listId, S);
    const A = _i(N, g.level, S);
    if (A.length === 0) return;
    const b = x.runs[0]?.style;
    b && z.set(x.id, {
      text: A,
      style: { ...b, ...p.markerStyle ?? {} },
      hangingPx: p.hangingPx
    });
  }, v = (x) => {
    for (const g of x)
      if (g.kind === "paragraph") E(g);
      else if (g.kind === "table") for (const p of g.rows) for (const N of p.cells) v(N.blocks);
  };
  v(e.blocks);
  const C = { indentOf: U, markers: z }, L = [], W = [];
  let P = 0;
  for (let x = 0; x < e.blocks.length; x++) {
    for (; x > c[P].endBlock; ) D(c[++P].props);
    const g = e.blocks[x], p = L.length;
    if (g.kind === "paragraph") {
      if (tr(g)) continue;
      const N = g.style.tocEntry ? cr : 0;
      L.push({
        kind: "para",
        block: g,
        lines: t(g, m - T(g) - B(g) - N)
      });
    } else if (g.kind === "image")
      L.push({ kind: "image", block: g, height: g.anchor ? 0 : g.heightPx });
    else if (g.kind === "shape")
      L.push({ kind: "shape", block: g, height: g.anchor ? 0 : g.heightPx });
    else if (g.kind === "equation") {
      const N = Ie(g);
      L.push({ kind: "equation", block: g, box: N, height: N.ascent + N.descent });
    } else if (g.kind === "custom")
      L.push({ kind: "custom", block: g, height: _e(g, m) });
    else {
      const N = o(g, m, t, C);
      L.push({ kind: "table", block: g, ...N });
    }
    L.length > p && W.push(x);
  }
  P = 0, D(c[0].props);
  const j = [], J = () => {
    j.push(r);
    const x = {
      index: j.length - 1,
      number: j.length,
      // provisional; the post-pass sets the real value
      blocks: [],
      widthPx: r.pageWidthPx,
      heightPx: r.pageHeightPx,
      marginPx: r.marginPx,
      contentTopPx: u,
      contentBottomPx: k
    };
    return r.pageColorHex !== void 0 && (x.pageColorHex = r.pageColorHex), r.pageBorders !== void 0 && (x.pageBorders = r.pageBorders), R.length && (x.columnSeparatorsX = R.slice()), x;
  }, Q = [J()];
  let $ = Q[0], H = u;
  const we = /* @__PURE__ */ new Map(), ke = 14, ge = 18, me = e.footnotes ?? {}, pi = Object.keys(me).length > 0;
  let je = 0;
  const re = () => k - je, xt = /* @__PURE__ */ new Set(), Re = [[]], Ue = [0], _t = /* @__PURE__ */ new Map(), Gt = (x) => {
    const g = me[x];
    if (!g || g.length === 0) return null;
    const p = Math.max(40, F - ge);
    let N = 0;
    return { paras: g.map((A) => {
      const b = t(A, p);
      return N += A.style.spaceBeforePx + Ne(b) + A.style.spaceAfterPx, { p: A, lines: b };
    }), height: N };
  }, Fi = (x, g, p) => {
    const N = [];
    for (let S = g; S < g + p; S++)
      for (const A of x[S].fragments) {
        const b = A.style.footnoteRef;
        b && me[b] && !xt.has(b) && !N.some(([G]) => G === b) && N.push([b, A.text]);
      }
    return N;
  };
  let De = 0, qe = 0;
  const le = () => _[De]?.x ?? h, ce = () => $.blocks.length > qe, Ke = () => {
    De = 0, qe = 0, $ = J(), Q.push($), Re.push([]), Ue.push(0), je = 0, H = u, ue = [];
  }, xe = () => {
    De + 1 < w ? (De++, qe = $.blocks.length, H = u, ue = []) : Ke();
  }, mi = () => {
    $.widthPx = r.pageWidthPx, $.heightPx = r.pageHeightPx, $.marginPx = r.marginPx, $.contentTopPx = u, $.contentBottomPx = k, r.pageColorHex !== void 0 ? $.pageColorHex = r.pageColorHex : delete $.pageColorHex, r.pageBorders !== void 0 ? $.pageBorders = r.pageBorders : delete $.pageBorders, R.length ? $.columnSeparatorsX = R.slice() : delete $.columnSeparatorsX, j[$.index] = r, De = 0, qe = 0, H = u, ue = [];
  }, Ni = (x) => {
    if ($.blocks.length === 0 ? mi() : Ke(), x === "evenPage" || x === "oddPage") {
      const g = x === "evenPage";
      $.number % 2 === 0 !== g && Ke();
    }
  }, Si = (x, g, p, N) => {
    if (x.style.direction !== "rtl") return g - N.hangingPx;
    let S = 0;
    for (const b of p?.fragments ?? []) S = Math.max(S, b.x + b.width);
    const A = Se(N.text, ae(N.style));
    return g + S + Math.max(0, N.hangingPx - A);
  }, ki = (x, g, p, N) => {
    const S = {
      blockId: x.id,
      x: le() + T(x),
      y: H,
      firstLineIndex: p,
      lines: []
    }, A = p === 0 ? z.get(x.id) : void 0;
    A && (S.marker = { text: A.text, style: A.style, x: Si(x, S.x, g[p], A) }), x.style.tocEntry && we.set(x.id, { chunk: S, rightEdge: le() + m, para: x }), $.blocks.push(S);
    let b = 0;
    for (let q = p; q < p + N; q++) {
      const K = g[q];
      S.lines.push({ ...K, y: H - S.y }), H += K.height, b += K.height;
    }
    const G = be(x.style, m - T(x) - B(x), b);
    G && (S.paraDecor = G);
  }, Ai = (x, g) => {
    let p = 0, N = H;
    for (; g + p < x.length && N + x[g + p].height <= re(); )
      N += x[g + p].height, p++;
    return p;
  }, zt = (x) => {
    let g = Re[$.index].length === 0 ? ke : 0;
    const p = [];
    for (const [N, S] of x) {
      const A = Gt(N);
      A && (g += A.height, p.push([N, S, A]));
    }
    return { H: g, measures: p };
  }, jt = (x, g) => {
    for (const [p, N] of x)
      xt.add(p), Re[$.index].push(p), _t.set(p, N);
    je += g, Ue[$.index] = je;
  }, Ei = (x) => {
    const g = [], p = (N) => {
      for (const S of N)
        if (S.kind === "paragraph") {
          let A = 0;
          for (const b of S.runs) {
            const G = b.style.footnoteRef;
            G && me[G] && !xt.has(G) && !g.some(([q]) => q === G) && g.push([G, b.text]), A += b.text.length;
          }
        } else if (S.kind === "table")
          for (const A of S.rows) for (const b of A.cells) p(b.blocks);
    };
    for (const N of x) for (const S of N.cells) p(S.blocks);
    return g;
  }, Mi = (x, g, p) => {
    for (; ; ) {
      if (p <= 0) return p;
      const N = Fi(x, g, p);
      if (N.length === 0) return p;
      const { H: S, measures: A } = zt(N);
      if (A.length === 0) return p;
      let b = 0;
      for (let q = g; q < g + p; q++) b += x[q].height;
      if (H + b + S <= re() || p === 1 && !ce())
        return jt(A, S), p;
      p--;
    }
  };
  let Te = [];
  const at = () => {
    if (Te.length === 0) return;
    const x = Te;
    Te = [];
    for (const g of x) {
      const p = g.page === $ ? g.y : H;
      g.block.kind === "image" ? Ut(g.block, p) : Kt(g.block, p);
    }
  }, Bi = (x, g) => {
    if (x.style.keepLinesTogether === !0 && ce()) {
      const N = Ne(g);
      H + N > re() && N <= k - u && xe();
    }
    let p = 0;
    for (; p < g.length; ) {
      const N = g.length - p, S = Ai(g, p);
      let A;
      if (S >= N)
        A = N;
      else {
        A = S;
        const b = x.style.widowControl !== !1;
        b && N - A === 1 && (A -= yn - 1), b && p === 0 && A > 0 && A < Cn && (A = 0), A <= 0 && (A = ce() ? 0 : Math.max(1, S));
      }
      if (A > 0 && pi && (A = Mi(g, p, A)), A > 0 && (p === 0 && at(), ki(x, g, p, A), p += A), p >= g.length) return;
      xe();
    }
  }, Ne = (x) => {
    let g = 0;
    for (const p of x) g += p.height;
    return g;
  };
  let ue = [];
  const Ye = 10, bi = (x) => {
    let g = le(), p = le() + m, N;
    for (const S of ue)
      x >= S.bottom || (S.side === "left" ? g = Math.max(g, S.right + Ye) : S.side === "right" ? p = Math.min(p, S.left - Ye) : N = S);
    if (N && N.bottom > x) {
      const S = N.left - Ye - g, A = N.right + Ye, b = p - A, G = S >= 40, q = b >= 40;
      if (G && q) return { x0: g, width: S, right: { x0: A, width: b } };
      if (G) return { x0: g, width: S };
      if (q) return { x0: A, width: b };
    }
    return { x0: g, width: Math.max(40, p - g) };
  }, Ci = (x) => ue.some((g) => g.bottom > x), Ut = (x, g = H) => {
    const p = x.anchor;
    let N;
    switch (p.relFromH) {
      case "page":
      case "leftMargin":
        N = 0;
        break;
      case "rightMargin":
        N = r.pageWidthPx - r.marginPx.right;
        break;
      case "column":
        N = le();
        break;
      default:
        N = r.marginPx.left;
        break;
    }
    let S;
    switch (p.relFromV) {
      case "page":
      case "topMargin":
        S = 0;
        break;
      case "bottomMargin":
        S = r.pageHeightPx - r.marginPx.bottom;
        break;
      case "paragraph":
      case "line":
        S = g;
        break;
      // the anchor paragraph's position (current flow by default)
      default:
        S = r.marginPx.top;
        break;
    }
    const A = { src: x.src, width: x.widthPx, height: x.heightPx, z: p.z ?? 0, ...x.crop ? { crop: x.crop } : {}, ...x.rotation ? { rotation: x.rotation } : {} };
    p.behind ? A.behind = !0 : A.front = !0, $.blocks.push({
      blockId: x.id,
      x: N + p.offsetXPx,
      y: S + p.offsetYPx,
      firstLineIndex: 0,
      lines: [],
      image: A
    });
  }, qt = (x) => {
    if (x.anchor) {
      Ut(x);
      return;
    }
    H + x.heightPx > re() && ce() && xe();
    const g = x.wrap === "square" && x.align !== "center", p = m - x.widthPx, N = le() + (x.align === "center" ? p / 2 : x.align === "right" ? p : 0);
    $.blocks.push({
      blockId: x.id,
      x: N,
      y: H,
      firstLineIndex: 0,
      lines: [],
      image: { src: x.src, width: x.widthPx, height: x.heightPx, ...x.crop ? { crop: x.crop } : {}, ...x.rotation ? { rotation: x.rotation } : {} }
    }), g ? ue.push({ left: N, right: N + x.widthPx, bottom: H + x.heightPx, side: x.align === "right" ? "right" : "left" }) : H += x.heightPx;
  }, yi = (x, g) => {
    const p = g.ascent + g.descent;
    H + p > re() && ce() && xe();
    const N = x.align ?? "center", S = m - g.width, A = le() + (N === "center" ? S / 2 : N === "right" ? S : 0);
    $.blocks.push({
      blockId: x.id,
      x: A,
      y: H,
      firstLineIndex: 0,
      lines: [],
      equation: { box: g, width: g.width, height: p, baseline: g.ascent }
    }), H += p;
  }, wi = (x, g) => {
    H + g > re() && ce() && xe(), $.blocks.push({
      blockId: x.id,
      x: le(),
      y: H,
      firstLineIndex: 0,
      lines: [],
      custom: { customType: x.customType, data: x.data, width: m, height: g }
    }), H += g;
  }, Kt = (x, g = H) => {
    const p = x.anchor;
    let N;
    switch (p.relFromH) {
      case "page":
      case "leftMargin":
        N = 0;
        break;
      case "rightMargin":
        N = r.pageWidthPx - r.marginPx.right;
        break;
      case "column":
        N = le();
        break;
      default:
        N = r.marginPx.left;
        break;
    }
    let S;
    switch (p.relFromV) {
      case "page":
      case "topMargin":
        S = 0;
        break;
      case "bottomMargin":
        S = r.pageHeightPx - r.marginPx.bottom;
        break;
      case "paragraph":
      case "line":
        S = g;
        break;
      // the anchor paragraph's position (current flow by default)
      default:
        S = r.marginPx.top;
        break;
    }
    const A = Ee(x);
    A.z = p.z ?? 0, p.behind ? A.behind = !0 : A.front = !0, $.blocks.push({
      blockId: x.id,
      x: N + p.offsetXPx,
      y: S + p.offsetYPx,
      firstLineIndex: 0,
      lines: [],
      shape: A
    });
  }, Yt = (x) => {
    if (x.anchor) {
      Kt(x);
      return;
    }
    H + x.heightPx > re() && ce() && xe();
    const g = x.wrap === "square", p = m - x.widthPx, N = le() + (x.align === "center" ? p / 2 : x.align === "right" ? p : 0);
    if ($.blocks.push({ blockId: x.id, x: N, y: H, firstLineIndex: 0, lines: [], shape: Ee(x) }), g) {
      const S = x.align === "center" ? "center" : x.align === "right" ? "right" : "left";
      ue.push({ left: N, right: N + x.widthPx, bottom: H + x.heightPx, side: S });
    } else
      H += x.heightPx;
  }, Di = (x) => {
    at();
    const g = n(x), p = ci(x), N = ti(x.style.align, x.style.direction);
    let S = !0, A = 0, b = null;
    const G = () => {
      if (b && b.lines.length) {
        const K = be(x.style, m - T(x) - B(x), Zo(b.lines));
        K && (b.paraDecor = K);
      }
    }, q = (K, Y, V, ee) => {
      if (b === null) {
        b = { blockId: x.id, x: le() + T(x), y: H, firstLineIndex: A, lines: [] };
        const Z = A === 0 ? z.get(x.id) : void 0;
        if (Z) {
          let ie;
          if (x.style.direction === "rtl") {
            let se = 0;
            for (const te of K) se = Math.max(se, te.frag.x + te.frag.width);
            const fe = Se(Z.text, ae(Z.style));
            ie = b.x + se + Math.max(0, Z.hangingPx - fe);
          } else
            ie = b.x + (K[0]?.frag.x ?? 0) - Z.hangingPx;
          b.marker = { text: Z.text, style: Z.style, x: ie };
        }
        $.blocks.push(b);
      }
      const X = { y: H - b.y, height: Y, ascent: V, fragments: K.map((Z) => Z.frag) };
      ee !== void 0 && (X.emptyOffset = ee), b.lines.push(X), H += Y, A++;
    };
    for (const K of g) {
      const Y = Wt(K.runs, K.startOffset), V = K.runs.map(() => 0);
      let ee, X = !1, Z = null;
      for (; ; ) {
        const ie = V.slice(), se = bi(H), fe = S ? x.style.indentFirstLinePx : 0, te = st(
          x,
          K,
          Math.max(24, se.width - T(x) - fe - B(x)),
          ee,
          Y,
          V
        );
        if (te === null) break;
        const oe = se.right ? st(
          x,
          K,
          Math.max(24, se.right.width - B(x)),
          te.end,
          Y,
          V
        ) : null, Vt = Math.max(te.height, oe?.height ?? 0), Pi = Math.max(te.ascent, oe?.ascent ?? 0);
        if (H + Vt > re() && ce()) {
          for (let he = 0; he < V.length; he++) V[he] = ie[he];
          G(), xe(), b = null;
          continue;
        }
        if (p !== null && te.frags.length > 0) {
          const he = Mt(te.frags, p);
          te.frags = he.frags, te.width = he.width;
        }
        const ut = se.width - fe - B(x) - te.width;
        let ht = se.x0 - le() + fe;
        N === "center" ? ht += ut / 2 : N === "right" && (ht += ut);
        for (const he of te.frags) he.frag.x += ht;
        let Zt = te.frags;
        if (oe) {
          if (p !== null && oe.frags.length > 0) {
            const Je = Mt(oe.frags, p);
            oe.frags = Je.frags, oe.width = Je.width;
          }
          const he = se.right.width - B(x) - oe.width;
          let dt = se.right.x0 - le() - T(x);
          N === "center" ? dt += he / 2 : N === "right" && (dt += he);
          for (const Je of oe.frags) Je.frag.x += dt;
          Zt = te.frags.concat(oe.frags);
        }
        N === "justify" && (Z && li(Z.frags, Z.slack), Z = oe ? null : { frags: te.frags, slack: ut }), q(Zt, Vt, Pi), ee = oe ? oe.end : te.end, S = !1, X = !0;
      }
      if (!X) {
        const ie = oi(x);
        H + ie.height > re() && ce() && (G(), xe(), b = null), q([], ie.height, ie.ascent, K.startOffset), S = !1;
      }
    }
    G();
  }, Li = (x) => {
    const g = x.block.rows.some((G) => G.cells.some((q) => (q.rowSpan ?? 1) > 1));
    g && ce() && H + x.height > re() && x.height <= k - u && xe();
    let p = 0;
    for (; p < x.rows.length && x.block.rows[p]?.props?.repeatHeader; ) p++;
    const N = p > 0 && p < x.rows.length && !g, S = N ? x.rows.slice(0, p) : [], A = S.reduce((G, q) => G + q.height, 0);
    let b = 0;
    for (; b < x.rows.length; ) {
      const G = N && b >= p, q = G ? A : 0;
      let K = 0, Y = H + q;
      for (; b + K < x.rows.length && Y + x.rows[b + K].height <= re(); )
        Y += x.rows[b + K].height, K++;
      if (K === 0) {
        if (ce()) {
          xe();
          continue;
        }
        K = 1;
      }
      let V = [], ee = 0;
      for (; ; ) {
        const Z = Ei(x.block.rows.slice(b, b + K));
        if (Z.length === 0) break;
        const { H: ie, measures: se } = zt(Z);
        if (se.length === 0) break;
        let fe = q;
        for (let te = b; te < b + K; te++) fe += x.rows[te].height;
        if (H + fe + ie <= re() || K === 1 && !ce()) {
          V = se, ee = ie;
          break;
        }
        if (K--, K === 0) break;
      }
      if (K === 0) {
        xe();
        continue;
      }
      V.length > 0 && jt(V, ee), G && ($.blocks.push(Ge(x.block, S, x.colWidths, le() + x.xOffset, H, x.tableWidth, 0, C)), H += A);
      const X = x.rows.slice(b, b + K);
      $.blocks.push(Ge(x.block, X, x.colWidths, le() + x.xOffset, H, x.tableWidth, b, C)), H += X.reduce((Z, ie) => Z + ie.height, 0), b += K, b < x.rows.length && xe();
    }
  }, Xe = (x, g) => x?.kind === "para" && g?.kind === "para" && x.block.style.contextualSpacing === !0 && x.block.style.namedStyle === g.block.style.namedStyle, Xt = (x, g) => (x.anchor?.relFromV === "paragraph" || x.anchor?.relFromV === "line") && L[g + 1]?.kind === "para";
  for (let x = 0; x < L.length; x++) {
    const g = W[x];
    if (g > c[P].endBlock) {
      for (; g > c[P].endBlock; ) D(c[++P].props);
      Ni(c[P].breakType);
    }
    const p = L[x], N = (Y) => Y?.kind === "table" || Y?.kind === "equation" || Y?.kind === "custom" || Y?.kind === "shape" && Y.block.anchor === void 0 || Y?.kind === "image" && Y.block.anchor === void 0, S = N(L[x - 1]), A = N(L[x + 1]);
    if (p.kind === "image") {
      if (p.block.anchor) {
        Xt(p.block, x) ? Te.push({ block: p.block, y: H, page: $ }) : qt(p.block);
        continue;
      }
      S || (H += pe);
      for (const Y of ue) Y.bottom > H && (H = Y.bottom);
      qt(p.block), !A && (p.block.wrap !== "square" || p.block.align === "center") && (H += pe);
      continue;
    }
    if (p.kind === "shape") {
      if (p.block.anchor) {
        Xt(p.block, x) ? Te.push({ block: p.block, y: H, page: $ }) : Yt(p.block);
        continue;
      }
      S || (H += pe);
      for (const Y of ue) Y.bottom > H && (H = Y.bottom);
      Yt(p.block), !A && p.block.wrap !== "square" && (H += pe);
      continue;
    }
    if (p.kind === "equation") {
      S || (H += pe);
      for (const Y of ue) Y.bottom > H && (H = Y.bottom);
      yi(p.block, p.box), A || (H += pe);
      continue;
    }
    if (p.kind === "custom") {
      S || (H += pe);
      for (const Y of ue) Y.bottom > H && (H = Y.bottom);
      wi(p.block, p.height), A || (H += pe);
      continue;
    }
    if (p.kind === "table") {
      S || (H += pe);
      for (const Y of ue) Y.bottom > H && (H = Y.bottom);
      Li(p), A || (H += pe);
      continue;
    }
    const { block: b, lines: G } = p;
    b.style.pageBreakBefore === !0 && ($.blocks.length > 0 || De > 0) ? Ke() : b.style.columnBreakBefore === !0 && ce() && xe();
    const q = Xe(p, L[x - 1]), K = Xe(p, L[x + 1]);
    if (q || (H += b.style.spaceBeforePx), H >= re() && ce() && xe(), Ci(H)) {
      H += En(b.style), Di(b), H += Mn(b.style), K || (H += b.style.spaceAfterPx);
      continue;
    }
    if (b.style.keepWithNext === !0 && L[x + 1] !== void 0 && ce()) {
      let Y = H + Ne(G) + (K ? 0 : b.style.spaceAfterPx), V = Y <= re();
      for (let ee = x + 1; V; ee++) {
        const X = L[ee];
        if (X === void 0) break;
        if (X.kind !== "para") {
          const oe = X.kind === "table" ? X.rows[0]?.height ?? X.height : X.height;
          Y + pe + oe > re() && (V = !1);
          break;
        }
        Xe(X, L[ee - 1]) || (Y += X.block.style.spaceBeforePx);
        const Z = Xe(X, L[ee + 1]) ? 0 : X.block.style.spaceAfterPx, ie = X.block.style.keepWithNext === !0 && L[ee + 1] !== void 0;
        if (ie || X.block.style.keepLinesTogether === !0) {
          const oe = Ne(X.lines);
          if (Y + oe > re()) {
            V = !1;
            break;
          }
          if (Y += oe + Z, !ie) break;
          continue;
        }
        if (L[ee + 1] !== void 0 && X.block.runs.every((oe) => oe.text.trim().length === 0)) {
          const oe = Ne(X.lines);
          if (Y + oe > re()) {
            V = !1;
            break;
          }
          Y += oe + Z;
          continue;
        }
        let se = 0, fe = Y;
        for (; se < X.lines.length && fe + X.lines[se].height <= re(); )
          fe += X.lines[se].height, se++;
        let te = se;
        se < X.lines.length && X.block.style.widowControl !== !1 && (X.lines.length - te === 1 && (te -= yn - 1), te < Cn && (te = 0)), te <= 0 && (V = !1);
        break;
      }
      V || xe();
    }
    H += En(b.style), Bi(b, G), H += Mn(b.style), K || (H += b.style.spaceAfterPx);
  }
  if (at(), j.some((x) => x.lineNumbering)) {
    const x = ae(bn);
    let g = 1, p = !1, N = null;
    for (const S of Q) {
      const A = j[S.index], b = A.lineNumbering;
      if (!b) {
        N = A;
        continue;
      }
      const G = b.start ?? 1, q = Math.max(1, Math.round(b.countBy ?? 1)), K = b.restart ?? "newPage";
      K === "newPage" ? g = G : K === "newSection" ? A !== N && (g = G) : p || (g = G), p = !0;
      const Y = S.marginPx.left - (b.distancePx ?? or), V = [];
      for (const ee of S.blocks)
        if (!(ee.lines.length === 0 || ee.image || ee.table || ee.equation))
          for (const X of ee.lines) {
            if (g % q === 0) {
              const Z = String(g);
              V.push({
                x: Y - Se(Z, x),
                baseline: ee.y + X.y + X.ascent,
                text: Z,
                style: bn
              });
            }
            g++;
          }
      V.length > 0 && (S.lineNumbers = V), N = A;
    }
  }
  for (const x of Q) {
    const g = Re[x.index];
    if (!g || g.length === 0) continue;
    const p = j[x.index];
    D(p);
    let N = k - Ue[x.index];
    x.footnoteRuleY = N + 4, N += ke;
    const S = p.marginPx.left;
    for (const A of g) {
      const b = Gt(A);
      if (!b) continue;
      let G = !0;
      for (const q of b.paras) {
        N += q.p.style.spaceBeforePx;
        const K = {
          blockId: q.p.id,
          x: S + ge,
          y: N,
          firstLineIndex: 0,
          lines: q.lines
        };
        G && q.p.runs[0] && (K.marker = { text: `${_t.get(A) ?? "•"}.`, style: q.p.runs[0].style, x: S }, G = !1);
        const Y = be(
          q.p.style,
          F - ge - q.p.style.indentLeftPx - (q.p.style.indentRightPx ?? 0),
          Ne(q.lines)
        );
        Y && (K.paraDecor = Y), x.blocks.push(K), N += Ne(q.lines) + q.p.style.spaceAfterPx;
      }
    }
  }
  const ft = e.endnotes ?? {};
  if (Object.keys(ft).length > 0) {
    const x = [], g = /* @__PURE__ */ new Set(), p = (N) => {
      for (const S of N)
        if (S.kind === "paragraph")
          for (const A of S.runs) {
            const b = A.style.endnoteRef;
            b && ft[b] && !g.has(b) && (g.add(b), x.push([b, A.text]));
          }
        else if (S.kind === "table")
          for (const A of S.rows) for (const b of A.cells) p(b.blocks);
    };
    if (p(e.blocks), x.length > 0) {
      D(c[c.length - 1].props);
      const N = Math.max(40, F - ge), S = r.marginPx.left;
      let A = Q[Q.length - 1];
      const b = () => {
        A = J(), delete A.columnSeparatorsX, Q.push(A), Re.push([]), Ue.push(0);
      };
      A.blocks.length > 0 ? b() : delete A.columnSeparatorsX;
      let G = A.contentTopPx;
      A.endnoteRuleY = G + 4, G += ke;
      for (const [q, K] of x) {
        let Y = !0;
        for (const V of ft[q]) {
          const ee = t(V, N);
          G + V.style.spaceBeforePx + Ne(ee) > A.contentBottomPx && A.blocks.length > 0 && (b(), G = A.contentTopPx), G += V.style.spaceBeforePx;
          const X = {
            blockId: V.id,
            x: S + ge,
            y: G,
            firstLineIndex: 0,
            lines: ee
          };
          Y && V.runs[0] && (X.marker = { text: `${K}.`, style: V.runs[0].style, x: S }, Y = !1);
          const Z = be(
            V.style,
            F - ge - V.style.indentLeftPx - (V.style.indentRightPx ?? 0),
            Ne(ee)
          );
          Z && (X.paraDecor = Z), A.blocks.push(X), G += Ne(ee) + V.style.spaceAfterPx;
        }
      }
    }
  }
  const $t = (x) => {
    for (const N of x)
      if (N.table) for (const S of N.table.rows) for (const A of S.cells) A.blocks = $t(A.blocks);
    const g = (N) => N.image?.behind || N.image?.front ? N.image : N.shape?.behind || N.shape?.front ? N.shape : void 0;
    if (!x.some((N) => g(N))) return x;
    const p = (N) => {
      const S = g(N);
      return S?.behind ? 0 : S?.front ? 2 : 1;
    };
    return x.map((N, S) => ({ b: N, i: S })).sort((N, S) => {
      const A = p(N.b) - p(S.b);
      if (A !== 0) return A;
      if (p(N.b) !== 1) {
        const b = (g(N.b).z ?? 0) - (g(S.b).z ?? 0);
        if (b !== 0) return b;
      }
      return N.i - S.i;
    }).map((N) => N.b);
  };
  for (const x of Q) x.blocks = $t(x.blocks);
  const $e = [];
  {
    let x = 0;
    for (let g = 0; g < Q.length; g++) {
      const p = j[g];
      (g === 0 || j[g - 1] !== p) && p.pageNumberStart !== void 0 ? x = p.pageNumberStart : x++, $e.push(x), Q[g].number = x;
    }
  }
  const Jt = e.fields;
  if (Jt) {
    const x = (S) => {
      if (S === void 0) return !1;
      const A = Jt[S], b = A && A.kind === "builtin" ? A.spec?.type : void 0;
      return b === "PAGE" || b === "NUMPAGES";
    }, g = (S, A) => {
      let b = 0;
      for (const G of S.fragments) {
        if (b !== 0 && (G.x += b), !x(G.style.fieldId)) continue;
        const q = fi(G.text, A, Q.length);
        if (q === G.text) continue;
        const K = G.endOffset - G.startOffset, Y = G.width;
        G.text = q, G.width = Se(q, ae(G.style)), G.offsetMap = Array.from({ length: q.length + 1 }, (V, ee) => ee === q.length ? K : 0), b += G.width - Y;
      }
    }, p = (S) => S.fragments.some((A) => x(A.style.fieldId)), N = (S, A) => {
      let b = null;
      for (let G = 0; G < S.lines.length; G++) {
        const q = S.lines[G];
        if (!p(q)) continue;
        const K = { ...q, fragments: q.fragments.map((Y) => ({ ...Y })) };
        g(K, A), (b ??= S.lines.slice())[G] = K;
      }
      if (b && (S.lines = b), S.table) for (const G of S.table.rows) for (const q of G.cells) for (const K of q.blocks) N(K, A);
    };
    for (const S of Q) for (const A of S.blocks) N(A, $e[S.index]);
  }
  if (we.size > 0) {
    const x = /* @__PURE__ */ new Map(), g = (p, N) => {
      for (const S of p)
        if (x.has(S.blockId) || x.set(S.blockId, N), S.table) for (const A of S.table.rows) for (const b of A.cells) g(b.blocks, N);
    };
    for (const p of Q) g(p.blocks, $e[p.index]);
    for (const p of we.values()) {
      const N = p.para.style.tocEntry.targetId, S = x.get(N);
      if (S === void 0) continue;
      const A = p.para.runs[0]?.style;
      if (!A || p.chunk.lines.length === 0) continue;
      const b = String(S);
      p.chunk.toc = {
        numText: b,
        numX: p.rightEdge - Se(b, ae(A)),
        lineIndex: p.chunk.lines.length - 1,
        style: A,
        targetId: N
      };
    }
  }
  const Qt = (x, g, p, N) => {
    const S = g === "header" ? x.headerFirst : x.footerFirst, A = g === "header" ? x.headerEven : x.footerEven;
    if (p && S) return { blocks: S, source: g === "header" ? "headerFirst" : "footerFirst" };
    if (N && A) return { blocks: A, source: g === "header" ? "headerEven" : "footerEven" };
    const b = x[g];
    return b ? { blocks: b, source: g } : null;
  };
  if (j.some((x) => xr.some((g) => x[g]))) {
    const x = new it();
    for (const g of Q) {
      const p = j[g.index], N = p.pageWidthPx - p.marginPx.left - p.marginPx.right, S = p.marginPx.left, A = g.index === 0 || j[g.index - 1] !== p, b = $e[g.index], G = b % 2 === 0, q = Qt(p, "header", A, G);
      if (q) {
        const Y = i === "header", V = s(q.blocks, N, S, b, Q.length, x, Y), ee = wn(p, V.height);
        g.header = V.placed.map((X) => Bt(X, ee)), g.headerSource = q.source;
      }
      const K = Qt(p, "footer", A, G);
      if (K) {
        const Y = i === "footer", V = s(K.blocks, N, S, b, Q.length, x, Y), ee = Dn(p, V.height);
        g.footer = V.placed.map((X) => Bt(X, ee)), g.footerSource = K.source;
      }
    }
  }
  return {
    pages: Q,
    pageWidthPx: e.section.pageWidthPx,
    pageHeightPx: e.section.pageHeightPx,
    marginPx: e.section.marginPx
  };
}
function fr(e, t) {
  switch (t) {
    case "roman":
      return Qe(e, "lowerRoman");
    case "Roman":
      return Qe(e, "upperRoman");
    case "alpha":
      return Qe(e, "lowerLetter");
    case "Alpha":
      return Qe(e, "upperLetter");
    default:
      return String(e);
  }
}
function fi(e, t, n) {
  return e.replace(/\{page(?::(roman|Roman|alpha|Alpha))?\}/g, (i, o) => fr(t, o)).replace(/\{pages\}/g, String(n)).replace(/\{date\}/g, () => (/* @__PURE__ */ new Date()).toLocaleDateString()).replace(/\{time\}/g, () => (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
}
function ur(e) {
  const t = [], n = (i) => {
    for (const o of i)
      if (o.kind === "paragraph") for (const s of o.runs) t.push(s.text);
      else if (o.kind === "table") for (const s of o.rows) for (const l of s.cells) n(l.blocks);
  };
  return n(e), t;
}
function hr(e, t, n) {
  const i = (o) => o.runs.some((s) => s.text.includes("{")) ? {
    ...o,
    id: `${o.id}@p${t}`,
    // per-page identity keeps the band prepare-cache honest
    runs: o.runs.map((s) => ({ ...s, text: fi(s.text, t, n) }))
  } : o;
  return e.kind === "paragraph" ? i(e) : e.kind === "table" ? {
    ...e,
    rows: e.rows.map((o) => ({
      cells: o.cells.map((s) => ({
        ...s,
        blocks: s.blocks.map((l) => l.kind === "paragraph" ? i(l) : l)
      }))
    }))
  } : e;
}
function Oe(e, t, n, i, o, s, l) {
  const f = (c, r) => ai(c, r, s), a = [];
  let d = 0;
  for (const c of e) {
    const r = l ? c : hr(c, i, o);
    if (r.kind === "paragraph") {
      d += r.style.spaceBeforePx;
      const h = f(r, t), u = { blockId: r.id, x: n + r.style.indentLeftPx, y: d, firstLineIndex: 0, lines: h }, k = be(r.style, t - r.style.indentLeftPx - (r.style.indentRightPx ?? 0), Me(h));
      k && (u.paraDecor = k), a.push(u), d += Me(h) + r.style.spaceAfterPx;
    } else if (r.kind === "image") {
      const h = t - r.widthPx, u = n + (r.align === "center" ? h / 2 : r.align === "right" ? h : 0);
      a.push({
        blockId: r.id,
        x: u,
        y: d,
        firstLineIndex: 0,
        lines: [],
        image: { src: r.src, width: r.widthPx, height: r.heightPx, ...r.crop ? { crop: r.crop } : {}, ...r.rotation ? { rotation: r.rotation } : {} }
      }), d += r.heightPx;
    } else if (r.kind === "equation") {
      const h = Ie(r), u = r.align ?? "center", k = t - h.width, F = n + (u === "center" ? k / 2 : u === "right" ? k : 0);
      a.push({ blockId: r.id, x: F, y: d, firstLineIndex: 0, lines: [], equation: { box: h, width: h.width, height: h.ascent + h.descent, baseline: h.ascent } }), d += h.ascent + h.descent;
    } else if (r.kind === "custom") {
      const h = _e(r, t);
      a.push({ blockId: r.id, x: n, y: d, firstLineIndex: 0, lines: [], custom: { customType: r.customType, data: r.data, width: t, height: h } }), d += h;
    } else if (r.kind === "shape") {
      const h = t - r.widthPx, u = n + (r.align === "center" ? h / 2 : r.align === "right" ? h : 0);
      a.push({ blockId: r.id, x: u, y: d, firstLineIndex: 0, lines: [], shape: Ee(r) }), d += r.heightPx;
    } else {
      const h = ve(r, t, f, vn);
      a.push(Ge(r, h.rows, h.colWidths, n + h.xOffset, d, h.tableWidth, 0, vn)), d += h.height;
    }
  }
  return { placed: a, height: d };
}
const Ln = 9.6, Pn = 4.8;
function ui(e) {
  let t = 0;
  for (const n of e) {
    for (const i of n.lines) t = Math.max(t, n.y + i.y + i.height);
    if (n.image && (t = Math.max(t, n.y + n.image.height)), n.shape && (t = Math.max(t, n.y + n.shape.height)), n.equation && (t = Math.max(t, n.y + n.equation.height)), n.table) for (const i of n.table.rows) for (const o of i.cells) t = Math.max(t, ui(o.blocks));
  }
  return t;
}
function Ee(e, t = e.widthPx, n = e.heightPx) {
  const i = { preset: e.geometry.preset, width: t, height: n };
  if (e.group) {
    const o = e.group, s = o.childExtentXPx > 0 ? t / o.childExtentXPx : 1, l = o.childExtentYPx > 0 ? n / o.childExtentYPx : 1;
    return i.children = o.children.map((f) => {
      const a = f.shape.widthPx * s, d = f.shape.heightPx * l;
      return {
        x: (f.xPx - o.childOffsetXPx) * s,
        y: (f.yPx - o.childOffsetYPx) * l,
        shape: Ee(f.shape, a, d)
      };
    }), e.rotation && (i.rotation = e.rotation), i;
  }
  if (e.geometry.custom && (i.custom = e.geometry.custom), e.geometry.adjust && (i.adjust = e.geometry.adjust), e.fill && (i.fill = e.fill), e.stroke && (i.stroke = e.stroke), e.rotation && (i.rotation = e.rotation), e.text && e.text.blocks.length > 0) {
    const o = Math.max(1, t - 2 * Ln), { placed: s, height: l } = Oe(e.text.blocks, o, 0, 1, 1, new it(), !0), f = n - 2 * Pn, a = Pn + Math.max(0, (f - l) / 2), d = a + ui(s) > n + 0.5;
    i.text = { blocks: s, offsetX: Ln, offsetY: a, ...d ? { overflow: !0 } : {} };
  }
  return i;
}
function Bt(e, t) {
  const n = { ...e, y: e.y + t };
  return e.table && (n.table = {
    ...e.table,
    y: e.table.y + t,
    rows: e.table.rows.map((i) => ({
      ...i,
      y: i.y + t,
      cells: i.cells.map((o) => ({
        ...o,
        y: o.y + t,
        blocks: o.blocks.map((s) => Bt(s, t))
      }))
    }))
  }), n;
}
const pe = 12, dr = { top: 0, right: 7.2, bottom: 0, left: 7.2 }, Tt = (e) => e.margin ?? dr, Ht = 1e6, gr = 16;
function hi(e) {
  let t = 0;
  for (const n of e.fragments) t += n.width;
  return t;
}
function On(e, t, n) {
  let i = 0;
  for (const o of t(e, n)) i = Math.max(i, hi(o));
  return i;
}
function pr(e, t, n, i) {
  if (e.kind === "paragraph") {
    const s = e.style.indentLeftPx + t.indentOf(e) + (e.style.indentRightPx ?? 0);
    return {
      min: On(e, n, 1) + s,
      max: On(e, n, Ht) + s
    };
  }
  if (e.kind === "image")
    return e.anchor ? { min: 0, max: 0 } : { min: e.widthPx, max: e.widthPx };
  if (e.kind === "shape") return { min: e.widthPx, max: e.widthPx };
  if (e.kind === "equation") {
    const s = Ie(e).width;
    return { min: s, max: s };
  }
  if (e.kind === "custom") return { min: 0, max: 0 };
  const o = di(e, t, n, i);
  return {
    min: o.reduce((s, l) => s + l.min, 0),
    max: o.reduce((s, l) => s + l.max, 0)
  };
}
function Fr(e, t, n, i) {
  const o = Tt(e), s = o.left + o.right;
  if (gi(e.textDirection)) {
    let c = 0;
    for (const u of e.blocks)
      if (u.kind === "paragraph")
        c += u.style.spaceBeforePx + Me(n(u, Ht)) + u.style.spaceAfterPx;
      else if (u.kind === "image")
        u.anchor || (c += u.heightPx + ne);
      else if (u.kind === "shape")
        u.anchor || (c += u.heightPx + ne);
      else if (u.kind === "equation") {
        const k = Ie(u);
        c += k.ascent + k.descent + ne;
      } else u.kind === "custom" ? c += _e(u, i) + ne : c += ve(u, i, n, t).height + ne;
    let r = c + s;
    const h = e.preferredWidth;
    if (h) {
      const u = h.type === "pct" ? h.px * i : h.px;
      u > r && (r = u);
    }
    return { min: r, max: r };
  }
  let f = 0, a = 0;
  for (const c of e.blocks) {
    const r = pr(c, t, n, i);
    r.min > f && (f = r.min), r.max > a && (a = r.max);
  }
  f += s, a += s;
  const d = e.preferredWidth;
  if (d) {
    const c = d.type === "pct" ? d.px * i : d.px;
    c > f && (f = c), c > a && (a = c);
  }
  return { min: f, max: a };
}
function In(e, t, n) {
  let i = 0;
  for (const l of t) i += e[l];
  if (n <= i) return;
  const o = n - i;
  let s = 0;
  for (const l of t) s += e[l] + 1;
  for (const l of t) e[l] += o * ((e[l] + 1) / s);
}
function di(e, t, n, i) {
  const o = Wn(e).length, s = new Array(o).fill(0), l = new Array(o).fill(0), f = [], a = new Array(o).fill(0);
  for (const c of e.rows) {
    let r = 0;
    for (const h of c.cells) {
      for (; r < o && a[r] > 0; ) r++;
      const u = Math.max(1, h.colSpan ?? 1), k = Math.max(1, h.rowSpan ?? 1), F = r, w = Fr(h, t, n, i);
      if (u === 1)
        F < o && (w.min > s[F] && (s[F] = w.min), w.max > l[F] && (l[F] = w.max));
      else {
        const m = [];
        for (let _ = 0; _ < u && F + _ < o; _++) m.push(F + _);
        m.length > 0 && f.push({ colStart: F, cols: m, mm: w });
      }
      if (k > 1) for (let m = 0; m < u && F + m < o; m++) a[F + m] = k;
      r = F + u;
    }
    for (let h = 0; h < o; h++) a[h] > 0 && a[h]--;
  }
  f.sort((c, r) => c.cols.length - r.cols.length);
  for (const c of f)
    In(s, c.cols, c.mm.min), In(l, c.cols, c.mm.max);
  const d = [];
  for (let c = 0; c < o; c++) {
    const r = Math.max(gr, s[c]);
    d.push({ min: r, max: Math.max(r, l[c]) });
  }
  return d;
}
function mr(e, t, n) {
  const i = e.length;
  if (i === 0) return [];
  const o = e.map((a) => a.min), s = e.map((a) => a.max), l = o.reduce((a, d) => a + d, 0), f = s.reduce((a, d) => a + d, 0);
  if (f <= t) {
    if (n === "autofitWindow") {
      const a = t - f, d = f > 0 ? f : i;
      return s.map((c) => c + a * ((f > 0 ? c : 1) / d));
    }
    return s.slice();
  }
  if (l < t) {
    const a = t - l, d = f - l;
    return o.map((c, r) => c + (d > 0 ? a * ((s[r] - c) / d) : a / i));
  }
  return o.slice();
}
const ne = 4;
function gi(e) {
  switch (e) {
    case "tbRl":
    case "tbRlV":
    case "tbLrV":
      return "cw";
    case "btLr":
      return "ccw";
    default:
      return null;
  }
}
const Nr = (e) => e === "cw" ? Math.PI / 2 : -Math.PI / 2, vn = { indentOf: () => 0, markers: /* @__PURE__ */ new Map() };
function ve(e, t, n, i) {
  const o = e.widthMode ?? "fixed";
  let s;
  if (o === "fixed") {
    const h = Wn(e), u = Sr(e.preferredWidth, t, h.length);
    s = h.map((k) => k * u);
  } else {
    const h = di(e, i, n, t);
    s = mr(h, t, o);
  }
  const l = s.length, f = new Array(l).fill(0), a = e.rows.map((h) => {
    let u = 0;
    const k = h.cells.map((F) => {
      for (; u < l && f[u] > 0; ) u++;
      const w = Math.max(1, F.colSpan ?? 1), m = Math.max(1, F.rowSpan ?? 1), _ = u;
      let R = 0;
      for (let B = 0; B < w; B++) R += s[u + B] ?? s[l - 1] ?? 40;
      if (m > 1) for (let B = 0; B < w && u + B < l; B++) f[u + B] = m;
      u += w;
      const D = Tt(F), O = Math.max(8, R - D.left - D.right), M = gi(F.textDirection);
      if (M) {
        let B = 0;
        const U = F.blocks.map((I) => {
          if (I.kind === "paragraph") {
            const E = n(I, Ht);
            let v = 0;
            for (const C of E) v = Math.max(v, hi(C));
            return B = Math.max(B, v + I.style.indentLeftPx + i.indentOf(I) + (I.style.indentRightPx ?? 0)), { kind: "para", block: I, lines: E };
          }
          if (I.kind === "image")
            return I.anchor ? { kind: "image", block: I, width: I.widthPx, height: I.heightPx } : (B = Math.max(B, I.widthPx + ne), { kind: "image", block: I, width: I.widthPx, height: I.heightPx });
          if (I.kind === "shape")
            return I.anchor ? { kind: "shape", block: I, width: I.widthPx, height: I.heightPx } : (B = Math.max(B, I.widthPx + ne), { kind: "shape", block: I, width: I.widthPx, height: I.heightPx });
          if (I.kind === "equation") {
            const E = Ie(I);
            return B = Math.max(B, E.width + ne), { kind: "equation", block: I, box: E, width: E.width, height: E.ascent + E.descent };
          }
          if (I.kind === "custom") {
            const E = _e(I, O);
            return B = Math.max(B, O + ne), { kind: "custom", block: I, width: O, height: E };
          }
          const z = ve(I, O, n, i);
          return B = Math.max(B, z.tableWidth + ne), { kind: "table", block: I, ...z };
        });
        return { cell: F, items: U, height: B + D.top + D.bottom, width: R, colStart: _, rowSpan: m, rot: M };
      }
      let y = 0;
      const T = F.blocks.map((B) => {
        if (B.kind === "paragraph") {
          const I = O - B.style.indentLeftPx - i.indentOf(B) - (B.style.indentRightPx ?? 0), z = n(B, Math.max(8, I));
          return y += B.style.spaceBeforePx + Me(z) + B.style.spaceAfterPx, { kind: "para", block: B, lines: z };
        }
        if (B.kind === "image") {
          if (B.anchor) return { kind: "image", block: B, width: B.widthPx, height: B.heightPx };
          const I = Math.min(1, O / Math.max(1, B.widthPx)), z = B.widthPx * I, E = B.heightPx * I;
          return y += E + ne, { kind: "image", block: B, width: z, height: E };
        }
        if (B.kind === "shape") {
          if (B.anchor) return { kind: "shape", block: B, width: B.widthPx, height: B.heightPx };
          const I = Math.min(1, O / Math.max(1, B.widthPx)), z = B.widthPx * I, E = B.heightPx * I;
          return y += E + ne, { kind: "shape", block: B, width: z, height: E };
        }
        if (B.kind === "equation") {
          const I = Ie(B), z = I.ascent + I.descent;
          return y += z + ne, { kind: "equation", block: B, box: I, width: I.width, height: z };
        }
        if (B.kind === "custom") {
          const I = _e(B, O);
          return y += I + ne, { kind: "custom", block: B, width: O, height: I };
        }
        const U = ve(B, O, n, i);
        return y += U.height + ne, { kind: "table", block: B, ...U };
      });
      return { cell: F, items: T, height: y + D.top + D.bottom, width: R, colStart: _, rowSpan: m };
    });
    for (let F = 0; F < l; F++) f[F] > 0 && f[F]--;
    return { cells: k, height: 0 };
  }), d = a.map((h) => Math.max(0, ...h.cells.filter((u) => u.rowSpan === 1).map((u) => u.height)));
  e.rows.forEach((h, u) => {
    const k = h.props?.height;
    k && (d[u] = k.rule === "exact" ? k.value : Math.max(d[u], k.value));
  }), a.forEach((h, u) => {
    for (const k of h.cells) {
      if (k.rowSpan <= 1) continue;
      const F = Math.min(a.length - 1, u + k.rowSpan - 1);
      let w = 0;
      for (let m = u; m <= F; m++) w += d[m];
      k.height > w && (d[F] += k.height - w);
    }
  }), a.forEach((h, u) => h.height = d[u]);
  const c = o === "fixed" && !e.preferredWidth ? t : s.reduce((h, u) => h + u, 0), r = kr(e.align, t, c) + (e.indentPx ?? 0);
  return { rows: a, colWidths: s, height: d.reduce((h, u) => h + u, 0), tableWidth: c, xOffset: r };
}
function Sr(e, t, n) {
  if (!e) return t;
  const i = e.type === "pct" ? e.value / 100 * t : e.value, o = Math.min(t, Math.max(1, n) * 24);
  return Math.max(o, Math.min(t, i));
}
function kr(e, t, n) {
  const i = t - n;
  return i <= 0 ? 0 : e === "center" ? i / 2 : e === "right" ? i : 0;
}
function Me(e) {
  let t = 0;
  for (const n of e) t += n.height;
  return t;
}
function Ge(e, t, n, i, o, s, l, f) {
  const a = [0];
  for (const u of n) a.push(a[a.length - 1] + u);
  const d = [o];
  for (const u of t) d.push(d[d.length - 1] + u.height);
  const c = a[a.length - 1] ?? 0, r = [];
  for (let u = 0; u < t.length; u++) {
    const k = t[u], F = d[u], w = [];
    for (const m of k.cells) {
      const _ = a[m.colStart] ?? a[a.length - 1], R = i + (e.bidiVisual ? c - _ - m.width : _), D = Math.min(t.length - 1, u + m.rowSpan - 1), O = d[D + 1] - F, M = [], y = Tt(m.cell), T = m.width - y.left - y.right;
      if (m.rot) {
        const E = O - y.top - y.bottom, v = Nr(m.rot), C = m.rot === "cw" ? R + y.left + T : R + y.left, L = m.rot === "cw" ? F + y.top : F + y.top + E;
        let W = 0;
        for (const P of m.items)
          if (P.kind === "para") {
            W += P.block.style.spaceBeforePx;
            const j = P.block.style.indentLeftPx + f.indentOf(P.block), J = { blockId: P.block.id, x: j, y: W, firstLineIndex: 0, lines: P.lines }, Q = f.markers.get(P.block.id);
            Q && (J.marker = { text: Q.text, style: Q.style, x: Math.max(0, j - Q.hangingPx) });
            const $ = be(
              P.block.style,
              E - P.block.style.indentLeftPx - f.indentOf(P.block) - (P.block.style.indentRightPx ?? 0),
              Me(P.lines)
            );
            $ && (J.paraDecor = $), M.push(J), W += Me(P.lines) + P.block.style.spaceAfterPx;
          } else if (P.kind === "image") {
            const j = P.block.anchor;
            if (j) {
              const J = { src: P.block.src, width: P.block.widthPx, height: P.block.heightPx, z: j.z ?? 0, ...P.block.rotation ? { rotation: P.block.rotation } : {} };
              j.behind ? J.behind = !0 : J.front = !0, M.push({ blockId: P.block.id, x: j.offsetXPx, y: j.offsetYPx, firstLineIndex: 0, lines: [], image: J });
              continue;
            }
            M.push({ blockId: P.block.id, x: 0, y: W, firstLineIndex: 0, lines: [], image: { src: P.block.src, width: P.width, height: P.height, ...P.block.rotation ? { rotation: P.block.rotation } : {} } }), W += P.height + ne;
          } else if (P.kind === "equation")
            M.push({ blockId: P.block.id, x: 0, y: W, firstLineIndex: 0, lines: [], equation: { box: P.box, width: P.width, height: P.height, baseline: P.box.ascent } }), W += P.height + ne;
          else if (P.kind === "custom")
            M.push({ blockId: P.block.id, x: 0, y: W, firstLineIndex: 0, lines: [], custom: { customType: P.block.customType, data: P.block.data, width: P.width, height: P.height } }), W += P.height + ne;
          else if (P.kind === "shape") {
            const j = P.block.anchor;
            if (j) {
              const J = Ee(P.block);
              J.z = j.z ?? 0, j.behind ? J.behind = !0 : J.front = !0, M.push({ blockId: P.block.id, x: j.offsetXPx, y: j.offsetYPx, firstLineIndex: 0, lines: [], shape: J });
              continue;
            }
            M.push({ blockId: P.block.id, x: 0, y: W, firstLineIndex: 0, lines: [], shape: Ee(P.block, P.width, P.height) }), W += P.height + ne;
          } else
            M.push(Ge(P.block, P.rows, P.colWidths, P.xOffset, W, P.tableWidth, 0, f)), W += P.height + ne;
        w.push({
          x: R,
          y: F,
          width: m.width,
          height: O,
          originRow: l + u,
          originCol: m.colStart,
          blocks: M,
          ...m.cell.shading !== void 0 ? { shading: m.cell.shading } : {},
          ...m.cell.borders !== void 0 ? { borders: m.cell.borders } : {},
          contentClip: { x: R + y.left, y: F, width: T, height: O },
          rotation: { angle: v, originX: C, originY: L }
        });
        continue;
      }
      const B = m.cell.vAlign, U = B === "center" || B === "bottom" ? Math.max(0, O - m.height) : 0, I = B === "center" ? U / 2 : B === "bottom" ? U : 0;
      let z = F + y.top + I;
      for (const E of m.items)
        if (E.kind === "para") {
          z += E.block.style.spaceBeforePx;
          const v = R + y.left + E.block.style.indentLeftPx + f.indentOf(E.block), C = {
            blockId: E.block.id,
            x: v,
            y: z,
            firstLineIndex: 0,
            lines: E.lines
            // line.y is already block-relative; coords stay consistent
          }, L = f.markers.get(E.block.id);
          L && (C.marker = { text: L.text, style: L.style, x: Math.max(R + 1, v - L.hangingPx) });
          const W = be(
            E.block.style,
            T - E.block.style.indentLeftPx - f.indentOf(E.block) - (E.block.style.indentRightPx ?? 0),
            Me(E.lines)
          );
          W && (C.paraDecor = W), M.push(C), z += Me(E.lines) + E.block.style.spaceAfterPx;
        } else if (E.kind === "image") {
          const v = E.block.anchor;
          if (v) {
            const L = {
              src: E.block.src,
              width: E.block.widthPx,
              height: E.block.heightPx,
              z: v.z ?? 0,
              ...E.block.rotation ? { rotation: E.block.rotation } : {}
            };
            v.behind ? L.behind = !0 : L.front = !0, M.push({
              blockId: E.block.id,
              x: R + y.left + v.offsetXPx,
              y: F + y.top + v.offsetYPx,
              firstLineIndex: 0,
              lines: [],
              image: L
            });
            continue;
          }
          const C = O - y.top - y.bottom;
          if (m.items.length === 1 && C > E.height + 8) {
            const L = Math.max(T / E.block.widthPx, C / E.block.heightPx), W = E.block.widthPx * L, P = E.block.heightPx * L, j = R + y.left, J = F + y.top;
            M.push({
              blockId: E.block.id,
              x: j + (T - W) / 2,
              y: J + (C - P) / 2,
              firstLineIndex: 0,
              lines: [],
              image: { src: E.block.src, width: W, height: P, clip: { x: j, y: J, width: T, height: C }, ...E.block.rotation ? { rotation: E.block.rotation } : {} }
            }), z += E.height + ne;
          } else {
            const L = T - E.width, W = R + y.left + (E.block.align === "center" ? L / 2 : E.block.align === "right" ? L : 0);
            M.push({
              blockId: E.block.id,
              x: W,
              y: z,
              firstLineIndex: 0,
              lines: [],
              image: { src: E.block.src, width: E.width, height: E.height, ...E.block.rotation ? { rotation: E.block.rotation } : {} }
            }), z += E.height + ne;
          }
        } else if (E.kind === "equation") {
          const v = E.block.align ?? "center", C = T - E.width, L = R + y.left + (v === "center" ? C / 2 : v === "right" ? C : 0);
          M.push({
            blockId: E.block.id,
            x: L,
            y: z,
            firstLineIndex: 0,
            lines: [],
            equation: { box: E.box, width: E.width, height: E.height, baseline: E.box.ascent }
          }), z += E.height + ne;
        } else if (E.kind === "custom")
          M.push({
            blockId: E.block.id,
            x: R + y.left,
            y: z,
            firstLineIndex: 0,
            lines: [],
            custom: { customType: E.block.customType, data: E.block.data, width: E.width, height: E.height }
          }), z += E.height + ne;
        else if (E.kind === "shape") {
          const v = E.block.anchor;
          if (v) {
            const W = Ee(E.block);
            W.z = v.z ?? 0, v.behind ? W.behind = !0 : W.front = !0, M.push({
              blockId: E.block.id,
              x: R + y.left + v.offsetXPx,
              y: F + y.top + v.offsetYPx,
              firstLineIndex: 0,
              lines: [],
              shape: W
            });
            continue;
          }
          const C = T - E.width, L = R + y.left + (E.block.align === "center" ? C / 2 : E.block.align === "right" ? C : 0);
          M.push({ blockId: E.block.id, x: L, y: z, firstLineIndex: 0, lines: [], shape: Ee(E.block, E.width, E.height) }), z += E.height + ne;
        } else
          M.push(Ge(E.block, E.rows, E.colWidths, R + y.left + E.xOffset, z, E.tableWidth, 0, f)), z += E.height + ne;
      w.push({
        x: R,
        y: F,
        width: m.width,
        height: O,
        originRow: l + u,
        originCol: m.colStart,
        blocks: M,
        ...m.cell.shading !== void 0 ? { shading: m.cell.shading } : {},
        ...m.cell.borders !== void 0 ? { borders: m.cell.borders } : {},
        // Horizontal content band (full cell height): clips over-wide text to the
        // inner box so it never paints onto the border or into the next column.
        contentClip: { x: R + y.left, y: F, width: T, height: O }
      });
    }
    r.push({ y: F, height: k.height, cells: w });
  }
  const h = t.reduce((u, k) => u + k.height, 0);
  return {
    blockId: e.id,
    x: i,
    y: o,
    firstLineIndex: l,
    // for tables this is the chunk's first ROW index
    lines: [],
    table: { x: i, y: o, width: s, height: h, rows: r, colWidths: n, ...e.bidiVisual ? { bidiVisual: !0 } : {} }
  };
}
export {
  An as CUSTOM_BLOCK_PLACEHOLDER_H,
  Cr as createLayoutEngine,
  zi as effectiveSection,
  ji as resolveSections
};
