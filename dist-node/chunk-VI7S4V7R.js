import { createRequire as __createRequire } from "node:module";
import { fileURLToPath as __fileURLToPath } from "node:url";
import { dirname as __pathDirname } from "node:path";
const require = __createRequire(import.meta.url);
const __filename = __fileURLToPath(import.meta.url);
const __dirname = __pathDirname(__filename);
import {
  EQUATION_DISPLAY_PX,
  equationBox
} from "./chunk-V5UAOCT5.js";
import {
  MATH_FONT_FAMILY,
  PARA_BORDER_PAD_PX,
  SMALL_CAPS_SCALE,
  charStyleToFont,
  effectiveFractions,
  firstFamilyToken,
  fontMetrics,
  formatListNumber,
  isHiddenParagraph,
  markerText,
  measureTextWidth,
  resolveSections,
  setActiveFontRegistry,
  widthScale
} from "./chunk-S4336G2U.js";

// ../node_modules/@chenglou/pretext/dist/generated/bidi-data.js
var latin1BidiTypes = [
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
];
var nonLatin1BidiRanges = [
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

// ../node_modules/@chenglou/pretext/dist/bidi.js
function classifyCodePoint(codePoint) {
  if (codePoint <= 255)
    return latin1BidiTypes[codePoint];
  let lo = 0;
  let hi = nonLatin1BidiRanges.length - 1;
  while (lo <= hi) {
    const mid = lo + hi >> 1;
    const range = nonLatin1BidiRanges[mid];
    if (codePoint < range[0]) {
      hi = mid - 1;
      continue;
    }
    if (codePoint > range[1]) {
      lo = mid + 1;
      continue;
    }
    return range[2];
  }
  return "L";
}
function computeBidiLevels(str, baseLevel) {
  const len = str.length;
  if (len === 0)
    return null;
  const types = new Array(len);
  let sawBidi = false;
  for (let i = 0; i < len; ) {
    const first = str.charCodeAt(i);
    let codePoint = first;
    let codeUnitLength = 1;
    if (first >= 55296 && first <= 56319 && i + 1 < len) {
      const second = str.charCodeAt(i + 1);
      if (second >= 56320 && second <= 57343) {
        codePoint = (first - 55296 << 10) + (second - 56320) + 65536;
        codeUnitLength = 2;
      }
    }
    const t = classifyCodePoint(codePoint);
    if (t === "R" || t === "AL" || t === "AN")
      sawBidi = true;
    for (let j = 0; j < codeUnitLength; j++) {
      types[i + j] = t;
    }
    i += codeUnitLength;
  }
  if (!sawBidi)
    return null;
  let startLevel = baseLevel === 0 || baseLevel === 1 ? baseLevel : 0;
  if (baseLevel !== 0 && baseLevel !== 1) {
    for (let i = 0; i < len; i++) {
      const t = types[i];
      if (t === "L") {
        startLevel = 0;
        break;
      }
      if (t === "R" || t === "AL") {
        startLevel = 1;
        break;
      }
    }
  }
  const levels = new Int8Array(len);
  for (let i = 0; i < len; i++)
    levels[i] = startLevel;
  const e = startLevel & 1 ? "R" : "L";
  const sor = e;
  let lastType = sor;
  for (let i = 0; i < len; i++) {
    if (types[i] === "NSM")
      types[i] = lastType;
    else
      lastType = types[i];
  }
  lastType = sor;
  for (let i = 0; i < len; i++) {
    const t = types[i];
    if (t === "EN")
      types[i] = lastType === "AL" ? "AN" : "EN";
    else if (t === "R" || t === "L" || t === "AL")
      lastType = t;
  }
  for (let i = 0; i < len; i++) {
    if (types[i] === "AL")
      types[i] = "R";
  }
  for (let i = 1; i < len - 1; i++) {
    if (types[i] === "ES" && types[i - 1] === "EN" && types[i + 1] === "EN") {
      types[i] = "EN";
    }
    if (types[i] === "CS" && (types[i - 1] === "EN" || types[i - 1] === "AN") && types[i + 1] === types[i - 1]) {
      types[i] = types[i - 1];
    }
  }
  for (let i = 0; i < len; i++) {
    if (types[i] !== "EN")
      continue;
    let j;
    for (j = i - 1; j >= 0 && types[j] === "ET"; j--)
      types[j] = "EN";
    for (j = i + 1; j < len && types[j] === "ET"; j++)
      types[j] = "EN";
  }
  for (let i = 0; i < len; i++) {
    const t = types[i];
    if (t === "WS" || t === "ES" || t === "ET" || t === "CS")
      types[i] = "ON";
  }
  lastType = sor;
  for (let i = 0; i < len; i++) {
    const t = types[i];
    if (t === "EN")
      types[i] = lastType === "L" ? "L" : "EN";
    else if (t === "R" || t === "L")
      lastType = t;
  }
  for (let i = 0; i < len; i++) {
    if (types[i] !== "ON")
      continue;
    let end = i + 1;
    while (end < len && types[end] === "ON")
      end++;
    const before = i > 0 ? types[i - 1] : sor;
    const after = end < len ? types[end] : sor;
    const bDir = before !== "L" ? "R" : "L";
    const aDir = after !== "L" ? "R" : "L";
    if (bDir === aDir) {
      for (let j = i; j < end; j++)
        types[j] = bDir;
    }
    i = end - 1;
  }
  for (let i = 0; i < len; i++) {
    if (types[i] === "ON")
      types[i] = e;
  }
  for (let i = 0; i < len; i++) {
    const t = types[i];
    if ((levels[i] & 1) === 0) {
      if (t === "R")
        levels[i]++;
      else if (t === "AN" || t === "EN")
        levels[i] += 2;
    } else if (t === "L" || t === "AN" || t === "EN") {
      levels[i]++;
    }
  }
  return levels;
}
function computeSegmentLevels(normalized, segStarts, baseLevel) {
  const bidiLevels = computeBidiLevels(normalized, baseLevel);
  if (bidiLevels === null)
    return null;
  const segLevels = new Int8Array(segStarts.length);
  for (let i = 0; i < segStarts.length; i++) {
    segLevels[i] = bidiLevels[segStarts[i]];
  }
  return segLevels;
}

// ../node_modules/@chenglou/pretext/dist/analysis.js
var collapsibleWhitespaceRunRe = /[ \t\n\r\f]+/g;
var needsWhitespaceNormalizationRe = /[\t\n\r\f]| {2,}|^ | $/;
function getWhiteSpaceProfile(whiteSpace) {
  const mode = whiteSpace ?? "normal";
  return mode === "pre-wrap" ? { mode, preserveOrdinarySpaces: true, preserveHardBreaks: true } : { mode, preserveOrdinarySpaces: false, preserveHardBreaks: false };
}
function normalizeWhitespaceNormal(text) {
  if (!needsWhitespaceNormalizationRe.test(text))
    return text;
  let normalized = text.replace(collapsibleWhitespaceRunRe, " ");
  if (normalized.charCodeAt(0) === 32) {
    normalized = normalized.slice(1);
  }
  if (normalized.length > 0 && normalized.charCodeAt(normalized.length - 1) === 32) {
    normalized = normalized.slice(0, -1);
  }
  return normalized;
}
function normalizeWhitespacePreWrap(text) {
  if (!/[\r\f]/.test(text))
    return text;
  return text.replace(/\r\n/g, "\n").replace(/[\r\f]/g, "\n");
}
var sharedWordSegmenter = null;
var segmenterLocale;
function getSharedWordSegmenter() {
  if (sharedWordSegmenter === null) {
    sharedWordSegmenter = new Intl.Segmenter(segmenterLocale, { granularity: "word" });
  }
  return sharedWordSegmenter;
}
function clearAnalysisCaches() {
  sharedWordSegmenter = null;
}
function setAnalysisLocale(locale) {
  const nextLocale = locale && locale.length > 0 ? locale : void 0;
  if (segmenterLocale === nextLocale)
    return;
  segmenterLocale = nextLocale;
  sharedWordSegmenter = null;
}
var arabicScriptRe = new RegExp("\\p{Script=Arabic}", "u");
var combiningMarkRe = new RegExp("\\p{M}", "u");
var decimalDigitRe = new RegExp("\\p{Nd}", "u");
function containsArabicScript(text) {
  return arabicScriptRe.test(text);
}
function isCJKCodePoint(codePoint) {
  return codePoint >= 19968 && codePoint <= 40959 || codePoint >= 13312 && codePoint <= 19903 || codePoint >= 131072 && codePoint <= 173791 || codePoint >= 173824 && codePoint <= 177983 || codePoint >= 177984 && codePoint <= 178207 || codePoint >= 178208 && codePoint <= 183983 || codePoint >= 183984 && codePoint <= 191471 || codePoint >= 191472 && codePoint <= 192093 || codePoint >= 194560 && codePoint <= 195103 || codePoint >= 196608 && codePoint <= 201551 || codePoint >= 201552 && codePoint <= 205743 || codePoint >= 205744 && codePoint <= 210041 || codePoint >= 63744 && codePoint <= 64255 || codePoint >= 12288 && codePoint <= 12351 || codePoint >= 12352 && codePoint <= 12447 || codePoint >= 12448 && codePoint <= 12543 || codePoint >= 12592 && codePoint <= 12687 || codePoint >= 44032 && codePoint <= 55215 || codePoint >= 65280 && codePoint <= 65519;
}
function isCJK(s) {
  for (let i = 0; i < s.length; i++) {
    const first = s.charCodeAt(i);
    if (first < 12288)
      continue;
    if (first >= 55296 && first <= 56319 && i + 1 < s.length) {
      const second = s.charCodeAt(i + 1);
      if (second >= 56320 && second <= 57343) {
        const codePoint = (first - 55296 << 10) + (second - 56320) + 65536;
        if (isCJKCodePoint(codePoint))
          return true;
        i++;
        continue;
      }
    }
    if (isCJKCodePoint(first))
      return true;
  }
  return false;
}
function endsWithLineStartProhibitedText(text) {
  const last = getLastCodePoint(text);
  return last !== null && (kinsokuStart.has(last) || leftStickyPunctuation.has(last));
}
var keepAllGlueChars = /* @__PURE__ */ new Set([
  "\xA0",
  "\u202F",
  "\u2060",
  "\uFEFF"
]);
var keepAllDashBreakChars = /* @__PURE__ */ new Set([
  "-",
  "\u2010",
  "\u2013",
  "\u2014"
]);
function endsWithKeepAllGlueText(text) {
  const last = getLastCodePoint(text);
  return last !== null && keepAllGlueChars.has(last);
}
function endsWithKeepAllDashBreakText(text) {
  const last = getLastCodePoint(text);
  return last !== null && keepAllDashBreakChars.has(last);
}
function canContinueKeepAllTextRun(previousText, breakAfterPunctuation) {
  if (endsWithKeepAllGlueText(previousText))
    return false;
  if (!breakAfterPunctuation)
    return true;
  if (endsWithLineStartProhibitedText(previousText))
    return false;
  if (endsWithKeepAllDashBreakText(previousText))
    return false;
  return true;
}
var kinsokuStart = /* @__PURE__ */ new Set([
  "\uFF0C",
  "\uFF0E",
  "\uFF01",
  "\uFF1A",
  "\uFF1B",
  "\uFF1F",
  "\u3001",
  "\u3002",
  "\u30FB",
  "\uFF09",
  "\u3015",
  "\u3009",
  "\u300B",
  "\u300D",
  "\u300F",
  "\u3011",
  "\u3017",
  "\u3019",
  "\u301B",
  "\u30FC",
  "\u3005",
  "\u303B",
  "\u309D",
  "\u309E",
  "\u30FD",
  "\u30FE"
]);
var kinsokuEnd = /* @__PURE__ */ new Set([
  '"',
  "(",
  "[",
  "{",
  "\xA1",
  "\xBF",
  "\u201C",
  "\u2018",
  "\u201A",
  "\u201E",
  "\xAB",
  "\u2039",
  "\u2E18",
  "\uFF08",
  "\u3014",
  "\u3008",
  "\u300A",
  "\u300C",
  "\u300E",
  "\u3010",
  "\u3016",
  "\u3018",
  "\u301A"
]);
var forwardStickyGlue = /* @__PURE__ */ new Set([
  "'",
  "\u2019"
]);
var leftStickyPunctuation = /* @__PURE__ */ new Set([
  ".",
  ",",
  "!",
  "?",
  ":",
  ";",
  "\u060C",
  "\u061B",
  "\u061F",
  "\u0964",
  "\u0965",
  "\u104A",
  "\u104B",
  "\u104C",
  "\u104D",
  "\u104F",
  ")",
  "]",
  "}",
  "%",
  '"',
  "\u201D",
  "\u2019",
  "\xBB",
  "\u203A",
  "\u2026"
]);
var arabicNoSpaceTrailingPunctuation = /* @__PURE__ */ new Set([
  ":",
  ".",
  "\u060C",
  "\u061B"
]);
var myanmarMedialGlue = /* @__PURE__ */ new Set([
  "\u104F"
]);
var closingQuoteChars = /* @__PURE__ */ new Set([
  "\u201D",
  "\u2019",
  "\xBB",
  "\u203A",
  "\u300D",
  "\u300F",
  "\u3011",
  "\u300B",
  "\u3009",
  "\u3015",
  "\uFF09"
]);
function isLeftStickyPunctuationSegment(segment) {
  if (isEscapedQuoteClusterSegment(segment))
    return true;
  let sawPunctuation = false;
  for (const ch of segment) {
    if (leftStickyPunctuation.has(ch) || isLineBreakNumericAffix(ch)) {
      sawPunctuation = true;
      continue;
    }
    if (sawPunctuation && combiningMarkRe.test(ch))
      continue;
    return false;
  }
  return sawPunctuation;
}
function isCJKLineStartProhibitedSegment(segment) {
  for (const ch of segment) {
    if (!kinsokuStart.has(ch) && !leftStickyPunctuation.has(ch))
      return false;
  }
  return segment.length > 0;
}
function isForwardStickyClusterSegment(segment) {
  if (isEscapedQuoteClusterSegment(segment))
    return true;
  for (const ch of segment) {
    if (!kinsokuEnd.has(ch) && !forwardStickyGlue.has(ch) && !combiningMarkRe.test(ch) && !isLineBreakNumericAffix(ch)) {
      return false;
    }
  }
  return segment.length > 0;
}
function isEscapedQuoteClusterSegment(segment) {
  let sawQuote = false;
  for (const ch of segment) {
    if (ch === "\\" || combiningMarkRe.test(ch))
      continue;
    if (kinsokuEnd.has(ch) || leftStickyPunctuation.has(ch) || forwardStickyGlue.has(ch)) {
      sawQuote = true;
      continue;
    }
    return false;
  }
  return sawQuote;
}
function previousCodePointStart(text, end) {
  const last = end - 1;
  if (last <= 0)
    return Math.max(last, 0);
  const lastCodeUnit = text.charCodeAt(last);
  if (lastCodeUnit < 56320 || lastCodeUnit > 57343)
    return last;
  const maybeHigh = last - 1;
  if (maybeHigh < 0)
    return last;
  const highCodeUnit = text.charCodeAt(maybeHigh);
  return highCodeUnit >= 55296 && highCodeUnit <= 56319 ? maybeHigh : last;
}
function getLastCodePoint(text) {
  if (text.length === 0)
    return null;
  const start = previousCodePointStart(text, text.length);
  return text.slice(start);
}
function getFirstSignificantCodePoint(text) {
  for (const ch of text) {
    if (!combiningMarkRe.test(ch))
      return ch;
  }
  return null;
}
function getLastSignificantCodePoint(text) {
  for (let end = text.length; end > 0; ) {
    const start = previousCodePointStart(text, end);
    const ch = text.slice(start, end);
    if (!combiningMarkRe.test(ch))
      return ch;
    end = start;
  }
  return null;
}
var lineBreakNumericAffixRanges = [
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
function isCodePointInRanges(codePoint, ranges) {
  for (let i = 0; i < ranges.length; i += 2) {
    if (codePoint >= ranges[i] && codePoint <= ranges[i + 1])
      return true;
  }
  return false;
}
function isLineBreakNumericAffix(ch) {
  const codePoint = ch.codePointAt(0);
  return codePoint !== void 0 && isCodePointInRanges(codePoint, lineBreakNumericAffixRanges);
}
function endsWithLineBreakNumericAffix(text) {
  const last = getLastSignificantCodePoint(text);
  return last !== null && isLineBreakNumericAffix(last);
}
function startsWithDecimalDigit(text) {
  const first = getFirstSignificantCodePoint(text);
  return first !== null && decimalDigitRe.test(first);
}
function splitTrailingForwardStickyCluster(text) {
  const chars = Array.from(text);
  let splitIndex = chars.length;
  while (splitIndex > 0) {
    const ch = chars[splitIndex - 1];
    if (combiningMarkRe.test(ch)) {
      splitIndex--;
      continue;
    }
    if (kinsokuEnd.has(ch) || forwardStickyGlue.has(ch)) {
      splitIndex--;
      continue;
    }
    break;
  }
  if (splitIndex <= 0 || splitIndex === chars.length)
    return null;
  return {
    head: chars.slice(0, splitIndex).join(""),
    tail: chars.slice(splitIndex).join("")
  };
}
function getRepeatableSingleCharRunChar(text, isWordLike, kind) {
  return kind === "text" && !isWordLike && text.length === 1 && text !== "-" && text !== "\u2014" ? text : null;
}
function materializeDeferredSingleCharRun(texts, chars, lengths, index) {
  const ch = chars[index];
  const text = texts[index];
  if (ch == null)
    return text;
  const length = lengths[index];
  if (text.length === length)
    return text;
  const materialized = ch.repeat(length);
  texts[index] = materialized;
  return materialized;
}
function hasArabicNoSpacePunctuation(containsArabic, lastCodePoint) {
  return containsArabic && lastCodePoint !== null && arabicNoSpaceTrailingPunctuation.has(lastCodePoint);
}
function endsWithMyanmarMedialGlue(segment) {
  const lastCodePoint = getLastCodePoint(segment);
  return lastCodePoint !== null && myanmarMedialGlue.has(lastCodePoint);
}
function splitLeadingSpaceAndMarks(segment) {
  if (segment.length < 2 || segment[0] !== " ")
    return null;
  const marks = segment.slice(1);
  if (new RegExp("^\\p{M}+$", "u").test(marks)) {
    return { space: " ", marks };
  }
  return null;
}
function endsWithClosingQuote(text) {
  let end = text.length;
  while (end > 0) {
    const start = previousCodePointStart(text, end);
    const ch = text.slice(start, end);
    if (closingQuoteChars.has(ch))
      return true;
    if (!leftStickyPunctuation.has(ch))
      return false;
    end = start;
  }
  return false;
}
function classifySegmentBreakChar(ch, whiteSpaceProfile) {
  if (whiteSpaceProfile.preserveOrdinarySpaces || whiteSpaceProfile.preserveHardBreaks) {
    if (ch === " ")
      return "preserved-space";
    if (ch === "	")
      return "tab";
    if (whiteSpaceProfile.preserveHardBreaks && ch === "\n")
      return "hard-break";
  }
  if (ch === " ")
    return "space";
  if (ch === "\xA0" || ch === "\u202F" || ch === "\u2060" || ch === "\uFEFF") {
    return "glue";
  }
  if (ch === "\u200B")
    return "zero-width-break";
  if (ch === "\xAD")
    return "soft-hyphen";
  return "text";
}
var breakCharRe = /[\x20\t\n\xA0\xAD\u200B\u202F\u2060\uFEFF]/;
function joinTextParts(parts) {
  return parts.length === 1 ? parts[0] : parts.join("");
}
function joinReversedPrefixParts(prefixParts, tail) {
  const parts = [];
  for (let i = prefixParts.length - 1; i >= 0; i--) {
    parts.push(prefixParts[i]);
  }
  parts.push(tail);
  return joinTextParts(parts);
}
function splitSegmentByBreakKind(segment, isWordLike, start, whiteSpaceProfile) {
  if (!breakCharRe.test(segment)) {
    return [{ text: segment, isWordLike, kind: "text", start }];
  }
  const pieces = [];
  let currentKind = null;
  let currentTextParts = [];
  let currentStart = start;
  let currentWordLike = false;
  let offset = 0;
  for (const ch of segment) {
    const kind = classifySegmentBreakChar(ch, whiteSpaceProfile);
    const wordLike = kind === "text" && isWordLike;
    if (currentKind !== null && kind === currentKind && wordLike === currentWordLike) {
      currentTextParts.push(ch);
      offset += ch.length;
      continue;
    }
    if (currentKind !== null) {
      pieces.push({
        text: joinTextParts(currentTextParts),
        isWordLike: currentWordLike,
        kind: currentKind,
        start: currentStart
      });
    }
    currentKind = kind;
    currentTextParts = [ch];
    currentStart = start + offset;
    currentWordLike = wordLike;
    offset += ch.length;
  }
  if (currentKind !== null) {
    pieces.push({
      text: joinTextParts(currentTextParts),
      isWordLike: currentWordLike,
      kind: currentKind,
      start: currentStart
    });
  }
  return pieces;
}
function isTextRunBoundary(kind) {
  return kind === "space" || kind === "preserved-space" || kind === "zero-width-break" || kind === "hard-break";
}
var urlSchemeSegmentRe = /^[A-Za-z][A-Za-z0-9+.-]*:$/;
function isUrlLikeRunStart(segmentation, index) {
  const text = segmentation.texts[index];
  if (text.startsWith("www."))
    return true;
  return urlSchemeSegmentRe.test(text) && index + 1 < segmentation.len && segmentation.kinds[index + 1] === "text" && segmentation.texts[index + 1] === "//";
}
function isUrlQueryBoundarySegment(text) {
  return text.includes("?") && (text.includes("://") || text.startsWith("www."));
}
function mergeUrlLikeRuns(segmentation) {
  const texts = segmentation.texts.slice();
  const isWordLike = segmentation.isWordLike.slice();
  const kinds = segmentation.kinds.slice();
  const starts = segmentation.starts.slice();
  for (let i = 0; i < segmentation.len; i++) {
    if (kinds[i] !== "text" || !isUrlLikeRunStart(segmentation, i))
      continue;
    const mergedParts = [texts[i]];
    let j = i + 1;
    while (j < segmentation.len && !isTextRunBoundary(kinds[j])) {
      mergedParts.push(texts[j]);
      isWordLike[i] = true;
      const endsQueryPrefix = texts[j].includes("?");
      kinds[j] = "text";
      texts[j] = "";
      j++;
      if (endsQueryPrefix)
        break;
    }
    texts[i] = joinTextParts(mergedParts);
  }
  let compactLen = 0;
  for (let read = 0; read < texts.length; read++) {
    const text = texts[read];
    if (text.length === 0)
      continue;
    if (compactLen !== read) {
      texts[compactLen] = text;
      isWordLike[compactLen] = isWordLike[read];
      kinds[compactLen] = kinds[read];
      starts[compactLen] = starts[read];
    }
    compactLen++;
  }
  texts.length = compactLen;
  isWordLike.length = compactLen;
  kinds.length = compactLen;
  starts.length = compactLen;
  return {
    len: compactLen,
    texts,
    isWordLike,
    kinds,
    starts
  };
}
function mergeUrlQueryRuns(segmentation) {
  const texts = [];
  const isWordLike = [];
  const kinds = [];
  const starts = [];
  for (let i = 0; i < segmentation.len; i++) {
    const text = segmentation.texts[i];
    texts.push(text);
    isWordLike.push(segmentation.isWordLike[i]);
    kinds.push(segmentation.kinds[i]);
    starts.push(segmentation.starts[i]);
    if (!isUrlQueryBoundarySegment(text))
      continue;
    const nextIndex = i + 1;
    if (nextIndex >= segmentation.len || isTextRunBoundary(segmentation.kinds[nextIndex])) {
      continue;
    }
    const queryParts = [];
    const queryStart = segmentation.starts[nextIndex];
    let j = nextIndex;
    while (j < segmentation.len && !isTextRunBoundary(segmentation.kinds[j])) {
      queryParts.push(segmentation.texts[j]);
      j++;
    }
    if (queryParts.length > 0) {
      texts.push(joinTextParts(queryParts));
      isWordLike.push(true);
      kinds.push("text");
      starts.push(queryStart);
      i = j - 1;
    }
  }
  return {
    len: texts.length,
    texts,
    isWordLike,
    kinds,
    starts
  };
}
var numericJoinerChars = /* @__PURE__ */ new Set([
  ":",
  "-",
  "/",
  "\xD7",
  ",",
  ".",
  "+",
  "\u2013",
  "\u2014"
]);
var noSpacePunctuationChainJoiners = /* @__PURE__ */ new Set([".", ",", ":", ";"]);
function endsWithNoSpacePunctuationChainJoiner(text) {
  for (let end = text.length; end > 0; ) {
    const start = previousCodePointStart(text, end);
    const ch = text.slice(start, end);
    if (combiningMarkRe.test(ch)) {
      end = start;
      continue;
    }
    return noSpacePunctuationChainJoiners.has(ch) || isLineBreakNumericAffix(ch);
  }
  return false;
}
function isNoSpacePunctuationChainSegment(text, wordLike) {
  return wordLike && !isCJK(text);
}
function segmentContainsDecimalDigit(text) {
  for (const ch of text) {
    if (decimalDigitRe.test(ch))
      return true;
  }
  return false;
}
function isNumericRunSegment(text) {
  if (text.length === 0)
    return false;
  for (const ch of text) {
    if (decimalDigitRe.test(ch) || numericJoinerChars.has(ch))
      continue;
    return false;
  }
  return true;
}
function mergeNumericRuns(segmentation) {
  const texts = [];
  const isWordLike = [];
  const kinds = [];
  const starts = [];
  for (let i = 0; i < segmentation.len; i++) {
    const text = segmentation.texts[i];
    const kind = segmentation.kinds[i];
    if (kind === "text" && isNumericRunSegment(text) && segmentContainsDecimalDigit(text)) {
      const mergedParts = [text];
      let j = i + 1;
      while (j < segmentation.len && segmentation.kinds[j] === "text" && isNumericRunSegment(segmentation.texts[j])) {
        mergedParts.push(segmentation.texts[j]);
        j++;
      }
      texts.push(joinTextParts(mergedParts));
      isWordLike.push(true);
      kinds.push("text");
      starts.push(segmentation.starts[i]);
      i = j - 1;
      continue;
    }
    texts.push(text);
    isWordLike.push(segmentation.isWordLike[i]);
    kinds.push(kind);
    starts.push(segmentation.starts[i]);
  }
  return {
    len: texts.length,
    texts,
    isWordLike,
    kinds,
    starts
  };
}
function mergeNoSpacePunctuationChains(segmentation) {
  const texts = [];
  const isWordLike = [];
  const kinds = [];
  const starts = [];
  for (let i = 0; i < segmentation.len; i++) {
    const text = segmentation.texts[i];
    const kind = segmentation.kinds[i];
    const wordLike = segmentation.isWordLike[i];
    if (kind === "text" && endsWithNoSpacePunctuationChainJoiner(text) && (wordLike || endsWithLineBreakNumericAffix(text)) && !isCJK(text)) {
      const mergedParts = [text];
      let endsWithJoiners = true;
      let j = i + 1;
      while (endsWithJoiners && j < segmentation.len && segmentation.kinds[j] === "text" && isNoSpacePunctuationChainSegment(segmentation.texts[j], segmentation.isWordLike[j])) {
        const nextText = segmentation.texts[j];
        mergedParts.push(nextText);
        endsWithJoiners = endsWithNoSpacePunctuationChainJoiner(nextText);
        j++;
      }
      texts.push(joinTextParts(mergedParts));
      isWordLike.push(true);
      kinds.push("text");
      starts.push(segmentation.starts[i]);
      i = j - 1;
      continue;
    }
    texts.push(text);
    isWordLike.push(wordLike);
    kinds.push(kind);
    starts.push(segmentation.starts[i]);
  }
  return {
    len: texts.length,
    texts,
    isWordLike,
    kinds,
    starts
  };
}
function splitHyphenatedNumericRuns(segmentation) {
  const texts = [];
  const isWordLike = [];
  const kinds = [];
  const starts = [];
  for (let i = 0; i < segmentation.len; i++) {
    const text = segmentation.texts[i];
    if (segmentation.kinds[i] === "text" && text.includes("-")) {
      const parts = text.split("-");
      let shouldSplit = parts.length > 1;
      for (let j = 0; j < parts.length; j++) {
        const part = parts[j];
        if (!shouldSplit)
          break;
        if (part.length === 0 || !segmentContainsDecimalDigit(part) || !isNumericRunSegment(part)) {
          shouldSplit = false;
        }
      }
      if (shouldSplit) {
        let offset = 0;
        for (let j = 0; j < parts.length; j++) {
          const part = parts[j];
          const splitText = j < parts.length - 1 ? `${part}-` : part;
          texts.push(splitText);
          isWordLike.push(true);
          kinds.push("text");
          starts.push(segmentation.starts[i] + offset);
          offset += splitText.length;
        }
        continue;
      }
    }
    texts.push(text);
    isWordLike.push(segmentation.isWordLike[i]);
    kinds.push(segmentation.kinds[i]);
    starts.push(segmentation.starts[i]);
  }
  return {
    len: texts.length,
    texts,
    isWordLike,
    kinds,
    starts
  };
}
function mergeGlueConnectedTextRuns(segmentation) {
  const texts = [];
  const isWordLike = [];
  const kinds = [];
  const starts = [];
  let read = 0;
  while (read < segmentation.len) {
    const textParts = [segmentation.texts[read]];
    let wordLike = segmentation.isWordLike[read];
    let kind = segmentation.kinds[read];
    let start = segmentation.starts[read];
    if (kind === "glue") {
      const glueParts = [textParts[0]];
      const glueStart = start;
      read++;
      while (read < segmentation.len && segmentation.kinds[read] === "glue") {
        glueParts.push(segmentation.texts[read]);
        read++;
      }
      const glueText = joinTextParts(glueParts);
      if (read < segmentation.len && segmentation.kinds[read] === "text") {
        textParts[0] = glueText;
        textParts.push(segmentation.texts[read]);
        wordLike = segmentation.isWordLike[read];
        kind = "text";
        start = glueStart;
        read++;
      } else {
        texts.push(glueText);
        isWordLike.push(false);
        kinds.push("glue");
        starts.push(glueStart);
        continue;
      }
    } else {
      read++;
    }
    if (kind === "text") {
      while (read < segmentation.len && segmentation.kinds[read] === "glue") {
        const glueParts = [];
        while (read < segmentation.len && segmentation.kinds[read] === "glue") {
          glueParts.push(segmentation.texts[read]);
          read++;
        }
        const glueText = joinTextParts(glueParts);
        if (read < segmentation.len && segmentation.kinds[read] === "text") {
          textParts.push(glueText, segmentation.texts[read]);
          wordLike = wordLike || segmentation.isWordLike[read];
          read++;
          continue;
        }
        textParts.push(glueText);
      }
    }
    texts.push(joinTextParts(textParts));
    isWordLike.push(wordLike);
    kinds.push(kind);
    starts.push(start);
  }
  return {
    len: texts.length,
    texts,
    isWordLike,
    kinds,
    starts
  };
}
function carryTrailingForwardStickyAcrossCJKBoundary(segmentation) {
  const texts = segmentation.texts.slice();
  const isWordLike = segmentation.isWordLike.slice();
  const kinds = segmentation.kinds.slice();
  const starts = segmentation.starts.slice();
  for (let i = 0; i < texts.length - 1; i++) {
    if (kinds[i] !== "text" || kinds[i + 1] !== "text")
      continue;
    if (!isCJK(texts[i]) || !isCJK(texts[i + 1]))
      continue;
    const split = splitTrailingForwardStickyCluster(texts[i]);
    if (split === null)
      continue;
    texts[i] = split.head;
    texts[i + 1] = split.tail + texts[i + 1];
    starts[i + 1] = starts[i] + split.head.length;
  }
  return {
    len: texts.length,
    texts,
    isWordLike,
    kinds,
    starts
  };
}
function buildMergedSegmentation(normalized, profile, whiteSpaceProfile) {
  const wordSegmenter = getSharedWordSegmenter();
  let mergedLen = 0;
  const mergedTexts = [];
  const mergedTextParts = [];
  const mergedWordLike = [];
  const mergedKinds = [];
  const mergedStarts = [];
  const mergedSingleCharRunChars = [];
  const mergedSingleCharRunLengths = [];
  const mergedContainsCJK = [];
  const mergedContainsArabicScript = [];
  const mergedEndsWithClosingQuote = [];
  const mergedEndsWithMyanmarMedialGlue = [];
  const mergedHasArabicNoSpacePunctuation = [];
  for (const s of wordSegmenter.segment(normalized)) {
    for (const piece of splitSegmentByBreakKind(s.segment, s.isWordLike ?? false, s.index, whiteSpaceProfile)) {
      let appendPieceToPrevious = function() {
        if (mergedSingleCharRunChars[prevIndex] !== null) {
          mergedTextParts[prevIndex] = [
            materializeDeferredSingleCharRun(mergedTexts, mergedSingleCharRunChars, mergedSingleCharRunLengths, prevIndex)
          ];
          mergedSingleCharRunChars[prevIndex] = null;
        }
        mergedTextParts[prevIndex].push(piece.text);
        mergedWordLike[prevIndex] = mergedWordLike[prevIndex] || piece.isWordLike;
        mergedContainsCJK[prevIndex] = mergedContainsCJK[prevIndex] || pieceContainsCJK;
        mergedContainsArabicScript[prevIndex] = mergedContainsArabicScript[prevIndex] || pieceContainsArabicScript;
        mergedEndsWithClosingQuote[prevIndex] = pieceEndsWithClosingQuote;
        mergedEndsWithMyanmarMedialGlue[prevIndex] = pieceEndsWithMyanmarMedialGlue;
        mergedHasArabicNoSpacePunctuation[prevIndex] = hasArabicNoSpacePunctuation(mergedContainsArabicScript[prevIndex], pieceLastCodePoint);
      };
      const isText = piece.kind === "text";
      const repeatableSingleCharRunChar = getRepeatableSingleCharRunChar(piece.text, piece.isWordLike, piece.kind);
      const pieceContainsCJK = isCJK(piece.text);
      const pieceContainsArabicScript = containsArabicScript(piece.text);
      const pieceLastCodePoint = getLastCodePoint(piece.text);
      const pieceEndsWithClosingQuote = endsWithClosingQuote(piece.text);
      const pieceEndsWithMyanmarMedialGlue = endsWithMyanmarMedialGlue(piece.text);
      const prevIndex = mergedLen - 1;
      if (profile.carryCJKAfterClosingQuote && isText && mergedLen > 0 && mergedKinds[prevIndex] === "text" && pieceContainsCJK && mergedContainsCJK[prevIndex] && mergedEndsWithClosingQuote[prevIndex]) {
        appendPieceToPrevious();
      } else if (isText && mergedLen > 0 && mergedKinds[prevIndex] === "text" && isCJKLineStartProhibitedSegment(piece.text) && mergedContainsCJK[prevIndex]) {
        appendPieceToPrevious();
      } else if (isText && mergedLen > 0 && mergedKinds[prevIndex] === "text" && mergedEndsWithMyanmarMedialGlue[prevIndex]) {
        appendPieceToPrevious();
      } else if (isText && mergedLen > 0 && mergedKinds[prevIndex] === "text" && piece.isWordLike && pieceContainsArabicScript && mergedHasArabicNoSpacePunctuation[prevIndex]) {
        appendPieceToPrevious();
        mergedWordLike[prevIndex] = true;
      } else if (repeatableSingleCharRunChar !== null && mergedLen > 0 && mergedKinds[prevIndex] === "text" && mergedSingleCharRunChars[prevIndex] === repeatableSingleCharRunChar) {
        mergedSingleCharRunLengths[prevIndex] = (mergedSingleCharRunLengths[prevIndex] ?? 1) + 1;
      } else if (isText && !piece.isWordLike && mergedLen > 0 && mergedKinds[prevIndex] === "text" && !mergedContainsCJK[prevIndex] && (isLeftStickyPunctuationSegment(piece.text) || piece.text === "-" && mergedWordLike[prevIndex])) {
        appendPieceToPrevious();
      } else {
        mergedTexts[mergedLen] = piece.text;
        mergedTextParts[mergedLen] = [piece.text];
        mergedWordLike[mergedLen] = piece.isWordLike;
        mergedKinds[mergedLen] = piece.kind;
        mergedStarts[mergedLen] = piece.start;
        mergedSingleCharRunChars[mergedLen] = repeatableSingleCharRunChar;
        mergedSingleCharRunLengths[mergedLen] = repeatableSingleCharRunChar === null ? 0 : 1;
        mergedContainsCJK[mergedLen] = pieceContainsCJK;
        mergedContainsArabicScript[mergedLen] = pieceContainsArabicScript;
        mergedEndsWithClosingQuote[mergedLen] = pieceEndsWithClosingQuote;
        mergedEndsWithMyanmarMedialGlue[mergedLen] = pieceEndsWithMyanmarMedialGlue;
        mergedHasArabicNoSpacePunctuation[mergedLen] = hasArabicNoSpacePunctuation(pieceContainsArabicScript, pieceLastCodePoint);
        mergedLen++;
      }
    }
  }
  for (let i = 0; i < mergedLen; i++) {
    if (mergedSingleCharRunChars[i] !== null) {
      mergedTexts[i] = materializeDeferredSingleCharRun(mergedTexts, mergedSingleCharRunChars, mergedSingleCharRunLengths, i);
      continue;
    }
    mergedTexts[i] = joinTextParts(mergedTextParts[i]);
  }
  for (let i = 1; i < mergedLen; i++) {
    if (mergedKinds[i] === "text" && !mergedWordLike[i] && isEscapedQuoteClusterSegment(mergedTexts[i]) && mergedKinds[i - 1] === "text" && !mergedContainsCJK[i - 1]) {
      mergedTexts[i - 1] += mergedTexts[i];
      mergedWordLike[i - 1] = mergedWordLike[i - 1] || mergedWordLike[i];
      mergedTexts[i] = "";
    }
  }
  const forwardStickyPrefixParts = Array.from({ length: mergedLen }, () => null);
  let nextLiveIndex = -1;
  for (let i = mergedLen - 1; i >= 0; i--) {
    const text = mergedTexts[i];
    if (text.length === 0)
      continue;
    if (mergedKinds[i] === "text" && !mergedWordLike[i] && nextLiveIndex >= 0 && mergedKinds[nextLiveIndex] === "text" && (isForwardStickyClusterSegment(text) || text === "-" && startsWithDecimalDigit(mergedTexts[nextLiveIndex]))) {
      const prefixParts = forwardStickyPrefixParts[nextLiveIndex] ?? [];
      prefixParts.push(text);
      forwardStickyPrefixParts[nextLiveIndex] = prefixParts;
      mergedStarts[nextLiveIndex] = mergedStarts[i];
      mergedTexts[i] = "";
      continue;
    }
    nextLiveIndex = i;
  }
  for (let i = 0; i < mergedLen; i++) {
    const prefixParts = forwardStickyPrefixParts[i];
    if (prefixParts == null)
      continue;
    mergedTexts[i] = joinReversedPrefixParts(prefixParts, mergedTexts[i]);
  }
  let compactLen = 0;
  for (let read = 0; read < mergedLen; read++) {
    const text = mergedTexts[read];
    if (text.length === 0)
      continue;
    if (compactLen !== read) {
      mergedTexts[compactLen] = text;
      mergedWordLike[compactLen] = mergedWordLike[read];
      mergedKinds[compactLen] = mergedKinds[read];
      mergedStarts[compactLen] = mergedStarts[read];
    }
    compactLen++;
  }
  mergedTexts.length = compactLen;
  mergedWordLike.length = compactLen;
  mergedKinds.length = compactLen;
  mergedStarts.length = compactLen;
  const compacted = mergeGlueConnectedTextRuns({
    len: compactLen,
    texts: mergedTexts,
    isWordLike: mergedWordLike,
    kinds: mergedKinds,
    starts: mergedStarts
  });
  const withMergedUrls = carryTrailingForwardStickyAcrossCJKBoundary(mergeNoSpacePunctuationChains(splitHyphenatedNumericRuns(mergeNumericRuns(mergeUrlQueryRuns(mergeUrlLikeRuns(compacted))))));
  for (let i = 0; i < withMergedUrls.len - 1; i++) {
    const split = splitLeadingSpaceAndMarks(withMergedUrls.texts[i]);
    if (split === null)
      continue;
    if (withMergedUrls.kinds[i] !== "space" && withMergedUrls.kinds[i] !== "preserved-space" || withMergedUrls.kinds[i + 1] !== "text" || !containsArabicScript(withMergedUrls.texts[i + 1])) {
      continue;
    }
    withMergedUrls.texts[i] = split.space;
    withMergedUrls.isWordLike[i] = false;
    withMergedUrls.kinds[i] = withMergedUrls.kinds[i] === "preserved-space" ? "preserved-space" : "space";
    withMergedUrls.texts[i + 1] = split.marks + withMergedUrls.texts[i + 1];
    withMergedUrls.starts[i + 1] = withMergedUrls.starts[i] + split.space.length;
  }
  return withMergedUrls;
}
function compileAnalysisChunks(segmentation, whiteSpaceProfile) {
  if (segmentation.len === 0)
    return [];
  if (!whiteSpaceProfile.preserveHardBreaks) {
    return [{
      startSegmentIndex: 0,
      endSegmentIndex: segmentation.len,
      consumedEndSegmentIndex: segmentation.len
    }];
  }
  const chunks = [];
  let startSegmentIndex = 0;
  for (let i = 0; i < segmentation.len; i++) {
    if (segmentation.kinds[i] !== "hard-break")
      continue;
    chunks.push({
      startSegmentIndex,
      endSegmentIndex: i,
      consumedEndSegmentIndex: i + 1
    });
    startSegmentIndex = i + 1;
  }
  if (startSegmentIndex < segmentation.len) {
    chunks.push({
      startSegmentIndex,
      endSegmentIndex: segmentation.len,
      consumedEndSegmentIndex: segmentation.len
    });
  }
  return chunks;
}
function mergeKeepAllTextSegments(normalized, segmentation, breakAfterPunctuation) {
  if (segmentation.len <= 1)
    return segmentation;
  const texts = [];
  const isWordLike = [];
  const kinds = [];
  const starts = [];
  let groupStart = -1;
  let groupContainsCJK = false;
  function pushOriginalText(index) {
    texts.push(segmentation.texts[index]);
    isWordLike.push(segmentation.isWordLike[index]);
    kinds.push("text");
    starts.push(segmentation.starts[index]);
  }
  function pushMergedText(start, end) {
    let wordLike = false;
    for (let i = start; i < end; i++) {
      wordLike = wordLike || segmentation.isWordLike[i];
    }
    const sourceStart = segmentation.starts[start];
    const sourceEnd = end < segmentation.len ? segmentation.starts[end] : normalized.length;
    texts.push(normalized.slice(sourceStart, sourceEnd));
    isWordLike.push(wordLike);
    kinds.push("text");
    starts.push(sourceStart);
  }
  function flushGroup(end) {
    if (groupStart < 0)
      return;
    if (groupContainsCJK) {
      if (groupStart + 1 === end) {
        pushOriginalText(groupStart);
      } else {
        pushMergedText(groupStart, end);
      }
    } else {
      for (let i = groupStart; i < end; i++)
        pushOriginalText(i);
    }
    groupStart = -1;
    groupContainsCJK = false;
  }
  for (let i = 0; i < segmentation.len; i++) {
    const text = segmentation.texts[i];
    const kind = segmentation.kinds[i];
    if (kind === "text") {
      if (groupStart >= 0 && !canContinueKeepAllTextRun(segmentation.texts[i - 1], breakAfterPunctuation)) {
        flushGroup(i);
      }
      if (groupStart < 0)
        groupStart = i;
      groupContainsCJK = groupContainsCJK || isCJK(text);
      continue;
    }
    flushGroup(i);
    texts.push(text);
    isWordLike.push(segmentation.isWordLike[i]);
    kinds.push(kind);
    starts.push(segmentation.starts[i]);
  }
  flushGroup(segmentation.len);
  return {
    len: texts.length,
    texts,
    isWordLike,
    kinds,
    starts
  };
}
function analyzeText(text, profile, whiteSpace = "normal", wordBreak = "normal") {
  const whiteSpaceProfile = getWhiteSpaceProfile(whiteSpace);
  const normalized = whiteSpaceProfile.mode === "pre-wrap" ? normalizeWhitespacePreWrap(text) : normalizeWhitespaceNormal(text);
  if (normalized.length === 0) {
    return {
      normalized,
      chunks: [],
      len: 0,
      texts: [],
      isWordLike: [],
      kinds: [],
      starts: []
    };
  }
  const mergedSegmentation = buildMergedSegmentation(normalized, profile, whiteSpaceProfile);
  const segmentation = wordBreak === "keep-all" ? mergeKeepAllTextSegments(normalized, mergedSegmentation, profile.breakKeepAllAfterPunctuation) : mergedSegmentation;
  return {
    normalized,
    chunks: compileAnalysisChunks(segmentation, whiteSpaceProfile),
    ...segmentation
  };
}

// ../node_modules/@chenglou/pretext/dist/measurement.js
var measureContext = null;
var segmentMetricCaches = /* @__PURE__ */ new Map();
var cachedEngineProfile = null;
var MAX_PREFIX_FIT_GRAPHEMES = 96;
var emojiPresentationRe = new RegExp("\\p{Emoji_Presentation}", "u");
var maybeEmojiRe = /[\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u;
var sharedGraphemeSegmenter = null;
var emojiCorrectionCache = /* @__PURE__ */ new Map();
function getMeasureContext() {
  if (measureContext !== null)
    return measureContext;
  if (typeof OffscreenCanvas !== "undefined") {
    measureContext = new OffscreenCanvas(1, 1).getContext("2d");
    return measureContext;
  }
  if (typeof document !== "undefined") {
    measureContext = document.createElement("canvas").getContext("2d");
    return measureContext;
  }
  throw new Error("Text measurement requires OffscreenCanvas or a DOM canvas context.");
}
function getSegmentMetricCache(font) {
  let cache = segmentMetricCaches.get(font);
  if (!cache) {
    cache = /* @__PURE__ */ new Map();
    segmentMetricCaches.set(font, cache);
  }
  return cache;
}
function getSegmentMetrics(seg, cache) {
  let metrics = cache.get(seg);
  if (metrics === void 0) {
    const ctx = getMeasureContext();
    metrics = {
      width: ctx.measureText(seg).width,
      containsCJK: isCJK(seg)
    };
    cache.set(seg, metrics);
  }
  return metrics;
}
function getEngineProfile() {
  if (cachedEngineProfile !== null)
    return cachedEngineProfile;
  if (typeof navigator === "undefined") {
    cachedEngineProfile = {
      lineFitEpsilon: 5e-3,
      carryCJKAfterClosingQuote: false,
      breakKeepAllAfterPunctuation: true,
      preferPrefixWidthsForBreakableRuns: false,
      preferEarlySoftHyphenBreak: false
    };
    return cachedEngineProfile;
  }
  const ua = navigator.userAgent;
  const vendor = navigator.vendor;
  const isSafari = vendor === "Apple Computer, Inc." && ua.includes("Safari/") && !ua.includes("Chrome/") && !ua.includes("Chromium/") && !ua.includes("CriOS/") && !ua.includes("FxiOS/") && !ua.includes("EdgiOS/");
  const isChromium = ua.includes("Chrome/") || ua.includes("Chromium/") || ua.includes("CriOS/") || ua.includes("Edg/");
  cachedEngineProfile = {
    lineFitEpsilon: isSafari ? 1 / 64 : 5e-3,
    carryCJKAfterClosingQuote: isChromium,
    breakKeepAllAfterPunctuation: !isSafari,
    preferPrefixWidthsForBreakableRuns: isSafari,
    preferEarlySoftHyphenBreak: isSafari
  };
  return cachedEngineProfile;
}
function parseFontSize(font) {
  const m = font.match(/(\d+(?:\.\d+)?)\s*px/);
  return m ? parseFloat(m[1]) : 16;
}
function getSharedGraphemeSegmenter() {
  if (sharedGraphemeSegmenter === null) {
    sharedGraphemeSegmenter = new Intl.Segmenter(void 0, { granularity: "grapheme" });
  }
  return sharedGraphemeSegmenter;
}
function isEmojiGrapheme(g) {
  return emojiPresentationRe.test(g) || g.includes("\uFE0F");
}
function textMayContainEmoji(text) {
  return maybeEmojiRe.test(text);
}
function getEmojiCorrection(font, fontSize) {
  let correction = emojiCorrectionCache.get(font);
  if (correction !== void 0)
    return correction;
  const ctx = getMeasureContext();
  ctx.font = font;
  const canvasW = ctx.measureText("\u{1F600}").width;
  correction = 0;
  if (canvasW > fontSize + 0.5 && typeof document !== "undefined" && document.body !== null) {
    const span = document.createElement("span");
    span.style.font = font;
    span.style.display = "inline-block";
    span.style.visibility = "hidden";
    span.style.position = "absolute";
    span.textContent = "\u{1F600}";
    document.body.appendChild(span);
    const domW = span.getBoundingClientRect().width;
    document.body.removeChild(span);
    if (canvasW - domW > 0.5) {
      correction = canvasW - domW;
    }
  }
  emojiCorrectionCache.set(font, correction);
  return correction;
}
function countEmojiGraphemes(text) {
  let count = 0;
  const graphemeSegmenter = getSharedGraphemeSegmenter();
  for (const g of graphemeSegmenter.segment(text)) {
    if (isEmojiGrapheme(g.segment))
      count++;
  }
  return count;
}
function getEmojiCount(seg, metrics) {
  if (metrics.emojiCount === void 0) {
    metrics.emojiCount = countEmojiGraphemes(seg);
  }
  return metrics.emojiCount;
}
function getCorrectedSegmentWidth(seg, metrics, emojiCorrection) {
  if (emojiCorrection === 0)
    return metrics.width;
  return metrics.width - getEmojiCount(seg, metrics) * emojiCorrection;
}
function getSegmentBreakableFitAdvances(seg, metrics, cache, emojiCorrection, mode) {
  if (metrics.breakableFitAdvances !== void 0 && metrics.breakableFitMode === mode) {
    return metrics.breakableFitAdvances;
  }
  metrics.breakableFitMode = mode;
  const graphemeSegmenter = getSharedGraphemeSegmenter();
  const graphemes = [];
  for (const gs of graphemeSegmenter.segment(seg)) {
    graphemes.push(gs.segment);
  }
  if (graphemes.length <= 1) {
    metrics.breakableFitAdvances = null;
    return metrics.breakableFitAdvances;
  }
  if (mode === "sum-graphemes") {
    const advances2 = [];
    for (const grapheme of graphemes) {
      const graphemeMetrics = getSegmentMetrics(grapheme, cache);
      advances2.push(getCorrectedSegmentWidth(grapheme, graphemeMetrics, emojiCorrection));
    }
    metrics.breakableFitAdvances = advances2;
    return metrics.breakableFitAdvances;
  }
  if (mode === "pair-context" || graphemes.length > MAX_PREFIX_FIT_GRAPHEMES) {
    const advances2 = [];
    let previousGrapheme = null;
    let previousWidth = 0;
    for (const grapheme of graphemes) {
      const graphemeMetrics = getSegmentMetrics(grapheme, cache);
      const currentWidth = getCorrectedSegmentWidth(grapheme, graphemeMetrics, emojiCorrection);
      if (previousGrapheme === null) {
        advances2.push(currentWidth);
      } else {
        const pair = previousGrapheme + grapheme;
        const pairMetrics = getSegmentMetrics(pair, cache);
        advances2.push(getCorrectedSegmentWidth(pair, pairMetrics, emojiCorrection) - previousWidth);
      }
      previousGrapheme = grapheme;
      previousWidth = currentWidth;
    }
    metrics.breakableFitAdvances = advances2;
    return metrics.breakableFitAdvances;
  }
  const advances = [];
  let prefix = "";
  let prefixWidth = 0;
  for (const grapheme of graphemes) {
    prefix += grapheme;
    const prefixMetrics = getSegmentMetrics(prefix, cache);
    const nextPrefixWidth = getCorrectedSegmentWidth(prefix, prefixMetrics, emojiCorrection);
    advances.push(nextPrefixWidth - prefixWidth);
    prefixWidth = nextPrefixWidth;
  }
  metrics.breakableFitAdvances = advances;
  return metrics.breakableFitAdvances;
}
function getFontMeasurementState(font, needsEmojiCorrection) {
  const ctx = getMeasureContext();
  ctx.font = font;
  const cache = getSegmentMetricCache(font);
  const fontSize = parseFontSize(font);
  const emojiCorrection = needsEmojiCorrection ? getEmojiCorrection(font, fontSize) : 0;
  return { cache, fontSize, emojiCorrection };
}

// ../node_modules/@chenglou/pretext/dist/line-break.js
function consumesAtLineStart(kind) {
  return kind === "space" || kind === "zero-width-break" || kind === "soft-hyphen";
}
function breaksAfter(kind) {
  return kind === "space" || kind === "preserved-space" || kind === "tab" || kind === "zero-width-break" || kind === "soft-hyphen";
}
function normalizeLineStartSegmentIndex(prepared, segmentIndex, endSegmentIndex = prepared.widths.length) {
  while (segmentIndex < endSegmentIndex) {
    const kind = prepared.kinds[segmentIndex];
    if (!consumesAtLineStart(kind))
      break;
    segmentIndex++;
  }
  return segmentIndex;
}
function getTabAdvance(lineWidth, tabStopAdvance) {
  if (tabStopAdvance <= 0)
    return 0;
  const remainder = lineWidth % tabStopAdvance;
  if (Math.abs(remainder) <= 1e-6)
    return tabStopAdvance;
  return tabStopAdvance - remainder;
}
function getLeadingLetterSpacing(prepared, hasContent, segmentIndex) {
  return prepared.letterSpacing !== 0 && hasContent && prepared.spacingGraphemeCounts[segmentIndex] > 0 ? prepared.letterSpacing : 0;
}
function getLineEndContribution(leadingSpacing, segmentContribution) {
  return segmentContribution === 0 ? 0 : leadingSpacing + segmentContribution;
}
function getTabTrailingLetterSpacing(prepared, segmentIndex) {
  return prepared.letterSpacing !== 0 && prepared.spacingGraphemeCounts[segmentIndex] > 0 ? prepared.letterSpacing : 0;
}
function getWholeSegmentFitContribution(prepared, kind, segmentIndex, leadingSpacing, segmentWidth) {
  const segmentContribution = kind === "tab" ? segmentWidth + getTabTrailingLetterSpacing(prepared, segmentIndex) : prepared.lineEndFitAdvances[segmentIndex];
  return getLineEndContribution(leadingSpacing, segmentContribution);
}
function getBreakOpportunityFitContribution(prepared, kind, segmentIndex, leadingSpacing) {
  const segmentContribution = kind === "tab" ? 0 : prepared.lineEndFitAdvances[segmentIndex];
  return getLineEndContribution(leadingSpacing, segmentContribution);
}
function getLineEndPaintContribution(prepared, kind, segmentIndex, leadingSpacing, segmentWidth) {
  const segmentContribution = kind === "tab" ? segmentWidth : prepared.lineEndPaintAdvances[segmentIndex];
  return getLineEndContribution(leadingSpacing, segmentContribution);
}
function getBreakableGraphemeAdvance(prepared, hasContent, baseAdvance) {
  return prepared.letterSpacing !== 0 && hasContent ? baseAdvance + prepared.letterSpacing : baseAdvance;
}
function getBreakableCandidateFitWidth(prepared, candidatePaintWidth) {
  return prepared.letterSpacing === 0 ? candidatePaintWidth : candidatePaintWidth + prepared.letterSpacing;
}
function getTerminalLetterSpacing(prepared, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex) {
  if (prepared.letterSpacing === 0)
    return 0;
  if (endGraphemeIndex > 0) {
    return prepared.spacingGraphemeCounts[endSegmentIndex] > 0 ? prepared.letterSpacing : 0;
  }
  for (let i = endSegmentIndex - 1; i >= startSegmentIndex; i--) {
    const kind = prepared.kinds[i];
    if (kind === "space" || kind === "zero-width-break" || kind === "hard-break")
      continue;
    if (kind === "soft-hyphen") {
      if (i === endSegmentIndex - 1)
        return 0;
      continue;
    }
    if (i === startSegmentIndex && startGraphemeIndex > 0) {
      return prepared.letterSpacing;
    }
    return prepared.spacingGraphemeCounts[i] > 0 ? prepared.letterSpacing : 0;
  }
  return 0;
}
function finalizeLinePaintWidth(prepared, width, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex) {
  return width + getTerminalLetterSpacing(prepared, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex);
}
function findChunkIndexForStart(prepared, segmentIndex) {
  let lo = 0;
  let hi = prepared.chunks.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (segmentIndex < prepared.chunks[mid].consumedEndSegmentIndex) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo < prepared.chunks.length ? lo : -1;
}
function normalizeLineStartInChunk(prepared, chunkIndex, cursor) {
  let segmentIndex = cursor.segmentIndex;
  if (cursor.graphemeIndex > 0)
    return chunkIndex;
  const chunk = prepared.chunks[chunkIndex];
  if (chunk.startSegmentIndex === chunk.endSegmentIndex && segmentIndex === chunk.startSegmentIndex) {
    cursor.segmentIndex = segmentIndex;
    cursor.graphemeIndex = 0;
    return chunkIndex;
  }
  if (segmentIndex < chunk.startSegmentIndex)
    segmentIndex = chunk.startSegmentIndex;
  segmentIndex = normalizeLineStartSegmentIndex(prepared, segmentIndex, chunk.endSegmentIndex);
  if (segmentIndex < chunk.endSegmentIndex) {
    cursor.segmentIndex = segmentIndex;
    cursor.graphemeIndex = 0;
    return chunkIndex;
  }
  if (chunk.consumedEndSegmentIndex >= prepared.widths.length)
    return -1;
  cursor.segmentIndex = chunk.consumedEndSegmentIndex;
  cursor.graphemeIndex = 0;
  return chunkIndex + 1;
}
function normalizePreparedLineStart(prepared, cursor) {
  if (cursor.segmentIndex >= prepared.widths.length)
    return -1;
  const chunkIndex = findChunkIndexForStart(prepared, cursor.segmentIndex);
  if (chunkIndex < 0)
    return -1;
  return normalizeLineStartInChunk(prepared, chunkIndex, cursor);
}
function walkPreparedLinesSimple(prepared, maxWidth, onLine) {
  const { widths, kinds, breakableFitAdvances } = prepared;
  if (widths.length === 0)
    return 0;
  const engineProfile = getEngineProfile();
  const lineFitEpsilon = engineProfile.lineFitEpsilon;
  const fitLimit = maxWidth + lineFitEpsilon;
  let lineCount = 0;
  let lineW = 0;
  let hasContent = false;
  let lineStartSegmentIndex = 0;
  let lineStartGraphemeIndex = 0;
  let lineEndSegmentIndex = 0;
  let lineEndGraphemeIndex = 0;
  let pendingBreakSegmentIndex = -1;
  let pendingBreakPaintWidth = 0;
  function clearPendingBreak() {
    pendingBreakSegmentIndex = -1;
    pendingBreakPaintWidth = 0;
  }
  function emitCurrentLine(endSegmentIndex = lineEndSegmentIndex, endGraphemeIndex = lineEndGraphemeIndex, width = lineW) {
    lineCount++;
    onLine?.(width, lineStartSegmentIndex, lineStartGraphemeIndex, endSegmentIndex, endGraphemeIndex);
    lineW = 0;
    hasContent = false;
    clearPendingBreak();
  }
  function startLineAtSegment(segmentIndex, width) {
    hasContent = true;
    lineStartSegmentIndex = segmentIndex;
    lineStartGraphemeIndex = 0;
    lineEndSegmentIndex = segmentIndex + 1;
    lineEndGraphemeIndex = 0;
    lineW = width;
  }
  function startLineAtGrapheme(segmentIndex, graphemeIndex, width) {
    hasContent = true;
    lineStartSegmentIndex = segmentIndex;
    lineStartGraphemeIndex = graphemeIndex;
    lineEndSegmentIndex = segmentIndex;
    lineEndGraphemeIndex = graphemeIndex + 1;
    lineW = width;
  }
  function appendWholeSegment(segmentIndex, width) {
    if (!hasContent) {
      startLineAtSegment(segmentIndex, width);
      return;
    }
    lineW += width;
    lineEndSegmentIndex = segmentIndex + 1;
    lineEndGraphemeIndex = 0;
  }
  function appendBreakableSegmentFrom(segmentIndex, startGraphemeIndex) {
    const fitAdvances = breakableFitAdvances[segmentIndex];
    for (let g = startGraphemeIndex; g < fitAdvances.length; g++) {
      const gw = fitAdvances[g];
      if (!hasContent) {
        startLineAtGrapheme(segmentIndex, g, gw);
      } else if (lineW + gw > fitLimit) {
        emitCurrentLine();
        startLineAtGrapheme(segmentIndex, g, gw);
      } else {
        lineW += gw;
        lineEndSegmentIndex = segmentIndex;
        lineEndGraphemeIndex = g + 1;
      }
    }
    if (hasContent && lineEndSegmentIndex === segmentIndex && lineEndGraphemeIndex === fitAdvances.length) {
      lineEndSegmentIndex = segmentIndex + 1;
      lineEndGraphemeIndex = 0;
    }
  }
  let i = 0;
  while (i < widths.length) {
    if (!hasContent) {
      i = normalizeLineStartSegmentIndex(prepared, i);
      if (i >= widths.length)
        break;
    }
    const w = widths[i];
    const kind = kinds[i];
    const breakAfter = breaksAfter(kind);
    if (!hasContent) {
      if (w > fitLimit && breakableFitAdvances[i] !== null) {
        appendBreakableSegmentFrom(i, 0);
      } else {
        startLineAtSegment(i, w);
      }
      if (breakAfter) {
        pendingBreakSegmentIndex = i + 1;
        pendingBreakPaintWidth = lineW - w;
      }
      i++;
      continue;
    }
    const newW = lineW + w;
    if (newW > fitLimit) {
      if (breakAfter) {
        appendWholeSegment(i, w);
        emitCurrentLine(i + 1, 0, lineW - w);
        i++;
        continue;
      }
      if (pendingBreakSegmentIndex >= 0) {
        if (lineEndSegmentIndex > pendingBreakSegmentIndex || lineEndSegmentIndex === pendingBreakSegmentIndex && lineEndGraphemeIndex > 0) {
          emitCurrentLine();
          continue;
        }
        emitCurrentLine(pendingBreakSegmentIndex, 0, pendingBreakPaintWidth);
        continue;
      }
      if (w > fitLimit && breakableFitAdvances[i] !== null) {
        emitCurrentLine();
        appendBreakableSegmentFrom(i, 0);
        i++;
        continue;
      }
      emitCurrentLine();
      continue;
    }
    appendWholeSegment(i, w);
    if (breakAfter) {
      pendingBreakSegmentIndex = i + 1;
      pendingBreakPaintWidth = lineW - w;
    }
    i++;
  }
  if (hasContent)
    emitCurrentLine();
  return lineCount;
}
function walkPreparedLinesRaw(prepared, maxWidth, onLine) {
  if (prepared.simpleLineWalkFastPath) {
    return walkPreparedLinesSimple(prepared, maxWidth, onLine);
  }
  const { widths, kinds, breakableFitAdvances, discretionaryHyphenWidth, chunks } = prepared;
  if (widths.length === 0 || chunks.length === 0)
    return 0;
  const engineProfile = getEngineProfile();
  const lineFitEpsilon = engineProfile.lineFitEpsilon;
  const fitLimit = maxWidth + lineFitEpsilon;
  let lineCount = 0;
  let lineW = 0;
  let hasContent = false;
  let lineStartSegmentIndex = 0;
  let lineStartGraphemeIndex = 0;
  let lineEndSegmentIndex = 0;
  let lineEndGraphemeIndex = 0;
  let pendingBreakSegmentIndex = -1;
  let pendingBreakFitWidth = 0;
  let pendingBreakPaintWidth = 0;
  let pendingBreakKind = null;
  function clearPendingBreak() {
    pendingBreakSegmentIndex = -1;
    pendingBreakFitWidth = 0;
    pendingBreakPaintWidth = 0;
    pendingBreakKind = null;
  }
  function getCurrentLinePaintWidth() {
    return pendingBreakKind === "soft-hyphen" && pendingBreakSegmentIndex === lineEndSegmentIndex && lineEndGraphemeIndex === 0 ? pendingBreakPaintWidth : lineW;
  }
  function emitCurrentLine(endSegmentIndex = lineEndSegmentIndex, endGraphemeIndex = lineEndGraphemeIndex, width) {
    lineCount++;
    if (onLine !== void 0) {
      onLine(finalizeLinePaintWidth(prepared, width ?? getCurrentLinePaintWidth(), lineStartSegmentIndex, lineStartGraphemeIndex, endSegmentIndex, endGraphemeIndex), lineStartSegmentIndex, lineStartGraphemeIndex, endSegmentIndex, endGraphemeIndex);
    }
    lineW = 0;
    hasContent = false;
    clearPendingBreak();
  }
  function startLineAtSegment(segmentIndex, width) {
    hasContent = true;
    lineStartSegmentIndex = segmentIndex;
    lineStartGraphemeIndex = 0;
    lineEndSegmentIndex = segmentIndex + 1;
    lineEndGraphemeIndex = 0;
    lineW = width;
  }
  function startLineAtGrapheme(segmentIndex, graphemeIndex, width) {
    hasContent = true;
    lineStartSegmentIndex = segmentIndex;
    lineStartGraphemeIndex = graphemeIndex;
    lineEndSegmentIndex = segmentIndex;
    lineEndGraphemeIndex = graphemeIndex + 1;
    lineW = width;
  }
  function appendWholeSegment(segmentIndex, advance) {
    if (!hasContent) {
      startLineAtSegment(segmentIndex, advance);
      return;
    }
    lineW += advance;
    lineEndSegmentIndex = segmentIndex + 1;
    lineEndGraphemeIndex = 0;
  }
  function updatePendingBreakForWholeSegment(kind, breakAfter, segmentIndex, segmentWidth, leadingSpacing, advance) {
    if (!breakAfter)
      return;
    const fitAdvance = getBreakOpportunityFitContribution(prepared, kind, segmentIndex, leadingSpacing);
    const paintAdvance = getLineEndPaintContribution(prepared, kind, segmentIndex, leadingSpacing, segmentWidth);
    pendingBreakSegmentIndex = segmentIndex + 1;
    pendingBreakFitWidth = lineW - advance + fitAdvance;
    pendingBreakPaintWidth = lineW - advance + paintAdvance;
    pendingBreakKind = kind;
  }
  function appendBreakableSegmentFrom(segmentIndex, startGraphemeIndex) {
    const fitAdvances = breakableFitAdvances[segmentIndex];
    for (let g = startGraphemeIndex; g < fitAdvances.length; g++) {
      const baseGw = fitAdvances[g];
      if (!hasContent) {
        startLineAtGrapheme(segmentIndex, g, baseGw);
      } else {
        const gw = getBreakableGraphemeAdvance(prepared, true, baseGw);
        const candidatePaintWidth = lineW + gw;
        if (getBreakableCandidateFitWidth(prepared, candidatePaintWidth) > fitLimit) {
          emitCurrentLine();
          startLineAtGrapheme(segmentIndex, g, baseGw);
        } else {
          lineW = candidatePaintWidth;
          lineEndSegmentIndex = segmentIndex;
          lineEndGraphemeIndex = g + 1;
        }
      }
    }
    if (hasContent && lineEndSegmentIndex === segmentIndex && lineEndGraphemeIndex === fitAdvances.length) {
      lineEndSegmentIndex = segmentIndex + 1;
      lineEndGraphemeIndex = 0;
    }
  }
  function emitEmptyChunk(chunk) {
    lineCount++;
    onLine?.(0, chunk.startSegmentIndex, 0, chunk.consumedEndSegmentIndex, 0);
    clearPendingBreak();
  }
  for (let chunkIndex = 0; chunkIndex < chunks.length; chunkIndex++) {
    const chunk = chunks[chunkIndex];
    if (chunk.startSegmentIndex === chunk.endSegmentIndex) {
      emitEmptyChunk(chunk);
      continue;
    }
    hasContent = false;
    lineW = 0;
    lineStartSegmentIndex = chunk.startSegmentIndex;
    lineStartGraphemeIndex = 0;
    lineEndSegmentIndex = chunk.startSegmentIndex;
    lineEndGraphemeIndex = 0;
    clearPendingBreak();
    let i = chunk.startSegmentIndex;
    while (i < chunk.endSegmentIndex) {
      if (!hasContent) {
        i = normalizeLineStartSegmentIndex(prepared, i, chunk.endSegmentIndex);
        if (i >= chunk.endSegmentIndex)
          break;
      }
      const kind = kinds[i];
      const breakAfter = breaksAfter(kind);
      const leadingSpacing = getLeadingLetterSpacing(prepared, hasContent, i);
      const w = kind === "tab" ? getTabAdvance(lineW + leadingSpacing, prepared.tabStopAdvance) : widths[i];
      const advance = leadingSpacing + w;
      const fitAdvance = getWholeSegmentFitContribution(prepared, kind, i, leadingSpacing, w);
      if (kind === "soft-hyphen") {
        if (hasContent) {
          lineEndSegmentIndex = i + 1;
          lineEndGraphemeIndex = 0;
          pendingBreakSegmentIndex = i + 1;
          pendingBreakFitWidth = lineW + discretionaryHyphenWidth;
          pendingBreakPaintWidth = lineW + discretionaryHyphenWidth;
          pendingBreakKind = kind;
        }
        i++;
        continue;
      }
      if (!hasContent) {
        if (fitAdvance > fitLimit && breakableFitAdvances[i] !== null) {
          appendBreakableSegmentFrom(i, 0);
        } else {
          startLineAtSegment(i, w);
        }
        updatePendingBreakForWholeSegment(kind, breakAfter, i, w, leadingSpacing, advance);
        i++;
        continue;
      }
      const newFitW = lineW + fitAdvance;
      if (newFitW > fitLimit) {
        const currentBreakFitWidth = lineW + getBreakOpportunityFitContribution(prepared, kind, i, leadingSpacing);
        const currentBreakPaintWidth = lineW + getLineEndPaintContribution(prepared, kind, i, leadingSpacing, w);
        if (pendingBreakKind === "soft-hyphen" && engineProfile.preferEarlySoftHyphenBreak && pendingBreakFitWidth <= fitLimit) {
          emitCurrentLine(pendingBreakSegmentIndex, 0, pendingBreakPaintWidth);
          continue;
        }
        if (breakAfter && currentBreakFitWidth <= fitLimit) {
          appendWholeSegment(i, advance);
          emitCurrentLine(i + 1, 0, currentBreakPaintWidth);
          i++;
          continue;
        }
        if (pendingBreakSegmentIndex >= 0 && pendingBreakFitWidth <= fitLimit) {
          if (lineEndSegmentIndex > pendingBreakSegmentIndex || lineEndSegmentIndex === pendingBreakSegmentIndex && lineEndGraphemeIndex > 0) {
            emitCurrentLine();
            continue;
          }
          const nextSegmentIndex = pendingBreakSegmentIndex;
          emitCurrentLine(nextSegmentIndex, 0, pendingBreakPaintWidth);
          i = nextSegmentIndex;
          continue;
        }
        if (fitAdvance > fitLimit && breakableFitAdvances[i] !== null) {
          emitCurrentLine();
          appendBreakableSegmentFrom(i, 0);
          i++;
          continue;
        }
        emitCurrentLine();
        continue;
      }
      appendWholeSegment(i, advance);
      updatePendingBreakForWholeSegment(kind, breakAfter, i, w, leadingSpacing, advance);
      i++;
    }
    if (hasContent) {
      const finalPaintWidth = pendingBreakSegmentIndex === chunk.consumedEndSegmentIndex ? pendingBreakPaintWidth : lineW;
      emitCurrentLine(chunk.consumedEndSegmentIndex, 0, finalPaintWidth);
    }
  }
  return lineCount;
}
function stepPreparedChunkLineGeometry(prepared, cursor, chunkIndex, maxWidth) {
  const chunk = prepared.chunks[chunkIndex];
  if (chunk.startSegmentIndex === chunk.endSegmentIndex) {
    cursor.segmentIndex = chunk.consumedEndSegmentIndex;
    cursor.graphemeIndex = 0;
    return 0;
  }
  const { widths, kinds, breakableFitAdvances, discretionaryHyphenWidth } = prepared;
  const engineProfile = getEngineProfile();
  const lineFitEpsilon = engineProfile.lineFitEpsilon;
  const fitLimit = maxWidth + lineFitEpsilon;
  const lineStartSegmentIndex = cursor.segmentIndex;
  const lineStartGraphemeIndex = cursor.graphemeIndex;
  let lineW = 0;
  let hasContent = false;
  let lineEndSegmentIndex = cursor.segmentIndex;
  let lineEndGraphemeIndex = cursor.graphemeIndex;
  let pendingBreakSegmentIndex = -1;
  let pendingBreakFitWidth = 0;
  let pendingBreakPaintWidth = 0;
  let pendingBreakKind = null;
  function getCurrentLinePaintWidth() {
    return pendingBreakKind === "soft-hyphen" && pendingBreakSegmentIndex === lineEndSegmentIndex && lineEndGraphemeIndex === 0 ? pendingBreakPaintWidth : lineW;
  }
  function finishLine(endSegmentIndex = lineEndSegmentIndex, endGraphemeIndex = lineEndGraphemeIndex, width = getCurrentLinePaintWidth()) {
    if (!hasContent)
      return null;
    cursor.segmentIndex = endSegmentIndex;
    cursor.graphemeIndex = endGraphemeIndex;
    return finalizeLinePaintWidth(prepared, width, lineStartSegmentIndex, lineStartGraphemeIndex, endSegmentIndex, endGraphemeIndex);
  }
  function startLineAtSegment(segmentIndex, width) {
    hasContent = true;
    lineEndSegmentIndex = segmentIndex + 1;
    lineEndGraphemeIndex = 0;
    lineW = width;
  }
  function startLineAtGrapheme(segmentIndex, graphemeIndex, width) {
    hasContent = true;
    lineEndSegmentIndex = segmentIndex;
    lineEndGraphemeIndex = graphemeIndex + 1;
    lineW = width;
  }
  function appendWholeSegment(segmentIndex, advance) {
    if (!hasContent) {
      startLineAtSegment(segmentIndex, advance);
      return;
    }
    lineW += advance;
    lineEndSegmentIndex = segmentIndex + 1;
    lineEndGraphemeIndex = 0;
  }
  function updatePendingBreakForWholeSegment(kind, breakAfter, segmentIndex, segmentWidth, leadingSpacing, advance) {
    if (!breakAfter)
      return;
    const fitAdvance = getBreakOpportunityFitContribution(prepared, kind, segmentIndex, leadingSpacing);
    const paintAdvance = getLineEndPaintContribution(prepared, kind, segmentIndex, leadingSpacing, segmentWidth);
    pendingBreakSegmentIndex = segmentIndex + 1;
    pendingBreakFitWidth = lineW - advance + fitAdvance;
    pendingBreakPaintWidth = lineW - advance + paintAdvance;
    pendingBreakKind = kind;
  }
  function appendBreakableSegmentFrom(segmentIndex, startGraphemeIndex) {
    const fitAdvances = breakableFitAdvances[segmentIndex];
    for (let g = startGraphemeIndex; g < fitAdvances.length; g++) {
      const baseGw = fitAdvances[g];
      if (!hasContent) {
        startLineAtGrapheme(segmentIndex, g, baseGw);
      } else {
        const gw = getBreakableGraphemeAdvance(prepared, true, baseGw);
        const candidatePaintWidth = lineW + gw;
        if (getBreakableCandidateFitWidth(prepared, candidatePaintWidth) > fitLimit) {
          return finishLine();
        }
        lineW = candidatePaintWidth;
        lineEndSegmentIndex = segmentIndex;
        lineEndGraphemeIndex = g + 1;
      }
    }
    if (hasContent && lineEndSegmentIndex === segmentIndex && lineEndGraphemeIndex === fitAdvances.length) {
      lineEndSegmentIndex = segmentIndex + 1;
      lineEndGraphemeIndex = 0;
    }
    return null;
  }
  function maybeFinishAtSoftHyphen() {
    if (pendingBreakKind !== "soft-hyphen" || pendingBreakSegmentIndex < 0)
      return null;
    if (pendingBreakFitWidth <= fitLimit) {
      return finishLine(pendingBreakSegmentIndex, 0, pendingBreakPaintWidth);
    }
    return null;
  }
  for (let i = cursor.segmentIndex; i < chunk.endSegmentIndex; i++) {
    const kind = kinds[i];
    const breakAfter = breaksAfter(kind);
    const startGraphemeIndex = i === cursor.segmentIndex ? cursor.graphemeIndex : 0;
    const leadingSpacing = getLeadingLetterSpacing(prepared, hasContent, i);
    const w = kind === "tab" ? getTabAdvance(lineW + leadingSpacing, prepared.tabStopAdvance) : widths[i];
    const advance = leadingSpacing + w;
    const fitAdvance = getWholeSegmentFitContribution(prepared, kind, i, leadingSpacing, w);
    if (kind === "soft-hyphen" && startGraphemeIndex === 0) {
      if (hasContent) {
        lineEndSegmentIndex = i + 1;
        lineEndGraphemeIndex = 0;
        pendingBreakSegmentIndex = i + 1;
        pendingBreakFitWidth = lineW + discretionaryHyphenWidth;
        pendingBreakPaintWidth = lineW + discretionaryHyphenWidth;
        pendingBreakKind = kind;
      }
      continue;
    }
    if (!hasContent) {
      if (startGraphemeIndex > 0) {
        const line = appendBreakableSegmentFrom(i, startGraphemeIndex);
        if (line !== null)
          return line;
      } else if (fitAdvance > fitLimit && breakableFitAdvances[i] !== null) {
        const line = appendBreakableSegmentFrom(i, 0);
        if (line !== null)
          return line;
      } else {
        startLineAtSegment(i, w);
      }
      updatePendingBreakForWholeSegment(kind, breakAfter, i, w, leadingSpacing, advance);
      continue;
    }
    const newFitW = lineW + fitAdvance;
    if (newFitW > fitLimit) {
      const currentBreakFitWidth = lineW + getBreakOpportunityFitContribution(prepared, kind, i, leadingSpacing);
      const currentBreakPaintWidth = lineW + getLineEndPaintContribution(prepared, kind, i, leadingSpacing, w);
      if (pendingBreakKind === "soft-hyphen" && engineProfile.preferEarlySoftHyphenBreak && pendingBreakFitWidth <= fitLimit) {
        return finishLine(pendingBreakSegmentIndex, 0, pendingBreakPaintWidth);
      }
      const softBreakLine = maybeFinishAtSoftHyphen();
      if (softBreakLine !== null)
        return softBreakLine;
      if (breakAfter && currentBreakFitWidth <= fitLimit) {
        appendWholeSegment(i, advance);
        return finishLine(i + 1, 0, currentBreakPaintWidth);
      }
      if (pendingBreakSegmentIndex >= 0 && pendingBreakFitWidth <= fitLimit) {
        if (lineEndSegmentIndex > pendingBreakSegmentIndex || lineEndSegmentIndex === pendingBreakSegmentIndex && lineEndGraphemeIndex > 0) {
          return finishLine();
        }
        return finishLine(pendingBreakSegmentIndex, 0, pendingBreakPaintWidth);
      }
      if (fitAdvance > fitLimit && breakableFitAdvances[i] !== null) {
        const currentLine = finishLine();
        if (currentLine !== null)
          return currentLine;
        const line = appendBreakableSegmentFrom(i, 0);
        if (line !== null)
          return line;
      }
      return finishLine();
    }
    appendWholeSegment(i, advance);
    updatePendingBreakForWholeSegment(kind, breakAfter, i, w, leadingSpacing, advance);
  }
  if (pendingBreakSegmentIndex === chunk.consumedEndSegmentIndex && lineEndGraphemeIndex === 0) {
    return finishLine(chunk.consumedEndSegmentIndex, 0, pendingBreakPaintWidth);
  }
  return finishLine(chunk.consumedEndSegmentIndex, 0, lineW);
}
function stepPreparedSimpleLineGeometry(prepared, cursor, maxWidth) {
  const { widths, kinds, breakableFitAdvances } = prepared;
  const engineProfile = getEngineProfile();
  const lineFitEpsilon = engineProfile.lineFitEpsilon;
  const fitLimit = maxWidth + lineFitEpsilon;
  let lineW = 0;
  let hasContent = false;
  let lineEndSegmentIndex = cursor.segmentIndex;
  let lineEndGraphemeIndex = cursor.graphemeIndex;
  let pendingBreakSegmentIndex = -1;
  let pendingBreakPaintWidth = 0;
  for (let i = cursor.segmentIndex; i < widths.length; i++) {
    const kind = kinds[i];
    const breakAfter = breaksAfter(kind);
    const startGraphemeIndex = i === cursor.segmentIndex ? cursor.graphemeIndex : 0;
    const breakableFitAdvance = breakableFitAdvances[i];
    const w = widths[i];
    if (!hasContent) {
      if (startGraphemeIndex > 0 || w > fitLimit && breakableFitAdvance !== null) {
        const fitAdvances = breakableFitAdvance;
        const firstGraphemeWidth = fitAdvances[startGraphemeIndex];
        hasContent = true;
        lineW = firstGraphemeWidth;
        lineEndSegmentIndex = i;
        lineEndGraphemeIndex = startGraphemeIndex + 1;
        for (let g = startGraphemeIndex + 1; g < fitAdvances.length; g++) {
          const gw = fitAdvances[g];
          if (lineW + gw > fitLimit) {
            cursor.segmentIndex = lineEndSegmentIndex;
            cursor.graphemeIndex = lineEndGraphemeIndex;
            return lineW;
          }
          lineW += gw;
          lineEndSegmentIndex = i;
          lineEndGraphemeIndex = g + 1;
        }
        if (lineEndSegmentIndex === i && lineEndGraphemeIndex === fitAdvances.length) {
          lineEndSegmentIndex = i + 1;
          lineEndGraphemeIndex = 0;
        }
      } else {
        hasContent = true;
        lineW = w;
        lineEndSegmentIndex = i + 1;
        lineEndGraphemeIndex = 0;
      }
      if (breakAfter) {
        pendingBreakSegmentIndex = i + 1;
        pendingBreakPaintWidth = lineW - w;
      }
      continue;
    }
    if (lineW + w > fitLimit) {
      if (breakAfter) {
        cursor.segmentIndex = i + 1;
        cursor.graphemeIndex = 0;
        return lineW;
      }
      if (pendingBreakSegmentIndex >= 0) {
        if (lineEndSegmentIndex > pendingBreakSegmentIndex || lineEndSegmentIndex === pendingBreakSegmentIndex && lineEndGraphemeIndex > 0) {
          cursor.segmentIndex = lineEndSegmentIndex;
          cursor.graphemeIndex = lineEndGraphemeIndex;
          return lineW;
        }
        cursor.segmentIndex = pendingBreakSegmentIndex;
        cursor.graphemeIndex = 0;
        return pendingBreakPaintWidth;
      }
      cursor.segmentIndex = lineEndSegmentIndex;
      cursor.graphemeIndex = lineEndGraphemeIndex;
      return lineW;
    }
    lineW += w;
    lineEndSegmentIndex = i + 1;
    lineEndGraphemeIndex = 0;
    if (breakAfter) {
      pendingBreakSegmentIndex = i + 1;
      pendingBreakPaintWidth = lineW - w;
    }
  }
  if (!hasContent)
    return null;
  cursor.segmentIndex = lineEndSegmentIndex;
  cursor.graphemeIndex = lineEndGraphemeIndex;
  return lineW;
}
function stepPreparedLineGeometryFromChunk(prepared, cursor, chunkIndex, maxWidth) {
  if (prepared.simpleLineWalkFastPath) {
    return stepPreparedSimpleLineGeometry(prepared, cursor, maxWidth);
  }
  return stepPreparedChunkLineGeometry(prepared, cursor, chunkIndex, maxWidth);
}
function stepPreparedLineGeometry(prepared, cursor, maxWidth) {
  const chunkIndex = normalizePreparedLineStart(prepared, cursor);
  if (chunkIndex < 0)
    return null;
  return stepPreparedLineGeometryFromChunk(prepared, cursor, chunkIndex, maxWidth);
}

// ../node_modules/@chenglou/pretext/dist/line-text.js
var sharedGraphemeSegmenter2 = null;
var sharedLineTextCaches = /* @__PURE__ */ new WeakMap();
function getSharedGraphemeSegmenter2() {
  if (sharedGraphemeSegmenter2 === null) {
    sharedGraphemeSegmenter2 = new Intl.Segmenter(void 0, { granularity: "grapheme" });
  }
  return sharedGraphemeSegmenter2;
}
function getSegmentGraphemes(segmentIndex, segments, cache) {
  let graphemes = cache.get(segmentIndex);
  if (graphemes !== void 0)
    return graphemes;
  graphemes = [];
  const graphemeSegmenter = getSharedGraphemeSegmenter2();
  for (const gs of graphemeSegmenter.segment(segments[segmentIndex])) {
    graphemes.push(gs.segment);
  }
  cache.set(segmentIndex, graphemes);
  return graphemes;
}
function lineHasDiscretionaryHyphen(kinds, startSegmentIndex, endSegmentIndex) {
  return endSegmentIndex > startSegmentIndex && kinds[endSegmentIndex - 1] === "soft-hyphen";
}
function appendSegmentGraphemeRange(text, graphemes, startGraphemeIndex, endGraphemeIndex) {
  for (let i = startGraphemeIndex; i < endGraphemeIndex; i++) {
    text += graphemes[i];
  }
  return text;
}
function getLineTextCache(prepared) {
  let cache = sharedLineTextCaches.get(prepared);
  if (cache !== void 0)
    return cache;
  cache = /* @__PURE__ */ new Map();
  sharedLineTextCaches.set(prepared, cache);
  return cache;
}
function buildLineTextFromRange(prepared, cache, startSegmentIndex, startGraphemeIndex, endSegmentIndex, endGraphemeIndex) {
  let text = "";
  const endsWithDiscretionaryHyphen = lineHasDiscretionaryHyphen(prepared.kinds, startSegmentIndex, endSegmentIndex);
  for (let i = startSegmentIndex; i < endSegmentIndex; i++) {
    if (prepared.kinds[i] === "soft-hyphen" || prepared.kinds[i] === "hard-break")
      continue;
    if (i === startSegmentIndex && startGraphemeIndex > 0) {
      const graphemes = getSegmentGraphemes(i, prepared.segments, cache);
      text = appendSegmentGraphemeRange(text, graphemes, startGraphemeIndex, graphemes.length);
    } else {
      text += prepared.segments[i];
    }
  }
  if (endGraphemeIndex > 0) {
    if (endsWithDiscretionaryHyphen)
      text += "-";
    const graphemes = getSegmentGraphemes(endSegmentIndex, prepared.segments, cache);
    text = appendSegmentGraphemeRange(text, graphemes, startSegmentIndex === endSegmentIndex ? startGraphemeIndex : 0, endGraphemeIndex);
  } else if (endsWithDiscretionaryHyphen) {
    text += "-";
  }
  return text;
}

// ../node_modules/@chenglou/pretext/dist/layout.js
var sharedGraphemeSegmenter3 = null;
function getSharedGraphemeSegmenter3() {
  if (sharedGraphemeSegmenter3 === null) {
    sharedGraphemeSegmenter3 = new Intl.Segmenter(void 0, { granularity: "grapheme" });
  }
  return sharedGraphemeSegmenter3;
}
function createEmptyPrepared(includeSegments) {
  if (includeSegments) {
    return {
      widths: [],
      lineEndFitAdvances: [],
      lineEndPaintAdvances: [],
      kinds: [],
      simpleLineWalkFastPath: true,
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
  return {
    widths: [],
    lineEndFitAdvances: [],
    lineEndPaintAdvances: [],
    kinds: [],
    simpleLineWalkFastPath: true,
    segLevels: null,
    breakableFitAdvances: [],
    letterSpacing: 0,
    spacingGraphemeCounts: [],
    discretionaryHyphenWidth: 0,
    tabStopAdvance: 0,
    chunks: []
  };
}
function buildBaseCjkUnits(segText, engineProfile) {
  const units = [];
  let unitParts = [];
  let unitStart = 0;
  let unitContainsCJK = false;
  let unitEndsWithClosingQuote = false;
  let unitIsSingleKinsokuEnd = false;
  function pushUnit() {
    if (unitParts.length === 0)
      return;
    units.push({
      text: unitParts.length === 1 ? unitParts[0] : unitParts.join(""),
      start: unitStart
    });
    unitParts = [];
    unitContainsCJK = false;
    unitEndsWithClosingQuote = false;
    unitIsSingleKinsokuEnd = false;
  }
  function startUnit(grapheme, start, graphemeContainsCJK) {
    unitParts = [grapheme];
    unitStart = start;
    unitContainsCJK = graphemeContainsCJK;
    unitEndsWithClosingQuote = endsWithClosingQuote(grapheme);
    unitIsSingleKinsokuEnd = kinsokuEnd.has(grapheme);
  }
  function appendToUnit(grapheme, graphemeContainsCJK) {
    unitParts.push(grapheme);
    unitContainsCJK = unitContainsCJK || graphemeContainsCJK;
    const graphemeEndsWithClosingQuote = endsWithClosingQuote(grapheme);
    if (grapheme.length === 1 && leftStickyPunctuation.has(grapheme)) {
      unitEndsWithClosingQuote = unitEndsWithClosingQuote || graphemeEndsWithClosingQuote;
    } else {
      unitEndsWithClosingQuote = graphemeEndsWithClosingQuote;
    }
    unitIsSingleKinsokuEnd = false;
  }
  for (const gs of getSharedGraphemeSegmenter3().segment(segText)) {
    const grapheme = gs.segment;
    const graphemeContainsCJK = isCJK(grapheme);
    if (unitParts.length === 0) {
      startUnit(grapheme, gs.index, graphemeContainsCJK);
      continue;
    }
    if (unitIsSingleKinsokuEnd || kinsokuStart.has(grapheme) || leftStickyPunctuation.has(grapheme) || engineProfile.carryCJKAfterClosingQuote && graphemeContainsCJK && unitEndsWithClosingQuote) {
      appendToUnit(grapheme, graphemeContainsCJK);
      continue;
    }
    if (!unitContainsCJK && !graphemeContainsCJK) {
      appendToUnit(grapheme, graphemeContainsCJK);
      continue;
    }
    pushUnit();
    startUnit(grapheme, gs.index, graphemeContainsCJK);
  }
  pushUnit();
  return units;
}
function mergeKeepAllTextUnits(segText, units, breakAfterPunctuation) {
  if (units.length <= 1)
    return units;
  const merged = [];
  let groupStart = -1;
  let groupContainsCJK = false;
  function pushMergedUnit(start, end) {
    const sourceStart = units[start].start;
    const sourceEnd = end < units.length ? units[end].start : segText.length;
    merged.push({
      text: segText.slice(sourceStart, sourceEnd),
      start: sourceStart
    });
  }
  function flushGroup(end) {
    if (groupStart < 0)
      return;
    if (groupContainsCJK) {
      if (groupStart + 1 === end) {
        merged.push(units[groupStart]);
      } else {
        pushMergedUnit(groupStart, end);
      }
    } else {
      for (let i = groupStart; i < end; i++)
        merged.push(units[i]);
    }
    groupStart = -1;
    groupContainsCJK = false;
  }
  for (let i = 0; i < units.length; i++) {
    const unit = units[i];
    if (groupStart >= 0 && !canContinueKeepAllTextRun(units[i - 1].text, breakAfterPunctuation)) {
      flushGroup(i);
    }
    if (groupStart < 0)
      groupStart = i;
    groupContainsCJK = groupContainsCJK || isCJK(unit.text);
  }
  flushGroup(units.length);
  return merged;
}
function countRenderedSpacingGraphemes(text, kind) {
  if (kind === "zero-width-break" || kind === "soft-hyphen" || kind === "hard-break") {
    return 0;
  }
  if (kind === "tab")
    return 1;
  let count = 0;
  const graphemeSegmenter = getSharedGraphemeSegmenter3();
  for (const _ of graphemeSegmenter.segment(text))
    count++;
  return count;
}
function addInternalLetterSpacing(width, graphemeCount, letterSpacing) {
  return graphemeCount > 1 ? width + (graphemeCount - 1) * letterSpacing : width;
}
function measureAnalysis(analysis, font, includeSegments, wordBreak, letterSpacing) {
  const engineProfile = getEngineProfile();
  const { cache, emojiCorrection } = getFontMeasurementState(font, textMayContainEmoji(analysis.normalized));
  const discretionaryHyphenWidth = getCorrectedSegmentWidth("-", getSegmentMetrics("-", cache), emojiCorrection) + (letterSpacing === 0 ? 0 : letterSpacing * 2);
  const spaceWidth = getCorrectedSegmentWidth(" ", getSegmentMetrics(" ", cache), emojiCorrection);
  const tabStopAdvance = spaceWidth * 8;
  const hasLetterSpacing = letterSpacing !== 0;
  if (analysis.len === 0)
    return createEmptyPrepared(includeSegments);
  const widths = [];
  const lineEndFitAdvances = [];
  const lineEndPaintAdvances = [];
  const kinds = [];
  let simpleLineWalkFastPath = analysis.chunks.length <= 1 && !hasLetterSpacing;
  const segStarts = includeSegments ? [] : null;
  const breakableFitAdvances = [];
  const spacingGraphemeCounts = [];
  const segments = includeSegments ? [] : null;
  const preparedStartByAnalysisIndex = Array.from({ length: analysis.len });
  function pushMeasuredSegment(text, width, lineEndFitAdvance, lineEndPaintAdvance, kind, start, breakableFitAdvance, spacingGraphemeCount) {
    if (kind !== "text" && kind !== "space" && kind !== "zero-width-break") {
      simpleLineWalkFastPath = false;
    }
    widths.push(width);
    lineEndFitAdvances.push(lineEndFitAdvance);
    lineEndPaintAdvances.push(lineEndPaintAdvance);
    kinds.push(kind);
    segStarts?.push(start);
    breakableFitAdvances.push(breakableFitAdvance);
    if (hasLetterSpacing)
      spacingGraphemeCounts.push(spacingGraphemeCount);
    if (segments !== null)
      segments.push(text);
  }
  function pushMeasuredTextSegment(text, kind, start, wordLike, allowOverflowBreaks) {
    const textMetrics = getSegmentMetrics(text, cache);
    const spacingGraphemeCount = hasLetterSpacing ? countRenderedSpacingGraphemes(text, kind) : 0;
    const width = addInternalLetterSpacing(getCorrectedSegmentWidth(text, textMetrics, emojiCorrection), spacingGraphemeCount, letterSpacing);
    const baseLineEndFitAdvance = kind === "space" || kind === "preserved-space" || kind === "zero-width-break" ? 0 : width;
    const lineEndFitAdvance = baseLineEndFitAdvance === 0 ? 0 : baseLineEndFitAdvance + (spacingGraphemeCount > 0 ? letterSpacing : 0);
    const lineEndPaintAdvance = kind === "space" || kind === "zero-width-break" ? 0 : width;
    if (allowOverflowBreaks && wordLike && text.length > 1) {
      let fitMode = "sum-graphemes";
      if (letterSpacing !== 0) {
        fitMode = "segment-prefixes";
      } else if (isNumericRunSegment(text)) {
        fitMode = "pair-context";
      } else if (engineProfile.preferPrefixWidthsForBreakableRuns) {
        fitMode = "segment-prefixes";
      }
      const fitAdvances = getSegmentBreakableFitAdvances(text, textMetrics, cache, emojiCorrection, fitMode);
      pushMeasuredSegment(text, width, lineEndFitAdvance, lineEndPaintAdvance, kind, start, fitAdvances, spacingGraphemeCount);
      return;
    }
    pushMeasuredSegment(text, width, lineEndFitAdvance, lineEndPaintAdvance, kind, start, null, spacingGraphemeCount);
  }
  for (let mi = 0; mi < analysis.len; mi++) {
    preparedStartByAnalysisIndex[mi] = widths.length;
    const segText = analysis.texts[mi];
    const segWordLike = analysis.isWordLike[mi];
    const segKind = analysis.kinds[mi];
    const segStart = analysis.starts[mi];
    if (segKind === "soft-hyphen") {
      pushMeasuredSegment(segText, 0, discretionaryHyphenWidth, discretionaryHyphenWidth, segKind, segStart, null, 0);
      continue;
    }
    if (segKind === "hard-break") {
      pushMeasuredSegment(segText, 0, 0, 0, segKind, segStart, null, 0);
      continue;
    }
    if (segKind === "tab") {
      pushMeasuredSegment(segText, 0, 0, 0, segKind, segStart, null, hasLetterSpacing ? countRenderedSpacingGraphemes(segText, segKind) : 0);
      continue;
    }
    const segMetrics = getSegmentMetrics(segText, cache);
    if (segKind === "text" && segMetrics.containsCJK) {
      const baseUnits = buildBaseCjkUnits(segText, engineProfile);
      const measuredUnits = wordBreak === "keep-all" ? mergeKeepAllTextUnits(segText, baseUnits, engineProfile.breakKeepAllAfterPunctuation) : baseUnits;
      for (let i = 0; i < measuredUnits.length; i++) {
        const unit = measuredUnits[i];
        pushMeasuredTextSegment(unit.text, "text", segStart + unit.start, segWordLike, wordBreak === "keep-all" || !isCJK(unit.text));
      }
      continue;
    }
    pushMeasuredTextSegment(segText, segKind, segStart, segWordLike, true);
  }
  const chunks = mapAnalysisChunksToPreparedChunks(analysis.chunks, preparedStartByAnalysisIndex, widths.length);
  const segLevels = segStarts === null ? null : computeSegmentLevels(analysis.normalized, segStarts);
  if (segments !== null) {
    return {
      widths,
      lineEndFitAdvances,
      lineEndPaintAdvances,
      kinds,
      simpleLineWalkFastPath,
      segLevels,
      breakableFitAdvances,
      letterSpacing,
      spacingGraphemeCounts,
      discretionaryHyphenWidth,
      tabStopAdvance,
      chunks,
      segments
    };
  }
  return {
    widths,
    lineEndFitAdvances,
    lineEndPaintAdvances,
    kinds,
    simpleLineWalkFastPath,
    segLevels,
    breakableFitAdvances,
    letterSpacing,
    spacingGraphemeCounts,
    discretionaryHyphenWidth,
    tabStopAdvance,
    chunks
  };
}
function mapAnalysisChunksToPreparedChunks(chunks, preparedStartByAnalysisIndex, preparedEndSegmentIndex) {
  const preparedChunks = [];
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    const startSegmentIndex = chunk.startSegmentIndex < preparedStartByAnalysisIndex.length ? preparedStartByAnalysisIndex[chunk.startSegmentIndex] : preparedEndSegmentIndex;
    const endSegmentIndex = chunk.endSegmentIndex < preparedStartByAnalysisIndex.length ? preparedStartByAnalysisIndex[chunk.endSegmentIndex] : preparedEndSegmentIndex;
    const consumedEndSegmentIndex = chunk.consumedEndSegmentIndex < preparedStartByAnalysisIndex.length ? preparedStartByAnalysisIndex[chunk.consumedEndSegmentIndex] : preparedEndSegmentIndex;
    preparedChunks.push({
      startSegmentIndex,
      endSegmentIndex,
      consumedEndSegmentIndex
    });
  }
  return preparedChunks;
}
function prepareInternal(text, font, includeSegments, options) {
  const wordBreak = options?.wordBreak ?? "normal";
  const letterSpacing = options?.letterSpacing ?? 0;
  const analysis = analyzeText(text, getEngineProfile(), options?.whiteSpace, wordBreak);
  return measureAnalysis(analysis, font, includeSegments, wordBreak, letterSpacing);
}
function prepareWithSegments(text, font, options) {
  return prepareInternal(text, font, true, options);
}
function getInternalPrepared(prepared) {
  return prepared;
}
function measureNaturalWidth(prepared) {
  let maxWidth = 0;
  walkPreparedLinesRaw(getInternalPrepared(prepared), Number.POSITIVE_INFINITY, (width) => {
    if (width > maxWidth)
      maxWidth = width;
  });
  return maxWidth;
}

// ../node_modules/@chenglou/pretext/dist/rich-inline.js
var COLLAPSIBLE_BOUNDARY_RE = /[ \t\n\f\r]+/;
var LEADING_COLLAPSIBLE_BOUNDARY_RE = /^[ \t\n\f\r]+/;
var TRAILING_COLLAPSIBLE_BOUNDARY_RE = /[ \t\n\f\r]+$/;
var EMPTY_LAYOUT_CURSOR = { segmentIndex: 0, graphemeIndex: 0 };
var RICH_INLINE_START_CURSOR = {
  itemIndex: 0,
  segmentIndex: 0,
  graphemeIndex: 0
};
function getInternalPreparedRichInline(prepared) {
  return prepared;
}
function cloneCursor(cursor) {
  return {
    segmentIndex: cursor.segmentIndex,
    graphemeIndex: cursor.graphemeIndex
  };
}
function isLineStartCursor(cursor) {
  return cursor.segmentIndex === 0 && cursor.graphemeIndex === 0;
}
function getCollapsedSpaceWidth(font, letterSpacing, cache) {
  const cacheKey = `${font}\0${letterSpacing}`;
  const cached = cache.get(cacheKey);
  if (cached !== void 0)
    return cached;
  const options = letterSpacing === 0 ? void 0 : { letterSpacing };
  const joinedWidth = measureNaturalWidth(prepareWithSegments("A A", font, options));
  const compactWidth = measureNaturalWidth(prepareWithSegments("AA", font, options));
  const collapsedWidth = Math.max(0, joinedWidth - compactWidth);
  cache.set(cacheKey, collapsedWidth);
  return collapsedWidth;
}
function prepareWholeItemLine(prepared) {
  const end = { segmentIndex: 0, graphemeIndex: 0 };
  const width = stepPreparedLineGeometry(prepared, end, Number.POSITIVE_INFINITY);
  if (width === null)
    return null;
  return {
    endGraphemeIndex: end.graphemeIndex,
    endSegmentIndex: end.segmentIndex,
    width
  };
}
function endsInsideFirstSegment(segmentIndex, graphemeIndex) {
  return segmentIndex === 0 && graphemeIndex > 0;
}
function prepareRichInline(items) {
  const preparedItems = [];
  const itemsBySourceItemIndex = Array.from({ length: items.length });
  const collapsedSpaceWidthCache = /* @__PURE__ */ new Map();
  let pendingGapWidth = 0;
  for (let index = 0; index < items.length; index++) {
    const item = items[index];
    const letterSpacing = item.letterSpacing ?? 0;
    const hasLeadingWhitespace = LEADING_COLLAPSIBLE_BOUNDARY_RE.test(item.text);
    const hasTrailingWhitespace = TRAILING_COLLAPSIBLE_BOUNDARY_RE.test(item.text);
    const trimmedText = item.text.replace(LEADING_COLLAPSIBLE_BOUNDARY_RE, "").replace(TRAILING_COLLAPSIBLE_BOUNDARY_RE, "");
    if (trimmedText.length === 0) {
      if (COLLAPSIBLE_BOUNDARY_RE.test(item.text) && pendingGapWidth === 0) {
        pendingGapWidth = getCollapsedSpaceWidth(item.font, letterSpacing, collapsedSpaceWidthCache);
      }
      continue;
    }
    const gapBefore = pendingGapWidth > 0 ? pendingGapWidth : hasLeadingWhitespace ? getCollapsedSpaceWidth(item.font, letterSpacing, collapsedSpaceWidthCache) : 0;
    const prepared = prepareWithSegments(trimmedText, item.font, letterSpacing === 0 ? void 0 : { letterSpacing });
    const wholeLine = prepareWholeItemLine(prepared);
    if (wholeLine === null) {
      pendingGapWidth = hasTrailingWhitespace ? getCollapsedSpaceWidth(item.font, letterSpacing, collapsedSpaceWidthCache) : 0;
      continue;
    }
    const preparedItem = {
      break: item.break ?? "normal",
      endGraphemeIndex: wholeLine.endGraphemeIndex,
      endSegmentIndex: wholeLine.endSegmentIndex,
      extraWidth: item.extraWidth ?? 0,
      gapBefore,
      naturalWidth: wholeLine.width,
      prepared,
      sourceItemIndex: index
    };
    preparedItems.push(preparedItem);
    itemsBySourceItemIndex[index] = preparedItem;
    pendingGapWidth = hasTrailingWhitespace ? getCollapsedSpaceWidth(item.font, letterSpacing, collapsedSpaceWidthCache) : 0;
  }
  return {
    items: preparedItems,
    itemsBySourceItemIndex
  };
}
function stepRichInlineLine(flow, maxWidth, cursor, collectFragment) {
  if (flow.items.length === 0 || cursor.itemIndex >= flow.items.length)
    return null;
  const safeWidth = Math.max(1, maxWidth);
  let lineWidth = 0;
  let remainingWidth = safeWidth;
  let itemIndex = cursor.itemIndex;
  lineLoop: while (itemIndex < flow.items.length) {
    const item = flow.items[itemIndex];
    if (!isLineStartCursor(cursor) && cursor.segmentIndex === item.endSegmentIndex && cursor.graphemeIndex === item.endGraphemeIndex) {
      itemIndex++;
      cursor.segmentIndex = 0;
      cursor.graphemeIndex = 0;
      continue;
    }
    const gapBefore = lineWidth === 0 ? 0 : item.gapBefore;
    const atItemStart = isLineStartCursor(cursor);
    if (item.break === "never") {
      if (!atItemStart) {
        itemIndex++;
        cursor.segmentIndex = 0;
        cursor.graphemeIndex = 0;
        continue;
      }
      const occupiedWidth = item.naturalWidth + item.extraWidth;
      const totalWidth = gapBefore + occupiedWidth;
      if (lineWidth > 0 && totalWidth > remainingWidth)
        break lineLoop;
      collectFragment?.(item, gapBefore, occupiedWidth, cloneCursor(EMPTY_LAYOUT_CURSOR), {
        segmentIndex: item.endSegmentIndex,
        graphemeIndex: item.endGraphemeIndex
      });
      lineWidth += totalWidth;
      remainingWidth = Math.max(0, safeWidth - lineWidth);
      itemIndex++;
      cursor.segmentIndex = 0;
      cursor.graphemeIndex = 0;
      continue;
    }
    const reservedWidth = gapBefore + item.extraWidth;
    if (lineWidth > 0 && reservedWidth >= remainingWidth)
      break lineLoop;
    if (atItemStart) {
      const totalWidth = reservedWidth + item.naturalWidth;
      if (totalWidth <= remainingWidth) {
        collectFragment?.(item, gapBefore, item.naturalWidth + item.extraWidth, cloneCursor(EMPTY_LAYOUT_CURSOR), {
          segmentIndex: item.endSegmentIndex,
          graphemeIndex: item.endGraphemeIndex
        });
        lineWidth += totalWidth;
        remainingWidth = Math.max(0, safeWidth - lineWidth);
        itemIndex++;
        cursor.segmentIndex = 0;
        cursor.graphemeIndex = 0;
        continue;
      }
    }
    const availableWidth = Math.max(1, remainingWidth - reservedWidth);
    const lineEnd = {
      segmentIndex: cursor.segmentIndex,
      graphemeIndex: cursor.graphemeIndex
    };
    const lineWidthForItem = stepPreparedLineGeometry(item.prepared, lineEnd, availableWidth);
    if (lineWidthForItem === null) {
      itemIndex++;
      cursor.segmentIndex = 0;
      cursor.graphemeIndex = 0;
      continue;
    }
    if (cursor.segmentIndex === lineEnd.segmentIndex && cursor.graphemeIndex === lineEnd.graphemeIndex) {
      itemIndex++;
      cursor.segmentIndex = 0;
      cursor.graphemeIndex = 0;
      continue;
    }
    const itemOccupiedWidth = lineWidthForItem + item.extraWidth;
    const lineWidthContribution = gapBefore + itemOccupiedWidth;
    if (lineWidth > 0 && atItemStart && lineWidthContribution > remainingWidth)
      break lineLoop;
    if (lineWidth > 0 && atItemStart && gapBefore > 0 && endsInsideFirstSegment(lineEnd.segmentIndex, lineEnd.graphemeIndex)) {
      const freshLineEnd = { segmentIndex: 0, graphemeIndex: 0 };
      const freshLineWidth = stepPreparedLineGeometry(item.prepared, freshLineEnd, Math.max(1, safeWidth - item.extraWidth));
      if (freshLineWidth !== null && (freshLineEnd.segmentIndex > lineEnd.segmentIndex || freshLineEnd.segmentIndex === lineEnd.segmentIndex && freshLineEnd.graphemeIndex > lineEnd.graphemeIndex)) {
        break lineLoop;
      }
    }
    collectFragment?.(item, gapBefore, itemOccupiedWidth, cloneCursor(cursor), {
      segmentIndex: lineEnd.segmentIndex,
      graphemeIndex: lineEnd.graphemeIndex
    });
    lineWidth += lineWidthContribution;
    remainingWidth = Math.max(0, safeWidth - lineWidth);
    if (lineEnd.segmentIndex === item.endSegmentIndex && lineEnd.graphemeIndex === item.endGraphemeIndex) {
      itemIndex++;
      cursor.segmentIndex = 0;
      cursor.graphemeIndex = 0;
      continue;
    }
    cursor.segmentIndex = lineEnd.segmentIndex;
    cursor.graphemeIndex = lineEnd.graphemeIndex;
    break;
  }
  if (lineWidth === 0)
    return null;
  cursor.itemIndex = itemIndex;
  return lineWidth;
}
function layoutNextRichInlineLineRange(prepared, maxWidth, start = RICH_INLINE_START_CURSOR) {
  const flow = getInternalPreparedRichInline(prepared);
  const end = {
    itemIndex: start.itemIndex,
    segmentIndex: start.segmentIndex,
    graphemeIndex: start.graphemeIndex
  };
  const fragments = [];
  const width = stepRichInlineLine(flow, maxWidth, end, (item, gapBefore, occupiedWidth, fragmentStart, fragmentEnd) => {
    fragments.push({
      itemIndex: item.sourceItemIndex,
      gapBefore,
      occupiedWidth,
      start: fragmentStart,
      end: fragmentEnd
    });
  });
  if (width === null)
    return null;
  return {
    fragments,
    width,
    end
  };
}
function materializeFragmentText(item, fragment) {
  return buildLineTextFromRange(item.prepared, getLineTextCache(item.prepared), fragment.start.segmentIndex, fragment.start.graphemeIndex, fragment.end.segmentIndex, fragment.end.graphemeIndex);
}
function materializeRichInlineLineRange(prepared, line) {
  const flow = getInternalPreparedRichInline(prepared);
  const fragments = [];
  for (let i = 0; i < line.fragments.length; i++) {
    const fragment = line.fragments[i];
    const item = flow.itemsBySourceItemIndex[fragment.itemIndex];
    if (item === void 0)
      throw new Error("Missing rich-text inline item for fragment");
    fragments.push({
      itemIndex: fragment.itemIndex,
      text: materializeFragmentText(item, fragment),
      gapBefore: fragment.gapBefore,
      occupiedWidth: fragment.occupiedWidth,
      start: fragment.start,
      end: fragment.end
    });
  }
  return {
    fragments,
    width: line.width,
    end: line.end
  };
}

// src/blockRegistry.ts
var registry = /* @__PURE__ */ new Map();
function getBlockType(type) {
  return registry.get(type);
}

// src/layout/prepareCache.ts
var activeCjkFallback = null;
function setActiveCjkFallback(family) {
  activeCjkFallback = family && family.trim().length > 0 ? family.trim() : null;
}
var activeArabicFallback = null;
function setActiveArabicFallback(family) {
  activeArabicFallback = family && family.trim().length > 0 ? family.trim() : null;
}
var activeHebrewFallback = null;
function setActiveHebrewFallback(family) {
  activeHebrewFallback = family && family.trim().length > 0 ? family.trim() : null;
}
var lastLocale;
var lastLocaleApplied = false;
function applyCjkLocale(locale) {
  if (lastLocaleApplied && lastLocale === locale) return;
  setAnalysisLocale(locale);
  clearAnalysisCaches();
  lastLocale = locale;
  lastLocaleApplied = true;
}
var hasCjk = (text) => {
  for (const ch of text) if (isCJK(ch)) return true;
  return false;
};
function isArabic(ch) {
  const cp = ch.codePointAt(0);
  if (cp === void 0) return false;
  return cp >= 1536 && cp <= 1791 || cp >= 1872 && cp <= 1919 || cp >= 2160 && cp <= 2207 || cp >= 2208 && cp <= 2303 || cp >= 64336 && cp <= 65023 || cp >= 65136 && cp <= 65279;
}
var hasArabic = (text) => {
  for (const ch of text) if (isArabic(ch)) return true;
  return false;
};
function isHebrew(ch) {
  const cp = ch.codePointAt(0);
  if (cp === void 0) return false;
  return cp >= 1424 && cp <= 1535 || cp >= 64285 && cp <= 64335;
}
var hasHebrew = (text) => {
  for (const ch of text) if (isHebrew(ch)) return true;
  return false;
};
function scriptOf(ch, cjkFam, arabicFam, hebrewFam) {
  if (arabicFam && isArabic(ch)) return "arabic";
  if (hebrewFam && isHebrew(ch)) return "hebrew";
  if (cjkFam && isCJK(ch)) return "cjk";
  return "other";
}
function scriptSplitRuns(runs) {
  const cjkFam = activeCjkFallback;
  const arabicFam = activeArabicFallback;
  const hebrewFam = activeHebrewFallback;
  if (!cjkFam && !arabicFam && !hebrewFam) return runs;
  const out = [];
  let changed = false;
  for (const run of runs) {
    const runFamily = firstFamilyToken(run.style.fontFamily);
    const needsCjk = cjkFam && runFamily !== cjkFam && hasCjk(run.text);
    const needsArabic = arabicFam && runFamily !== arabicFam && hasArabic(run.text);
    const needsHebrew = hebrewFam && runFamily !== hebrewFam && hasHebrew(run.text);
    if (run.text.length === 0 || !needsCjk && !needsArabic && !needsHebrew) {
      out.push(run);
      continue;
    }
    changed = true;
    let buf = "";
    let bufScript = null;
    const flush = () => {
      if (buf.length === 0) return;
      let fontFamily = run.style.fontFamily;
      if (bufScript === "arabic" && arabicFam) fontFamily = arabicFam;
      else if (bufScript === "hebrew" && hebrewFam) fontFamily = hebrewFam;
      else if (bufScript === "cjk" && cjkFam) fontFamily = cjkFam;
      out.push({ text: buf, style: fontFamily === run.style.fontFamily ? run.style : { ...run.style, fontFamily } });
      buf = "";
    };
    for (const ch of run.text) {
      const s = scriptOf(ch, cjkFam, arabicFam, hebrewFam);
      if (bufScript !== null && s !== bufScript) flush();
      bufScript = s;
      buf += ch;
    }
    flush();
  }
  return changed ? out : runs;
}
function segmentRuns(runs) {
  const segs = [];
  let cur = [];
  let segStart = 0;
  let pos = 0;
  for (const r of runs) {
    let local = 0;
    for (; ; ) {
      const idx = r.text.indexOf("\v", local);
      if (idx < 0) break;
      const piece = r.text.slice(local, idx);
      if (piece.length > 0) cur.push({ text: piece, style: r.style });
      pos += idx - local;
      segs.push({ runs: cur, startOffset: segStart });
      pos += 1;
      segStart = pos;
      cur = [];
      local = idx + 1;
    }
    const rest = r.text.slice(local);
    if (rest.length > 0) cur.push({ text: rest, style: r.style });
    pos += rest.length;
  }
  segs.push({ runs: cur, startOffset: segStart });
  return segs;
}
function toItems(runs) {
  return runs.map((run) => {
    if (run.style.equation && !run.style.hidden) {
      const font = charStyleToFont(run.style);
      const box = equationBox(run.style.equation, MATH_FONT_FAMILY, run.style.fontSizePx);
      const sentinelW = measureTextWidth(run.text, font);
      return { text: run.text, font, break: "never", extraWidth: box.width - sentinelW };
    }
    const item = { text: run.style.hidden ? "" : run.text, font: charStyleToFont(run.style) };
    if (!run.style.hidden && run.style.letterSpacingPx !== void 0) item.letterSpacing = run.style.letterSpacingPx;
    return item;
  });
}
var r2 = (n) => Math.round(n * 100) / 100;
var capsSegmenter = new Intl.Segmenter(void 0, { granularity: "grapheme" });
function upperCp(cp) {
  const up = cp.toUpperCase();
  return up.length === cp.length ? up : cp;
}
function isSmallCapped(cp) {
  const up = cp.toUpperCase();
  return up.length === cp.length && up !== cp;
}
function applyCaseTransforms(runs) {
  let any = false;
  for (const r of runs) {
    if ((r.style.caps || r.style.smallCaps) && !r.style.equation) {
      any = true;
      break;
    }
  }
  if (!any) return runs;
  const out = [];
  for (const run of runs) {
    const { caps, smallCaps } = run.style;
    if (!caps && !smallCaps || run.style.equation || run.text.length === 0) {
      out.push(run);
      continue;
    }
    const baseStyle = { ...run.style, caps: void 0, smallCaps: void 0 };
    if (!smallCaps) {
      out.push({ text: [...run.text].map(upperCp).join(""), style: baseStyle });
      continue;
    }
    const reducedStyle = { ...baseStyle, fontSizePx: r2(run.style.fontSizePx * SMALL_CAPS_SCALE) };
    let buf = "";
    let bufReduced = null;
    const flush = () => {
      if (buf.length === 0) return;
      out.push({ text: buf, style: bufReduced ? reducedStyle : baseStyle });
      buf = "";
    };
    for (const { segment } of capsSegmenter.segment(run.text)) {
      const base = String.fromCodePoint(segment.codePointAt(0));
      const reduced = isSmallCapped(base);
      if (bufReduced !== null && reduced !== bufReduced) flush();
      bufReduced = reduced;
      buf += reduced ? [...segment].map(upperCp).join("") : segment;
    }
    flush();
  }
  return out;
}
function prepareRunSegment(runs) {
  const split = scriptSplitRuns(applyCaseTransforms(runs));
  return { prepared: prepareRichInline(toItems(split)), runs: split };
}
var PrepareCache = class {
  map = /* @__PURE__ */ new Map();
  get(p) {
    const hit = this.map.get(p.id);
    if (hit && hit.revision === p.revision) return hit.segments;
    const segments = segmentRuns(p.runs).map((seg) => {
      return { ...prepareRunSegment(seg.runs), startOffset: seg.startOffset };
    });
    this.map.set(p.id, { revision: p.revision, segments });
    return segments;
  }
  evict(blockId) {
    this.map.delete(blockId);
  }
  /** Drop every entry — used when the whole document is replaced (the importer
   *  re-mints block ids from i0, so a stale entry at the same id+revision would
   *  otherwise leak the previous document's prepared text into the new one). */
  clear() {
    this.map.clear();
  }
  /** Drop every entry whose id is NOT in `keep` (paragraphs no longer in the
   *  document). Called after a full layout to bound the cache to live blocks. */
  retainOnly(keep) {
    for (const id of this.map.keys()) if (!keep.has(id)) this.map.delete(id);
  }
};

// src/layout/bidi.ts
function baseLevelFor(direction) {
  return direction === "rtl" ? 1 : 0;
}
var RTL_CHAR = /[֐-ࣿיִ-﷿ﹰ-﻿]/;
function hasRtlChars(text) {
  return RTL_CHAR.test(text);
}
function levelsFor(text, baseLevel) {
  const n = text.length;
  if (n === 0) return null;
  const segStarts = new Array(n);
  for (let i = 0; i < n; i++) segStarts[i] = i;
  return computeSegmentLevels(text, segStarts, baseLevel);
}
var reverseInPlace = (a, lo, hi) => {
  while (lo < hi) {
    const t = a[lo];
    a[lo] = a[hi];
    a[hi] = t;
    lo++;
    hi--;
  }
};
function visualOrder(levels) {
  const n = levels.length;
  const order = Array.from({ length: n }, (_, i) => i);
  if (n <= 1) return order;
  const lev = levels.slice();
  let max = 0;
  let minOdd = Number.POSITIVE_INFINITY;
  for (const l of levels) {
    if (l > max) max = l;
    if (l & 1 && l < minOdd) minOdd = l;
  }
  if (minOdd === Number.POSITIVE_INFINITY) return order;
  for (let level = max; level >= minOdd; level--) {
    let i = 0;
    while (i < n) {
      if (lev[i] >= level) {
        let j = i;
        while (j < n && lev[j] >= level) j++;
        reverseInPlace(order, i, j - 1);
        reverseInPlace(lev, i, j - 1);
        i = j;
      } else i++;
    }
  }
  return order;
}
function effectiveAlign(align, direction) {
  if (direction !== "rtl") return align;
  if (align === "left") return "right";
  if (align === "right") return "left";
  return align;
}

// src/layout/engine.ts
var eqBox = (b) => equationBox(b.equation, MATH_FONT_FAMILY, EQUATION_DISPLAY_PX * (b.scale ?? 1));
var CUSTOM_BLOCK_PLACEHOLDER_H = 28;
var measureCustom = (b, width) => {
  const type = getBlockType(b.customType);
  if (!type) return CUSTOM_BLOCK_PLACEHOLDER_H;
  try {
    const h = type.measure(b.data, { width }).height;
    return Number.isFinite(h) && h > 0 ? h : 0;
  } catch (err) {
    console.error(`[canvas-word] custom block "${b.customType}" measure() threw`, err);
    return CUSTOM_BLOCK_PLACEHOLDER_H;
  }
};
var DEFAULT_TAB_STOP_PX = 48;
var activeDefaultTabStopPx = DEFAULT_TAB_STOP_PX;
function paraDecorFor(style, boxWidth, height) {
  const { borders, shading } = style;
  if (!borders && !shading) return void 0;
  const pad = borders ? PARA_BORDER_PAD_PX : 0;
  return { width: Math.max(0, boxWidth), height, pad, ...shading ? { shading } : {}, ...borders ? { borders } : {} };
}
function paraBorderReserveTop(style) {
  if (!style.borders) return 0;
  return (style.borders.top?.widthPx ?? 0) + PARA_BORDER_PAD_PX;
}
function paraBorderReserveBottom(style) {
  if (!style.borders) return 0;
  return (style.borders.bottom?.widthPx ?? 0) + PARA_BORDER_PAD_PX;
}
var sumLineHeights = (lines) => lines.reduce((h, l) => h + l.height, 0);
function createLayoutEngine(fontRegistry, opts) {
  const cjkFallback = opts?.cjkFallback ?? null;
  const cjkLocale = opts?.cjkLocale;
  const arabicFallback = opts?.arabicFallback ?? null;
  const hebrewFallback = opts?.hebrewFallback ?? null;
  const prepCache = new PrepareCache();
  const linesCache = /* @__PURE__ */ new Map();
  const tableCache = /* @__PURE__ */ new Map();
  let touched = null;
  const getLines = (p, width) => {
    touched?.add(p.id);
    const hit = linesCache.get(p.id);
    if (hit && hit.revision === p.revision && hit.width === width) return hit.lines;
    const lines = paragraphLines(p, width, prepCache);
    linesCache.set(p.id, { revision: p.revision, width, lines });
    return lines;
  };
  const getMeasuredTable = (t, width, getLinesF, listCtx) => {
    touched?.add(t.id);
    const hit = tableCache.get(t.id);
    if (hit && hit.revision === t.revision && hit.width === width) return hit.measured;
    const measured = measureTable(t, width, getLinesF, listCtx);
    tableCache.set(t.id, { revision: t.revision, width, measured });
    return measured;
  };
  const bandArrayId = /* @__PURE__ */ new WeakMap();
  let bandArraySeq = 0;
  const idOfBandArray = (blocks) => {
    let id = bandArrayId.get(blocks);
    if (id === void 0) {
      id = ++bandArraySeq;
      bandArrayId.set(blocks, id);
    }
    return id;
  };
  const bandVolatile = /* @__PURE__ */ new WeakMap();
  const hasVolatileToken = (blocks) => {
    let v = bandVolatile.get(blocks);
    if (v === void 0) {
      v = blockTexts(blocks).some((t) => /\{(date|time)\}/.test(t));
      bandVolatile.set(blocks, v);
    }
    return v;
  };
  const bandLayoutCache = /* @__PURE__ */ new Map();
  let touchedBands = null;
  const getBandLayout = (blocks, width, originX, pageNum, pageCount, bandCache, rawMode) => {
    if (hasVolatileToken(blocks)) return layoutBand(blocks, width, originX, pageNum, pageCount, bandCache, rawMode);
    const key = `${idOfBandArray(blocks)}|${width}|${originX}|${pageNum}|${pageCount}|${rawMode ? 1 : 0}`;
    touchedBands?.add(key);
    const hit = bandLayoutCache.get(key);
    if (hit) return hit;
    const res = layoutBand(blocks, width, originX, pageNum, pageCount, bandCache, rawMode);
    bandLayoutCache.set(key, res);
    return res;
  };
  return {
    layout(doc, _dirtyBlockIds, options) {
      if (fontRegistry) setActiveFontRegistry(fontRegistry);
      setActiveCjkFallback(cjkFallback);
      setActiveArabicFallback(arabicFallback);
      setActiveHebrewFallback(hebrewFallback);
      applyCjkLocale(cjkLocale);
      activeDefaultTabStopPx = doc.defaultTabStopPx && doc.defaultTabStopPx > 0 ? doc.defaultTabStopPx : DEFAULT_TAB_STOP_PX;
      const rawBand = options?.rawBand ?? null;
      touched = rawBand === null ? /* @__PURE__ */ new Set() : null;
      touchedBands = rawBand === null ? /* @__PURE__ */ new Set() : null;
      try {
        const tree = layoutDocument(doc, getLines, (p) => {
          touched?.add(p.id);
          return prepCache.get(p);
        }, rawBand, getMeasuredTable, getBandLayout);
        if (touched) {
          for (const id of linesCache.keys()) if (!touched.has(id)) linesCache.delete(id);
          for (const id of tableCache.keys()) if (!touched.has(id)) tableCache.delete(id);
          prepCache.retainOnly(touched);
        }
        if (touchedBands) {
          for (const k of bandLayoutCache.keys()) if (!touchedBands.has(k)) bandLayoutCache.delete(k);
        }
        return tree;
      } finally {
        touched = null;
        touchedBands = null;
      }
    },
    evict(blockId) {
      prepCache.evict(blockId);
      linesCache.delete(blockId);
      tableCache.delete(blockId);
    },
    reset() {
      prepCache.clear();
      linesCache.clear();
      tableCache.clear();
      bandLayoutCache.clear();
    }
  };
}
function countSpaces(text) {
  let n = 0;
  for (let i = 0; i < text.length; i++) if (text.charCodeAt(i) === 32) n++;
  return n;
}
var isCollapsibleWS = (c) => c === " " || c === "	" || c === "\n" || c === "\r";
function mapFragmentToRun(runText, from, fragText) {
  const exact = runText.indexOf(fragText, from);
  if (exact >= 0) return { start: exact, end: exact + fragText.length };
  const map = [];
  let i = from;
  let j = 0;
  let start = -1;
  while (j < fragText.length && i < runText.length) {
    if (runText[i] === fragText[j]) {
      if (start < 0) start = i;
      map.push(i - start);
      i++;
      j++;
      continue;
    }
    if (isCollapsibleWS(runText[i])) {
      i++;
      continue;
    }
    start = -1;
    break;
  }
  if (start >= 0 && j === fragText.length) {
    map.push(i - start);
    const identity = i - start === fragText.length;
    return identity ? { start, end: i } : { start, end: i, map };
  }
  return { start: from, end: from + fragText.length };
}
function segRunOffsets(runs, base) {
  const runStarts = [];
  let acc = base;
  for (const run of runs) {
    runStarts.push(acc);
    acc += run.text.length;
  }
  return runStarts;
}
function isHiddenLayoutSkip(p) {
  return isHiddenParagraph(p) && !p.style.sectionBreak && !p.style.pageBreakBefore;
}
function lineBoxHeight(style, fontSizePx, natural) {
  if (style.lineRule === "exact") return style.lineHeightPx ?? natural;
  if (style.lineRule === "atLeast") return Math.max(natural, style.lineHeightPx ?? 0);
  return Math.max(natural, style.lineHeight * fontSizePx);
}
function emptyLineMetrics(p) {
  const style = p.runs[0]?.style;
  const fontSize = style?.fontSizePx ?? 16;
  const m = style ? fontMetrics(charStyleToFont(style)) : { ascent: fontSize * 0.8, descent: fontSize * 0.2 };
  const natural = m.ascent + m.descent;
  const height = lineBoxHeight(p.style, fontSize, natural);
  return { height, ascent: (height - natural) / 2 + m.ascent };
}
function breakNextLine(p, seg, maxWidth, cursor, runStarts, runCursors) {
  const range = layoutNextRichInlineLineRange(seg.prepared, maxWidth, cursor);
  if (range === null) return null;
  const line = materializeRichInlineLineRange(seg.prepared, range);
  const frags = [];
  let x = 0;
  let maxAscent = 0;
  let maxDescent = 0;
  let maxFontSize = 0;
  for (const f of line.fragments) {
    x += f.gapBefore;
    const run = seg.runs[f.itemIndex];
    if (run.style.equation) {
      const box = equationBox(run.style.equation, MATH_FONT_FAMILY, run.style.fontSizePx);
      maxAscent = Math.max(maxAscent, box.ascent);
      maxDescent = Math.max(maxDescent, box.descent);
      maxFontSize = Math.max(maxFontSize, run.style.fontSizePx);
      const m = mapFragmentToRun(run.text, runCursors[f.itemIndex], f.text);
      runCursors[f.itemIndex] = m.end;
      frags.push({
        frag: {
          blockId: p.id,
          startOffset: runStarts[f.itemIndex] + m.start,
          endOffset: runStarts[f.itemIndex] + m.end,
          text: f.text,
          style: run.style,
          x,
          width: f.occupiedWidth,
          equation: box
        },
        hadGap: f.gapBefore > 0,
        gap: f.gapBefore,
        spaces: 0
      });
      x += f.occupiedWidth;
      continue;
    }
    const fm = fontMetrics(charStyleToFont(run.style));
    maxAscent = Math.max(maxAscent, fm.ascent);
    maxDescent = Math.max(maxDescent, fm.descent);
    maxFontSize = Math.max(maxFontSize, run.style.fontSizePx);
    const occupied = f.occupiedWidth * widthScale(run.style);
    if (f.text.length > 0) {
      const m = mapFragmentToRun(run.text, runCursors[f.itemIndex], f.text);
      runCursors[f.itemIndex] = m.end;
      const frag = {
        blockId: p.id,
        startOffset: runStarts[f.itemIndex] + m.start,
        endOffset: runStarts[f.itemIndex] + m.end,
        text: f.text,
        style: run.style,
        x,
        width: occupied
      };
      if (m.map) frag.offsetMap = m.map;
      frags.push({ frag, hadGap: f.gapBefore > 0, gap: f.gapBefore, spaces: countSpaces(f.text) });
    }
    x += occupied;
  }
  if (maxFontSize === 0) {
    const style = p.runs[0]?.style;
    if (style) {
      const fm = fontMetrics(charStyleToFont(style));
      maxAscent = fm.ascent;
      maxDescent = fm.descent;
      maxFontSize = style.fontSizePx;
    }
  }
  const natural = maxAscent + maxDescent;
  const height = lineBoxHeight(p.style, maxFontSize, natural);
  return { frags, width: line.width, height, ascent: lineBaseline(p.style.textAlignment, height, maxAscent, maxDescent), end: line.end };
}
function lineBaseline(textAlignment, height, maxAscent, maxDescent) {
  switch (textAlignment) {
    case "top":
      return maxAscent;
    case "bottom":
      return height - maxDescent;
    default:
      return (height - (maxAscent + maxDescent)) / 2 + maxAscent;
  }
}
function resolveTabStop(curX, stops, contentWidth) {
  for (const s of stops) if (s.posPx > curX + 0.5) return s;
  const interval = activeDefaultTabStopPx;
  let pos = (Math.floor(curX / interval) + 1) * interval;
  if (pos <= curX) pos = curX + interval;
  return { posPx: Math.min(pos, Math.max(curX + 1, contentWidth)), align: "left", leader: "none" };
}
function decimalPrefixWidth(runs) {
  const text = runs.map((r) => r.text).join("");
  const font = charStyleToFont(runs[0]?.style ?? DEFAULT_DECIMAL_STYLE);
  let m = text.indexOf(".");
  if (m < 0) m = text.indexOf(",");
  return measureTextWidth(m < 0 ? text : text.slice(0, m + 1), font);
}
var DEFAULT_DECIMAL_STYLE = { fontFamily: "Georgia, serif", fontSizePx: 16 };
var LINE_NUMBER_STYLE = { fontFamily: "Georgia, serif", fontSizePx: 12, color: "#9aa0a6" };
var LINE_NUMBER_DISTANCE = 18;
function layoutTabbedSegment(p, segRuns, segStart, contentWidth, firstIndent) {
  const pieces = [];
  let cur = [];
  let pieceStart = segStart;
  let pos = segStart;
  for (const r of segRuns) {
    let local = 0;
    for (; ; ) {
      const idx = r.text.indexOf("	", local);
      if (idx < 0) break;
      const piece = r.text.slice(local, idx);
      if (piece.length > 0) cur.push({ text: piece, style: r.style });
      pos += idx - local;
      pieces.push({ runs: cur, start: pieceStart });
      pos += 1;
      pieceStart = pos;
      cur = [];
      local = idx + 1;
    }
    const rest = r.text.slice(local);
    if (rest.length > 0) cur.push({ text: rest, style: r.style });
    pos += rest.length;
  }
  pieces.push({ runs: cur, start: pieceStart });
  const stops = (p.style.tabStops ?? []).filter((t) => !t.cleared).slice().sort((a, b) => a.posPx - b.posPx);
  const baseStyle = segRuns.find((r) => r.text.length > 0)?.style ?? p.runs[0]?.style;
  const out = [];
  let curFrags = [];
  let curLeaders = [];
  let curArrows = [];
  let curX = firstIndent;
  let maxH = 0;
  let maxA = 0;
  let hasTab = false;
  const flush = (isLast) => {
    if (maxH === 0 && baseStyle) {
      const fm = fontMetrics(charStyleToFont(baseStyle));
      maxH = lineBoxHeight(p.style, baseStyle.fontSizePx, fm.ascent + fm.descent);
      maxA = (maxH - (fm.ascent + fm.descent)) / 2 + fm.ascent;
    }
    out.push({
      frags: curFrags,
      width: curX,
      indent: 0,
      // fragment x is already absolute (tab/indent baked in)
      lineMaxWidth: contentWidth,
      height: maxH,
      ascent: maxA,
      // A tab-positioned line stays ragged (its manual x must not be re-justified);
      // pure wrapped continuation lines justify normally when the paragraph does.
      lastOfSegment: isLast || hasTab,
      ...hasTab ? { tabbed: true } : {},
      ...curLeaders.length > 0 ? { leaders: curLeaders } : {},
      ...curArrows.length > 0 ? { tabArrows: curArrows } : {}
    });
    curFrags = [];
    curLeaders = [];
    curArrows = [];
    curX = 0;
    maxH = 0;
    maxA = 0;
    hasTab = false;
  };
  pieces.forEach((pc, i) => {
    if (i > 0) {
      const stop = resolveTabStop(curX, stops, contentWidth);
      const align = stop.align ?? "left";
      const fullW = measureTextWidth(pc.runs.map((r) => r.text).join(""), charStyleToFont(pc.runs[0]?.style ?? baseStyle ?? DEFAULT_DECIMAL_STYLE));
      const fits = curX + fullW <= contentWidth;
      let targetX = stop.posPx;
      if (fits && align === "right") targetX = stop.posPx - fullW;
      else if (fits && align === "center") targetX = stop.posPx - fullW / 2;
      else if (fits && align === "decimal") targetX = stop.posPx - decimalPrefixWidth(pc.runs);
      if (targetX < curX) targetX = curX;
      if ((stop.leader ?? "none") !== "none" && targetX > curX + 1 && baseStyle) {
        curLeaders.push({ x1: curX, x2: targetX, kind: stop.leader ?? "none", color: baseStyle.color, fontSizePx: baseStyle.fontSizePx });
      }
      curArrows.push({ x1: curX, x2: Math.max(targetX, curX) });
      curX = targetX;
      hasTab = true;
    }
    if (pc.runs.length === 0) return;
    const prep = prepareRunSegment(pc.runs);
    const pseg = { prepared: prep.prepared, runs: prep.runs, startOffset: pc.start };
    const runStarts = segRunOffsets(prep.runs, pc.start);
    const runCursors = prep.runs.map(() => 0);
    let cursor = void 0;
    let firstSub = true;
    for (; ; ) {
      const maxW = Math.max(24, contentWidth - (firstSub ? curX : 0));
      const bl = breakNextLine(p, pseg, maxW, cursor, runStarts, runCursors);
      if (bl === null) break;
      if (!firstSub) {
        flush(false);
      }
      const shift = firstSub ? curX : 0;
      for (const rf of bl.frags) {
        rf.frag.x += shift;
        curFrags.push(rf);
      }
      curX = shift + bl.width;
      maxH = Math.max(maxH, bl.height);
      maxA = Math.max(maxA, bl.ascent);
      cursor = bl.end;
      firstSub = false;
    }
  });
  flush(true);
  return out;
}
function justifyLine(frags, slack) {
  if (slack <= 0) return;
  const totalGaps = frags.reduce((s, rf) => s + rf.spaces + (rf.hadGap ? 1 : 0), 0);
  if (totalGaps <= 0) return;
  const extra = slack / totalGaps;
  let shift = 0;
  for (const rf of frags) {
    if (rf.hadGap) shift += extra;
    rf.frag.x += shift;
    if (rf.spaces > 0) {
      rf.frag.wordSpacingPx = extra;
      rf.frag.width += rf.spaces * extra;
      shift += rf.spaces * extra;
    }
  }
}
function paragraphLevels(p) {
  const base = baseLevelFor(p.style.direction);
  let text = "";
  const forced = [];
  for (const r of p.runs) {
    const start = text.length;
    text += r.text;
    if (r.style.rtl) forced.push([start, text.length]);
  }
  if (base === 0 && forced.length === 0 && !hasRtlChars(text)) return null;
  let levels = levelsFor(text, base);
  if (levels === null) {
    if (forced.length === 0) return null;
    levels = new Int8Array(text.length);
  }
  for (const [a, b] of forced) {
    for (let i = a; i < b; i++) if ((levels[i] & 1) === 0) levels[i] = levels[i] + 1;
  }
  return levels;
}
function splitFragByLevel(rf, levels) {
  const { frag } = rf;
  const s = frag.startOffset;
  const e = frag.endOffset;
  const startLevel = levels[s] ?? 0;
  if (frag.offsetMap || frag.style.fieldId !== void 0 || frag.text.length !== e - s) {
    frag.level = startLevel;
    return [rf];
  }
  const bounds = [0];
  for (let i = s + 1; i < e; i++) if (levels[i] !== levels[i - 1]) bounds.push(i - s);
  if (bounds.length === 1) {
    frag.level = startLevel;
    return [rf];
  }
  bounds.push(e - s);
  const font = charStyleToFont(frag.style);
  const fullW = measureTextWidth(frag.text, font) || frag.width;
  const out = [];
  for (let k = 0; k < bounds.length - 1; k++) {
    const a = bounds[k];
    const b = bounds[k + 1];
    const sub = frag.text.slice(a, b);
    const w = fullW > 0 ? measureTextWidth(sub, font) / fullW * frag.width : 0;
    out.push({
      hadGap: k === 0 ? rf.hadGap : false,
      gap: k === 0 ? rf.gap : 0,
      spaces: countSpaces(sub),
      frag: {
        ...frag,
        text: sub,
        startOffset: s + a,
        endOffset: s + b,
        width: w,
        level: levels[s + a] ?? startLevel
      }
    });
  }
  return out;
}
function bidiReorderLine(frags, levels) {
  const split = [];
  for (const rf of frags) split.push(...splitFragByLevel(rf, levels));
  const order = visualOrder(split.map((rf) => rf.frag.level ?? 0));
  const visual = order.map((i) => split[i]);
  let x = 0;
  for (const rf of visual) {
    x += rf.gap;
    rf.frag.x = x;
    x += rf.frag.width;
  }
  return { frags: visual, width: x };
}
function mirrorTabbedLineRtl(rl, levels, contentWidth) {
  const split = [];
  for (const rf of rl.frags) {
    if (levels) {
      let x = rf.frag.x;
      for (const sub of splitFragByLevel(rf, levels)) {
        sub.frag.x = x;
        x += sub.frag.width;
        split.push(sub);
      }
    } else {
      rf.frag.level = 1;
      split.push(rf);
    }
  }
  for (const rf of split) rf.frag.x = contentWidth - rf.frag.x - rf.frag.width;
  rl.frags = split;
  rl.width = contentWidth;
  if (rl.leaders) rl.leaders = rl.leaders.map((l) => ({ ...l, x1: contentWidth - l.x2, x2: contentWidth - l.x1 }));
  if (rl.tabArrows) rl.tabArrows = rl.tabArrows.map((a) => ({ x1: contentWidth - a.x2, x2: contentWidth - a.x1 }));
}
function paragraphLines(p, contentWidth, cache) {
  const segments = cache.get(p);
  const lines = [];
  const levels = paragraphLevels(p);
  const dir = p.style.direction;
  const raw = [];
  let first = true;
  const segLastLine = [];
  for (let si = 0; si < segments.length; si++) {
    const seg = segments[si];
    if (seg.runs.some((r) => r.text.includes("	"))) {
      raw.push(...layoutTabbedSegment(p, seg.runs, seg.startOffset, contentWidth, first ? p.style.indentFirstLinePx : 0));
      first = false;
      segLastLine[si] = raw.length - 1;
      continue;
    }
    const runStarts = segRunOffsets(seg.runs, seg.startOffset);
    const runCursors = seg.runs.map(() => 0);
    let cursor = void 0;
    let produced = false;
    for (; ; ) {
      const indent = first ? p.style.indentFirstLinePx : 0;
      const lineMaxWidth = contentWidth - indent;
      const bl = breakNextLine(p, seg, lineMaxWidth, cursor, runStarts, runCursors);
      if (bl === null) break;
      raw.push({
        frags: bl.frags,
        width: bl.width,
        indent,
        lineMaxWidth,
        height: bl.height,
        ascent: bl.ascent,
        lastOfSegment: false
      });
      cursor = bl.end;
      first = false;
      produced = true;
    }
    if (!produced) {
      const m = emptyLineMetrics(p);
      raw.push({
        frags: [],
        width: 0,
        indent: 0,
        lineMaxWidth: contentWidth,
        height: m.height,
        ascent: m.ascent,
        lastOfSegment: true,
        emptyOffset: seg.startOffset
      });
      first = false;
    } else {
      raw[raw.length - 1].lastOfSegment = true;
    }
    segLastLine[si] = raw.length - 1;
  }
  for (let si = 0; si < segLastLine.length; si++) {
    const idx = segLastLine[si];
    if (idx === void 0) continue;
    if (si === segments.length - 1) raw[idx].paragraphEnd = true;
    else raw[idx].lineBreak = true;
  }
  const align = effectiveAlign(p.style.align, dir);
  const rtlBase = baseLevelFor(dir) === 1;
  let y = 0;
  for (const rl of raw) {
    if (rl.tabbed) {
      const hasGeometry = rl.frags.length > 0 || (rl.leaders?.length ?? 0) > 0 || (rl.tabArrows?.length ?? 0) > 0;
      if (rtlBase && hasGeometry) mirrorTabbedLineRtl(rl, levels, contentWidth);
    } else if (levels !== null && rl.frags.length > 0) {
      const r = bidiReorderLine(rl.frags, levels);
      rl.frags = r.frags;
      rl.width = r.width;
    }
    const slack = rl.lineMaxWidth - rl.width;
    let startX = rl.indent;
    if (align === "center") startX += slack / 2;
    else if (align === "right") startX += slack;
    else if (align === "justify" && !rl.lastOfSegment) justifyLine(rl.frags, slack);
    for (const rf of rl.frags) rf.frag.x += startX;
    const box = { y, height: rl.height, ascent: rl.ascent, fragments: rl.frags.map((rf) => rf.frag) };
    if (rl.emptyOffset !== void 0) box.emptyOffset = rl.emptyOffset;
    if (rl.leaders && rl.leaders.length > 0) {
      box.leaders = rl.leaders.map((l) => ({ ...l, x1: l.x1 + startX, x2: l.x2 + startX }));
    }
    if (rl.tabArrows && rl.tabArrows.length > 0) {
      box.tabArrows = rl.tabArrows.map((a) => ({ x1: a.x1 + startX, x2: a.x2 + startX }));
    }
    if (rl.paragraphEnd) box.paragraphEnd = true;
    if (rl.lineBreak) box.lineBreak = true;
    lines.push(box);
    y += rl.height;
  }
  return lines;
}
var ORPHAN_MIN = 2;
var WIDOW_MIN = 2;
var TOC_GUTTER = 48;
var BAND_KEYS = ["header", "footer", "headerFirst", "headerEven", "footerFirst", "footerEven"];
function headerBandTop(s, bandHeight) {
  if (s.headerDistancePx !== void 0) return s.headerDistancePx;
  return Math.max(8, (s.marginPx.top - bandHeight) / 2);
}
function footerBandTop(s, bandHeight) {
  if (s.footerDistancePx !== void 0) return s.pageHeightPx - s.footerDistancePx - bandHeight;
  return s.pageHeightPx - Math.max(8, (s.marginPx.bottom - bandHeight) / 2) - bandHeight;
}
function layoutDocument(doc, getLines, getPrepared, rawBand, measureTableCached = measureTable, layoutBandCached = layoutBand) {
  const BAND_GAP = 6;
  const bandBoxCache = /* @__PURE__ */ new Map();
  let bandProbeCache = null;
  const contentBoxOf = (s) => {
    const hit = bandBoxCache.get(s);
    if (hit) return hit;
    let top = s.marginPx.top;
    let bottom = s.pageHeightPx - s.marginPx.bottom;
    const headers = [s.header, s.headerFirst, s.headerEven].filter((b) => !!b);
    const footers = [s.footer, s.footerFirst, s.footerEven].filter((b) => !!b);
    if (headers.length > 0 || footers.length > 0) {
      bandProbeCache ??= new PrepareCache();
      const cw = s.pageWidthPx - s.marginPx.left - s.marginPx.right;
      const cx = s.marginPx.left;
      const heightOf = (blocks) => layoutBand(blocks, cw, cx, 999, 999, bandProbeCache, false).height;
      const bandVisibleHeight = (blocks) => {
        const band = layoutBand(blocks, cw, cx, 999, 999, bandProbeCache, false);
        for (const pb of band.placed) {
          const visible = !!pb.table || !!pb.image || !!pb.equation || pb.lines.some((l) => l.fragments.some((f) => f.text.trim().length > 0 || !!f.equation));
          if (visible) return band.height - pb.y;
        }
        return 0;
      };
      const headerH = headers.reduce((m, b) => Math.max(m, heightOf(b)), 0);
      if (headerH > 0) {
        const y0 = headerBandTop(s, headerH);
        top = Math.max(top, y0 + headerH + BAND_GAP);
      }
      const footerH = footers.reduce((m, b) => Math.max(m, heightOf(b)), 0);
      if (footerH > 0) {
        if (s.footerDistancePx !== void 0) {
          const footerBottom = s.pageHeightPx - s.footerDistancePx;
          const visibleH = footers.reduce((m, b) => Math.max(m, bandVisibleHeight(b)), 0);
          bottom = Math.min(bottom, footerBottom - visibleH);
        } else {
          bottom = Math.min(bottom, footerBandTop(s, footerH) - BAND_GAP);
        }
      }
      bottom = Math.max(bottom, top + 24);
    }
    const box = { top, bottom };
    bandBoxCache.set(s, box);
    return box;
  };
  const sections = resolveSections(doc);
  let sec = sections[0].props;
  let contentX = 0;
  let contentTop = 0;
  let contentBottom = 0;
  let contentWidth = 0;
  let colCount = 1;
  let colWidth = 0;
  let colBoxes = [];
  let colSeparatorsX = [];
  const applySection = (props) => {
    sec = props;
    const box = contentBoxOf(sec);
    contentX = sec.marginPx.left;
    contentTop = box.top;
    contentBottom = box.bottom;
    contentWidth = sec.pageWidthPx - sec.marginPx.left - sec.marginPx.right;
    colCount = Math.max(1, sec.columns?.count ?? 1);
    const gap = sec.columns?.gapPx ?? 24;
    const cols = sec.columns?.cols;
    if (colCount > 1 && cols && cols.length === colCount) {
      let x = contentX;
      colBoxes = cols.map((c, i) => {
        const b = { x, width: c.widthPx };
        x += c.widthPx + (i < colCount - 1 ? c.spaceAfterPx : 0);
        return b;
      });
      colWidth = Math.min(...cols.map((c) => c.widthPx));
    } else if (colCount > 1) {
      colWidth = (contentWidth - (colCount - 1) * gap) / colCount;
      colBoxes = Array.from({ length: colCount }, (_, i) => ({
        x: contentX + i * (colWidth + gap),
        width: colWidth
      }));
    } else {
      colWidth = contentWidth;
      colBoxes = [{ x: contentX, width: contentWidth }];
    }
    colSeparatorsX = sec.columns?.sep ? colBoxes.slice(0, -1).map((b, i) => (b.x + b.width + colBoxes[i + 1].x) / 2) : [];
  };
  applySection(sec);
  const lists = doc.lists ?? {};
  const listLevelOf = (p) => {
    const ref = p.style.list;
    if (!ref) return null;
    const def = lists[ref.listId];
    if (!def) return null;
    return def.levels[Math.min(ref.level, def.levels.length - 1)] ?? null;
  };
  const startIndentOf = (p) => p.style.indentLeftPx + (listLevelOf(p)?.indentLeftPx ?? 0);
  const indentOf = (p) => p.style.direction === "rtl" ? p.style.indentRightPx ?? 0 : startIndentOf(p);
  const rightIndentOf = (p) => p.style.direction === "rtl" ? startIndentOf(p) : p.style.indentRightPx ?? 0;
  const listIndentOf = (p) => listLevelOf(p)?.indentLeftPx ?? 0;
  const counters = /* @__PURE__ */ new Map();
  const markers = /* @__PURE__ */ new Map();
  const numberParagraph = (p) => {
    const ref = p.style.list;
    const lvl = listLevelOf(p);
    if (!ref || !lvl) return;
    const def = lists[ref.listId];
    const stack = counters.get(ref.listId) ?? [];
    stack[ref.level] = (stack[ref.level] ?? lvl.start - 1) + 1;
    stack.length = ref.level + 1;
    counters.set(ref.listId, stack);
    const text = markerText(def, ref.level, stack);
    if (text.length === 0) return;
    const baseStyle = p.runs[0]?.style;
    if (!baseStyle) return;
    markers.set(p.id, {
      text,
      style: { ...baseStyle, ...lvl.markerStyle ?? {} },
      hangingPx: lvl.hangingPx
    });
  };
  const numberBlocks = (blocks) => {
    for (const b of blocks) {
      if (b.kind === "paragraph") numberParagraph(b);
      else if (b.kind === "table") for (const row of b.rows) for (const cell of row.cells) numberBlocks(cell.blocks);
    }
  };
  numberBlocks(doc.blocks);
  const cellListCtx = { indentOf: listIndentOf, markers };
  const measured = [];
  const measuredDoc = [];
  let secIdx = 0;
  for (let bi = 0; bi < doc.blocks.length; bi++) {
    while (bi > sections[secIdx].endBlock) applySection(sections[++secIdx].props);
    const block = doc.blocks[bi];
    const beforeLen = measured.length;
    if (block.kind === "paragraph") {
      if (isHiddenLayoutSkip(block)) continue;
      const gutter = block.style.tocEntry ? TOC_GUTTER : 0;
      measured.push({
        kind: "para",
        block,
        lines: getLines(block, colWidth - indentOf(block) - rightIndentOf(block) - gutter)
      });
    } else if (block.kind === "image") {
      measured.push({ kind: "image", block, height: block.anchor ? 0 : block.heightPx });
    } else if (block.kind === "shape") {
      measured.push({ kind: "shape", block, height: block.anchor ? 0 : block.heightPx });
    } else if (block.kind === "equation") {
      const box = eqBox(block);
      measured.push({ kind: "equation", block, box, height: box.ascent + box.descent });
    } else if (block.kind === "custom") {
      measured.push({ kind: "custom", block, height: measureCustom(block, colWidth) });
    } else {
      const t = measureTableCached(block, colWidth, getLines, cellListCtx);
      measured.push({ kind: "table", block, ...t });
    }
    if (measured.length > beforeLen) measuredDoc.push(bi);
  }
  secIdx = 0;
  applySection(sections[0].props);
  const pageSections = [];
  const mkPage = () => {
    pageSections.push(sec);
    const p = {
      index: pageSections.length - 1,
      number: pageSections.length,
      // provisional; the post-pass sets the real value
      blocks: [],
      widthPx: sec.pageWidthPx,
      heightPx: sec.pageHeightPx,
      marginPx: sec.marginPx,
      contentTopPx: contentTop,
      contentBottomPx: contentBottom
    };
    if (sec.pageColorHex !== void 0) p.pageColorHex = sec.pageColorHex;
    if (sec.pageBorders !== void 0) p.pageBorders = sec.pageBorders;
    if (colSeparatorsX.length) p.columnSeparatorsX = colSeparatorsX.slice();
    return p;
  };
  const pages = [mkPage()];
  let page = pages[0];
  let y = contentTop;
  const tocPlacements = /* @__PURE__ */ new Map();
  const FN_SEP = 14;
  const FN_INDENT = 18;
  const fns = doc.footnotes ?? {};
  const hasNotes = Object.keys(fns).length > 0;
  let reserved = 0;
  const bottomY = () => contentBottom - reserved;
  const placedNotes = /* @__PURE__ */ new Set();
  const pageNotes = [[]];
  const pageReserved = [0];
  const noteNumbers = /* @__PURE__ */ new Map();
  const noteMeasure = (id) => {
    const paras = fns[id];
    if (!paras || paras.length === 0) return null;
    const w = Math.max(40, contentWidth - FN_INDENT);
    let height = 0;
    const out = paras.map((p) => {
      const lines = getLines(p, w);
      height += p.style.spaceBeforePx + totalHeight(lines) + p.style.spaceAfterPx;
      return { p, lines };
    });
    return { paras: out, height };
  };
  const refsInLines = (lines, i, take) => {
    const out = [];
    for (let k = i; k < i + take; k++) {
      for (const f of lines[k].fragments) {
        const id = f.style.footnoteRef;
        if (id && fns[id] && !placedNotes.has(id) && !out.some(([o]) => o === id)) out.push([id, f.text]);
      }
    }
    return out;
  };
  let colIdx = 0;
  let colStartCount = 0;
  const colX = () => colBoxes[colIdx]?.x ?? contentX;
  const colHasContent = () => page.blocks.length > colStartCount;
  const hardPage = () => {
    colIdx = 0;
    colStartCount = 0;
    page = mkPage();
    pages.push(page);
    pageNotes.push([]);
    pageReserved.push(0);
    reserved = 0;
    y = contentTop;
    floats = [];
  };
  const newPage = () => {
    if (colIdx + 1 < colCount) {
      colIdx++;
      colStartCount = page.blocks.length;
      y = contentTop;
      floats = [];
    } else {
      hardPage();
    }
  };
  const restampEmptyPage = () => {
    page.widthPx = sec.pageWidthPx;
    page.heightPx = sec.pageHeightPx;
    page.marginPx = sec.marginPx;
    page.contentTopPx = contentTop;
    page.contentBottomPx = contentBottom;
    if (sec.pageColorHex !== void 0) page.pageColorHex = sec.pageColorHex;
    else delete page.pageColorHex;
    if (sec.pageBorders !== void 0) page.pageBorders = sec.pageBorders;
    else delete page.pageBorders;
    if (colSeparatorsX.length) page.columnSeparatorsX = colSeparatorsX.slice();
    else delete page.columnSeparatorsX;
    pageSections[page.index] = sec;
    colIdx = 0;
    colStartCount = 0;
    y = contentTop;
    floats = [];
  };
  const startSectionPage = (breakType) => {
    if (page.blocks.length === 0) restampEmptyPage();
    else hardPage();
    if (breakType === "evenPage" || breakType === "oddPage") {
      const wantEven = breakType === "evenPage";
      if (page.number % 2 === 0 !== wantEven) {
        hardPage();
      }
    }
  };
  const markerX = (block, placedX, line, marker) => {
    if (block.style.direction !== "rtl") return placedX - marker.hangingPx;
    let rightEdge = 0;
    for (const f of line?.fragments ?? []) rightEdge = Math.max(rightEdge, f.x + f.width);
    const markerW = measureTextWidth(marker.text, charStyleToFont(marker.style));
    return placedX + rightEdge + Math.max(0, marker.hangingPx - markerW);
  };
  const placeRun = (block, lines, from, count) => {
    const placed = {
      blockId: block.id,
      x: colX() + indentOf(block),
      y,
      firstLineIndex: from,
      lines: []
    };
    const marker = from === 0 ? markers.get(block.id) : void 0;
    if (marker) {
      placed.marker = { text: marker.text, style: marker.style, x: markerX(block, placed.x, lines[from], marker) };
    }
    if (block.style.tocEntry) {
      tocPlacements.set(block.id, { chunk: placed, rightEdge: colX() + colWidth, para: block });
    }
    page.blocks.push(placed);
    let chunkHeight = 0;
    for (let k = from; k < from + count; k++) {
      const line = lines[k];
      placed.lines.push({ ...line, y: y - placed.y });
      y += line.height;
      chunkHeight += line.height;
    }
    const decor = paraDecorFor(block.style, colWidth - indentOf(block) - rightIndentOf(block), chunkHeight);
    if (decor) placed.paraDecor = decor;
  };
  const countFit = (lines, from) => {
    let fit = 0;
    let yy = y;
    while (from + fit < lines.length && yy + lines[from + fit].height <= bottomY()) {
      yy += lines[from + fit].height;
      fit++;
    }
    return fit;
  };
  const measureNotes = (refs) => {
    let H = pageNotes[page.index].length === 0 ? FN_SEP : 0;
    const measures = [];
    for (const [id, numText] of refs) {
      const m = noteMeasure(id);
      if (m) {
        H += m.height;
        measures.push([id, numText, m]);
      }
    }
    return { H, measures };
  };
  const commitNotes = (measures, H) => {
    for (const [id, numText] of measures) {
      placedNotes.add(id);
      pageNotes[page.index].push(id);
      noteNumbers.set(id, numText);
    }
    reserved += H;
    pageReserved[page.index] = reserved;
  };
  const refsInRows = (rows) => {
    const out = [];
    const visit = (blocks) => {
      for (const b of blocks) {
        if (b.kind === "paragraph") {
          let acc = 0;
          for (const r of b.runs) {
            const id = r.style.footnoteRef;
            if (id && fns[id] && !placedNotes.has(id) && !out.some(([o]) => o === id)) out.push([id, r.text]);
            acc += r.text.length;
          }
        } else if (b.kind === "table") {
          for (const row of b.rows) for (const cell of row.cells) visit(cell.blocks);
        }
      }
    };
    for (const row of rows) for (const cell of row.cells) visit(cell.blocks);
    return out;
  };
  const fitChunkWithNotes = (lines, i, take) => {
    for (; ; ) {
      if (take <= 0) return take;
      const refs = refsInLines(lines, i, take);
      if (refs.length === 0) return take;
      const { H, measures } = measureNotes(refs);
      if (measures.length === 0) return take;
      let chunkH = 0;
      for (let k = i; k < i + take; k++) chunkH += lines[k].height;
      const fits = y + chunkH + H <= bottomY();
      if (fits || take === 1 && !colHasContent()) {
        commitNotes(measures, H);
        return take;
      }
      take--;
    }
  };
  let pendingAnchors = [];
  const flushPendingAnchors = () => {
    if (pendingAnchors.length === 0) return;
    const pending = pendingAnchors;
    pendingAnchors = [];
    for (const p of pending) {
      const flowY = p.page === page ? p.y : y;
      if (p.block.kind === "image") placeAnchoredImage(p.block, flowY);
      else placeAnchoredShape(p.block, flowY);
    }
  };
  const placeParagraph = (block, lines) => {
    if (block.style.keepLinesTogether === true && colHasContent()) {
      const total = totalHeight(lines);
      if (y + total > bottomY() && total <= contentBottom - contentTop) newPage();
    }
    let i = 0;
    while (i < lines.length) {
      const remaining = lines.length - i;
      const fit = countFit(lines, i);
      let take;
      if (fit >= remaining) {
        take = remaining;
      } else {
        take = fit;
        const widow = block.style.widowControl !== false;
        if (widow && remaining - take === 1) take -= WIDOW_MIN - 1;
        if (widow && i === 0 && take > 0 && take < ORPHAN_MIN) take = 0;
        if (take <= 0) take = !colHasContent() ? Math.max(1, fit) : 0;
      }
      if (take > 0 && hasNotes) take = fitChunkWithNotes(lines, i, take);
      if (take > 0) {
        if (i === 0) flushPendingAnchors();
        placeRun(block, lines, i, take);
        i += take;
      }
      if (i >= lines.length) return;
      newPage();
    }
  };
  const totalHeight = (lines) => {
    let h = 0;
    for (const l of lines) h += l.height;
    return h;
  };
  let floats = [];
  const FLOAT_GUTTER = 10;
  const lineBoxAt = (yy) => {
    let x0 = colX();
    let x1 = colX() + colWidth;
    let center;
    for (const f of floats) {
      if (yy >= f.bottom) continue;
      if (f.side === "left") x0 = Math.max(x0, f.right + FLOAT_GUTTER);
      else if (f.side === "right") x1 = Math.min(x1, f.left - FLOAT_GUTTER);
      else center = f;
    }
    if (center && center.bottom > yy) {
      const leftW = center.left - FLOAT_GUTTER - x0;
      const rightX0 = center.right + FLOAT_GUTTER;
      const rightW = x1 - rightX0;
      const leftOk = leftW >= 40;
      const rightOk = rightW >= 40;
      if (leftOk && rightOk) return { x0, width: leftW, right: { x0: rightX0, width: rightW } };
      if (leftOk) return { x0, width: leftW };
      if (rightOk) return { x0: rightX0, width: rightW };
    }
    return { x0, width: Math.max(40, x1 - x0) };
  };
  const floatsActiveAt = (yy) => floats.some((f) => f.bottom > yy);
  const placeAnchoredImage = (img, flowY = y) => {
    const a = img.anchor;
    let ox;
    switch (a.relFromH) {
      case "page":
      case "leftMargin":
        ox = 0;
        break;
      case "rightMargin":
        ox = sec.pageWidthPx - sec.marginPx.right;
        break;
      case "column":
        ox = colX();
        break;
      default:
        ox = sec.marginPx.left;
        break;
    }
    let oy;
    switch (a.relFromV) {
      case "page":
      case "topMargin":
        oy = 0;
        break;
      case "bottomMargin":
        oy = sec.pageHeightPx - sec.marginPx.bottom;
        break;
      case "paragraph":
      case "line":
        oy = flowY;
        break;
      // the anchor paragraph's position (current flow by default)
      default:
        oy = sec.marginPx.top;
        break;
    }
    const placedImage = { src: img.src, width: img.widthPx, height: img.heightPx, z: a.z ?? 0, ...img.crop ? { crop: img.crop } : {}, ...img.rotation ? { rotation: img.rotation } : {} };
    if (a.behind) placedImage.behind = true;
    else placedImage.front = true;
    page.blocks.push({
      blockId: img.id,
      x: ox + a.offsetXPx,
      y: oy + a.offsetYPx,
      firstLineIndex: 0,
      lines: [],
      image: placedImage
    });
  };
  const placeImage = (img) => {
    if (img.anchor) {
      placeAnchoredImage(img);
      return;
    }
    if (y + img.heightPx > bottomY() && colHasContent()) newPage();
    const floating = img.wrap === "square" && img.align !== "center";
    const slack = colWidth - img.widthPx;
    const x = colX() + (img.align === "center" ? slack / 2 : img.align === "right" ? slack : 0);
    page.blocks.push({
      blockId: img.id,
      x,
      y,
      firstLineIndex: 0,
      lines: [],
      image: { src: img.src, width: img.widthPx, height: img.heightPx, ...img.crop ? { crop: img.crop } : {}, ...img.rotation ? { rotation: img.rotation } : {} }
    });
    if (floating) {
      floats.push({ left: x, right: x + img.widthPx, bottom: y + img.heightPx, side: img.align === "right" ? "right" : "left" });
    } else {
      y += img.heightPx;
    }
  };
  const placeEquation = (eqb, box) => {
    const h = box.ascent + box.descent;
    if (y + h > bottomY() && colHasContent()) newPage();
    const align = eqb.align ?? "center";
    const slack = colWidth - box.width;
    const x = colX() + (align === "center" ? slack / 2 : align === "right" ? slack : 0);
    page.blocks.push({
      blockId: eqb.id,
      x,
      y,
      firstLineIndex: 0,
      lines: [],
      equation: { box, width: box.width, height: h, baseline: box.ascent }
    });
    y += h;
  };
  const placeCustom = (cb, h) => {
    if (y + h > bottomY() && colHasContent()) newPage();
    page.blocks.push({
      blockId: cb.id,
      x: colX(),
      y,
      firstLineIndex: 0,
      lines: [],
      custom: { customType: cb.customType, data: cb.data, width: colWidth, height: h }
    });
    y += h;
  };
  const placeAnchoredShape = (sb, flowY = y) => {
    const a = sb.anchor;
    let ox;
    switch (a.relFromH) {
      case "page":
      case "leftMargin":
        ox = 0;
        break;
      case "rightMargin":
        ox = sec.pageWidthPx - sec.marginPx.right;
        break;
      case "column":
        ox = colX();
        break;
      default:
        ox = sec.marginPx.left;
        break;
    }
    let oy;
    switch (a.relFromV) {
      case "page":
      case "topMargin":
        oy = 0;
        break;
      case "bottomMargin":
        oy = sec.pageHeightPx - sec.marginPx.bottom;
        break;
      case "paragraph":
      case "line":
        oy = flowY;
        break;
      // the anchor paragraph's position (current flow by default)
      default:
        oy = sec.marginPx.top;
        break;
    }
    const placedShape = placedShapeOf(sb);
    placedShape.z = a.z ?? 0;
    if (a.behind) placedShape.behind = true;
    else placedShape.front = true;
    page.blocks.push({
      blockId: sb.id,
      x: ox + a.offsetXPx,
      y: oy + a.offsetYPx,
      firstLineIndex: 0,
      lines: [],
      shape: placedShape
    });
  };
  const placeShape = (sb) => {
    if (sb.anchor) {
      placeAnchoredShape(sb);
      return;
    }
    if (y + sb.heightPx > bottomY() && colHasContent()) newPage();
    const floating = sb.wrap === "square";
    const slack = colWidth - sb.widthPx;
    const x = colX() + (sb.align === "center" ? slack / 2 : sb.align === "right" ? slack : 0);
    page.blocks.push({ blockId: sb.id, x, y, firstLineIndex: 0, lines: [], shape: placedShapeOf(sb) });
    if (floating) {
      const side = sb.align === "center" ? "center" : sb.align === "right" ? "right" : "left";
      floats.push({ left: x, right: x + sb.widthPx, bottom: y + sb.heightPx, side });
    } else {
      y += sb.heightPx;
    }
  };
  const placeParagraphFloating = (p) => {
    flushPendingAnchors();
    const segments = getPrepared(p);
    const levels = paragraphLevels(p);
    const palign = effectiveAlign(p.style.align, p.style.direction);
    let first = true;
    let lineIdx = 0;
    let placed = null;
    const decorateFloat = () => {
      if (placed && placed.lines.length) {
        const d = paraDecorFor(p.style, colWidth - indentOf(p) - rightIndentOf(p), sumLineHeights(placed.lines));
        if (d) placed.paraDecor = d;
      }
    };
    const pushLine = (frags, height, ascent, emptyOffset) => {
      if (placed === null) {
        placed = { blockId: p.id, x: colX() + indentOf(p), y, firstLineIndex: lineIdx, lines: [] };
        const marker = lineIdx === 0 ? markers.get(p.id) : void 0;
        if (marker) {
          let mx;
          if (p.style.direction === "rtl") {
            let rightEdge = 0;
            for (const rf of frags) rightEdge = Math.max(rightEdge, rf.frag.x + rf.frag.width);
            const markerW = measureTextWidth(marker.text, charStyleToFont(marker.style));
            mx = placed.x + rightEdge + Math.max(0, marker.hangingPx - markerW);
          } else {
            mx = placed.x + (frags[0]?.frag.x ?? 0) - marker.hangingPx;
          }
          placed.marker = { text: marker.text, style: marker.style, x: mx };
        }
        page.blocks.push(placed);
      }
      const box = { y: y - placed.y, height, ascent, fragments: frags.map((rf) => rf.frag) };
      if (emptyOffset !== void 0) box.emptyOffset = emptyOffset;
      placed.lines.push(box);
      y += height;
      lineIdx++;
    };
    for (const seg of segments) {
      const runStarts = segRunOffsets(seg.runs, seg.startOffset);
      const runCursors = seg.runs.map(() => 0);
      let cursor = void 0;
      let produced = false;
      let justifyPrev = null;
      for (; ; ) {
        const snapshot = runCursors.slice();
        const box = lineBoxAt(y);
        const indent = first ? p.style.indentFirstLinePx : 0;
        const bl = breakNextLine(
          p,
          seg,
          Math.max(24, box.width - indentOf(p) - indent - rightIndentOf(p)),
          cursor,
          runStarts,
          runCursors
        );
        if (bl === null) break;
        const right = box.right ? breakNextLine(
          p,
          seg,
          Math.max(24, box.right.width - rightIndentOf(p)),
          bl.end,
          runStarts,
          runCursors
        ) : null;
        const lineHeight = Math.max(bl.height, right?.height ?? 0);
        const lineAscent = Math.max(bl.ascent, right?.ascent ?? 0);
        if (y + lineHeight > bottomY() && colHasContent()) {
          for (let k = 0; k < runCursors.length; k++) runCursors[k] = snapshot[k];
          decorateFloat();
          newPage();
          placed = null;
          continue;
        }
        if (levels !== null && bl.frags.length > 0) {
          const r = bidiReorderLine(bl.frags, levels);
          bl.frags = r.frags;
          bl.width = r.width;
        }
        const slack = box.width - indent - rightIndentOf(p) - bl.width;
        let startX = box.x0 - colX() + indent;
        if (palign === "center") startX += slack / 2;
        else if (palign === "right") startX += slack;
        for (const rf of bl.frags) rf.frag.x += startX;
        let frags = bl.frags;
        if (right) {
          if (levels !== null && right.frags.length > 0) {
            const r = bidiReorderLine(right.frags, levels);
            right.frags = r.frags;
            right.width = r.width;
          }
          const rSlack = box.right.width - rightIndentOf(p) - right.width;
          let rStartX = box.right.x0 - colX() - indentOf(p);
          if (palign === "center") rStartX += rSlack / 2;
          else if (palign === "right") rStartX += rSlack;
          for (const rf of right.frags) rf.frag.x += rStartX;
          frags = bl.frags.concat(right.frags);
        }
        if (palign === "justify") {
          if (justifyPrev) justifyLine(justifyPrev.frags, justifyPrev.slack);
          justifyPrev = right ? null : { frags: bl.frags, slack };
        }
        pushLine(frags, lineHeight, lineAscent);
        cursor = right ? right.end : bl.end;
        first = false;
        produced = true;
      }
      if (!produced) {
        const m = emptyLineMetrics(p);
        if (y + m.height > bottomY() && colHasContent()) {
          decorateFloat();
          newPage();
          placed = null;
        }
        pushLine([], m.height, m.ascent, seg.startOffset);
        first = false;
      }
    }
    decorateFloat();
  };
  const placeTableChunked = (m) => {
    const hasRowSpan = m.block.rows.some((r) => r.cells.some((c) => (c.rowSpan ?? 1) > 1));
    if (hasRowSpan && colHasContent() && y + m.height > bottomY() && m.height <= contentBottom - contentTop) {
      newPage();
    }
    let headerCount = 0;
    while (headerCount < m.rows.length && m.block.rows[headerCount]?.props?.repeatHeader) headerCount++;
    const repeatHeader = headerCount > 0 && headerCount < m.rows.length && !hasRowSpan;
    const headerRows = repeatHeader ? m.rows.slice(0, headerCount) : [];
    const headerHeight = headerRows.reduce((s, r) => s + r.height, 0);
    let ri = 0;
    while (ri < m.rows.length) {
      const repeat = repeatHeader && ri >= headerCount;
      const topUsed = repeat ? headerHeight : 0;
      let fit = 0;
      let yy = y + topUsed;
      while (ri + fit < m.rows.length && yy + m.rows[ri + fit].height <= bottomY()) {
        yy += m.rows[ri + fit].height;
        fit++;
      }
      if (fit === 0) {
        if (colHasContent()) {
          newPage();
          continue;
        }
        fit = 1;
      }
      let pendingNotes = [];
      let pendingNotesH = 0;
      for (; ; ) {
        const refs = refsInRows(m.block.rows.slice(ri, ri + fit));
        if (refs.length === 0) break;
        const { H, measures } = measureNotes(refs);
        if (measures.length === 0) break;
        let chunkH = topUsed;
        for (let k = ri; k < ri + fit; k++) chunkH += m.rows[k].height;
        if (y + chunkH + H <= bottomY() || fit === 1 && !colHasContent()) {
          pendingNotes = measures;
          pendingNotesH = H;
          break;
        }
        fit--;
        if (fit === 0) break;
      }
      if (fit === 0) {
        newPage();
        continue;
      }
      if (pendingNotes.length > 0) commitNotes(pendingNotes, pendingNotesH);
      if (repeat) {
        page.blocks.push(placeTable(m.block, headerRows, m.colWidths, colX() + m.xOffset, y, m.tableWidth, 0, cellListCtx));
        y += headerHeight;
      }
      const chunk = m.rows.slice(ri, ri + fit);
      page.blocks.push(placeTable(m.block, chunk, m.colWidths, colX() + m.xOffset, y, m.tableWidth, ri, cellListCtx));
      y += chunk.reduce((s, r) => s + r.height, 0);
      ri += fit;
      if (ri < m.rows.length) newPage();
    }
  };
  const csSuppresses = (cur, adj) => cur?.kind === "para" && adj?.kind === "para" && cur.block.style.contextualSpacing === true && cur.block.style.namedStyle === adj.block.style.namedStyle;
  const deferToCarrier = (b, bi) => (b.anchor?.relFromV === "paragraph" || b.anchor?.relFromV === "line") && measured[bi + 1]?.kind === "para";
  for (let bi = 0; bi < measured.length; bi++) {
    const di = measuredDoc[bi];
    if (di > sections[secIdx].endBlock) {
      while (di > sections[secIdx].endBlock) applySection(sections[++secIdx].props);
      startSectionPage(sections[secIdx].breakType);
    }
    const m = measured[bi];
    const atomicKind = (x) => x?.kind === "table" || x?.kind === "equation" || x?.kind === "custom" || x?.kind === "shape" && x.block.anchor === void 0 || x?.kind === "image" && x.block.anchor === void 0;
    const prevAtomic = atomicKind(measured[bi - 1]);
    const nextAtomic = atomicKind(measured[bi + 1]);
    if (m.kind === "image") {
      if (m.block.anchor) {
        if (deferToCarrier(m.block, bi)) pendingAnchors.push({ block: m.block, y, page });
        else placeImage(m.block);
        continue;
      }
      if (!prevAtomic) y += ATOMIC_GAP;
      for (const f of floats) if (f.bottom > y) y = f.bottom;
      placeImage(m.block);
      if (!nextAtomic && (m.block.wrap !== "square" || m.block.align === "center")) y += ATOMIC_GAP;
      continue;
    }
    if (m.kind === "shape") {
      if (m.block.anchor) {
        if (deferToCarrier(m.block, bi)) pendingAnchors.push({ block: m.block, y, page });
        else placeShape(m.block);
        continue;
      }
      if (!prevAtomic) y += ATOMIC_GAP;
      for (const f of floats) if (f.bottom > y) y = f.bottom;
      placeShape(m.block);
      if (!nextAtomic && m.block.wrap !== "square") y += ATOMIC_GAP;
      continue;
    }
    if (m.kind === "equation") {
      if (!prevAtomic) y += ATOMIC_GAP;
      for (const f of floats) if (f.bottom > y) y = f.bottom;
      placeEquation(m.block, m.box);
      if (!nextAtomic) y += ATOMIC_GAP;
      continue;
    }
    if (m.kind === "custom") {
      if (!prevAtomic) y += ATOMIC_GAP;
      for (const f of floats) if (f.bottom > y) y = f.bottom;
      placeCustom(m.block, m.height);
      if (!nextAtomic) y += ATOMIC_GAP;
      continue;
    }
    if (m.kind === "table") {
      if (!prevAtomic) y += ATOMIC_GAP;
      for (const f of floats) if (f.bottom > y) y = f.bottom;
      placeTableChunked(m);
      if (!nextAtomic) y += ATOMIC_GAP;
      continue;
    }
    const { block, lines } = m;
    if (block.style.pageBreakBefore === true && (page.blocks.length > 0 || colIdx > 0)) hardPage();
    else if (block.style.columnBreakBefore === true && colHasContent()) newPage();
    const suppressBefore = csSuppresses(m, measured[bi - 1]);
    const suppressAfter = csSuppresses(m, measured[bi + 1]);
    if (!suppressBefore) y += block.style.spaceBeforePx;
    if (y >= bottomY() && colHasContent()) newPage();
    if (floatsActiveAt(y)) {
      y += paraBorderReserveTop(block.style);
      placeParagraphFloating(block);
      y += paraBorderReserveBottom(block.style);
      if (!suppressAfter) y += block.style.spaceAfterPx;
      continue;
    }
    if (block.style.keepWithNext === true && measured[bi + 1] !== void 0 && colHasContent()) {
      let yy = y + totalHeight(lines) + (suppressAfter ? 0 : block.style.spaceAfterPx);
      let ok = yy <= bottomY();
      for (let k = bi + 1; ok; k++) {
        const m2 = measured[k];
        if (m2 === void 0) break;
        if (m2.kind !== "para") {
          const firstUnit = m2.kind === "table" ? m2.rows[0]?.height ?? m2.height : m2.height;
          if (yy + ATOMIC_GAP + firstUnit > bottomY()) ok = false;
          break;
        }
        if (!csSuppresses(m2, measured[k - 1])) yy += m2.block.style.spaceBeforePx;
        const afterGap = csSuppresses(m2, measured[k + 1]) ? 0 : m2.block.style.spaceAfterPx;
        const inChain = m2.block.style.keepWithNext === true && measured[k + 1] !== void 0;
        if (inChain || m2.block.style.keepLinesTogether === true) {
          const h = totalHeight(m2.lines);
          if (yy + h > bottomY()) {
            ok = false;
            break;
          }
          yy += h + afterGap;
          if (!inChain) break;
          continue;
        }
        if (measured[k + 1] !== void 0 && m2.block.runs.every((r) => r.text.trim().length === 0)) {
          const h = totalHeight(m2.lines);
          if (yy + h > bottomY()) {
            ok = false;
            break;
          }
          yy += h + afterGap;
          continue;
        }
        let fit = 0;
        let fy = yy;
        while (fit < m2.lines.length && fy + m2.lines[fit].height <= bottomY()) {
          fy += m2.lines[fit].height;
          fit++;
        }
        let take = fit;
        if (fit < m2.lines.length && m2.block.style.widowControl !== false) {
          if (m2.lines.length - take === 1) take -= WIDOW_MIN - 1;
          if (take < ORPHAN_MIN) take = 0;
        }
        if (take <= 0) ok = false;
        break;
      }
      if (!ok) newPage();
    }
    y += paraBorderReserveTop(block.style);
    placeParagraph(block, lines);
    y += paraBorderReserveBottom(block.style);
    if (!suppressAfter) y += block.style.spaceAfterPx;
  }
  flushPendingAnchors();
  if (pageSections.some((s) => s.lineNumbering)) {
    const font = charStyleToFont(LINE_NUMBER_STYLE);
    let counter = 1;
    let started = false;
    let prevSection = null;
    for (const pg of pages) {
      const s = pageSections[pg.index];
      const ln = s.lineNumbering;
      if (!ln) {
        prevSection = s;
        continue;
      }
      const start = ln.start ?? 1;
      const countBy = Math.max(1, Math.round(ln.countBy ?? 1));
      const restart = ln.restart ?? "newPage";
      if (restart === "newPage") counter = start;
      else if (restart === "newSection") {
        if (s !== prevSection) counter = start;
      } else if (!started) counter = start;
      started = true;
      const rightEdge = pg.marginPx.left - (ln.distancePx ?? LINE_NUMBER_DISTANCE);
      const labels = [];
      for (const b of pg.blocks) {
        if (b.lines.length === 0 || b.image || b.table || b.equation) continue;
        for (const line of b.lines) {
          if (counter % countBy === 0) {
            const text = String(counter);
            labels.push({
              x: rightEdge - measureTextWidth(text, font),
              baseline: b.y + line.y + line.ascent,
              text,
              style: LINE_NUMBER_STYLE
            });
          }
          counter++;
        }
      }
      if (labels.length > 0) pg.lineNumbers = labels;
      prevSection = s;
    }
  }
  for (const pg of pages) {
    const ids = pageNotes[pg.index];
    if (!ids || ids.length === 0) continue;
    const ps = pageSections[pg.index];
    applySection(ps);
    let ny = contentBottom - pageReserved[pg.index];
    pg.footnoteRuleY = ny + 4;
    ny += FN_SEP;
    const nx = ps.marginPx.left;
    for (const id of ids) {
      const m = noteMeasure(id);
      if (!m) continue;
      let first = true;
      for (const np of m.paras) {
        ny += np.p.style.spaceBeforePx;
        const placed = {
          blockId: np.p.id,
          x: nx + FN_INDENT,
          y: ny,
          firstLineIndex: 0,
          lines: np.lines
        };
        if (first && np.p.runs[0]) {
          placed.marker = { text: `${noteNumbers.get(id) ?? "\u2022"}.`, style: np.p.runs[0].style, x: nx };
          first = false;
        }
        const noteDecor = paraDecorFor(
          np.p.style,
          contentWidth - FN_INDENT - np.p.style.indentLeftPx - (np.p.style.indentRightPx ?? 0),
          totalHeight(np.lines)
        );
        if (noteDecor) placed.paraDecor = noteDecor;
        pg.blocks.push(placed);
        ny += totalHeight(np.lines) + np.p.style.spaceAfterPx;
      }
    }
  }
  const ens = doc.endnotes ?? {};
  if (Object.keys(ens).length > 0) {
    const enRefs = [];
    const seenEn = /* @__PURE__ */ new Set();
    const collectEn = (blocks) => {
      for (const b of blocks) {
        if (b.kind === "paragraph") {
          for (const r of b.runs) {
            const id = r.style.endnoteRef;
            if (id && ens[id] && !seenEn.has(id)) {
              seenEn.add(id);
              enRefs.push([id, r.text]);
            }
          }
        } else if (b.kind === "table") {
          for (const row of b.rows) for (const cell of row.cells) collectEn(cell.blocks);
        }
      }
    };
    collectEn(doc.blocks);
    if (enRefs.length > 0) {
      applySection(sections[sections.length - 1].props);
      const enWidth = Math.max(40, contentWidth - FN_INDENT);
      const enx = sec.marginPx.left;
      let epage = pages[pages.length - 1];
      const newEndnotePage = () => {
        epage = mkPage();
        delete epage.columnSeparatorsX;
        pages.push(epage);
        pageNotes.push([]);
        pageReserved.push(0);
      };
      if (epage.blocks.length > 0) newEndnotePage();
      else delete epage.columnSeparatorsX;
      let ey = epage.contentTopPx;
      epage.endnoteRuleY = ey + 4;
      ey += FN_SEP;
      for (const [id, numText] of enRefs) {
        let first = true;
        for (const p of ens[id]) {
          const lines = getLines(p, enWidth);
          if (ey + p.style.spaceBeforePx + totalHeight(lines) > epage.contentBottomPx && epage.blocks.length > 0) {
            newEndnotePage();
            ey = epage.contentTopPx;
          }
          ey += p.style.spaceBeforePx;
          const placed = {
            blockId: p.id,
            x: enx + FN_INDENT,
            y: ey,
            firstLineIndex: 0,
            lines
          };
          if (first && p.runs[0]) {
            placed.marker = { text: `${numText}.`, style: p.runs[0].style, x: enx };
            first = false;
          }
          const noteDecor = paraDecorFor(
            p.style,
            contentWidth - FN_INDENT - p.style.indentLeftPx - (p.style.indentRightPx ?? 0),
            totalHeight(lines)
          );
          if (noteDecor) placed.paraDecor = noteDecor;
          epage.blocks.push(placed);
          ey += totalHeight(lines) + p.style.spaceAfterPx;
        }
      }
    }
  }
  const reorderAnchoredLayers = (blocks) => {
    for (const b of blocks) {
      if (b.table) for (const row of b.table.rows) for (const cell of row.cells) cell.blocks = reorderAnchoredLayers(cell.blocks);
    }
    const anchoredLayer = (b) => b.image?.behind || b.image?.front ? b.image : b.shape?.behind || b.shape?.front ? b.shape : void 0;
    if (!blocks.some((b) => anchoredLayer(b))) return blocks;
    const layer = (b) => {
      const a = anchoredLayer(b);
      return a?.behind ? 0 : a?.front ? 2 : 1;
    };
    return blocks.map((b, i) => ({ b, i })).sort((p, q) => {
      const dl = layer(p.b) - layer(q.b);
      if (dl !== 0) return dl;
      if (layer(p.b) !== 1) {
        const dz = (anchoredLayer(p.b).z ?? 0) - (anchoredLayer(q.b).z ?? 0);
        if (dz !== 0) return dz;
      }
      return p.i - q.i;
    }).map((x) => x.b);
  };
  for (const pg of pages) pg.blocks = reorderAnchoredLayers(pg.blocks);
  const pageNumbers = [];
  {
    let n = 0;
    for (let i = 0; i < pages.length; i++) {
      const s = pageSections[i];
      const firstOfSection = i === 0 || pageSections[i - 1] !== s;
      if (firstOfSection && s.pageNumberStart !== void 0) n = s.pageNumberStart;
      else n++;
      pageNumbers.push(n);
      pages[i].number = n;
    }
  }
  const fieldDefs = doc.fields;
  if (fieldDefs) {
    const isPageNumField = (fid) => {
      if (fid === void 0) return false;
      const def = fieldDefs[fid];
      const t = def && def.kind === "builtin" ? def.spec?.type : void 0;
      return t === "PAGE" || t === "NUMPAGES";
    };
    const resolveLineTokens = (line, pageNum) => {
      let dx = 0;
      for (const frag of line.fragments) {
        if (dx !== 0) frag.x += dx;
        if (!isPageNumField(frag.style.fieldId)) continue;
        const sub = substituteTokens(frag.text, pageNum, pages.length);
        if (sub === frag.text) continue;
        const modelLen = frag.endOffset - frag.startOffset;
        const oldWidth = frag.width;
        frag.text = sub;
        frag.width = measureTextWidth(sub, charStyleToFont(frag.style));
        frag.offsetMap = Array.from({ length: sub.length + 1 }, (_v, i) => i === sub.length ? modelLen : 0);
        dx += frag.width - oldWidth;
      }
    };
    const lineHasPageField = (line) => line.fragments.some((f) => isPageNumField(f.style.fieldId));
    const resolveBlockTokens = (b, pageNum) => {
      let out = null;
      for (let i = 0; i < b.lines.length; i++) {
        const line = b.lines[i];
        if (!lineHasPageField(line)) continue;
        const copy = { ...line, fragments: line.fragments.map((f) => ({ ...f })) };
        resolveLineTokens(copy, pageNum);
        (out ??= b.lines.slice())[i] = copy;
      }
      if (out) b.lines = out;
      if (b.table) for (const row of b.table.rows) for (const cell of row.cells) for (const cb of cell.blocks) resolveBlockTokens(cb, pageNum);
    };
    for (const pg of pages) for (const b of pg.blocks) resolveBlockTokens(b, pageNumbers[pg.index]);
  }
  if (tocPlacements.size > 0) {
    const firstPageOf = /* @__PURE__ */ new Map();
    const mapPage = (blocks, num) => {
      for (const b of blocks) {
        if (!firstPageOf.has(b.blockId)) firstPageOf.set(b.blockId, num);
        if (b.table) for (const row of b.table.rows) for (const cell of row.cells) mapPage(cell.blocks, num);
      }
    };
    for (const pg of pages) mapPage(pg.blocks, pageNumbers[pg.index]);
    for (const rec of tocPlacements.values()) {
      const target = rec.para.style.tocEntry.targetId;
      const num = firstPageOf.get(target);
      if (num === void 0) continue;
      const style = rec.para.runs[0]?.style;
      if (!style || rec.chunk.lines.length === 0) continue;
      const numText = String(num);
      rec.chunk.toc = {
        numText,
        numX: rec.rightEdge - measureTextWidth(numText, charStyleToFont(style)),
        lineIndex: rec.chunk.lines.length - 1,
        style,
        targetId: target
      };
    }
  }
  const pickBand = (ps, kind, firstOfSection, even) => {
    const first = kind === "header" ? ps.headerFirst : ps.footerFirst;
    const evenB = kind === "header" ? ps.headerEven : ps.footerEven;
    if (firstOfSection && first) return { blocks: first, source: kind === "header" ? "headerFirst" : "footerFirst" };
    if (even && evenB) return { blocks: evenB, source: kind === "header" ? "headerEven" : "footerEven" };
    const base = ps[kind];
    return base ? { blocks: base, source: kind } : null;
  };
  if (pageSections.some((s) => BAND_KEYS.some((k) => s[k]))) {
    const bandCache = new PrepareCache();
    for (const pg of pages) {
      const ps = pageSections[pg.index];
      const cw = ps.pageWidthPx - ps.marginPx.left - ps.marginPx.right;
      const cx = ps.marginPx.left;
      const firstOfSection = pg.index === 0 || pageSections[pg.index - 1] !== ps;
      const pageNum = pageNumbers[pg.index];
      const even = pageNum % 2 === 0;
      const header = pickBand(ps, "header", firstOfSection, even);
      if (header) {
        const raw = rawBand === "header";
        const band = layoutBandCached(header.blocks, cw, cx, pageNum, pages.length, bandCache, raw);
        const y0 = headerBandTop(ps, band.height);
        pg.header = band.placed.map((b) => shiftPlaced(b, y0));
        pg.headerSource = header.source;
      }
      const footer = pickBand(ps, "footer", firstOfSection, even);
      if (footer) {
        const raw = rawBand === "footer";
        const band = layoutBandCached(footer.blocks, cw, cx, pageNum, pages.length, bandCache, raw);
        const y0 = footerBandTop(ps, band.height);
        pg.footer = band.placed.map((b) => shiftPlaced(b, y0));
        pg.footerSource = footer.source;
      }
    }
  }
  return {
    pages,
    pageWidthPx: doc.section.pageWidthPx,
    pageHeightPx: doc.section.pageHeightPx,
    marginPx: doc.section.marginPx
  };
}
function formatPageNumber(n, fmt) {
  switch (fmt) {
    case "roman":
      return formatListNumber(n, "lowerRoman");
    case "Roman":
      return formatListNumber(n, "upperRoman");
    case "alpha":
      return formatListNumber(n, "lowerLetter");
    case "Alpha":
      return formatListNumber(n, "upperLetter");
    default:
      return String(n);
  }
}
function substituteTokens(s, page, pages) {
  return s.replace(/\{page(?::(roman|Roman|alpha|Alpha))?\}/g, (_, fmt) => formatPageNumber(page, fmt)).replace(/\{pages\}/g, String(pages)).replace(/\{date\}/g, () => (/* @__PURE__ */ new Date()).toLocaleDateString()).replace(/\{time\}/g, () => (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
}
function blockTexts(blocks) {
  const out = [];
  const visit = (bs) => {
    for (const b of bs) {
      if (b.kind === "paragraph") for (const r of b.runs) out.push(r.text);
      else if (b.kind === "table") for (const row of b.rows) for (const cell of row.cells) visit(cell.blocks);
    }
  };
  visit(blocks);
  return out;
}
function substituteBlock(b, page, pages) {
  const subPara = (p) => {
    if (!p.runs.some((r) => r.text.includes("{"))) return p;
    return {
      ...p,
      id: `${p.id}@p${page}`,
      // per-page identity keeps the band prepare-cache honest
      runs: p.runs.map((r) => ({ ...r, text: substituteTokens(r.text, page, pages) }))
    };
  };
  if (b.kind === "paragraph") return subPara(b);
  if (b.kind === "table") {
    return {
      ...b,
      rows: b.rows.map((row) => ({
        cells: row.cells.map((cell) => ({
          ...cell,
          blocks: cell.blocks.map((cb) => cb.kind === "paragraph" ? subPara(cb) : cb)
        }))
      }))
    };
  }
  return b;
}
function layoutBand(blocks, width, originX, pageNum, pageCount, bandCache, rawMode) {
  const getBandLines = (p, w) => paragraphLines(p, w, bandCache);
  const placed = [];
  let y = 0;
  for (const original of blocks) {
    const b = rawMode ? original : substituteBlock(original, pageNum, pageCount);
    if (b.kind === "paragraph") {
      y += b.style.spaceBeforePx;
      const lines = getBandLines(b, width);
      const bandPara = { blockId: b.id, x: originX + b.style.indentLeftPx, y, firstLineIndex: 0, lines };
      const bandDecor = paraDecorFor(b.style, width - b.style.indentLeftPx - (b.style.indentRightPx ?? 0), totalLinesHeight(lines));
      if (bandDecor) bandPara.paraDecor = bandDecor;
      placed.push(bandPara);
      y += totalLinesHeight(lines) + b.style.spaceAfterPx;
    } else if (b.kind === "image") {
      const slack = width - b.widthPx;
      const x = originX + (b.align === "center" ? slack / 2 : b.align === "right" ? slack : 0);
      placed.push({
        blockId: b.id,
        x,
        y,
        firstLineIndex: 0,
        lines: [],
        image: { src: b.src, width: b.widthPx, height: b.heightPx, ...b.crop ? { crop: b.crop } : {}, ...b.rotation ? { rotation: b.rotation } : {} }
      });
      y += b.heightPx;
    } else if (b.kind === "equation") {
      const box = eqBox(b);
      const align = b.align ?? "center";
      const slack = width - box.width;
      const x = originX + (align === "center" ? slack / 2 : align === "right" ? slack : 0);
      placed.push({ blockId: b.id, x, y, firstLineIndex: 0, lines: [], equation: { box, width: box.width, height: box.ascent + box.descent, baseline: box.ascent } });
      y += box.ascent + box.descent;
    } else if (b.kind === "custom") {
      const h = measureCustom(b, width);
      placed.push({ blockId: b.id, x: originX, y, firstLineIndex: 0, lines: [], custom: { customType: b.customType, data: b.data, width, height: h } });
      y += h;
    } else if (b.kind === "shape") {
      const slack = width - b.widthPx;
      const x = originX + (b.align === "center" ? slack / 2 : b.align === "right" ? slack : 0);
      placed.push({ blockId: b.id, x, y, firstLineIndex: 0, lines: [], shape: placedShapeOf(b) });
      y += b.heightPx;
    } else {
      const m = measureTable(b, width, getBandLines, EMPTY_LIST_CTX);
      placed.push(placeTable(b, m.rows, m.colWidths, originX + m.xOffset, y, m.tableWidth, 0, EMPTY_LIST_CTX));
      y += m.height;
    }
  }
  return { placed, height: y };
}
var SHAPE_TEXT_INSET_X = 9.6;
var SHAPE_TEXT_INSET_Y = 4.8;
function bandContentBottom(blocks) {
  let bottom = 0;
  for (const pb of blocks) {
    for (const l of pb.lines) bottom = Math.max(bottom, pb.y + l.y + l.height);
    if (pb.image) bottom = Math.max(bottom, pb.y + pb.image.height);
    if (pb.shape) bottom = Math.max(bottom, pb.y + pb.shape.height);
    if (pb.equation) bottom = Math.max(bottom, pb.y + pb.equation.height);
    if (pb.table) for (const row of pb.table.rows) for (const cell of row.cells) bottom = Math.max(bottom, bandContentBottom(cell.blocks));
  }
  return bottom;
}
function placedShapeOf(sb, width = sb.widthPx, height = sb.heightPx) {
  const shape = { preset: sb.geometry.preset, width, height };
  if (sb.group) {
    const g = sb.group;
    const sx = g.childExtentXPx > 0 ? width / g.childExtentXPx : 1;
    const sy = g.childExtentYPx > 0 ? height / g.childExtentYPx : 1;
    shape.children = g.children.map((c) => {
      const cw = c.shape.widthPx * sx;
      const ch = c.shape.heightPx * sy;
      return {
        x: (c.xPx - g.childOffsetXPx) * sx,
        y: (c.yPx - g.childOffsetYPx) * sy,
        shape: placedShapeOf(c.shape, cw, ch)
      };
    });
    if (sb.rotation) shape.rotation = sb.rotation;
    return shape;
  }
  if (sb.geometry.custom) shape.custom = sb.geometry.custom;
  if (sb.geometry.adjust) shape.adjust = sb.geometry.adjust;
  if (sb.fill) shape.fill = sb.fill;
  if (sb.stroke) shape.stroke = sb.stroke;
  if (sb.rotation) shape.rotation = sb.rotation;
  if (sb.text && sb.text.blocks.length > 0) {
    const innerW = Math.max(1, width - 2 * SHAPE_TEXT_INSET_X);
    const { placed, height: textH } = layoutBand(sb.text.blocks, innerW, 0, 1, 1, new PrepareCache(), true);
    const avail = height - 2 * SHAPE_TEXT_INSET_Y;
    const offsetY = SHAPE_TEXT_INSET_Y + Math.max(0, (avail - textH) / 2);
    const clipped = offsetY + bandContentBottom(placed) > height + 0.5;
    shape.text = { blocks: placed, offsetX: SHAPE_TEXT_INSET_X, offsetY, ...clipped ? { overflow: true } : {} };
  }
  return shape;
}
function shiftPlaced(p, dy) {
  const out = { ...p, y: p.y + dy };
  if (p.table) {
    out.table = {
      ...p.table,
      y: p.table.y + dy,
      rows: p.table.rows.map((row) => ({
        ...row,
        y: row.y + dy,
        cells: row.cells.map((cell) => ({
          ...cell,
          y: cell.y + dy,
          blocks: cell.blocks.map((cb) => shiftPlaced(cb, dy))
        }))
      }))
    };
  }
  return out;
}
var ATOMIC_GAP = 12;
var DEFAULT_CELL_MARGIN = { top: 0, right: 7.2, bottom: 0, left: 7.2 };
var cellMargin = (c) => c.margin ?? DEFAULT_CELL_MARGIN;
var AUTOFIT_NATURAL_W = 1e6;
var AUTOFIT_MIN_COL = 16;
function lineContentWidth(l) {
  let w = 0;
  for (const f of l.fragments) w += f.width;
  return w;
}
function paragraphExtent(p, getLines, width) {
  let m = 0;
  for (const l of getLines(p, width)) m = Math.max(m, lineContentWidth(l));
  return m;
}
function blockMinMax(b, listCtx, getLines, available) {
  if (b.kind === "paragraph") {
    const indent = b.style.indentLeftPx + listCtx.indentOf(b) + (b.style.indentRightPx ?? 0);
    return {
      min: paragraphExtent(b, getLines, 1) + indent,
      max: paragraphExtent(b, getLines, AUTOFIT_NATURAL_W) + indent
    };
  }
  if (b.kind === "image") {
    if (b.anchor) return { min: 0, max: 0 };
    return { min: b.widthPx, max: b.widthPx };
  }
  if (b.kind === "shape") return { min: b.widthPx, max: b.widthPx };
  if (b.kind === "equation") {
    const w = eqBox(b).width;
    return { min: w, max: w };
  }
  if (b.kind === "custom") return { min: 0, max: 0 };
  const cols = autofitColMinMax(b, listCtx, getLines, available);
  return {
    min: cols.reduce((s, c) => s + c.min, 0),
    max: cols.reduce((s, c) => s + c.max, 0)
  };
}
function cellMinMax(cell, listCtx, getLines, available) {
  const mgn = cellMargin(cell);
  const pad = mgn.left + mgn.right;
  const rot = cellRotation(cell.textDirection);
  if (rot) {
    let cross = 0;
    for (const b of cell.blocks) {
      if (b.kind === "paragraph") {
        cross += b.style.spaceBeforePx + totalLinesHeight(getLines(b, AUTOFIT_NATURAL_W)) + b.style.spaceAfterPx;
      } else if (b.kind === "image") {
        if (!b.anchor) cross += b.heightPx + CELL_BLOCK_GAP;
      } else if (b.kind === "shape") {
        if (!b.anchor) cross += b.heightPx + CELL_BLOCK_GAP;
      } else if (b.kind === "equation") {
        const box = eqBox(b);
        cross += box.ascent + box.descent + CELL_BLOCK_GAP;
      } else if (b.kind === "custom") {
        cross += measureCustom(b, available) + CELL_BLOCK_GAP;
      } else {
        cross += measureTable(b, available, getLines, listCtx).height + CELL_BLOCK_GAP;
      }
    }
    let w = cross + pad;
    const prefR = cell.preferredWidth;
    if (prefR) {
      const prefPx = prefR.type === "pct" ? prefR.px * available : prefR.px;
      if (prefPx > w) w = prefPx;
    }
    return { min: w, max: w };
  }
  let min = 0;
  let max = 0;
  for (const b of cell.blocks) {
    const mm = blockMinMax(b, listCtx, getLines, available);
    if (mm.min > min) min = mm.min;
    if (mm.max > max) max = mm.max;
  }
  min += pad;
  max += pad;
  const pref = cell.preferredWidth;
  if (pref) {
    const prefPx = pref.type === "pct" ? pref.px * available : pref.px;
    if (prefPx > min) min = prefPx;
    if (prefPx > max) max = prefPx;
  }
  return { min, max };
}
function distributeDemand(arr, cols, demand) {
  let cur = 0;
  for (const c of cols) cur += arr[c];
  if (demand <= cur) return;
  const extra = demand - cur;
  let wsum = 0;
  for (const c of cols) wsum += arr[c] + 1;
  for (const c of cols) arr[c] += extra * ((arr[c] + 1) / wsum);
}
function autofitColMinMax(t, listCtx, getLines, available) {
  const ncols = effectiveFractions(t).length;
  const colMin = new Array(ncols).fill(0);
  const colMax = new Array(ncols).fill(0);
  const spans = [];
  const rowsRemaining = new Array(ncols).fill(0);
  for (const row of t.rows) {
    let col = 0;
    for (const cell of row.cells) {
      while (col < ncols && rowsRemaining[col] > 0) col++;
      const span = Math.max(1, cell.colSpan ?? 1);
      const rowSpan = Math.max(1, cell.rowSpan ?? 1);
      const colStart = col;
      const mm = cellMinMax(cell, listCtx, getLines, available);
      if (span === 1) {
        if (colStart < ncols) {
          if (mm.min > colMin[colStart]) colMin[colStart] = mm.min;
          if (mm.max > colMax[colStart]) colMax[colStart] = mm.max;
        }
      } else {
        const cols = [];
        for (let k = 0; k < span && colStart + k < ncols; k++) cols.push(colStart + k);
        if (cols.length > 0) spans.push({ colStart, cols, mm });
      }
      if (rowSpan > 1) for (let k = 0; k < span && colStart + k < ncols; k++) rowsRemaining[colStart + k] = rowSpan;
      col = colStart + span;
    }
    for (let c = 0; c < ncols; c++) if (rowsRemaining[c] > 0) rowsRemaining[c]--;
  }
  spans.sort((a, b) => a.cols.length - b.cols.length);
  for (const s of spans) {
    distributeDemand(colMin, s.cols, s.mm.min);
    distributeDemand(colMax, s.cols, s.mm.max);
  }
  const out = [];
  for (let c = 0; c < ncols; c++) {
    const min = Math.max(AUTOFIT_MIN_COL, colMin[c]);
    out.push({ min, max: Math.max(min, colMax[c]) });
  }
  return out;
}
function solveColumns(perCol, available, mode) {
  const ncols = perCol.length;
  if (ncols === 0) return [];
  const min = perCol.map((c) => c.min);
  const max = perCol.map((c) => c.max);
  const sumMin = min.reduce((s, v) => s + v, 0);
  const sumMax = max.reduce((s, v) => s + v, 0);
  if (sumMax <= available) {
    if (mode === "autofitWindow") {
      const slack = available - sumMax;
      const wsum = sumMax > 0 ? sumMax : ncols;
      return max.map((m) => m + slack * ((sumMax > 0 ? m : 1) / wsum));
    }
    return max.slice();
  }
  if (sumMin < available) {
    const slack = available - sumMin;
    const span = sumMax - sumMin;
    return min.map((mn, i) => mn + (span > 0 ? slack * ((max[i] - mn) / span) : slack / ncols));
  }
  return min.slice();
}
var CELL_BLOCK_GAP = 4;
function cellRotation(dir) {
  switch (dir) {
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
var cellRotAngle = (rot) => rot === "cw" ? Math.PI / 2 : -Math.PI / 2;
var EMPTY_LIST_CTX = { indentOf: () => 0, markers: /* @__PURE__ */ new Map() };
function measureTable(t, contentWidth, getLines, listCtx) {
  const mode = t.widthMode ?? "fixed";
  let colWidths;
  if (mode === "fixed") {
    const fracs = effectiveFractions(t);
    const target = resolveTableWidth(t.preferredWidth, contentWidth, fracs.length);
    colWidths = fracs.map((f) => f * target);
  } else {
    const perCol = autofitColMinMax(t, listCtx, getLines, contentWidth);
    colWidths = solveColumns(perCol, contentWidth, mode);
  }
  const ncols = colWidths.length;
  const rowsRemaining = new Array(ncols).fill(0);
  const rows = t.rows.map((row) => {
    let col = 0;
    const cells = row.cells.map((cell) => {
      while (col < ncols && rowsRemaining[col] > 0) col++;
      const span = Math.max(1, cell.colSpan ?? 1);
      const rowSpan = Math.max(1, cell.rowSpan ?? 1);
      const colStart = col;
      let width = 0;
      for (let k = 0; k < span; k++) width += colWidths[col + k] ?? colWidths[ncols - 1] ?? 40;
      if (rowSpan > 1) for (let k = 0; k < span && col + k < ncols; k++) rowsRemaining[col + k] = rowSpan;
      col += span;
      const mgn = cellMargin(cell);
      const innerWidth = Math.max(8, width - mgn.left - mgn.right);
      const rot = cellRotation(cell.textDirection);
      if (rot) {
        let flow = 0;
        const rotItems = cell.blocks.map((b) => {
          if (b.kind === "paragraph") {
            const lines = getLines(b, AUTOFIT_NATURAL_W);
            let w = 0;
            for (const l of lines) w = Math.max(w, lineContentWidth(l));
            flow = Math.max(flow, w + b.style.indentLeftPx + listCtx.indentOf(b) + (b.style.indentRightPx ?? 0));
            return { kind: "para", block: b, lines };
          }
          if (b.kind === "image") {
            if (b.anchor) return { kind: "image", block: b, width: b.widthPx, height: b.heightPx };
            flow = Math.max(flow, b.widthPx + CELL_BLOCK_GAP);
            return { kind: "image", block: b, width: b.widthPx, height: b.heightPx };
          }
          if (b.kind === "shape") {
            if (b.anchor) return { kind: "shape", block: b, width: b.widthPx, height: b.heightPx };
            flow = Math.max(flow, b.widthPx + CELL_BLOCK_GAP);
            return { kind: "shape", block: b, width: b.widthPx, height: b.heightPx };
          }
          if (b.kind === "equation") {
            const box = eqBox(b);
            flow = Math.max(flow, box.width + CELL_BLOCK_GAP);
            return { kind: "equation", block: b, box, width: box.width, height: box.ascent + box.descent };
          }
          if (b.kind === "custom") {
            const ch = measureCustom(b, innerWidth);
            flow = Math.max(flow, innerWidth + CELL_BLOCK_GAP);
            return { kind: "custom", block: b, width: innerWidth, height: ch };
          }
          const m = measureTable(b, innerWidth, getLines, listCtx);
          flow = Math.max(flow, m.tableWidth + CELL_BLOCK_GAP);
          return { kind: "table", block: b, ...m };
        });
        return { cell, items: rotItems, height: flow + mgn.top + mgn.bottom, width, colStart, rowSpan, rot };
      }
      let h = 0;
      const items = cell.blocks.map((b) => {
        if (b.kind === "paragraph") {
          const avail = innerWidth - b.style.indentLeftPx - listCtx.indentOf(b) - (b.style.indentRightPx ?? 0);
          const lines = getLines(b, Math.max(8, avail));
          h += b.style.spaceBeforePx + totalLinesHeight(lines) + b.style.spaceAfterPx;
          return { kind: "para", block: b, lines };
        }
        if (b.kind === "image") {
          if (b.anchor) return { kind: "image", block: b, width: b.widthPx, height: b.heightPx };
          const scale = Math.min(1, innerWidth / Math.max(1, b.widthPx));
          const w = b.widthPx * scale;
          const ih = b.heightPx * scale;
          h += ih + CELL_BLOCK_GAP;
          return { kind: "image", block: b, width: w, height: ih };
        }
        if (b.kind === "shape") {
          if (b.anchor) return { kind: "shape", block: b, width: b.widthPx, height: b.heightPx };
          const scale = Math.min(1, innerWidth / Math.max(1, b.widthPx));
          const w = b.widthPx * scale;
          const sh = b.heightPx * scale;
          h += sh + CELL_BLOCK_GAP;
          return { kind: "shape", block: b, width: w, height: sh };
        }
        if (b.kind === "equation") {
          const box = eqBox(b);
          const hh = box.ascent + box.descent;
          h += hh + CELL_BLOCK_GAP;
          return { kind: "equation", block: b, box, width: box.width, height: hh };
        }
        if (b.kind === "custom") {
          const ch = measureCustom(b, innerWidth);
          h += ch + CELL_BLOCK_GAP;
          return { kind: "custom", block: b, width: innerWidth, height: ch };
        }
        const m = measureTable(b, innerWidth, getLines, listCtx);
        h += m.height + CELL_BLOCK_GAP;
        return { kind: "table", block: b, ...m };
      });
      return { cell, items, height: h + mgn.top + mgn.bottom, width, colStart, rowSpan };
    });
    for (let c = 0; c < ncols; c++) if (rowsRemaining[c] > 0) rowsRemaining[c]--;
    return { cells, height: 0 };
  });
  const rowHeight = rows.map((r) => Math.max(0, ...r.cells.filter((c) => c.rowSpan === 1).map((c) => c.height)));
  t.rows.forEach((row, ri) => {
    const h = row.props?.height;
    if (!h) return;
    rowHeight[ri] = h.rule === "exact" ? h.value : Math.max(rowHeight[ri], h.value);
  });
  rows.forEach((r, ri) => {
    for (const mc of r.cells) {
      if (mc.rowSpan <= 1) continue;
      const endR = Math.min(rows.length - 1, ri + mc.rowSpan - 1);
      let span = 0;
      for (let rr = ri; rr <= endR; rr++) span += rowHeight[rr];
      if (mc.height > span) rowHeight[endR] += mc.height - span;
    }
  });
  rows.forEach((r, ri) => r.height = rowHeight[ri]);
  const tableWidth = mode === "fixed" && !t.preferredWidth ? contentWidth : colWidths.reduce((s, w) => s + w, 0);
  const xOffset = tableAlignOffset(t.align, contentWidth, tableWidth) + (t.indentPx ?? 0);
  return { rows, colWidths, height: rowHeight.reduce((s, h) => s + h, 0), tableWidth, xOffset };
}
function resolveTableWidth(pref, contentWidth, ncols) {
  if (!pref) return contentWidth;
  const raw = pref.type === "pct" ? pref.value / 100 * contentWidth : pref.value;
  const floor = Math.min(contentWidth, Math.max(1, ncols) * 24);
  return Math.max(floor, Math.min(contentWidth, raw));
}
function tableAlignOffset(align, contentWidth, tableWidth) {
  const slack = contentWidth - tableWidth;
  if (slack <= 0) return 0;
  return align === "center" ? slack / 2 : align === "right" ? slack : 0;
}
function totalLinesHeight(lines) {
  let h = 0;
  for (const l of lines) h += l.height;
  return h;
}
function placeTable(t, rows, colWidths, x, y, width, firstRowIndex, listCtx) {
  const colX = [0];
  for (const w of colWidths) colX.push(colX[colX.length - 1] + w);
  const rowY = [y];
  for (const row of rows) rowY.push(rowY[rowY.length - 1] + row.height);
  const gridWidth = colX[colX.length - 1] ?? 0;
  const placedRows = [];
  for (let lr = 0; lr < rows.length; lr++) {
    const row = rows[lr];
    const ry = rowY[lr];
    const cells = [];
    for (const mc of row.cells) {
      const cxStart = colX[mc.colStart] ?? colX[colX.length - 1];
      const cx = x + (t.bidiVisual ? gridWidth - cxStart - mc.width : cxStart);
      const endLr = Math.min(rows.length - 1, lr + mc.rowSpan - 1);
      const cellHeight = rowY[endLr + 1] - ry;
      const blocks = [];
      const mgn = cellMargin(mc.cell);
      const innerWidth = mc.width - mgn.left - mgn.right;
      if (mc.rot) {
        const innerH = cellHeight - mgn.top - mgn.bottom;
        const angle = cellRotAngle(mc.rot);
        const originX = mc.rot === "cw" ? cx + mgn.left + innerWidth : cx + mgn.left;
        const originY = mc.rot === "cw" ? ry + mgn.top : ry + mgn.top + innerH;
        let ly = 0;
        for (const it of mc.items) {
          if (it.kind === "para") {
            ly += it.block.style.spaceBeforePx;
            const lx = it.block.style.indentLeftPx + listCtx.indentOf(it.block);
            const placedPara = { blockId: it.block.id, x: lx, y: ly, firstLineIndex: 0, lines: it.lines };
            const marker = listCtx.markers.get(it.block.id);
            if (marker) placedPara.marker = { text: marker.text, style: marker.style, x: Math.max(0, lx - marker.hangingPx) };
            const cellDecor = paraDecorFor(
              it.block.style,
              innerH - it.block.style.indentLeftPx - listCtx.indentOf(it.block) - (it.block.style.indentRightPx ?? 0),
              totalLinesHeight(it.lines)
            );
            if (cellDecor) placedPara.paraDecor = cellDecor;
            blocks.push(placedPara);
            ly += totalLinesHeight(it.lines) + it.block.style.spaceAfterPx;
          } else if (it.kind === "image") {
            const anchor = it.block.anchor;
            if (anchor) {
              const placedImage = { src: it.block.src, width: it.block.widthPx, height: it.block.heightPx, z: anchor.z ?? 0, ...it.block.rotation ? { rotation: it.block.rotation } : {} };
              if (anchor.behind) placedImage.behind = true;
              else placedImage.front = true;
              blocks.push({ blockId: it.block.id, x: anchor.offsetXPx, y: anchor.offsetYPx, firstLineIndex: 0, lines: [], image: placedImage });
              continue;
            }
            blocks.push({ blockId: it.block.id, x: 0, y: ly, firstLineIndex: 0, lines: [], image: { src: it.block.src, width: it.width, height: it.height, ...it.block.rotation ? { rotation: it.block.rotation } : {} } });
            ly += it.height + CELL_BLOCK_GAP;
          } else if (it.kind === "equation") {
            blocks.push({ blockId: it.block.id, x: 0, y: ly, firstLineIndex: 0, lines: [], equation: { box: it.box, width: it.width, height: it.height, baseline: it.box.ascent } });
            ly += it.height + CELL_BLOCK_GAP;
          } else if (it.kind === "custom") {
            blocks.push({ blockId: it.block.id, x: 0, y: ly, firstLineIndex: 0, lines: [], custom: { customType: it.block.customType, data: it.block.data, width: it.width, height: it.height } });
            ly += it.height + CELL_BLOCK_GAP;
          } else if (it.kind === "shape") {
            const sAnchor = it.block.anchor;
            if (sAnchor) {
              const ps = placedShapeOf(it.block);
              ps.z = sAnchor.z ?? 0;
              if (sAnchor.behind) ps.behind = true;
              else ps.front = true;
              blocks.push({ blockId: it.block.id, x: sAnchor.offsetXPx, y: sAnchor.offsetYPx, firstLineIndex: 0, lines: [], shape: ps });
              continue;
            }
            blocks.push({ blockId: it.block.id, x: 0, y: ly, firstLineIndex: 0, lines: [], shape: placedShapeOf(it.block, it.width, it.height) });
            ly += it.height + CELL_BLOCK_GAP;
          } else {
            blocks.push(placeTable(it.block, it.rows, it.colWidths, it.xOffset, ly, it.tableWidth, 0, listCtx));
            ly += it.height + CELL_BLOCK_GAP;
          }
        }
        cells.push({
          x: cx,
          y: ry,
          width: mc.width,
          height: cellHeight,
          originRow: firstRowIndex + lr,
          originCol: mc.colStart,
          blocks,
          ...mc.cell.shading !== void 0 ? { shading: mc.cell.shading } : {},
          ...mc.cell.borders !== void 0 ? { borders: mc.cell.borders } : {},
          contentClip: { x: cx + mgn.left, y: ry, width: innerWidth, height: cellHeight },
          rotation: { angle, originX, originY }
        });
        continue;
      }
      const vAlign = mc.cell.vAlign;
      const vSlack = vAlign === "center" || vAlign === "bottom" ? Math.max(0, cellHeight - mc.height) : 0;
      const vOffset = vAlign === "center" ? vSlack / 2 : vAlign === "bottom" ? vSlack : 0;
      let py = ry + mgn.top + vOffset;
      for (const it of mc.items) {
        if (it.kind === "para") {
          py += it.block.style.spaceBeforePx;
          const lx = cx + mgn.left + it.block.style.indentLeftPx + listCtx.indentOf(it.block);
          const placedPara = {
            blockId: it.block.id,
            x: lx,
            y: py,
            firstLineIndex: 0,
            lines: it.lines
            // line.y is already block-relative; coords stay consistent
          };
          const marker = listCtx.markers.get(it.block.id);
          if (marker) {
            placedPara.marker = { text: marker.text, style: marker.style, x: Math.max(cx + 1, lx - marker.hangingPx) };
          }
          const cellDecor = paraDecorFor(
            it.block.style,
            innerWidth - it.block.style.indentLeftPx - listCtx.indentOf(it.block) - (it.block.style.indentRightPx ?? 0),
            totalLinesHeight(it.lines)
          );
          if (cellDecor) placedPara.paraDecor = cellDecor;
          blocks.push(placedPara);
          py += totalLinesHeight(it.lines) + it.block.style.spaceAfterPx;
        } else if (it.kind === "image") {
          const anchor = it.block.anchor;
          if (anchor) {
            const placedImage = {
              src: it.block.src,
              width: it.block.widthPx,
              height: it.block.heightPx,
              z: anchor.z ?? 0,
              ...it.block.rotation ? { rotation: it.block.rotation } : {}
            };
            if (anchor.behind) placedImage.behind = true;
            else placedImage.front = true;
            blocks.push({
              blockId: it.block.id,
              x: cx + mgn.left + anchor.offsetXPx,
              y: ry + mgn.top + anchor.offsetYPx,
              firstLineIndex: 0,
              lines: [],
              image: placedImage
            });
            continue;
          }
          const innerH = cellHeight - mgn.top - mgn.bottom;
          if (mc.items.length === 1 && innerH > it.height + 8) {
            const scale = Math.max(innerWidth / it.block.widthPx, innerH / it.block.heightPx);
            const w = it.block.widthPx * scale;
            const h = it.block.heightPx * scale;
            const ix0 = cx + mgn.left;
            const iy0 = ry + mgn.top;
            blocks.push({
              blockId: it.block.id,
              x: ix0 + (innerWidth - w) / 2,
              y: iy0 + (innerH - h) / 2,
              firstLineIndex: 0,
              lines: [],
              image: { src: it.block.src, width: w, height: h, clip: { x: ix0, y: iy0, width: innerWidth, height: innerH }, ...it.block.rotation ? { rotation: it.block.rotation } : {} }
            });
            py += it.height + CELL_BLOCK_GAP;
          } else {
            const slack = innerWidth - it.width;
            const ix = cx + mgn.left + (it.block.align === "center" ? slack / 2 : it.block.align === "right" ? slack : 0);
            blocks.push({
              blockId: it.block.id,
              x: ix,
              y: py,
              firstLineIndex: 0,
              lines: [],
              image: { src: it.block.src, width: it.width, height: it.height, ...it.block.rotation ? { rotation: it.block.rotation } : {} }
            });
            py += it.height + CELL_BLOCK_GAP;
          }
        } else if (it.kind === "equation") {
          const align = it.block.align ?? "center";
          const slack = innerWidth - it.width;
          const ix = cx + mgn.left + (align === "center" ? slack / 2 : align === "right" ? slack : 0);
          blocks.push({
            blockId: it.block.id,
            x: ix,
            y: py,
            firstLineIndex: 0,
            lines: [],
            equation: { box: it.box, width: it.width, height: it.height, baseline: it.box.ascent }
          });
          py += it.height + CELL_BLOCK_GAP;
        } else if (it.kind === "custom") {
          blocks.push({
            blockId: it.block.id,
            x: cx + mgn.left,
            y: py,
            firstLineIndex: 0,
            lines: [],
            custom: { customType: it.block.customType, data: it.block.data, width: it.width, height: it.height }
          });
          py += it.height + CELL_BLOCK_GAP;
        } else if (it.kind === "shape") {
          const sAnchor = it.block.anchor;
          if (sAnchor) {
            const ps = placedShapeOf(it.block);
            ps.z = sAnchor.z ?? 0;
            if (sAnchor.behind) ps.behind = true;
            else ps.front = true;
            blocks.push({
              blockId: it.block.id,
              x: cx + mgn.left + sAnchor.offsetXPx,
              y: ry + mgn.top + sAnchor.offsetYPx,
              firstLineIndex: 0,
              lines: [],
              shape: ps
            });
            continue;
          }
          const slack = innerWidth - it.width;
          const ix = cx + mgn.left + (it.block.align === "center" ? slack / 2 : it.block.align === "right" ? slack : 0);
          blocks.push({ blockId: it.block.id, x: ix, y: py, firstLineIndex: 0, lines: [], shape: placedShapeOf(it.block, it.width, it.height) });
          py += it.height + CELL_BLOCK_GAP;
        } else {
          blocks.push(placeTable(it.block, it.rows, it.colWidths, cx + mgn.left + it.xOffset, py, it.tableWidth, 0, listCtx));
          py += it.height + CELL_BLOCK_GAP;
        }
      }
      cells.push({
        x: cx,
        y: ry,
        width: mc.width,
        height: cellHeight,
        originRow: firstRowIndex + lr,
        originCol: mc.colStart,
        blocks,
        ...mc.cell.shading !== void 0 ? { shading: mc.cell.shading } : {},
        ...mc.cell.borders !== void 0 ? { borders: mc.cell.borders } : {},
        // Horizontal content band (full cell height): clips over-wide text to the
        // inner box so it never paints onto the border or into the next column.
        contentClip: { x: cx + mgn.left, y: ry, width: innerWidth, height: cellHeight }
      });
    }
    placedRows.push({ y: ry, height: row.height, cells });
  }
  const height = rows.reduce((s, r) => s + r.height, 0);
  return {
    blockId: t.id,
    x,
    y,
    firstLineIndex: firstRowIndex,
    // for tables this is the chunk's first ROW index
    lines: [],
    table: { x, y, width, height, rows: placedRows, colWidths, ...t.bidiVisual ? { bidiVisual: true } : {} }
  };
}

export {
  getBlockType,
  CUSTOM_BLOCK_PLACEHOLDER_H,
  createLayoutEngine
};
//# sourceMappingURL=chunk-VI7S4V7R.js.map
