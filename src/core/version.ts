/**
 * QR Code Version Selection and Capacity Tables
 * Based on ISO/IEC 18004:2015
 */

export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

/**
 * Error correction level to numeric code mapping
 * L = ~7% recovery, M = ~15%, Q = ~25%, H = ~30%
 */
export const EC_LEVEL_MAP: Record<ErrorCorrectionLevel, number> = {
  L: 1, // Low
  M: 0, // Medium
  Q: 3, // Quartile
  H: 2, // High
};

/**
 * Version information structure
 */
export interface VersionInfo {
  version: number;
  size: number; // Matrix size (version * 4 + 17)
  capacity: {
    L: number; // Data capacity in bytes for error correction level L
    M: number;
    Q: number;
    H: number;
  };
  eccCodewordsPerBlock: {
    L: number; // Error correction codewords per block for level L
    M: number;
    Q: number;
    H: number;
  };
  eccBlocks: {
    L: [number, number, number, number][]; // [blocks in group 1, codewords per block, blocks in group 2, codewords per block]
    M: [number, number, number, number][];
    Q: [number, number, number, number][];
    H: [number, number, number, number][];
  };
  alignmentPatterns: number[]; // Center coordinates of alignment patterns
}

/**
 * QR Code version capacity table (versions 1-40)
 * Each version supports different data capacities based on error correction level
 */
export const VERSION_TABLE: VersionInfo[] = [
  // Version 1
  {
    version: 1,
    size: 21,
    capacity: { L: 17, M: 14, Q: 11, H: 7 },
    eccCodewordsPerBlock: { L: 7, M: 10, Q: 13, H: 17 },
    eccBlocks: {
      L: [[1, 19, 0, 0]],
      M: [[1, 16, 0, 0]],
      Q: [[1, 13, 0, 0]],
      H: [[1, 9, 0, 0]],
    },
    alignmentPatterns: [],
  },
  // Version 2
  {
    version: 2,
    size: 25,
    capacity: { L: 32, M: 26, Q: 20, H: 14 },
    eccCodewordsPerBlock: { L: 10, M: 16, Q: 22, H: 28 },
    eccBlocks: {
      L: [[1, 34, 0, 0]],
      M: [[1, 28, 0, 0]],
      Q: [[1, 22, 0, 0]],
      H: [[1, 16, 0, 0]],
    },
    alignmentPatterns: [6, 18],
  },
  // Version 3
  {
    version: 3,
    size: 29,
    capacity: { L: 53, M: 42, Q: 32, H: 24 },
    eccCodewordsPerBlock: { L: 15, M: 26, Q: 18, H: 22 },
    eccBlocks: {
      L: [[1, 55, 0, 0]],
      M: [[1, 44, 0, 0]],
      Q: [[2, 17, 0, 0]],
      H: [[2, 13, 0, 0]],
    },
    alignmentPatterns: [6, 22],
  },
  // Version 4
  {
    version: 4,
    size: 33,
    capacity: { L: 78, M: 62, Q: 46, H: 34 },
    eccCodewordsPerBlock: { L: 20, M: 18, Q: 26, H: 16 },
    eccBlocks: {
      L: [[1, 80, 0, 0]],
      M: [[2, 32, 0, 0]],
      Q: [[2, 24, 0, 0]],
      H: [[4, 9, 0, 0]],
    },
    alignmentPatterns: [6, 26],
  },
  // Version 5
  {
    version: 5,
    size: 37,
    capacity: { L: 106, M: 84, Q: 60, H: 44 },
    eccCodewordsPerBlock: { L: 26, M: 24, Q: 18, H: 22 },
    eccBlocks: {
      L: [[1, 108, 0, 0]],
      M: [[2, 43, 0, 0]],
      Q: [[2, 15, 2, 16]],
      H: [[2, 11, 2, 12]],
    },
    alignmentPatterns: [6, 30],
  },
  // Version 6
  {
    version: 6,
    size: 41,
    capacity: { L: 134, M: 106, Q: 74, H: 58 },
    eccCodewordsPerBlock: { L: 18, M: 16, Q: 24, H: 28 },
    eccBlocks: {
      L: [[2, 68, 0, 0]],
      M: [[4, 27, 0, 0]],
      Q: [[4, 19, 0, 0]],
      H: [[4, 15, 0, 0]],
    },
    alignmentPatterns: [6, 34],
  },
  // Version 7
  {
    version: 7,
    size: 45,
    capacity: { L: 154, M: 122, Q: 86, H: 64 },
    eccCodewordsPerBlock: { L: 20, M: 18, Q: 18, H: 26 },
    eccBlocks: {
      L: [[2, 78, 0, 0]],
      M: [[4, 31, 0, 0]],
      Q: [[2, 14, 4, 15]],
      H: [[4, 13, 1, 14]],
    },
    alignmentPatterns: [6, 22, 38],
  },
  // Version 8
  {
    version: 8,
    size: 49,
    capacity: { L: 192, M: 152, Q: 108, H: 84 },
    eccCodewordsPerBlock: { L: 24, M: 22, Q: 22, H: 26 },
    eccBlocks: {
      L: [[2, 97, 0, 0]],
      M: [[2, 38, 2, 39]],
      Q: [[4, 18, 2, 19]],
      H: [[4, 14, 2, 15]],
    },
    alignmentPatterns: [6, 24, 42],
  },
  // Version 9
  {
    version: 9,
    size: 53,
    capacity: { L: 230, M: 180, Q: 130, H: 98 },
    eccCodewordsPerBlock: { L: 30, M: 22, Q: 20, H: 24 },
    eccBlocks: {
      L: [[2, 116, 0, 0]],
      M: [[3, 36, 2, 37]],
      Q: [[4, 16, 4, 17]],
      H: [[4, 12, 4, 13]],
    },
    alignmentPatterns: [6, 26, 46],
  },
  // Version 10
  {
    version: 10,
    size: 57,
    capacity: { L: 271, M: 213, Q: 151, H: 119 },
    eccCodewordsPerBlock: { L: 18, M: 26, Q: 24, H: 28 },
    eccBlocks: {
      L: [[2, 68, 2, 69]],
      M: [[4, 43, 1, 44]],
      Q: [[6, 19, 2, 20]],
      H: [[6, 15, 2, 16]],
    },
    alignmentPatterns: [6, 28, 50],
  },
  // Version 11
  {
    version: 11,
    size: 61,
    capacity: { L: 321, M: 251, Q: 177, H: 137 },
    eccCodewordsPerBlock: { L: 20, M: 30, Q: 28, H: 24 },
    eccBlocks: {
      L: [[4, 81, 0, 0]],
      M: [[1, 50, 4, 51]],
      Q: [[4, 22, 4, 23]],
      H: [[3, 12, 8, 13]],
    },
    alignmentPatterns: [6, 30, 54],
  },
  // Version 12
  {
    version: 12,
    size: 65,
    capacity: { L: 367, M: 287, Q: 203, H: 155 },
    eccCodewordsPerBlock: { L: 24, M: 22, Q: 26, H: 28 },
    eccBlocks: {
      L: [[2, 92, 2, 93]],
      M: [[6, 36, 2, 37]],
      Q: [[4, 20, 6, 21]],
      H: [[7, 14, 4, 15]],
    },
    alignmentPatterns: [6, 32, 58],
  },
  // Version 13
  {
    version: 13,
    size: 69,
    capacity: { L: 425, M: 331, Q: 241, H: 177 },
    eccCodewordsPerBlock: { L: 26, M: 22, Q: 24, H: 22 },
    eccBlocks: {
      L: [[4, 107, 0, 0]],
      M: [[8, 37, 1, 38]],
      Q: [[8, 20, 4, 21]],
      H: [[12, 11, 4, 12]],
    },
    alignmentPatterns: [6, 34, 62],
  },
  // Version 14
  {
    version: 14,
    size: 73,
    capacity: { L: 458, M: 362, Q: 258, H: 194 },
    eccCodewordsPerBlock: { L: 30, M: 24, Q: 20, H: 24 },
    eccBlocks: {
      L: [[3, 115, 1, 116]],
      M: [[4, 40, 5, 41]],
      Q: [[11, 16, 5, 17]],
      H: [[11, 12, 5, 13]],
    },
    alignmentPatterns: [6, 26, 46, 66],
  },
  // Version 15
  {
    version: 15,
    size: 77,
    capacity: { L: 520, M: 412, Q: 292, H: 220 },
    eccCodewordsPerBlock: { L: 22, M: 24, Q: 30, H: 24 },
    eccBlocks: {
      L: [[5, 87, 1, 88]],
      M: [[5, 41, 5, 42]],
      Q: [[5, 24, 7, 25]],
      H: [[11, 12, 7, 13]],
    },
    alignmentPatterns: [6, 26, 48, 70],
  },
  // Version 16
  {
    version: 16,
    size: 81,
    capacity: { L: 586, M: 450, Q: 322, H: 250 },
    eccCodewordsPerBlock: { L: 24, M: 28, Q: 24, H: 30 },
    eccBlocks: {
      L: [[5, 98, 1, 99]],
      M: [[7, 45, 3, 46]],
      Q: [[15, 19, 2, 20]],
      H: [[3, 15, 13, 16]],
    },
    alignmentPatterns: [6, 26, 50, 74],
  },
  // Version 17
  {
    version: 17,
    size: 85,
    capacity: { L: 644, M: 507, Q: 364, H: 280 },
    eccCodewordsPerBlock: { L: 28, M: 28, Q: 28, H: 28 },
    eccBlocks: {
      L: [[1, 107, 5, 108]],
      M: [[10, 46, 1, 47]],
      Q: [[1, 22, 15, 23]],
      H: [[2, 14, 17, 15]],
    },
    alignmentPatterns: [6, 30, 54, 78],
  },
  // Version 18
  {
    version: 18,
    size: 89,
    capacity: { L: 718, M: 563, Q: 394, H: 310 },
    eccCodewordsPerBlock: { L: 30, M: 26, Q: 28, H: 28 },
    eccBlocks: {
      L: [[5, 120, 1, 121]],
      M: [[9, 43, 4, 44]],
      Q: [[17, 22, 1, 23]],
      H: [[2, 14, 19, 15]],
    },
    alignmentPatterns: [6, 30, 56, 82],
  },
  // Version 19
  {
    version: 19,
    size: 93,
    capacity: { L: 792, M: 627, Q: 442, H: 338 },
    eccCodewordsPerBlock: { L: 28, M: 26, Q: 26, H: 26 },
    eccBlocks: {
      L: [[3, 113, 4, 114]],
      M: [[3, 44, 11, 45]],
      Q: [[17, 21, 4, 22]],
      H: [[9, 13, 16, 14]],
    },
    alignmentPatterns: [6, 30, 58, 86],
  },
  // Version 20
  {
    version: 20,
    size: 97,
    capacity: { L: 845, M: 669, Q: 482, H: 382 },
    eccCodewordsPerBlock: { L: 28, M: 26, Q: 30, H: 28 },
    eccBlocks: {
      L: [[3, 107, 5, 108]],
      M: [[3, 41, 13, 42]],
      Q: [[15, 24, 5, 25]],
      H: [[15, 15, 10, 16]],
    },
    alignmentPatterns: [6, 34, 62, 90],
  },
  // Version 21
  {
    version: 21,
    size: 101,
    capacity: { L: 929, M: 711, Q: 509, H: 403 },
    eccCodewordsPerBlock: { L: 28, M: 26, Q: 28, H: 30 },
    eccBlocks: {
      L: [[4, 116, 4, 117]],
      M: [[17, 42, 0, 0]],
      Q: [[17, 22, 6, 23]],
      H: [[19, 16, 6, 17]],
    },
    alignmentPatterns: [6, 28, 50, 72, 94],
  },
  // Version 22
  {
    version: 22,
    size: 105,
    capacity: { L: 1003, M: 779, Q: 565, H: 439 },
    eccCodewordsPerBlock: { L: 28, M: 28, Q: 30, H: 24 },
    eccBlocks: {
      L: [[2, 111, 7, 112]],
      M: [[17, 46, 0, 0]],
      Q: [[7, 24, 16, 25]],
      H: [[34, 13, 0, 0]],
    },
    alignmentPatterns: [6, 26, 50, 74, 98],
  },
  // Version 23
  {
    version: 23,
    size: 109,
    capacity: { L: 1091, M: 857, Q: 611, H: 461 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[4, 121, 5, 122]],
      M: [[4, 47, 14, 48]],
      Q: [[11, 24, 14, 25]],
      H: [[16, 15, 14, 16]],
    },
    alignmentPatterns: [6, 30, 54, 78, 102],
  },
  // Version 24
  {
    version: 24,
    size: 113,
    capacity: { L: 1171, M: 911, Q: 661, H: 511 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[6, 117, 4, 118]],
      M: [[6, 45, 14, 46]],
      Q: [[11, 24, 16, 25]],
      H: [[30, 16, 2, 17]],
    },
    alignmentPatterns: [6, 28, 54, 80, 106],
  },
  // Version 25
  {
    version: 25,
    size: 117,
    capacity: { L: 1273, M: 997, Q: 715, H: 535 },
    eccCodewordsPerBlock: { L: 26, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[8, 106, 4, 107]],
      M: [[8, 47, 13, 48]],
      Q: [[7, 24, 22, 25]],
      H: [[22, 15, 13, 16]],
    },
    alignmentPatterns: [6, 32, 58, 84, 110],
  },
  // Version 26
  {
    version: 26,
    size: 121,
    capacity: { L: 1367, M: 1059, Q: 751, H: 593 },
    eccCodewordsPerBlock: { L: 28, M: 28, Q: 28, H: 30 },
    eccBlocks: {
      L: [[10, 114, 2, 115]],
      M: [[19, 46, 4, 47]],
      Q: [[28, 22, 6, 23]],
      H: [[33, 16, 4, 17]],
    },
    alignmentPatterns: [6, 30, 58, 86, 114],
  },
  // Version 27
  {
    version: 27,
    size: 125,
    capacity: { L: 1465, M: 1125, Q: 805, H: 625 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[8, 122, 4, 123]],
      M: [[22, 45, 3, 46]],
      Q: [[8, 23, 26, 24]],
      H: [[12, 15, 28, 16]],
    },
    alignmentPatterns: [6, 34, 62, 90, 118],
  },
  // Version 28
  {
    version: 28,
    size: 129,
    capacity: { L: 1525, M: 1190, Q: 868, H: 658 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[3, 117, 10, 118]],
      M: [[3, 45, 23, 46]],
      Q: [[4, 24, 31, 25]],
      H: [[11, 15, 31, 16]],
    },
    alignmentPatterns: [6, 26, 50, 74, 98, 122],
  },
  // Version 29
  {
    version: 29,
    size: 133,
    capacity: { L: 1628, M: 1264, Q: 908, H: 698 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[7, 116, 7, 117]],
      M: [[21, 45, 7, 46]],
      Q: [[1, 23, 37, 24]],
      H: [[19, 15, 26, 16]],
    },
    alignmentPatterns: [6, 30, 54, 78, 102, 126],
  },
  // Version 30
  {
    version: 30,
    size: 137,
    capacity: { L: 1732, M: 1370, Q: 982, H: 742 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[5, 115, 10, 116]],
      M: [[19, 47, 10, 48]],
      Q: [[15, 24, 25, 25]],
      H: [[23, 15, 25, 16]],
    },
    alignmentPatterns: [6, 26, 52, 78, 104, 130],
  },
  // Version 31
  {
    version: 31,
    size: 141,
    capacity: { L: 1840, M: 1452, Q: 1030, H: 790 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[13, 115, 3, 116]],
      M: [[2, 46, 29, 47]],
      Q: [[42, 24, 1, 25]],
      H: [[23, 15, 28, 16]],
    },
    alignmentPatterns: [6, 30, 56, 82, 108, 134],
  },
  // Version 32
  {
    version: 32,
    size: 145,
    capacity: { L: 1952, M: 1538, Q: 1112, H: 842 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[17, 115, 0, 0]],
      M: [[10, 46, 23, 47]],
      Q: [[10, 24, 35, 25]],
      H: [[19, 15, 35, 16]],
    },
    alignmentPatterns: [6, 34, 60, 86, 112, 138],
  },
  // Version 33
  {
    version: 33,
    size: 149,
    capacity: { L: 2068, M: 1628, Q: 1168, H: 898 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[17, 115, 1, 116]],
      M: [[14, 46, 21, 47]],
      Q: [[29, 24, 19, 25]],
      H: [[11, 15, 46, 16]],
    },
    alignmentPatterns: [6, 30, 58, 86, 114, 142, 170],
  },
  // Version 34
  {
    version: 34,
    size: 153,
    capacity: { L: 2188, M: 1722, Q: 1228, H: 958 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[13, 115, 6, 116]],
      M: [[14, 46, 23, 47]],
      Q: [[44, 24, 7, 25]],
      H: [[59, 16, 1, 17]],
    },
    alignmentPatterns: [6, 34, 62, 90, 118, 146, 174],
  },
  // Version 35
  {
    version: 35,
    size: 157,
    capacity: { L: 2303, M: 1809, Q: 1283, H: 983 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[12, 121, 7, 122]],
      M: [[12, 47, 26, 48]],
      Q: [[39, 24, 14, 25]],
      H: [[22, 15, 41, 16]],
    },
    alignmentPatterns: [6, 30, 54, 78, 102, 126, 150],
  },
  // Version 36
  {
    version: 36,
    size: 161,
    capacity: { L: 2428, M: 1911, Q: 1351, H: 1051 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[6, 121, 14, 122]],
      M: [[6, 47, 34, 48]],
      Q: [[46, 24, 10, 25]],
      H: [[2, 15, 64, 16]],
    },
    alignmentPatterns: [6, 24, 50, 76, 102, 128, 154],
  },
  // Version 37
  {
    version: 37,
    size: 165,
    capacity: { L: 2563, M: 1989, Q: 1423, H: 1093 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[17, 122, 4, 123]],
      M: [[29, 46, 14, 47]],
      Q: [[49, 24, 10, 25]],
      H: [[24, 15, 46, 16]],
    },
    alignmentPatterns: [6, 28, 54, 80, 106, 132, 158],
  },
  // Version 38
  {
    version: 38,
    size: 169,
    capacity: { L: 2699, M: 2099, Q: 1499, H: 1139 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[4, 122, 18, 123]],
      M: [[13, 46, 32, 47]],
      Q: [[48, 24, 14, 25]],
      H: [[42, 15, 32, 16]],
    },
    alignmentPatterns: [6, 32, 58, 84, 110, 136, 162],
  },
  // Version 39
  {
    version: 39,
    size: 173,
    capacity: { L: 2809, M: 2213, Q: 1579, H: 1219 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[20, 117, 4, 118]],
      M: [[40, 47, 7, 48]],
      Q: [[43, 24, 22, 25]],
      H: [[10, 15, 67, 16]],
    },
    alignmentPatterns: [6, 26, 54, 82, 110, 138, 166],
  },
  // Version 40
  {
    version: 40,
    size: 177,
    capacity: { L: 2953, M: 2331, Q: 1663, H: 1273 },
    eccCodewordsPerBlock: { L: 30, M: 28, Q: 30, H: 30 },
    eccBlocks: {
      L: [[19, 118, 6, 119]],
      M: [[18, 47, 31, 48]],
      Q: [[34, 24, 34, 25]],
      H: [[20, 15, 61, 16]],
    },
    alignmentPatterns: [6, 30, 58, 86, 114, 142, 170],
  },
];

/**
 * Select the minimum QR code version that can fit the given data
 * @param dataLength Length of data in bytes
 * @param ecLevel Error correction level
 * @returns Version info or null if data is too large
 */
export function selectVersion(
  dataLength: number,
  ecLevel: ErrorCorrectionLevel
): VersionInfo | null {
  // Add overhead: mode indicator (4 bits), char count (8-16 bits), terminator (4 bits)
  const requiredCapacity = dataLength + 3;

  for (const versionInfo of VERSION_TABLE) {
    if (versionInfo.capacity[ecLevel] >= requiredCapacity) {
      return versionInfo;
    }
  }

  // Data too large for QR code (max version 40 in this implementation)
  // Full implementation supports versions 1-40
  return null;
}

/**
 * Get version info by version number
 */
export function getVersionInfo(version: number): VersionInfo | null {
  return VERSION_TABLE.find((v) => v.version === version) || null;
}

/**
 * Calculate total number of data codewords for a version and EC level
 */
export function getTotalDataCodewords(
  version: number,
  ecLevel: ErrorCorrectionLevel
): number {
  const versionInfo = getVersionInfo(version);
  if (!versionInfo) return 0;

  const blocks = versionInfo.eccBlocks[ecLevel];
  let total = 0;

  for (const [g1Blocks, g1Codewords, g2Blocks, g2Codewords] of blocks) {
    total += g1Blocks * g1Codewords + g2Blocks * g2Codewords;
  }

  return total;
}

/**
 * Get alignment pattern positions for a given version
 * Returns array of [row, col] coordinates
 */
export function getAlignmentPatternPositions(
  version: number
): [number, number][] {
  const versionInfo = getVersionInfo(version);
  if (!versionInfo || versionInfo.alignmentPatterns.length === 0) {
    return [];
  }

  const positions: [number, number][] = [];
  const coords = versionInfo.alignmentPatterns;

  const size = versionInfo.size;

  // Alignment patterns are placed at intersections of coordinates
  // except where they would overlap with finder patterns (8x8 area)
  for (const row of coords) {
    for (const col of coords) {
      // Check if the 5x5 alignment pattern (centered at row, col)
      // overlaps with any of the three 8x8 finder pattern areas.
      
      // Top-left finder: (0,0) to (8,8)
      if (row - 2 < 9 && col - 2 < 9) continue;
      
      // Top-right finder: (0, size - 9) to (8, size - 1)
      if (row - 2 < 9 && col + 2 > size - 9) continue;
      
      // Bottom-left finder: (size - 9, 0) to (size - 1, 8)
      if (row + 2 > size - 9 && col - 2 < 9) continue;

      positions.push([row, col]);
    }
  }

  return positions;
}
/**
 * Calculate the number of available modules for data and ECC
 * @param version QR version
 * @returns Number of available modules
 */
export function getAvailableModules(version: number): number {
  const size = 17 + version * 4;
  const reservation = Array.from({ length: size }, () => Array(size).fill(false));
  
  // 1. Finder patterns + separators (8x8 areas)
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (i < 8 && j < 8) reservation[i][j] = true; // Top-left
      if (i < 8 && size - 1 - j >= size - 8) reservation[i][size - 1 - j] = true; // Top-right
      if (size - 1 - i >= size - 8 && j < 8) reservation[size - 1 - i][j] = true; // Bottom-left
    }
  }
  
  // 2. Timing patterns
  for (let i = 8; i < size - 8; i++) {
    reservation[6][i] = true;
    reservation[i][6] = true;
  }
  
  // 3. Alignment patterns
  if (version >= 2) {
    const positions = getAlignmentPatternPositions(version);
    for (const [row, col] of positions) {
      for (let r = -2; r <= 2; r++) {
        for (let c = -2; c <= 2; c++) {
          reservation[row + r][col + c] = true;
        }
      }
    }
  }
  
  // 4. Format info areas
  for (let i = 0; i < 9; i++) {
    reservation[8][i] = true; // Top-left horizontal
    reservation[i][8] = true; // Top-left vertical
  }
  for (let i = 0; i < 8; i++) {
    reservation[8][size - 1 - i] = true; // Top-right horizontal
  }
  for (let i = 0; i < 8; i++) {
    reservation[size - 1 - i][8] = true; // Bottom-left vertical
  }
  
  // 5. Version info areas (for version >= 7)
  if (version >= 7) {
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 3; j++) {
        reservation[size - 11 + j][i] = true; // Bottom-left
        reservation[i][size - 11 + j] = true; // Top-right
      }
    }
  }
  
  // 6. Dark module
  reservation[size - 8][8] = true;
  
  // Count unreserved modules
  let count = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!reservation[r][c]) {
        count++;
      }
    }
  }
  
  return count;
}
